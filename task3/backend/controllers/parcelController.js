const Parcel = require('../models/Parcel');
const calcCharge = require('../utils/charge');
const newTrackingId = require('../utils/trackingId');
const asyncHandler = require('../utils/asyncHandler');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

exports.createParcel = asyncHandler(async (req, res) => {
  const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body;
  const parcel = await Parcel.create({
    trackingId: newTrackingId(), customerId: req.user.id, originHubId,
    destinationCity, weightKg, serviceType, charge: calcCharge(weightKg, serviceType),
  });
  res.status(201).json({ success: true, data: parcel });
});

exports.myParcels = asyncHandler(async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, data: parcels });
});

exports.cancelParcel = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  if (String(parcel.customerId) !== req.user.id) {
    return res.status(403).json({ success: false, message: 'You can only cancel your own parcels' });
  }
  parcel.status = 'cancelled';
  await parcel.save();
  res.json({ success: true, data: parcel });
});

exports.advanceStatus = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  const next = FLOW[FLOW.indexOf(parcel.status) + 1];
  if (!next) return res.status(400).json({ success: false, message: 'Parcel cannot move further' });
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
