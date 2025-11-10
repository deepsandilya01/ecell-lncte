# QR Code Payment Setup

## Quick Setup Instructions

### 1. Add Your Payment QR Code Image
1. Save your payment QR code image as `payment-qr.png`
2. Place it in the `public` folder of your project
3. The path should be: `public/payment-qr.png`

### 2. Update Google Form URL
In `src/pages/TicketRegistration.tsx`, find this line and replace with your Google Form URL:

```typescript
window.open('https://forms.google.com/your-form-url', '_blank');
```

Replace `https://forms.google.com/your-form-url` with your actual Google Form link.

## User Registration Flow

### Step 1: Scan & Pay ₹500
- User sees your QR code image
- User enters their email
- User scans QR code with any UPI app
- User makes payment of ₹500
- User clicks "I've Made the Payment - Next Step"

### Step 2: Upload Screenshot
- User uploads screenshot of successful payment
- System validates file size (max 5MB)
- User clicks "Continue to Form"

### Step 3: Fill Google Form
- User is redirected to your Google Form
- User fills additional details
- Registration complete!

## File Structure
```
public/
├── payment-qr.png          ← Your QR code image goes here
└── ...other files

src/
├── pages/
│   └── TicketRegistration.tsx  ← Update Google Form URL here
└── ...other files
```

## QR Code Image Requirements
- **Format**: PNG, JPG, or JPEG
- **Size**: Recommended 500x500 pixels or larger
- **Quality**: High resolution for easy scanning
- **File name**: Must be exactly `payment-qr.png`

## Testing
1. Add your QR code image to `public/payment-qr.png`
2. Update the Google Form URL
3. Run `npm run dev`
4. Go to `/tickets` to test the flow

## Notes
- The system is now simplified - no Firebase authentication needed for basic functionality
- Users just upload screenshots and fill the form
- You can manually verify payments and send tickets via email
- Later you can add Firebase for automated ticket generation and verification

## Next Steps (Optional)
- Set up Firebase for automated ticket generation
- Add email service for automatic ticket sending
- Implement QR scanner for event entry verification
- Add admin dashboard for managing registrations