const express = require('express');
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');
const cookieParser = require('cookie-parser');

// Create an Express application instance.
const app = express();

// Built-in middleware to parse JSON request bodies.
// This allows `req.body` to contain JavaScript objects when clients send JSON.
app.use(express.json());

// Parse cookies sent by the client and populate `req.cookies`.
// Many authentication flows store tokens in cookies (e.g., JWT in `token`).
app.use(cookieParser());

// Mount route handlers. Prefix routes so client calls like `/api/auth/register`.
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// Export the configured Express app for the server to import and start.
module.exports = app;