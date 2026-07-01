# 🚨 Quick Fix: Enable Email Notifications

## Problem
Your contact form shows "Enquiry Received!" but emails aren't being sent to nohkaliak@gmail.com because the Gmail App Password is not configured.

## Solution (5 minutes)

### Step 1: Generate Gmail App Password

1. **Open Google Account Settings**
   - Go to: https://myaccount.google.com/
   - Sign in with: **1705429@kiit.ac.in**

2. **Enable 2-Step Verification** (if not already enabled)
   - Click **Security** in the left sidebar
   - Find **2-Step Verification**
   - Click **Get Started** and follow the prompts
   - You'll need your phone to verify

3. **Generate App Password**
   - After 2-Step Verification is enabled, go back to **Security**
   - Scroll down to **App passwords** (near the bottom)
   - Click **App passwords**
   - You may need to sign in again
   
4. **Create the Password**
   - Select app: **Mail**
   - Select device: **Other (Custom name)**
   - Type: **Advisory Website**
   - Click **Generate**
   
5. **Copy the Password**
   - You'll see a 16-character password like: `abcd efgh ijkl mnop`
   - **Copy this password** (you'll need it in the next step)

### Step 2: Update Your .env File

1. **Open the file**: `backend/.env`

2. **Find line 3** which currently says:
   ```
   EMAIL_PASS=your_gmail_app_password
   ```

3. **Replace it with** (remove all spaces from the app password):
   ```
   EMAIL_PASS=abcdefghijklmnop
   ```
   
   Example: If your app password is `abcd efgh ijkl mnop`, enter it as `abcdefghijklmnop`

4. **Save the file**

### Step 3: Restart Backend Server

1. **Stop the current backend** (if running):
   - Press `Ctrl+C` in the terminal running the backend

2. **Start it again**:
   ```bash
   cd backend
   npm start
   ```

### Step 4: Test the Contact Form

1. Go to your website's Contact page
2. Fill out the form with test data
3. Submit the form
4. Check **nohkaliak@gmail.com** inbox (also check spam folder)

## Expected Result

You should receive an email with:
- **Subject**: New Enquiry: [Subject from form]
- **From**: Website Enquiry
- **Reply-To**: User's email (so you can reply directly)
- **Body**: All form details in a professional format

## Troubleshooting

### "Invalid login" error
- Make sure 2-Step Verification is enabled
- Double-check the app password (no spaces, 16 characters)
- Try generating a new app password

### Email goes to spam
- Mark it as "Not Spam"
- Add 1705429@kiit.ac.in to your contacts

### Still not working?
- Check backend terminal for error messages
- Verify the .env file was saved correctly
- Make sure you restarted the backend server

## Security Note
✅ Never share your app password with anyone
✅ The .env file is already in .gitignore (won't be committed to Git)