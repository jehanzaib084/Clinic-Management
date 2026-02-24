require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { Admin } = require('../models/adminModel');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/clinicpro';

async function main() {
  console.log('Using MONGO_URI:', MONGO_URI);
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err && err.stack || err);
    throw err;
  }

  try {
    const email = 'admin@example.com';
    const plainPassword = 'admin1234';
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const adminData = {
      email,
      password: hashedPassword,
      name: 'Administrator',
    };

    const options = { upsert: true, new: true, setDefaultsOnInsert: true };
    const updated = await Admin.findOneAndUpdate({ email }, adminData, options);
    console.log('Upsert returned id:', updated && updated._id);

    const created = await Admin.findOne({ email }).select('-password -__v').lean();
    console.log('Admin user record (public):', JSON.stringify(created, null, 2));
  } catch (err) {
    console.error('Error creating admin:', err && err.stack || err);
    throw err;
  } finally {
    await mongoose.disconnect().catch(e => console.error('Error disconnecting mongoose:', e && e.message));
  }
}

main()
  .then(() => {
    console.log('Done.');
    process.exit(0);
  })
  .catch(err => {
    console.error('Script failed with error:', err && (err.stack || err));
    process.exit(1);
  });