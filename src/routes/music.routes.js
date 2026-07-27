const express = require('express');
const musicController = require('../controllers/music.controller');
const multer = require('multer');
const authMiddleWare = require('../middleware/auth.middleware');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/create-music', authMiddleWare.authArtist, upload.single('music'), musicController.createMusic)
router.get('/',authMiddleWare.authUser,  musicController.getAllMusic)



module.exports = router;