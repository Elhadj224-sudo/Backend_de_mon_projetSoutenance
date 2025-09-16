// routes/newsRoutes.js

// const router = require('express').Router();
// const { protect } = require('../middleware/authMiddleware');
// const { getAll, createOrUpdate, delete: deleteNews } = require('../controllers/newsController');


// router.route('/')
//   .get(getAll)
//   .post(protect, createOrUpdate);

// router.delete('/:id', protect, deleteNews);
// module.exports = router;



const router = require('express').Router();
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload'); // ✅ Import du middleware d'upload
const {
  getAll,
  getById,
  create,
  update,
  delete: deleteNews
} = require('../controllers/newsController');

// 🔹 Récupérer toutes les actualités (public)
router.get('/', getAll);

// 🔹 ✅ Récupérer une actualité par ID (public ou protégé selon besoin)
router.get('/:id', getById);  // 👈 Ajoute ceci !
// 🔹 Créer une actualité (protégé)
router.post('/', protect, upload.single('image'), create);

// 🔹 Mettre à jour une actualité (protégé)
router.put('/:id', protect,upload.single('image'), update);

// 🔹 Supprimer une actualité (protégé)
router.delete('/:id', protect, deleteNews);

module.exports = router;



// // routes/newsRoutes.js
// const express = require('express');
// const { protect } = require('../middleware/authMiddleware');
// const router = express.Router();

// router.post('/', protect, async (req, res) => {
//   try {
//     // Exemple de sauvegarde d'actualité
//     const news = {
//       titre: req.body.titre,
//       contenu: req.body.contenu,
//       auteur: req.user._id
//     };

//     // await News.create(news); // Si tu as un modèle News

//     res.json({ success: true, message: 'Actualité ajoutée', data: news });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Erreur serveur' });
//   }
// });

// module.exports = router;
