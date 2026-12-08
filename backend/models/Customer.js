const mongoose = require('mongoose');
// Basic schema for Task 3. Full validation rules are added in Task 4.
module.exports = mongoose.model('Customer', new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  phone: String,
  role: { type: String, enum: ['customer', 'agent', 'admin'], default: 'customer' },
}, { timestamps: true }));
