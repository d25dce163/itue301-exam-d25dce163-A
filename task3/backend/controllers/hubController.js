const Hub = require('../models/Hub');
const asyncHandler = require('../utils/asyncHandler');

exports.listHubs = asyncHandler(async (req, res) => {
  const hubs = await Hub.find().sort({ city: 1 }).lean();
  res.json({ success: true, data: hubs });
});

exports.toggleHub = asyncHandler(async (req, res) => {
  const hub = await Hub.findById(req.params.id);
  if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });
  hub.isOperational = !hub.isOperational;
  await hub.save();
  res.json({ success: true, data: hub });
});
