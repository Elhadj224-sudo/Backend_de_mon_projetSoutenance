const express = require('express');
const router = express.Router();
const experienceController = require('../controllers/experienceController');
const multer = require('multer');
const { protect } = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Routes CRUD
router.get('/', experienceController.getAll);
router.get('/:id', experienceController.getOne);

// Routes protégées
router.post('/', protect, upload.single('image'), experienceController.create);
router.put('/:id', protect, upload.single('image'), experienceController.update);
router.delete('/:id', protect, experienceController.delete);

module.exports = router;
