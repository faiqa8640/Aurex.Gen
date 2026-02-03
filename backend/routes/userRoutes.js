

const express = require('express');
const router = express.Router();
const { authUser, registerUser, forgotPassword, resetPassword } = require('../controllers/userController');

router.post('/', registerUser); 
router.post('/login', authUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;