// controllers/statsController.js
const User = require('../models/User');
const Member = require('../models/Member');
const News = require('../models/News');
const Contact = require('../models/Contact');

exports.getStats = async (req, res) => {
  try {
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalMembers = await Member.countDocuments();
    const totalNews = await News.countDocuments();
    const totalMessages = await Contact.countDocuments();

    res.json({
      users: totalUsers,
      admins: totalAdmins,
      members: totalMembers,
      news: totalNews,
      messages: totalMessages
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
