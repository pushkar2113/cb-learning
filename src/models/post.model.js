const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  caption: {
    type: String,
    required:true
  },
  image:String
});
const PostModel = mongoose.model('post', postSchema);
module.exports = PostModel;