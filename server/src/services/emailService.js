const nodemailer = require('nodemailer');
const config = require('../config/env');

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  auth: {
    user: config.email.user,
    pass: config.email.password
  }
});

exports.sendVerificationEmail = async (email, token) => {
  const verificationUrl = `${config.cors.origin}/verify-email/${token}`;
  
  await transporter.sendMail({
    from: config.email.from,
    to: email,
    subject: 'Verify Your Email - EduAssist Tanzania',
    html: `
      <h1>Welcome to EduAssist Tanzania!</h1>
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verificationUrl}">Verify Email</a>
    `
  });
};

exports.sendSessionNotification = async (email, sessionDetails) => {
  await transporter.sendMail({
    from: config.email.from,
    to: email,
    subject: 'Session Booking Confirmation',
    html: `
      <h1>Session Confirmed</h1>
      <p>Your tutoring session has been confirmed.</p>
      <p><strong>Date:</strong> ${sessionDetails.date}</p>
      <p><strong>Time:</strong> ${sessionDetails.time}</p>
    `
  });
};
