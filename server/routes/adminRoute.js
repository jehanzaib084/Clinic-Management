const router = require('express').Router();
const { createAdmin } = require('../controllers/createAdmin');
const { adminLogin } = require('../controllers/adminLogin');
const { getAll, addDoctor, addReceptionist } = require('../controllers/adminController');

router.post('/createadmin', createAdmin);
router.post('/login', adminLogin);
router.get('/all', getAll);
router.post('/adddoctor', addDoctor);
router.post('/addrecept', addReceptionist);

module.exports = router;
