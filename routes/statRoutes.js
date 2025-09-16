const express = require('express');
const { protect, isAdmin } = require('../middleware/authMiddleware');
const { getStats } = require('../controllers/statsController');

const router = express.Router();

router.get('/', protect, isAdmin, getStats);

module.exports = router;
