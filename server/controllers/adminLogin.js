const bcrypt = require('bcrypt');
const { Admin } = require('../models/adminModel');

const adminLogin = async (req, res) => {
  try {
    const user = await Admin.findOne({ email: req.body.email });
    if (!user) return res.status(401).json({ message: 'Invalid Admin Credentials' });

    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(401).json({ message: 'Invalid Admin Credentials' });

    res.status(200).json({ data: user, message: 'Admin Logged Successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login Error' });
  }
};

module.exports = { adminLogin };
