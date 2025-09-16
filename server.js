// // // Gestion globale des erreurs non gérées
// // process.on('unhandledRejection', (reason, promise) => {
// //   console.error('❌ Rejection non gérée :', reason);
// //   if (reason && reason.stack) {
// //     console.error('Stack:', reason.stack);
// //   }
// //   process.exit(1);
// // });

// // server.js

// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv')
// const connectDB = require('./config/db');

// dotenv.config({path: './.env'});
// connectDB();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/news', require('./routes/newsRoutes'));
// app.use('/api/members', require('./routes/memberRoutes'));

// // Gestion des routes inexistantes
// app.use('*', (req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route non trouvée : ${req.method} ${req.url}`
//   });
// });

// // Gestion globale des erreurs
// app.use(require('./utils/errorHandler'));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`🟢 Serveur démarré sur http://localhost:${PORT}`);
// });

// server.js

// const mongoose = require('mongoose')
// const express = require('express');
// // const cors = require('cors');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');

// // Charger les variables d'environnement depuis .env à la racine

// // Connexion à la base

// const app = express();
// dotenv.config({ path: './config/.env' });
// connectDB();

// // Middleware
// // app.use(cors());
// app.use(express.json());

// // Routes
// // app.use('/api/auth', authRoutes);
// // app.use('/api/members', memberRoutes);
// // app.use('/api/news', newsRoutes);

// // // Route de base
// // app.get('/', (req, res) => {
// //   res.json({ message: 'API APUDEP en fonctionnement 🚀' });
// // });

// // const PORT = process.env.PORT || 3000;
// app.listen(process.env.PORT, () => {
//   console.log(`🚀 Serveur en cours sur le port ${process.env.PORT}`);
// });


const mongoose = require('mongoose');
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path')



dotenv.config({ path: './config/.env' });
const app = express();
app.use(cors({
  origin: 'http://127.0.0.1:5501',
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"]
}));


// Charger les variables d'environnement
app.use(cookieParser());

// Connexion à la base
connectDB();

//Import des routes
const authRoutes = require('./routes/authRoutes');
const memberRoutes = require('./routes/memberRoutes');
const newsRoutes = require('./routes/newsRoutes');
const contactRoutes = require('./routes/contactRoutes'); 
const experienceRoutes = require('./routes/experienceRoutes');
const partnerRoutes = require('./routes/partnerRoutes');
const adminRoutes = require("./routes/adminRoutes");
const donsRoutes = require('./routes/dons');

// const settingsRoutes = require('./routes/settingRoutes');
// const statsRoutes = require('./routes/statRoutes');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 

app.use('/asset', express.static(path.join(__dirname, 'asset')));
// Rendre le dossier uploads accessible en statique
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));



// Routes
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/experiences', experienceRoutes);  // ✅ ajout
app.use('/api/partners', partnerRoutes);        // ✅ ajout

// app.use("/api/settings", settingsRoutes);
// app.use("/api/stats", statsRoutes);

app.use("/api/admins", adminRoutes);
app.use('/api/dons', donsRoutes);

// Route de base
app.get('/', (req, res) => {
  res.json({ message: 'API APUDEP en fonctionnement 🚀' });
});


// Créer un serveur HTTP natif à partir d’express
const server = http.createServer(app);


// Initialiser Socket.IO avec le serveur HTTP
const io = new Server(server, {
  cors: {
    origin: '*',  // à ajuster selon ton frontend
    methods: ['GET', 'POST'],
  },
});

// Événement connexion socket
io.on('connection', (socket) => {
  console.log('Nouvel utilisateur connecté :', socket.id);
  socket.on('disconnect', () => {
    console.log('Utilisateur déconnecté :', socket.id);
  });
});

// Exposer io via app pour y accéder dans les controllers
app.set('io', io);



// Démarrage du serveur
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Serveur en cours sur le port ${PORT}`);
});