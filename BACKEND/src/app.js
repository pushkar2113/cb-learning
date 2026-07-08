const express = require("express");
const multer = require("multer");
const cors = require("cors");
const uploadFile = require("./services/storage.service"); 
const PostModel = require("./models/post.model");


 

const app = express();

app.use(express.json());
app.use(cors());


const upload = multer({ storage:multer.memoryStorage() })


app.post('/create_post', upload.single('image'), async (req, res) => {
  
  const { image, caption } = req.body;

  const result = await uploadFile(req.file.buffer);

  console.log("Image:", result);
  console.log("Caption:", caption);


  const post = await PostModel.create({
    caption: caption,
    image: result.url,
  });

  return res.status(201).json({ message: "Post created successfully", post });
});

app.get('/get_posts', async (req, res) => {
  const posts = await PostModel.find();
  return res.status(200).json({ posts });
});



module.exports = app;