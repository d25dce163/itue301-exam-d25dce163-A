const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');
const asyncHandler = require('../utils/asyncHandler');

const publicUser = (c) => ({ id: c._id, name: c.name, email: c.email, phone: c.phone, role: c.role });

// role is ALWAYS customer: any role in the body is ignored.
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!password || password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  }
  const hash = await bcrypt.hash(password, 10);
  const customer = await Customer.create({ name, email, phone, password: hash, role: 'customer' });
  res.status(201).json({ success: true, data: publicUser(customer) });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const customer = email && (await Customer.findOne({ email: String(email).toLowerCase() }).select('+password'));
  if (!customer || !(await bcrypt.compare(String(password || ''), customer.password))) {
    return res.status(401).json({ success: false, message: 'Incorrect email or password' });
  }
  const token = jwt.sign({ id: customer._id, role: customer.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.status(200).json({ success: true, token, customer: publicUser(customer) });
});
