const MusicModel = require("../models/music.model")
const jwt = require('jsonwebtoken');
const {uploadFile} = require('../services/storage.service');

async function createMusic(req, res) {
  const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'));
    
    console.log(req.user);

    const music = await MusicModel.create({
      title: title,
      uri: result.url,
      artist:req.user.userId
    });
    return res.status(201).json({ message: "Music Uploaded Successfully" ,data:{music}});
  
}

async function getAllMusic(req, res) {
  const musics = await MusicModel.find().populate('artist',"username email");

  return res.status(200).json({ message: "All music fetched successfully", musics: musics });
}

module.exports = { createMusic,getAllMusic };