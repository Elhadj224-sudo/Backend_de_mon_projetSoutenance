const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  theme: { type: String, enum: ['light', 'dark'], default: 'light' }
});

module.exports = mongoose.model('Setting', settingSchema);
