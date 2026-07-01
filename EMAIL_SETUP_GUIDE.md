# Email Setup Guide for Contact Form

## Current Configuration
- **Sender Email**: 1705429@kiit.ac.in
- **Receiver Email**: nohkaliak@gmail.com (where enquiries will be sent)
- **Status**: ⚠️ Needs Gmail App Password

## Steps to Complete Setup

### 1. Generate Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Sign in with **1705429@kiit.ac.in**
3. Navigate to **Security** → **2-Step Verification** (enable if not already enabled)
4. Scroll down to **App passwords**
5. Click **App passwords**
6. Select:
   - App: **Mail**
   - Device: **Other (Custom name)** → Type "Advisory Website"
7. Click **Generate**
8. Copy the 16-character password (format: xxxx xxxx xxxx xxxx)

### 2. Update .env File

Open `backend/.env` and replace line 3:

```env
EMAIL_PASS=your_gmail_app_password
```

With your generated app password (remove spaces):

```env
EMAIL_PASS=xxxxxxxxxxxxxxxx
```

### 3. Test the Setup

1. Start the backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm start
   ```

3. Go to the Contact page and submit a test enquiry

4. Check **nohkaliak@gmail.com** inbox for the enquiry email

## Email Template Preview

When someone submits the contact form, you'll receive a professionally formatted email with:

- **Subject**: New Enquiry: [Subject from form]
- **Content**: 
  - Name
  - Email
  - Mobile
  - Subject
  - Message

## Troubleshooting

### If emails are not being received:

1. **Check Gmail App Password**: Make sure it's correct (16 characters, no spaces)
2. **Check Spam Folder**: First few emails might go to spam
3. **Verify 2-Step Verification**: Must be enabled for app passwords
4. **Check Backend Logs**: Look for error messages in the terminal

### Common Errors:

- `Invalid login`: Wrong app password or 2-step verification not enabled
- `Connection timeout`: Network/firewall issues
- `Authentication failed`: App password expired or incorrect

## Alternative: Using Different Email Provider

If you prefer to use a different email service (not Gmail), update the transporter configuration in `backend/src/index.js` (lines 239-245).

## Security Notes

- ✅ Never commit `.env` file to Git (already in .gitignore)
- ✅ App passwords are safer than using your actual Gmail password
- ✅ You can revoke app passwords anytime from Google Account settings

## Support

If you need help, check:
- Gmail App Password Guide: https://support.google.com/accounts/answer/185833
- Nodemailer Documentation: https://nodemailer.com/