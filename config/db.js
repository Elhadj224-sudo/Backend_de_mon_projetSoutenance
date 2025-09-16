// require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connexion à MongoDB réussie');
  } catch (err) {
    console.error('❌ Échec de la connexion à MongoDB:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;