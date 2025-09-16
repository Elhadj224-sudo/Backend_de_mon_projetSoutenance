const Member = require('../models/Member');
const logger = require('../utils/logger');

// 🔹 Récupérer tous les membres
exports.getAll = async (req, res) => {
  try {
    const members = await Member.find();
    res.status(200).json(members);
  } catch (error) {
    logger.error('❌ Erreur lors de la récupération des membres', { error: error.message });
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// 🔹 Récupérer un membre par ID
exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;
    const member = await Member.findById(id);
    if (!member) {
      const error = new Error("Membre non trouvé");
      error.statusCode = 404;
      return next(error);
    }
    res.json(member);
  } catch (err) {
    console.error("Erreur serveur :", err.message);
    next(err);
  }
};

// 🔹 Ajouter ou modifier un membre
exports.createOrUpdate = async (req, res, next) => {
  try {
    const { id, org, name, role, bio } = req.body;
    const img = req.file ? `/uploads/${req.file.filename}` : undefined;
    const io = req.app.get('io'); // 🔹 Récupérer l'instance Socket.IO

    // Validation des champs texte
    if (!name || !role || !bio) {
      const error = new Error('Nom, rôle et bio sont obligatoires');
      error.statusCode = 400;
      logger.warn(`⚠️ Validation échouée : ${error.message}`);
      return next(error);
    }

    // Mise à jour
    if (id) {
      const updateData = { org, name, role, bio };
      if (img) updateData.img = img;

      const member = await Member.findByIdAndUpdate(id, updateData, { new: true });
      if (!member) {
        const error = new Error('Membre non trouvé');
        error.statusCode = 404;
        logger.warn(`⚠️ Mise à jour échouée : ${error.message}`);
        return next(error);
      }

      logger.info(`✅ Membre mis à jour : ${name} (${role})`);

      // 🔹 Émettre l'événement Socket.IO pour index
      io.emit('membersUpdated', { action: 'update', member });

      return res.json(member);
    }

    // Création
    const newMember = new Member({ org, name, role, bio, img });
    await newMember.save();
    logger.info(`✅ Nouveau membre ajouté : ${name} (ID=${newMember._id})`);

    // 🔹 Émettre l'événement Socket.IO pour index
    io.emit('membersUpdated', { action: 'add', member: newMember });

    res.status(201).json(newMember);
  } catch (err) {
    logger.error('❌ Échec d\'ajout/modification membre', { error: err.message });
    next(err);
  }
};

// 🔹 Supprimer un membre
exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    const io = req.app.get('io'); // 🔹 Récupérer l'instance Socket.IO

    const member = await Member.findByIdAndDelete(id);
    if (!member) {
      const error = new Error('Membre non trouvé');
      error.statusCode = 404;
      logger.warn(`⚠️ Suppression échouée : ${error.message}`);
      return next(error);
    }

    logger.info(`🗑️ Membre supprimé : ID=${member._id}, Nom=${member.name}`);

    // 🔹 Émettre l'événement Socket.IO pour index
    io.emit('membersUpdated', { action: 'delete', memberId: id });

    res.json({ success: true });
  } catch (err) {
    logger.error('❌ Erreur serveur lors de la suppression du membre', { error: err.message });
    next(err);
  }
};
