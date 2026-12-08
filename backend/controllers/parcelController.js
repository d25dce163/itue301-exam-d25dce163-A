const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const calcCharge = require('../utils/charge');
const newTrackingId = require('../utils/trackingId');
const parcelEvents = require('../events/parcelEvents');
const asyncHandler = require('../utils/asyncHandler');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
const bad = (res, message) => res.status(400).json({ success: false, message });

exports.createParcel = asyncHandler(async (req, res) => {
  const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body; // client "charge" ignored
  const hub = await Hub.findById(originHubId);
  if (!hub || !hub.isOperational) return bad(res, 'Origin hub does not exist or is not operational');

  const parcel = await Parcel.create({
    trackingId: newTrackingId(), customerId: req.user.id, originHubId,
    destinationCity, weightKg, serviceType, charge: calcCharge(weightKg, serviceType),
  });

  const customer = await Customer.findById(req.user.id);
  res.status(201).json({ success: true, data: parcel });
  // Fire-and-forget: the response above is already sent, listener runs in the background.
  parcelEvents.emit('parcel-booked', {
    trackingId: parcel.trackingId, destinationCity: parcel.destinationCity, email: customer?.email,
  });
});

exports.myParcels = asyncHandler(async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id })
    .sort({ createdAt: -1 }).populate('originHubId', 'name city');
  res.json({ success: true, data: parcels });
});

exports.cancelParcel = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  if (String(parcel.customerId) !== req.user.id) {
    return res.status(403).json({ success: false, message: 'You can only cancel your own parcels' });
  }
  if (parcel.status !== 'booked') return bad(res, 'Only booked parcels can be cancelled');
  parcel.status = 'cancelled';
  await parcel.save();
  await parcel.populate('originHubId', 'name city');
  res.json({ success: true, data: parcel });
});

// Forward-only: new index must equal current index + 1.
exports.advanceStatus = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  const current = FLOW.indexOf(parcel.status);
  if (current === -1) return bad(res, `A ${parcel.status} parcel cannot change status`);
  const next = req.body.status || FLOW[current + 1];
  if (FLOW.indexOf(next) !== current + 1) {
    return bad(res, `Invalid move: ${parcel.status} -> ${next}. Next allowed status is ${FLOW[current + 1] || 'none'}`);
  }
  parcel.status = next;
  await parcel.save();
  res.json({ success: true, data: parcel });
});

// Agents/admins: every parcel with customer and hub details, newest first.
exports.listAll = asyncHandler(async (req, res) => {
  const parcels = await Parcel.find().sort({ createdAt: -1 })
    .populate('customerId', 'name email').populate('originHubId', 'name city');
  res.json({ success: true, data: parcels });
});

// Public tracking by trackingId: returns only non-sensitive fields.
exports.trackParcel = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findOne({ trackingId: req.params.trackingId })
    .select('trackingId status destinationCity serviceType weightKg charge createdAt updatedAt originHubId')
    .populate('originHubId', 'name city');
  if (!parcel) return res.status(404).json({ success: false, message: 'No parcel found with that tracking ID' });
  res.json({ success: true, data: parcel });
});
