// controllers/settingsController.js
const Setting = require('../models/Setting');

// 🎨 Changer le thème
exports.updateTheme = async (req, res) => {
  try {
    const { theme } = req.body;
    let setting = await Setting.findOne();
    if (!setting) setting = new Setting({ theme });
    else setting.theme = theme;
    await setting.save();
    res.json({ message: "Thème mis à jour", theme: setting.theme });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
