require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { Admin } = require('../models/adminModel');
const { Doc } = require('../models/docModel');
const { Pats } = require('../models/patModel');
const { Token } = require('../models/tokModel');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/clinicpro';

async function clearCollections() {
  await Promise.all([
    Admin.deleteMany({}),
    Doc.deleteMany({}),
    Pats.deleteMany({}),
    Token.deleteMany({}),
  ]);
  console.log('All collections cleared');
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function createAdmin() {
  const email = 'admin@example.com';
  const plainPassword = 'password123';
  const hashedPassword = await bcrypt.hash(plainPassword, 10);
  const admin = new Admin({
    name: 'Administrator',
    email,
    password: hashedPassword,
  });
  await admin.save();
  console.log('Admin created:', email);
}

async function createDoctors(count = 20) {
  const doctors = [];
  for (let i = 1; i <= count; i++) {
    const name = `Doctor ${i}`;
    const email = `doctor${i}@example.com`;
    const password = await bcrypt.hash('doctor123', 10);
    const age = randomInt(25, 65);
    const phno = `9${randomInt(100000000, 999999999)}`;
    const gender = i % 2 === 0 ? 'Male' : 'Female';
    const exp = randomInt(1, 35);
    const prevCompany = `Hospital ${randomInt(1, 100)}`;
    doctors.push({ name, email, password, age, phno, gender, exp, prevCompany });
  }
  await Doc.insertMany(doctors);
  console.log(`${count} doctors created`);
}

async function createPatients(count = 40) {
  const patients = [];
  for (let i = 1; i <= count; i++) {
    const name = `Patient ${i}`;
    const age = randomInt(1, 100);
    const phno = randomInt(100000000, 999999999);
    const gender = i % 2 === 0 ? 'Male' : 'Female';
    const address = `Address ${i}`;
    const amount = `${randomInt(100, 1000)}`;
    patients.push({ name, age, phno, gender, address, amount });
  }
  await Pats.insertMany(patients);
  console.log(`${count} patients created`);
}

async function main() {
  try {
    console.log('Connecting to', MONGO_URI);
    await mongoose.connect(MONGO_URI);
    console.log('Connected');
    await clearCollections();
    await createAdmin();
    await createDoctors();
    await createPatients();
  } catch (err) {
    console.error('Error during seeding:', err.stack || err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected');
  }
}

main();
