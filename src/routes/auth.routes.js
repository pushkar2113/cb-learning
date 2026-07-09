const express = require('express');

// Router for authentication-related endpoints (register, login, etc.).
const router = express.Router();
const authController = require('../controllers/auth.controller');


/*
	POST /api/auth/register
	Public endpoint to create a new user account. The request body should
	include `name`, `email`, and `password` fields. The controller handles
	validation, creating the user, and returning a response.
*/
router.post('/register', authController.registerUser);

module.exports = router;
