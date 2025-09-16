const Partner = require('../models/Partner');

// GET all
exports.getAll = async (req, res) => {
  try {
    const partners = await Partner.find().sort({ createdAt: -1 });
    res.json(partners);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors du chargement des partenaires.' });
  }
};

// ✅ GET one by ID
exports.getOne = async (req, res) => {
  try {
    const partner = await Partner.findById(req.params.id);
    if (!partner) {
      return res.status(404).json({ error: 'Partenaire non trouvé' });
    }
    res.json(partner);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
};

// POST create
exports.create = async (req, res) => {
  try {
    const { name } = req.body;
    const logo = req.file ? `/uploads/${req.file.filename}` : null;

    const newPartner = new Partner({ name, logo });
    await newPartner.save();
    res.status(201).json(newPartner);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la création du partenaire.' });
  }
};

// PUT update
exports.update = async (req, res) => {
  try {
    const { name } = req.body;
    const updateData = { name };

    if (req.file) {
      updateData.logo = `/uploads/${req.file.filename}`;
    }

    const updated = await Partner.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la mise à jour.' });
  }
};

// DELETE
exports.delete = async (req, res) => {
  try {
    await Partner.findByIdAndDelete(req.params.id);
    res.json({ message: 'Partenaire supprimé.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de la suppression.' });
  }
};
