const mongoose = require('mongoose');

async function connectDB() { 
  await mongoose.connect('mongodb+srv://yt-cb:UmZA31xxe0p7YssQ@cb-clutter.tajyyre.mongodb.net/halley'); 

  console.log('MongoDB connected');

}

module.exports = connectDB;