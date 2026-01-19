const express = require('express');
const router = express.Router();

// Import the logic from your controllers
// Ensure you have created authController.js in the controllers folder!
const { register, login } = require('../controllers/authController');

// @route   POST api/auth/register
// @desc    Register a new user
router.post('/register', register);

// @route   POST api/auth/login
// @desc    Login user and return JWT token
router.post('/login', login);

module.exports = router;