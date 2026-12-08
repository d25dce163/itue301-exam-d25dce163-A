require('dotenv').config();
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Hub.deleteMany({});
  await Hub.insertMany([
    { name: 'Vadodara Central', city: 'Vadodara', pincode: '390001', isOperational: true },
    { name: 'Ahmedabad Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
    { name: 'Surat Gateway', city: 'Surat', pincode: '395003', isOperational: true },
    { name: 'Rajkot Depot', city: 'Rajkot', pincode: '360001', isOperational: false },
  ]);
  // Agent is created directly in the DB (register endpoint always makes customers).
  await Customer.deleteOne({ email: 'agent@swiftparcel.in' });
  await Customer.create({ name: 'Hub Agent', email: 'agent@swiftparcel.in', phone: '9000000000',
    password: await bcrypt.hash('Agent@123', 10), role: 'agent' });
  console.log('Seeded 4 hubs (1 non-operational) + agent agent@swiftparcel.in / Agent@123');
  await mongoose.disconnect();
})();
