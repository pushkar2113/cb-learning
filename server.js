
// Load environment variables from the `.env` file into `process.env`.
// This keeps secrets (like `MONGO_URI` and `JWT_SECRET`) out of source code.
require('dotenv').config();

// Import the Express app and the database connection helper.
const app = require('./src/app');
const connectDb = require('./src/db/db');

// Connect to the database first. If the DB connection fails,
// the app should not start accepting HTTP requests.
connectDb();

// Start the HTTP server and listen on port 3000.
// For production, prefer `process.env.PORT`.
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});