// models/Contact.js
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String,
     required: true,
    trim:true,
  lowercase:true,
  match: [/^\S+@\S+\.\S+$/, 'Email invalide']
},
  telephone: { type: String },
  message: { type: String, required: true },
  fichier: { type: String }, // nom du fichier uploadé
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Contact', contactSchema);
