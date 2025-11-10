# E-Summit '25 Ticket System Setup Guide

## Overview
This ticket system provides a complete end-to-end solution for E-Summit '25 event registration, including:
- Ticket registration with email verification
- Payment QR code integration
- Unique QR code generation for each ticket
- Email ticket delivery
- QR code scanner for event entry verification
- Admin dashboard for managing registrations

## Features Implemented

### 1. Ticket Registration Flow
- **Step 1**: Email registration with duplicate check
- **Step 2**: Payment via QR code with screenshot upload
- **Step 3**: Confirmation with Google Form integration

### 2. Navigation Updates
- Added "Tickets" tab with highlighting animation
- Popup alert on homepage visit (shows once per day)

### 3. QR Code System
- Unique QR codes generated for each ticket
- QR scanner for event verification
- Prevents duplicate entries

### 4. Admin Features
- Dashboard with registration statistics
- Search and filter capabilities
- Export data to CSV
- Real-time verification status

## Setup Instructions

### 1. Firebase Configuration
Update `src/lib/firebase.ts` with your Firebase project credentials:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 2. Firestore Database Setup
Create a Firestore collection called `registrations` with the following structure:
```
registrations/
├── email (string)
├── ticketId (string)
├── paymentScreenshot (string)
├── registrationDate (timestamp)
├── verified (boolean)
├── verificationTime (timestamp, optional)
└── qrCodeData (string)
```

### 3. Payment QR Code Configuration
Update the payment QR code in `src/pages/TicketRegistration.tsx`:

```typescript
const paymentQRData = "upi://pay?pa=YOUR-UPI-ID@paytm&pn=E-CELL LNCTE&am=500&cu=INR&tn=E-Summit 25 Registration";
```

Replace `YOUR-UPI-ID` with your actual UPI ID.

### 4. Google Form Integration
Update the Google Form URL in `src/pages/TicketRegistration.tsx`:

```typescript
const openGoogleForm = () => {
  window.open('https://forms.google.com/YOUR-ACTUAL-FORM-URL', '_blank');
};
```

### 5. Email Service Setup (Optional)
To enable automatic email sending, integrate with an email service:

#### Option A: SendGrid
1. Install SendGrid: `npm install @sendgrid/mail`
2. Set environment variable: `VITE_SENDGRID_API_KEY=your_api_key`
3. Update `src/lib/ticketGenerator.ts` to use SendGrid

#### Option B: Nodemailer (SMTP)
1. Install Nodemailer: `npm install nodemailer`
2. Set environment variables in `.env`:
```
VITE_SMTP_HOST=your_smtp_host
VITE_SMTP_PORT=587
VITE_SMTP_USER=your_email@domain.com
VITE_SMTP_PASS=your_password
```

### 6. Environment Variables
Create a `.env` file in your project root:

```env
# Firebase (already configured in firebase.ts)
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id

# Email Service (choose one)
VITE_SENDGRID_API_KEY=your_sendgrid_key
# OR
VITE_SMTP_HOST=smtp.gmail.com
VITE_SMTP_PORT=587
VITE_SMTP_USER=your_email@gmail.com
VITE_SMTP_PASS=your_app_password
```

## Usage

### For Users
1. Visit the website - popup alert appears
2. Click "Get Your Ticket Now!" or navigate to Tickets tab
3. Enter email address
4. Scan payment QR code and upload screenshot
5. Complete registration and fill Google Form
6. Receive ticket via email with unique QR code

### For Event Organizers
1. Access admin dashboard at `/admin`
2. View registration statistics
3. Use QR scanner at `/scanner` for entry verification
4. Export registration data as needed

### For Entry Verification
1. Go to `/scanner` on mobile/tablet
2. Scan attendee QR codes
3. System shows verification status:
   - ✅ Valid ticket (grants entry)
   - ❌ Invalid ticket (denies entry)
   - ⚠️ Already used (denies entry)

## Security Features
- Duplicate email prevention
- Unique ticket ID generation
- One-time QR code usage
- Firebase security rules (configure as needed)

## Customization

### Styling
- Update colors in `tailwind.config.js`
- Modify ticket design in `src/lib/ticketGenerator.ts`
- Customize alert popup in `src/components/TicketAlert.tsx`

### Pricing
- Change ticket price in `TicketRegistration.tsx`
- Update payment QR code amount

### Event Details
- Modify event information in ticket template
- Update venue and date information

## Troubleshooting

### Common Issues
1. **Firebase connection errors**: Check your config and internet connection
2. **QR scanner not working**: Ensure HTTPS and camera permissions
3. **Email not sending**: Verify email service configuration
4. **Payment QR not working**: Check UPI ID format

### Browser Compatibility
- QR scanner requires HTTPS in production
- Camera access needed for scanning
- Modern browsers recommended

## Production Deployment
1. Build the project: `npm run build`
2. Deploy to your hosting service
3. Ensure HTTPS is enabled
4. Configure Firebase security rules
5. Set up proper email service
6. Test all functionality

## Support
For technical support or customization requests, contact the development team.

---

**Note**: This system is ready to use once Firebase is configured. The email service integration is optional but recommended for better user experience.