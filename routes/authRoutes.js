// routes/authRoutes.js
// const router = require('express').Router();
// const { login } = require('../controllers/authController');
// router.post('/login', login);
// module.exports = router;

const router = require('express').Router();
const { login } = require('../controllers/authController');

router.post('/login', login);

// routes/authRoutes.js

// router.post('/logout', (req, res) => {
//     res.clearCookie('token'); // ou le nom de ton cookie
//     res.json({ message: 'Déconnexion réussie' });
//   });
  

router.post('/logout', (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
  });
  res.json({ message: 'Déconnexion réussie' });
});


module.exports = router;
