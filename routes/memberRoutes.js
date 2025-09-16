const router = require('express').Router();
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const {
  getAll,
  getOne,           // ✅ Ajout de la fonction pour récupérer un membre
  createOrUpdate,
  delete: deleteMember
} = require('../controllers/memberController');

// 🔹 Récupérer tous les membres
router.get('/', getAll);

// 🔹 Récupérer un membre par ID
router.get('/:id',protect, getOne); // ✅ Route nécessaire pour le bouton "Modifier"

// 🔹 Ajouter ou modifier un membre
router.post('/', protect, upload.single('image'), createOrUpdate);
router.put('/:id', protect, upload.single('image'), createOrUpdate);

// 🔹 Supprimer un membre
router.delete('/:id', protect, deleteMember);

module.exports = router;