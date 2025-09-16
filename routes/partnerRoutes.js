const express = require('express');
const router = express.Router();
const partnerController = require('../controllers/partnerController');
const multer = require('multer');

// Multer setup
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Routes CRUD
router.get('/', partnerController.getAll);
router.get('/:id', partnerController.getOne);

router.post('/', upload.single('logo'), partnerController.create);
router.put('/:id', upload.single('logo'), partnerController.update);
router.delete('/:id', partnerController.delete);

module.exports = router;
