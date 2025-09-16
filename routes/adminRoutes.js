const express = require("express");
const router = express.Router();
const Admin = require("../models/User"); // ou ton modèle Admin
const bcrypt = require("bcryptjs");

// =====================
// Ajouter un administrateur
// =====================
router.post("/", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Tous les champs sont requis" });
    }

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ success: false, message: "Cet email est déjà utilisé" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      name,
      email,
      password: hashedPassword,
      role: "admin" // champ role pour différencier les admins
    });

    await newAdmin.save();

    res.status(201).json({ success: true, message: "Administrateur ajouté avec succès", admin: newAdmin });
  } catch (err) {
    console.error("Erreur ajout admin:", err);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

// =====================
// Supprimer un administrateur par email
// =====================
router.delete("/:email", async (req, res) => {
  try {
    const email = req.params.email;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email requis" });
    }

    const admin = await Admin.findOneAndDelete({ email, role: "admin" });

    if (!admin) {
      return res.status(404).json({ success: false, message: "Administrateur non trouvé" });
    }

    res.json({ success: true, message: "Administrateur supprimé avec succès", admin });
  } catch (err) {
    console.error("Erreur suppression admin:", err);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

// =====================
// Changer le mot de passe d’un administrateur
// =====================
router.put("/change-password", async (req, res) => {
  try {
    const { email, oldPassword, newPassword } = req.body;

    if (!email || !oldPassword || !newPassword) {
      return res.status(400).json({ success: false, message: "Tous les champs sont requis" });
    }

    const admin = await Admin.findOne({ email, role: "admin" });
    if (!admin) {
      return res.status(404).json({ success: false, message: "Administrateur non trouvé" });
    }

    const isMatch = await bcrypt.compare(oldPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Ancien mot de passe incorrect" });
    }

    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();

    res.json({ success: true, message: "Mot de passe modifié avec succès" });
  } catch (err) {
    console.error("Erreur changement mot de passe:", err);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

module.exports = router;
