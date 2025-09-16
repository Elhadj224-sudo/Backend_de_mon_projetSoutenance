// models/Member.js
const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  bio: { type: String, required: true },
  img: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);