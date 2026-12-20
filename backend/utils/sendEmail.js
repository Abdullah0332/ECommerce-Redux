const nodemailer = require('nodemailer');

const sendEmail = async options => {
  
      let transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
              user: process.env.SMTP_EMAIL,
              pass: process.env.SMTP_PASSWORD
          }
      });

      const message = {
          to: options.email,
          from: 'Shop IT - noreply@shopit.com',
          subject: options.subject,
          text: options.message,
      }

      await transporter.sendMail(message)

  }

module.exports = sendEmail;