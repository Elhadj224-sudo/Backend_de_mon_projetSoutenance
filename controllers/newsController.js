// // // controllers/newsController.js
// // const News = require('../models/News');

// // exports.getAll = async (req, res) => {
// //   try {
// //     const news = await News.find();
// //     res.json(news);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };

// // exports.createOrUpdate = async (req, res) => {
// //   try {
// //     const { id, title, content } = req.body;

// //     if (id) {
// //       const news = await News.findByIdAndUpdate(id, { title, content }, { new: true });
// //       return res.json(news);
// //     }

// //     const newNews = new News({ title, content });
// //     await newNews.save();
// //     res.status(201).json(newNews);
// //   } catch (err) {
// //     res.status(400).json({ message: err.message });
// //   }
// // };

// // exports.delete = async (req, res) => {
// //   try {
// //     await News.findByIdAndDelete(req.params.id);
// //     res.json({ success: true });
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };

// // controllers/newsController.js
// const News = require('../models/News');

// // Validation simple
// const validateNews = (title, content) => {
//   const errors = [];
//   if (!title || title.trim().length < 5) {
//     errors.push('Le titre doit faire au moins 5 caractères');
//   }
//   if (!content || content.trim().length < 10) {
//     errors.push('Le contenu doit faire au moins 10 caractères');
//   }
//   return errors;
// };

// exports.getAll = async (req, res, next) => {
//   try {
//     const news = await News.find().sort({ createdAt: -1 });
//     res.json(news);
//   } catch (err) {
//     next(err);
//   }
// };

// exports.createOrUpdate = async (req, res, next) => {
//   try {
//     const { id, title, content } = req.body;

//     // Validation
//     const errors = validateNews(title, content);
//     if (errors.length > 0) {
//       const error = new Error('Données invalides');
//       error.statusCode = 400;
//       error.details = errors;
//       return next(error);
//     }

//     if (id) {
//       const news = await News.findByIdAndUpdate(id, { title, content }, { new: true, runValidators: true });
//       if (!news) {
//         const error = new Error('Actualité non trouvée');
//         error.statusCode = 404;
//         return next(error);
//       }
//       return res.json(news);
//     }

//     const newNews = new News({ title, content });
//     await newNews.save();
//     res.status(201).json(newNews);
//   } catch (err) {
//     next(err);
//   }
// };

// exports.delete = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const news = await News.findByIdAndDelete(id);
//     if (!news) {
//       const error = new Error('Actualité non trouvée');
//       error.statusCode = 404;
//       return next(error);
//     }
//     res.json({ success: true });
//   } catch (err) {
//     next(err);
//   }
// };

// const News = require('../models/News');
// const logger = require('../utils/logger'); // 🔹 Importez le logger

// // Validation simple
// const validateNews = (title, content) => {
//   const errors = [];
//   if (!title || title.trim().length < 5) {
//     errors.push('Le titre doit faire au moins 5 caractères');
//   }
//   if (!content || content.trim().length < 10) {
//     errors.push('Le contenu doit faire au moins 10 caractères');
//   }
//   return errors;
// };

// // 🔹 Lister les actualités
// exports.getAll = async (req, res, next) => {
//   try {
//     const news = await News.find().sort({ createdAt: -1 });
//     logger.info('✅ Actualités récupérées avec succès');
//     res.json(news);
//   } catch (err) {
//     logger.error('❌ Échec de récupération des actualités', { error: err.message });
//     next(err);
//   }
// };

// // 🔹 Ajouter ou modifier une actualité
// exports.createOrUpdate = async (req, res, next) => {
//   try {
//     const { id, title, content } = req.body;

//     const errors = validateNews(title, content);
//     if (errors.length > 0) {
//       const error = new Error('Données invalides');
//       error.statusCode = 400;
//       error.details = errors;
//       logger.warn(`⚠️ Validation échouée pour l'actualité : ${errors.join(', ')}`);
//       return next(error);
//     }

//     if (id) {
//       const news = await News.findByIdAndUpdate(id, { title, content }, { new: true, runValidators: true });
//       if (!news) {
//         const error = new Error('Actualité non trouvée');
//         error.statusCode = 404;
//         logger.warn(`⚠️ Tentative de modification d'une actualité inexistante (ID: ${id})`);
//         return next(error);
//       }
//       logger.info(`✅ Actualité mise à jour : ID=${news._id}, Titre="${news.title}"`);
//       return res.json(news);
//     }

//     const newNews = new News({ title, content });
//     await newNews.save();
//     logger.info(`✅ Nouvelle actualité créée : ID=${newNews._id}, Titre="${newNews.title}"`);
//     res.status(201).json(newNews);
//   } catch (err) {
//     logger.error('❌ Erreur serveur lors de la création/modification d\'actualité', { error: err.message });
//     next(err);
//   }
// };

// // 🔹 Supprimer une actualité
// exports.delete = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const news = await News.findByIdAndDelete(id);
//     if (!news) {
//       const error = new Error('Actualité non trouvée');
//       error.statusCode = 404;
//       logger.warn(`⚠️ Tentative de suppression d'une actualité inexistante (ID: ${id})`);
//       return next(error);
//     }
//     logger.info(`🗑️ Actualité supprimée : ID=${id}, Titre="${news.title}"`);
//     res.json({ success: true });
//   } catch (err) {
//     logger.error('❌ Erreur serveur lors de la suppression d\'actualité', { error: err.message });
//     next(err);
//   }
// };

const News = require('../models/News');
const logger = require('../utils/logger');
const fs = require('fs');

const path = require('path')

// 🔹 Validation simple
const validateNews = (title, content) => {
  const errors = [];
  if (!title || title.trim().length < 5) {
    errors.push('Le titre doit faire au moins 5 caractères');
  }
  if (!content || content.trim().length < 5) {
    errors.push('Le contenu doit faire au moins 5 caractères');
  }
  return errors;
};

// 🔹 Lister les actualités
exports.getAll = async (req, res, next) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    logger.info('✅ Actualités récupérées avec succès');
    res.json(news);
  } catch (err) {
    logger.error('❌ Échec de récupération des actualités', { error: err.message });
    next(err);
  }
};

// 🔹 Créer une actualité
exports.create = async (req, res, next) => {
  try {
    console.log("📥 Reçu dans req.body :", req.body);
    console.log("🖼️ Fichier uploadé :", req.file);

    const { title, content } = req.body;

    const errors = validateNews(title, content);
    if (errors.length > 0) {
      const error = new Error('Données invalides');
      error.statusCode = 400;
      error.details = errors;
      logger.warn(`⚠️ Validation échouée lors de la création : ${errors.join(', ')}`);
      return next(error);
    }

    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const newNews = new News({ title, content, image });
    await newNews.save();

    const io = req.app.get('io');
    if (io) {
      io.emit('nouvelleActualite', newNews);
      logger.info(`🔔 Événement Socket.IO 'nouvelleActualite' émis (ID=${newNews._id})`);
    }

    logger.info(`✅ Nouvelle actualité créée : ID=${newNews._id}, Titre="${newNews.title}"`);
    res.status(201).json(newNews);
  } catch (err) {
    logger.error('❌ Erreur serveur lors de la création d\'actualité', { error: err.message });
    next(err);
  }
};


exports.update = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;

    const errors = validateNews(title, content);
    if (errors.length > 0) {
      const error = new Error('Données invalides');
      error.statusCode = 400;
      error.details = errors;
      logger.warn(`⚠️ Validation échouée lors de la mise à jour : ${errors.join(', ')}`);
      return next(error);
    }

    const news = await News.findById(id);
    if (!news) {
      const error = new Error('Actualité non trouvée');
      error.statusCode = 404;
      logger.warn(`⚠️ Tentative de modification d'une actualité inexistante (ID: ${id})`);
      return next(error);
    }

    // ✅ Mise à jour des champs texte
    news.title = title;
    news.content = content;



    
    // ✅ Si une nouvelle image est uploadée
    if (req.file) {
      // Supprimer l'ancienne image si elle existe
      if (news.image) {
        const oldImagePath = path.join(__dirname, '..', 'uploads', path.basename(news.image));
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
          logger.info(`🗑️ Ancienne image supprimée : ${oldImagePath}`);
        }
      }

      // Ajouter la nouvelle image
      news.image = `/uploads/${req.file.filename}`;
      logger.info(`🖼️ Nouvelle image ajoutée : ${news.image}`);
    }

    // ✅ Enregistrement final
    const updatedNews = await news.save();

    logger.info(`✅ Actualité mise à jour : ID=${updatedNews._id}, Titre="${updatedNews.title}"`);
    res.json(updatedNews);
  } catch (err) {
    logger.error('❌ Erreur serveur lors de la mise à jour d\'actualité', { error: err.message });
    next(err);
  }
};


// 🔹 Supprimer une actualité
exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    const news = await News.findByIdAndDelete(id);
    if (!news) {
      const error = new Error('Actualité non trouvée');
      error.statusCode = 404;
      logger.warn(`⚠️ Tentative de suppression d'une actualité inexistante (ID: ${id})`);
      return next(error);
    }

    // Après la suppression réussie
   const io = req.app.get('io');
   if (io) {
  io.emit('newsDeleted', id); // 🔔 Envoie l'ID supprimé à tous les clients
}


    logger.info(`🗑️ Actualité supprimée : ID=${id}, Titre="${news.title}"`);
    res.json({ success: true, deleted: news });
  } catch (err) {
    logger.error('❌ Erreur serveur lors de la suppression d\'actualité', { error: err.message });
    next(err);
  }
};

// 🔹 Récupérer une actualité par ID
exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const news = await News.findById(id);

    if (!news) {
      const error = new Error('Actualité non trouvée');
      error.statusCode = 404;
      logger.warn(`⚠️ Actualité non trouvée (ID: ${id})`);
      return next(error);
    }

    res.json(news);
  } catch (err) {
    logger.error(`❌ Erreur serveur lors de la récupération de l'actualité (ID: ${req.params.id})`, { error: err.message });
    next(err);
  }
};

