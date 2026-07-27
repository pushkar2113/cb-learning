const PostModel = require('../models/post.model');


async function createPost(req, res) {
  const { caption } = req.body;
  const post = await PostModel.create({
    caption: caption
  });
  return res.status(201).json({ msg: "Post Created Successfully", post: post });
}


module.exports = { createPost };