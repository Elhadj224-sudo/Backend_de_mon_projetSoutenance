const express = require('express');
const { protect, isAdmin } = require('../middleware/authMiddleware');
const { updateTheme } = require('../controllers/settingsController');

const router = express.Router();

router.put('/theme', protect, isAdmin, updateTheme);

module.exports = router;
