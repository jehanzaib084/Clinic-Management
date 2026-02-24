require('dotenv').config();
const mongoose = require('mongoose');
const { Admin } = require('../models/adminModel');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/clinicpro';

async function main() {
  console.log('Connecting to', MONGO_URI);
  await mongoose.connect(MONGO_URI).catch(err => {
    console.error('Connect error:', err && err.stack || err);
    throw err;
  });

  console.log('Admin model loaded');

  const user = await Admin.findOne({ email: 'admin@example.com' }).select('-password -__v').lean();
  if (user) {
    console.log('Admin found:');
    console.log(JSON.stringify(user, null, 2));
  } else {
    console.log('Admin not found.');
  }

  await mongoose.disconnect();
}

main().catch(err => {
  console.error('checkAdmin error:', err && (err.stack || err));
  process.exit(1);
});
