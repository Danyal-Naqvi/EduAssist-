exports.verificationEmailTemplate = (token) => `
  <!DOCTYPE html>
  <html>
  <head>
    <style>
      body { font-family: Arial, sans-serif; }
      .container { max-width: 600px; margin: 0 auto; padding: 20px; }
      .button { background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>Welcome to EduAssist Tanzania!</h1>
      <p>Please verify your email by clicking the button below:</p>
      <a href="${process.env.CLIENT_URL}/verify-email/${token}" class="button">Verify Email</a>
    </div>
  </body>
  </html>
`;

exports.sessionConfirmationTemplate = (session) => `
  <!DOCTYPE html>
  <html>
  <body>
    <h1>Session Confirmed</h1>
    <p>Your tutoring session has been confirmed.</p>
    <p><strong>Date:</strong> ${session.date}</p>
    <p><strong>Time:</strong> ${session.time}</p>
    <p><strong>Duration:</strong> ${session.duration} minutes</p>
  </body>
  </html>
`;
