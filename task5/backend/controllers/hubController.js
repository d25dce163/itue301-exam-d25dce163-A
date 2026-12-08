const Hub = require('../models/Hub');
const cache = require('../cache/hubCache');
const asyncHandler = require('../utils/asyncHandler');

exports.listHubs = asyncHandler(async (req, res) => {
  const cached = cache.get(cache.KEY);
  if (cached) {
    res.set('X-Cache', 'HIT');
    return res.json({ success: true, data: cached });
  }
  const hubs = await Hub.find().sort({ city: 1 }).lean();
  cache.set(cache.KEY, hubs);
  res.set('X-Cache', 'MISS');
  res.json({ success: true, data: hubs });
});

exports.toggleHub = asyncHandler(async (req, res) => {
  const hub = await Hub.findById(req.params.id);
  if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });
  hub.isOperational = !hub.isOperational;
  await hub.save();
  cache.del(cache.KEY); // next GET /hubs is a MISS and shows the update
  res.json({ success: true, data: hub });
});
