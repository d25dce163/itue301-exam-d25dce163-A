const mongoose = require('mongoose');
module.exports = mongoose.model('Hub', new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  pincode: String,
  isOperational: { type: Boolean, default: true },
}, { timestamps: true }));
