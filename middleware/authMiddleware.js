// // // middleware/authMiddleware.js
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const protect = async (req, res, next) => {
//   let token = req.headers.authorization?.split(' ')[1];

//   if (!token) {
//     return res.status(401).json({ success: false, message: 'Accès refusé, token manquant' });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(decoded.id);
//     next();
//   } catch (err) {
//     res.status(401).json({ success: false, message: 'Token invalide' });
//   }
// };

// module.exports = { protect };

// middleware/authMiddleware.js
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const protect = async (req, res, next) => {
//   let token;

//   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//     token = req.headers.authorization.split(' ')[1];
//   }

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: 'Accès refusé, token manquant'
//     });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(decoded.id).select('-password');

//     if (!req.user) {
//       return res.status(401).json({
//         success: false,
//         message: 'Utilisateur non trouvé'
//       });
//     }

//     next();
//   } catch (err) {
//     console.error('❌ Erreur de vérification du token :', err.message);
//     return res.status(401).json({
//       success: false,
//       message: 'Token invalide ou expiré'
//     });
//   }
// };

// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// exports.protect = async (req, res, next) => {
//   let token;

//   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//     token = req.headers.authorization.split(' ')[1];
//   } else {
//     // 🚨 Mode dev : token automatique si pas envoyé
//     if (process.env.NODE_ENV === 'development') {
//       req.user = { id: '123456', name: 'Dev User' }; 
//       return next();
//     }
//     return res.status(401).json({ success: false, message: 'Accès refusé, token manquant' });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(decoded.id).select('-password');
//     next();
//   } catch (error) {
//     return res.status(401).json({ success: false, message: 'Token invalide ou expiré' });
//   }
// };


// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const protect = async (req, res, next) => {
//   let token;

//   // Vérifie si un token est présent dans l'en-tête
//   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//     token = req.headers.authorization.split(' ')[1];
//   }

//   // 🚨 Mode développement : bypass si pas de token
//   if (!token && process.env.NODE_ENV === 'development') {
//     console.warn('⚠️ Aucun token fourni — utilisation d\'un utilisateur fictif en DEV');
//     req.user = { id: 'dev123', name: 'Utilisateur Dev' }; 
//     return next();
//   }

//   // Si pas de token et pas en DEV => erreur
//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: 'Accès refusé, token manquant'
//     });
//   }

//   try {
//     // Vérifie et décode le token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Attache l’utilisateur à la requête
//     req.user = await User.findById(decoded.id).select('-password');

//     if (!req.user) {
//       return res.status(401).json({
//         success: false,
//         message: 'Utilisateur non trouvé'
//       });
//     }

//     next();
//   } catch (err) {
//     console.error('❌ Erreur de vérification du token :', err.message);
//     return res.status(401).json({
//       success: false,
//       message: 'Token invalide ou expiré'
//     });
//   }
// };

// module.exports = { protect };

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Accès refusé, token manquant'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error('❌ Erreur de vérification du token :', err.message);
    return res.status(401).json({
      success: false,
      message: 'Token invalide ou expiré'
    });
  }
};

module.exports = { protect };
