const express = require('express');
const router = express.Router();
const Don = require('../models/Don');

// Ajouter un don
router.post('/', async (req, res) => {
  try {
    const { nom, prenom, email, telephone, nature, message, autorisation } = req.body;

    const newDon = new Don({
      nom,
      prenom,
      email,
      telephone,
      nature,
      message,
      autorisation
    });

    await newDon.save();
    res.status(201).json({ message: 'Don enregistré avec succès' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Récupérer tous les dons (pour le dashboard)
router.get('/', async (req, res) => {
  try {
    const dons = await Don.find().sort({ createdAt: -1 });
    res.json(dons);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
