# EmailJS Setup Instructions

The Contact form is now configured to send actual emails using EmailJS. Follow these steps to complete the setup:

## 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (100 emails/month free)

## 2. Add Email Service
1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection steps
5. Copy your **Service ID** (e.g., `service_abc123`)

## 3. Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template structure:

```
Subject: New Contact Form Message from {{from_name}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
This message was sent from the Coffee Café contact form.
```

4. Copy your **Template ID** (e.g., `template_xyz789`)

## 4. Get Public Key
1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `Abc123Xyz789`)

## 5. Update Contact.tsx
Open `frontend/src/pages/Contact.tsx` and replace these lines (around line 21-23):

```typescript
const SERVICE_ID = 'YOUR_SERVICE_ID'; // Replace with your Service ID
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your Template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Replace with your Public Key
```

With your actual credentials:

```typescript
const SERVICE_ID = 'service_abc123'; // Your actual Service ID
const TEMPLATE_ID = 'template_xyz789'; // Your actual Template ID
const PUBLIC_KEY = 'Abc123Xyz789'; // Your actual Public Key
```

## 6. Test the Form
1. Navigate to the Contact page
2. Fill out the form
3. Click **Send Message**
4. Check your email inbox for the message

## Troubleshooting
- If emails aren't sending, check the browser console for errors
- Verify your EmailJS credentials are correct
- Make sure your email service is properly connected in EmailJS dashboard
- Check your EmailJS quota (free tier: 100 emails/month)
