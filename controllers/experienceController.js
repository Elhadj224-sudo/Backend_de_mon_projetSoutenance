const Experience = require('../models/Experience');

// POST create
exports.create = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const newExp = new Experience({ title, description, image });
    await newExp.save();

    const io = req.app.get('io'); // 🔹 Récupérer l'instance Socket.IO
    io.emit('experiencesUpdated', { action: 'add', experience: newExp }); // 🔹 Émettre l'événement

    res.status(201).json({ success: true, data: newExp });
  } catch (err) {
    console.error("Erreur create :", err);
    next(err);
  }
};

// GET all
exports.getAll = async (req, res) => {
  try {
    const experiences = await Experience.find().sort({ createdAt: -1 });
    res.json(experiences);
  } catch (err) {
    console.error("Erreur dans getAll :", err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// GET one
exports.getOne = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: "Expérience non trouvée" });
    }
    res.json(experience);
  } catch (err) {
    console.error("Erreur getOne :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// PUT update
exports.update = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const updateData = { title, description };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Experience.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Expérience non trouvée' });
    }

    const io = req.app.get('io');
    io.emit('experiencesUpdated', { action: 'update', experience: updated });

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE
exports.delete = async (req, res, next) => {
  try {
    const deleted = await Experience.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Expérience non trouvée' });
    }

    const io = req.app.get('io');
    io.emit('experiencesUpdated', { action: 'delete', experienceId: req.params.id });

    res.json({ success: true, message: 'Expérience supprimée.' });
  } catch (err) {
    next(err);
  }
};
