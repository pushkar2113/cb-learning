const express = require('express');
const noteModel = require('./models/note.model');


 
const app = express();

app.use(express.json());


app.post('/notes', async (req, res) => {

  await noteModel.create({
    title: req.body.title,
    description: req.body.description
  });

  res.status(201).json({ message: 'Note created successfully' });

}); 


app.get('/notes', async (req, res) => { 

  const notes = await noteModel.find();
  
  res.status(200).json({message:"Notes fetched sucessfully", notes: notes});
});


app.delete('/notes/:id', async(req, res) => {
  await noteModel.findOneAndDelete({ _id: req.params.id });
  
  res.status(200).json({ message: 'Note deleted successfully' });
});

app.patch('/notes/:id', async (req, res) => { 

  const id = req.params.id;

  await noteModel.findOneAndUpdate({ _id: id }, { description: req.body.description },);

  res.status(200).json({ message: 'Note updateds successfully' });
});

module.exports = app;
