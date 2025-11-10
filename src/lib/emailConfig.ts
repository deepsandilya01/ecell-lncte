// Email service configuration
// Replace with your actual email service credentials

export const emailConfig = {
  // For SendGrid
  sendgrid: {
    apiKey: process.env.VITE_SENDGRID_API_KEY || '',
    fromEmail: 'noreply@ecell-lncte.org',
    fromName: 'E-CELL LNCTE'
  },
  
  // For Nodemailer (SMTP)
  smtp: {
    host: process.env.VITE_SMTP_HOST || '',
    port: parseInt(process.env.VITE_SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.VITE_SMTP_USER || '',
      pass: process.env.VITE_SMTP_PASS || ''
    }
  },
  
  // Email templates
  templates: {
    ticketSubject: "🎟️ Your E-Summit '25 Ticket - E-CELL LNCTE",
    ticketTemplate: 'ticket-confirmation'
  }
};

// Environment variables you need to set:
// VITE_SENDGRID_API_KEY=your_sendgrid_api_key
// VITE_SMTP_HOST=your_smtp_host
// VITE_SMTP_PORT=587
// VITE_SMTP_USER=your_email@domain.com
// VITE_SMTP_PASS=your_email_password