

// // controllers/authController.js
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');

// exports.login = async (req, res) => {
//   const { password } = req.body;

//   let user = await User.findOne();
//   if (!user) {
//     user = new User({ password: process.env.ADMIN_PASSWORD });
//     await user.save();
//     console.log('🔐 Admin créé avec mot de passe:', process.env.ADMIN_PASSWORD);
//   }

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (isMatch) {
//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
//     res.json({ success: true, token });
//   } else {
//     res.status(401).json({ success: false, message: 'Mot de passe incorrect' });
//   }
// };

// const User = require('../models/User');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const logger = require('../utils/logger');

// exports.login = async (req, res) => {
//   const { password } = req.body;

//   try {
//     let user = await User.findOne();
//     if (!user) {
//       user = new User({ password: process.env.ADMIN_PASSWORD });
//       await user.save();
//       logger.info('🔐 Premier admin créé automatiquement');
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (isMatch) {
//       const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
//       logger.info('🟢 Admin connecté avec succès');
//       res.json({ success: true, token });
//     } else {
//       logger.warn('🔴 Échec de connexion admin : mot de passe incorrect');
//       res.status(401).json({ success: false, message: 'Mot de passe incorrect' });
//     }
//   } catch (err) {
//     logger.error('❌ Erreur lors du login admin', { error: err.message });
//     res.status(500).json({ success: false, message: 'Erreur serveur' });
//   }

//   const token = jwt.sign(
//       { password: user.password},
//       process.env.JWT_SECRET,
//       { expiresIn: '24h' }
//     );

//     // 🔹 Stocker le token dans un cookie HTTPOnly
//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: false,
//       sameSite: "strict",
//       maxAge: 24 * 60 * 60 * 1000
//     });

//     res.json({
//       user: { id: user._id, password:user.password }
//     });
//   // } catch (err) {
//   //   res.status(500).json({ message: 'Erreur serveur', error: err.message });
//   // }
// }
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const logger = require('../utils/logger');
// const dotenv = require('dotenv');
// dotenv.config(); // Charger les variables d'environnement

// // Fonction de login
// exports.login = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     // Cherche l'utilisateur par email dans la base de données
//     let user = await User.findOne({ email });

//     // Si l'utilisateur n'existe pas, vérifier si c'est la première connexion
//     if (!user) {
//       // Vérification de la première connexion avec l'email et mot de passe admin définis dans le .env
//       if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
//         // Générer un token JWT pour l'administrateur
//         const token = jwt.sign({ id: 'admin' }, process.env.JWT_SECRET, { expiresIn: '30d' });

//         // Envoi du token dans un cookie sécurisé
//         res.cookie('token', token, {
//           httpOnly: true,
//           secure: process.env.NODE_ENV === 'production',
//           sameSite: 'Strict',
//           maxAge: 30 * 24 * 60 * 60 * 1000, // 30 jours
//         });

//         // Réponse JSON avec token et message d'admin
//         return res.json({
//           success: true,
//           token,
//           user: { id: 'admin', email: process.env.ADMIN_EMAIL, username: 'Admin' },
//           message: 'Première connexion réussie en tant qu\'administrateur',
//         });
//       } else {
//         // Si les identifiants ne correspondent pas à l'admin, on retourne une erreur
//         return res.status(401).json({ success: false, message: 'Utilisateur non trouvé' });
//       }
//     }

//     // Si l'utilisateur existe déjà dans la base de données, on vérifie son mot de passe
//     const isMatch = await user.comparePassword(password);

//     if (!isMatch) {
//       logger.warn('🔴 Échec de connexion : mot de passe incorrect');
//       return res.status(401).json({ success: false, message: 'Mot de passe incorrect' });
//     }

//     // Génération du token JWT pour l'utilisateur
//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

//     // Envoi du token dans un cookie sécurisé
//     res.cookie('token', token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: 'Strict',
//       maxAge: 30 * 24 * 60 * 60 * 1000, // 30 jours
//     });

//     logger.info('🟢 Connexion réussie pour l\'utilisateur : ' + user.email);

//     // Réponse JSON avec token et informations de l'utilisateur
//     return res.json({
//       success: true,
//       token,
//       user: { id: user._id, email: user.email, username: user.username },
//       message: 'Connexion réussie',
//     });

//   } catch (err) {
//     logger.error('❌ Erreur lors du login', { error: err.message });
//     res.status(500).json({ success: false, message: 'Erreur serveur' });
//   }
// };


const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const logger = require('../utils/logger');
const dotenv = require('dotenv');
dotenv.config(); // Charger les variables d'environnement

// Fonction pour générer le token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Fonction de login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Cherche l'utilisateur par email dans la base de données
    let user = await User.findOne({ email });

    if (!user) {
      if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, salt);
    
        user = new User({
          email: process.env.ADMIN_EMAIL,
          password: hashedPassword,
          username: 'Admin',
          role: 'admin',
        });
    
        await user.save();
    
        const token = generateToken(user._id);
    
        res.cookie("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          maxAge: 24 * 60 * 60 * 1000,
        });
        
        // res.cookie("token", token, {
        //   httpOnly: true,
        //   sameSite: "Lax", // ou "none" si frontend ≠ backend
        //   secure: true ,  // true si HTTPS
        //   maxAge: 7 * 24 * 60 * 60 * 1000,
        // });
        

        return res.json({
          success: true,
          token,
          user: { id: user._id, email: user.email, username: user.username },
          message: 'Première connexion réussie en tant qu\'administrateur',
        });
      } else {
        // ✅ Ce else doit être dans le if (!user)
        return res.status(401).json({ success: false, message: 'Utilisateur non trouvé' });
      }
    }
    

    // Si l'utilisateur existe déjà dans la base de données, on vérifie son mot de passe
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      logger.warn('🔴 Échec de connexion : mot de passe incorrect');
      return res.status(401).json({ success: false, message: 'Mot de passe incorrect' });
    }

    // Génération du token JWT pour l'utilisateur
    const token = generateToken(user._id);

    // Envoi du token dans un cookie sécurisé
    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // ← ✅ En développement (HTTP)
      sameSite: 'Lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    
    

    logger.info('🟢 Connexion réussie pour l\'administrateur : ' + user.email);

    // Réponse JSON avec token et informations de l'utilisateur
    return res.json({
      success: true,
      token,
      user: { id: user._id, email: user.email, username: user.username },
      message: 'Connexion réussie',
    });

  } catch (err) {
    logger.error('❌ Erreur lors du login', { error: err.message });
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
};


