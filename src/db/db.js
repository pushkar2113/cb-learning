const mongoose = require('mongoose');

// Helper function to connect to MongoDB using Mongoose.
// It reads the connection string from `process.env.MONGO_URI` (set by dotenv).
async function connectDb() {
  try {
    // `mongoose.connect` returns a promise; we `await` it so the server
    // can ensure the DB connection is established before accepting requests.
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    // If connection fails, log the error so the developer can debug.
    // In production you might want to retry or shut down the process.
    console.error('Error connecting to MongoDB:', error);
  }
}

module.exports = connectDb;

