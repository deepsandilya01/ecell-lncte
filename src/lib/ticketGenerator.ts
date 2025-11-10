import QRCode from 'qrcode';

export interface TicketData {
  ticketId: string;
  email: string;
  registrationDate: Date;
}

export const generateTicketQR = async (ticketId: string): Promise<string> => {
  try {
    const qrCodeDataURL = await QRCode.toDataURL(ticketId, {
      width: 200,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    return qrCodeDataURL;
  } catch (error) {
    console.error('Error generating QR code:', error);
    throw error;
  }
};

export const generateTicketHTML = async (ticketData: TicketData): Promise<string> => {
  const qrCodeDataURL = await generateTicketQR(ticketData.ticketId);
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>E-Summit '25 Ticket</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          margin: 0;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .ticket {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 2.5em;
          font-weight: bold;
        }
        .header p {
          margin: 10px 0 0 0;
          font-size: 1.2em;
          opacity: 0.9;
        }
        .content {
          padding: 40px;
          text-align: center;
        }
        .qr-section {
          margin: 30px 0;
        }
        .qr-code {
          border: 3px solid #667eea;
          border-radius: 15px;
          padding: 20px;
          display: inline-block;
          background: #f8f9ff;
        }
        .ticket-info {
          background: #f8f9ff;
          padding: 25px;
          border-radius: 15px;
          margin: 20px 0;
        }
        .ticket-id {
          font-family: 'Courier New', monospace;
          font-size: 1.3em;
          font-weight: bold;
          color: #667eea;
          margin: 10px 0;
        }
        .details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px 0;
          text-align: left;
        }
        .detail-item {
          background: white;
          padding: 15px;
          border-radius: 10px;
          border-left: 4px solid #667eea;
        }
        .detail-label {
          font-weight: bold;
          color: #333;
          font-size: 0.9em;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .detail-value {
          color: #666;
          margin-top: 5px;
        }
        .footer {
          background: #f0f0f0;
          padding: 20px;
          text-align: center;
          font-size: 0.9em;
          color: #666;
        }
        .important-note {
          background: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 10px;
          padding: 15px;
          margin: 20px 0;
          color: #856404;
        }
      </style>
    </head>
    <body>
      <div class="ticket">
        <div class="header">
          <h1>E-SUMMIT '25</h1>
          <p>Entrepreneurship Summit</p>
          <p>E-CELL LNCTE</p>
        </div>
        
        <div class="content">
          <h2>🎟️ Your Event Ticket</h2>
          
          <div class="ticket-info">
            <div class="ticket-id">Ticket ID: ${ticketData.ticketId}</div>
            <p>Registered Email: ${ticketData.email}</p>
          </div>
          
          <div class="qr-section">
            <p><strong>Present this QR code at the venue:</strong></p>
            <div class="qr-code">
              <img src="${qrCodeDataURL}" alt="Ticket QR Code" />
            </div>
          </div>
          
          <div class="details">
            <div class="detail-item">
              <div class="detail-label">Event Date</div>
              <div class="detail-value">Coming Soon</div>
            </div>
            <div class="detail-item">
              <div class="detail-label">Venue</div>
              <div class="detail-value">LNCTE Campus</div>
            </div>
            <div class="detail-item">
              <div class="detail-label">Registration Date</div>
              <div class="detail-value">${ticketData.registrationDate.toLocaleDateString()}</div>
            </div>
            <div class="detail-item">
              <div class="detail-label">Ticket Type</div>
              <div class="detail-value">General Admission</div>
            </div>
          </div>
          
          <div class="important-note">
            <strong>⚠️ Important:</strong> Please bring a valid ID along with this ticket. 
            The QR code will be scanned at the venue for entry verification.
          </div>
        </div>
        
        <div class="footer">
          <p>For any queries, contact us at ecell@lncte.org</p>
          <p>Follow us on social media for updates!</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Function to send email (you'll need to implement this with your preferred email service)
export const sendTicketEmail = async (ticketData: TicketData): Promise<boolean> => {
  try {
    const ticketHTML = await generateTicketHTML(ticketData);
    
    // Here you would integrate with your email service (SendGrid, Nodemailer, etc.)
    // For now, we'll just log the HTML and return true
    console.log('Ticket HTML generated for:', ticketData.email);
    console.log('You need to implement email sending with your preferred service');
    
    // Example with a hypothetical email service:
    // await emailService.send({
    //   to: ticketData.email,
    //   subject: 'Your E-Summit \'25 Ticket - E-CELL LNCTE',
    //   html: ticketHTML
    // });
    
    return true;
  } catch (error) {
    console.error('Error sending ticket email:', error);
    return false;
  }
};