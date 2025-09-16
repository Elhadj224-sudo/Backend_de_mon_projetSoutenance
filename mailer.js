// require('dotenv').config({ path: './config/.env' });
// const nodemailer = require('nodemailer');
// const path = require('path');

// async function sendEmail({ nom, email, message, fichier, originalname }) {
//   const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const mailOptions = {
//     from: process.env.EMAIL_USER,
//     to: process.env.EMAIL_USER,
//     subject: '📩 Nouveau message reçu',
//     text: `
// Nom : ${nom}
// Email : ${email}
// Message : ${message}
//     `,
//   };

//   // Si un fichier est présent, on ajoute l'attachement
//   if (fichier) {
//     mailOptions.attachments = [
//       {
//         filename: originalname || fichier, // ici originalname est bien défini
//         path: path.join(__dirname, 'uploads', fichier),
//       },
//     ];
//   }

//   await transporter.sendMail(mailOptions);
// }

// module.exports = sendEmail;
require('dotenv').config({ path: './config/.env' });
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');

async function sendEmail({ nom, email, telephone, message, fichier, originalname }) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"${nom}" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `📩 Nouveau message de ${nom}`,
    text: `
Nom : ${nom}
Email : ${email}
Téléphone : ${telephone || 'Non fourni'}

Message :
${message}
    `,
    attachments: []
  };

  if (fichier) {
    // Résolution du chemin absolu - plus fiable que ../uploads
    const filePath = path.resolve(process.cwd(), 'uploads', fichier);

    if (fs.existsSync(filePath)) {
      mailOptions.attachments.push({
        filename: originalname || fichier,
        path: filePath,
      });
    } else {
      console.error(`❌ Fichier introuvable pour l'envoi de mail : ${filePath}`);
      throw new Error("Pièce jointe introuvable lors de l'envoi de l'e-mail");
    }
  }

  await transporter.sendMail(mailOptions);
}

module.exports = sendEmail;
