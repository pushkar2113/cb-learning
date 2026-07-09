const expresss = require('express');
const UserModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

// Router handles `/api/posts` routes (mounted in `src/app.js`).
const router = expresss.Router();


// POST /create
// This endpoint demonstrates a protected route pattern: it expects a JWT
// stored in a cookie called `token`. The code below attempts to verify
// the token and load the corresponding user from the database.
router.post('/create', async (req, res) => {

  // Read the token from cookies (requires `cookie-parser` middleware).
  const token = req.cookies?.token;

  // If there's no token, the client is not authenticated.
  if (!token) {
    // Return early with a 401 Unauthorized response.
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    // Verify the JWT. If verification fails, `jwt.verify` will throw.
    console.log('decoding token');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user in the database by ID extracted from the token.
    // Note: Mongoose operations are asynchronous — use `await` to get the result.
    const user = await UserModel.findOne({ _id: decoded.userId });
    console.log('Authenticated user:', user);

    if (!user) {
      // Token was valid but user no longer exists.
      return res.status(404).json({ message: 'User not found' });
    }

    // At this point you would create a post associated with `user._id`.
    // For now we just log incoming body and confirm success.
    console.log('Request body:', req.body);
    console.log('Request cookies:', req.cookies);
    return res.send('Post created successfully');

  } catch (error) {
    // Token verification failed or DB lookup error — treat as unauthorized.
    return res.status(401).json({ message: 'Unauthorized' });
  }
});


module.exports = router;