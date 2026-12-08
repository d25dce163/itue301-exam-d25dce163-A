const mongoose = require('mongoose');
module.exports = mongoose.model('Parcel', new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  originHubId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hub', required: true },
  destinationCity: { type: String, required: true },
  weightKg: { type: Number, required: true },
  serviceType: { type: String, default: 'standard' },
  charge: Number,
  status: { type: String, default: 'booked' },
}, { timestamps: true }));
