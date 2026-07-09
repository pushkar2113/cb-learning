const UserModel = require('../models/user.model');
const jwt = require('jsonwebtoken');




async function registerUser(req, res)
{
  const { name, email, password } = req.body;

    // Create the user in the database. In a real app you should hash
    // the password before saving (using bcrypt or similar).
    const user = await UserModel.create({ name, email, password });

    // Create a JWT that encodes the user's id. The token is signed using
    // `process.env.JWT_SECRET` and set to expire in 1 hour.
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Send the token as an HTTP-only cookie so the browser will store it
    // and send it with subsequent requests. HTTP-only cookies are not
    // accessible from JavaScript which helps mitigate XSS attacks.
    res.cookie('token', token, { httpOnly: true });

    // Return the created user (avoid sending the password in a real app).
    res.status(201).json({ message: 'User registered successfully', user });

    // Example: if an account with the same email already exists, MongoDB
    // will throw a duplicate key error (error.code === 11000). Handle that
    // case to return a clear message to the client.
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    // For other errors, return a generic 500 response and log the details
    // so developers can investigate.
    console.error('Error registering user:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
    //   return res.status(400).json({ message: 'Email already exists' });
    // }
    // res.status(500).json({ message: 'Internal server error', error: error.message });

  }

  

  




module.exports = { registerUser };
