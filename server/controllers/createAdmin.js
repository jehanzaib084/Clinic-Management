const { Admin } = require('../models/adminModel');
const bcrypt = require('bcrypt');

const createAdmin = async (req, res) => {
  try {
    const existing = await Admin.findOne({ email: req.body.email });
    if (existing) return res.status(409).json({ message: 'Admin already exists' });

    const salt = await bcrypt.genSalt(process.env.SALT);
    const hashedPass = await bcrypt.hash(req.body.password, salt);

    await Admin({ ...req.body, password: hashedPass }).save();

    res.status(200).json({ message: 'Admin account created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error For Creating Admin ' + err });
  }
};

module.exports = { createAdmin };
