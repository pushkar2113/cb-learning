const mongoose = require('mongoose');

// Define the user schema. Fields are simple for this example, but in
// a real application you would add validation and password hashing.
const userScheme = new mongoose.Schema({
  // The user's display name.
  name: String,

  // Email field. Setting `unique: true` tells Mongoose to create a unique
  // index on this field in MongoDB. This is a database-level constraint
  // — it is not a validation function by itself.
  email: {
    type: String,
    unique: true,
  },

  // In production, never store plaintext passwords. Use a hashing library
  // like `bcrypt` to store only a hashed version.
  password: String,
});

// Export the model so other parts of the app can create and query users.
const UserModel = mongoose.model('user', userScheme);

module.exports = UserModel;