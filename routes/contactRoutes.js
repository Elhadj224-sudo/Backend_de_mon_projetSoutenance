// // routes/contactRoutes.js
// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');
// const Contact = require('../models/Contact'); // 👈 Import du modèle

// // Configuration du stockage
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/'); // Dossier où enregistrer les fichiers
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//     const ext = path.extname(file.originalname);
//     cb(null, file.fieldname + '-' + uniqueSuffix + ext);
//   }
// });

// const upload = multer({ storage });

// // Route POST /api/contact
// router.post('/', upload.single('fichier'), async (req, res) => {
//   try {
//     const { nom, email, telephone, message } = req.body;
//     const fichier = req.file ? req.file.filename : null;

//     // Enregistrement dans MongoDB
//     const newContact = new Contact({
//       nom,
//       email,
//       telephone,
//       message,
//       fichier
//     });

//     await newContact.save();

//     return res.status(200).json({ message: 'Formulaire envoyé et enregistré avec succès ✅' });
//   } catch (error) {
//     console.error("❌ Erreur lors de l’enregistrement du formulaire :", error);
//     return res.status(500).json({ message: 'Erreur lors de l’envoi du formulaire.' });
//   }
  
// });

// // ✅ Route GET - Récupérer tous les messages
// router.get('/all', async (req, res) => {
//     try {
//       const contacts = await Contact.find().sort({ date: -1 });
//       res.json(contacts);
//     } catch (error) {
//       console.error("❌ Erreur lors de la récupération des contacts :", error);
//       res.status(500).json({ message: "Erreur lors du chargement des messages." });
//     }

// module.exports = router;

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Contact = require('../models/Contact');
const sendEmail = require('../mailer');

// Configuration du stockage multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage });

// POST /api/contact
router.post('/', upload.single('fichier'), async (req, res) => {
  try {
    const { nom, email, telephone, message } = req.body;

    const fichierNom = req.file ? req.file.filename : null;
    const originalname = req.file ? req.file.originalname : null;

    const newContact = new Contact({
      nom,
      email,
      telephone,
      message,
      fichier: fichierNom
    });

    await newContact.save();

    // Vérifie que le fichier est bien présent dans uploads avant envoi
    if (fichierNom) {
      const filePath = path.join(__dirname, '../uploads', fichierNom);
      if (!fs.existsSync(filePath)) {
        console.error('❌ Fichier introuvable pour l’email :', filePath);
        return res.status(500).json({ message: 'Fichier introuvable lors de l’envoi du mail.' });
      }
    }

    // Envoi de l'email avec la pièce jointe
    await sendEmail({
      nom,
      email,
      telephone,
      message,
      fichier: fichierNom,
      originalname
    });

    return res.status(200).json({ message: 'Formulaire envoyé et enregistré avec succès ✅' });

  } catch (error) {
    console.error("❌ Erreur lors de l’enregistrement du formulaire :", error);
    return res.status(500).json({ message: 'Erreur lors de l’envoi du formulaire.' });
  }
});

// GET /api/contact/all
router.get('/all', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ date: -1 });
    res.json(contacts);
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des contacts :", error);
    res.status(500).json({ message: "Erreur lors du chargement des messages." });
  }
});

// DELETE /api/contact/:id
router.delete('/:id', async (req, res) => {
  const id = req.params.id;

  try {
    const deletedContact = await Contact.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).json({ message: `Aucun contact trouvé avec l'ID ${id}` });
    }

    return res.status(200).json({ message: `Contact ${id} supprimé avec succès ✅` });
  } catch (error) {
    console.error('❌ Erreur lors de la suppression du contact :', error);
    return res.status(500).json({ message: 'Erreur lors de la suppression du contact.' });
  }
});

module.exports = router;
