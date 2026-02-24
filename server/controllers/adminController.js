const { Doc } = require('../models/docModel');
const { Recept } = require('../models/receptModel');
const { Pats } = require('../models/patModel');
const bcrypt = require('bcrypt');

const getAll = async (req, res) => {
  try {
    const docs = await Doc.find();
    const recs = await Recept.find();
    const pats = await Pats.find();
    // return both `recs` and `recepts` for client compatibility
    res.status(200).json({ docs, recs, recepts: recs, pats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};

const addDoctor = async (req, res) => {
  try {
    // Validate required fields first to return clear 400 errors instead of 500
    const { name, email, password, age, phno, gender } = req.body;
    if (!name || !email || !password || age === undefined || !phno || !gender) {
      return res.status(400).json({ message: 'Missing required fields: name, email, password, age, phno, gender' });
    }

    const existing = await Doc.findOne({ email: email });
    if (existing) return res.status(409).json({ message: 'Doctor Already Registered' });
    const saltRounds = parseInt(process.env.SALT, 10) || 10;
    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPass = await bcrypt.hash(password, salt);

    await Doc({ name, email, password: hashedPass, age, phno, gender, exp: req.body.exp, prevCompany: req.body.prevCompany }).save();
    res.status(200).json({ message: 'Doctor Created By Admin' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error creating doctor' });
  }
};

const addReceptionist = async (req, res) => {
  try {
    const { name, phno, password } = req.body;
    if (!name || !phno || !password) return res.status(400).json({ message: 'Missing required fields for receptionist' });

    const existing = await Recept.findOne({ phno: phno });
    if (existing) return res.status(409).json({ message: 'Receptionist Already Registered' });

    const saltRounds = parseInt(process.env.SALT, 10) || 10;
    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPass = await bcrypt.hash(password, salt);

    await Recept({ ...req.body, password: hashedPass }).save();
    res.status(200).json({ message: 'Receptionist Created By Admin' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error creating receptionist' });
  }
};

module.exports = { getAll, addDoctor, addReceptionist };
