# 🪟 Windows Setup Guide - Complete Beginner's Guide

Step-by-step guide to set up and run the Advisory Firm website on Windows from scratch.

---

## 📋 Part 1: Install Required Software

### Step 1: Install Node.js (15 minutes)

Node.js is required to run both frontend and backend.

1. **Download Node.js**
   - Open browser and go to: https://nodejs.org/
   - Click the **green button** that says "LTS" (Long Term Support)
   - Example: "18.19.0 LTS" or similar
   - File will download: `node-v18.19.0-x64.msi` (around 30 MB)

2. **Install Node.js**
   - Double-click the downloaded `.msi` file
   - Click **Next** on welcome screen
   - Accept license agreement → Click **Next**
   - Keep default installation path → Click **Next**
   - **IMPORTANT**: Make sure "Add to PATH" is checked ✅
   - Click **Next** → Click **Install**
   - Click **Yes** if Windows asks for permission
   - Wait for installation (2-3 minutes)
   - Click **Finish**

3. **Verify Installation**
   - Press `Windows Key + R`
   - Type `cmd` and press Enter
   - In the black window (Command Prompt), type:
   ```cmd
    
   ```
   - Should show: `v18.19.0` or similar
   - Then type:
   ```cmd
   npm --version
   ```
   - Should show: `9.2.0` or similar
   - If you see version numbers, ✅ SUCCESS!

---

### Step 2: Install Git (10 minutes)

Git helps you download and manage the project code.

1. **Download Git**
   - Go to: https://git-scm.com/download/win
   - Click **"Click here to download"** (64-bit version)
   - File will download: `Git-2.43.0-64-bit.exe` (around 50 MB)

2. **Install Git**
   - Double-click the downloaded `.exe` file
   - Click **Next** through all screens (keep default settings)
   - **Important screens:**
     - "Select Components" → Keep all checked → **Next**
     - "Choosing the default editor" → Select "Use Visual Studio Code" → **Next**
     - "Adjusting PATH" → Select "Git from command line" → **Next**
   - Click **Install**
   - Wait 2-3 minutes
   - Click **Finish**

3. **Verify Installation**
   - Open Command Prompt (Windows Key + R, type `cmd`, Enter)
   - Type:
   ```cmd
   git --version
   ```
   - Should show: `git version 2.43.0` or similar
   - If you see version, ✅ SUCCESS!

---

### Step 3: Install Visual Studio Code (10 minutes)

VS Code is a code editor to view and edit files.

1. **Download VS Code**
   - Go to: https://code.microsoft.com/
   - Click **"Download for Windows"**
   - File will download: `VSCodeUserSetup-x64-1.85.0.exe` (around 90 MB)

2. **Install VS Code**
   - Double-click the downloaded `.exe` file
   - Accept license → Click **Next**
   - Keep default location → Click **Next**
   - Keep default folder name → Click **Next**
   - **IMPORTANT**: Check these boxes:
     - ✅ Add "Open with Code" to context menu
     - ✅ Add to PATH
   - Click **Next** → Click **Install**
   - Wait 2-3 minutes
   - Click **Finish**

3. **Verify Installation**
   - VS Code should open automatically
   - If not, search "Visual Studio Code" in Start Menu
   - ✅ SUCCESS if it opens!

---

## 📂 Part 2: Get the Project Files

### Option A: If Project is on GitHub

1. **Open Command Prompt**
   - Press `Windows Key + R`
   - Type `cmd` and press Enter

2. **Navigate to Documents folder**
   ```cmd
   cd Documents
   ```

3. **Clone the project**
   ```cmd
   git clone https://github.com/YOUR_USERNAME/advisory-firm.git
   ```
   - Replace `YOUR_USERNAME` with actual GitHub username
   - Wait 1-2 minutes for download

4. **Enter project folder**
   ```cmd
   cd advisory-firm
   ```

### Option B: If You Have Project Folder

1. **Copy the project folder** to your Documents folder
   - Example: `C:\Users\YourName\Documents\advisory-firm`

2. **Open Command Prompt**
   - Press `Windows Key + R`
   - Type `cmd` and press Enter

3. **Navigate to project**
   ```cmd
   cd Documents\advisory-firm
   ```

---

## 🔧 Part 3: Install Project Dependencies

### Step 1: Install Backend Dependencies (5 minutes)

1. **In Command Prompt, navigate to backend folder**
   ```cmd
   cd backend
   ```

2. **Install packages**
   ```cmd
   npm install
   ```
   - You'll see lots of text scrolling
   - Wait 2-3 minutes
   - Should end with: `added 150 packages`
   - ✅ SUCCESS!

### Step 2: Install Frontend Dependencies (5 minutes)

1. **Go back to project root**
   ```cmd
   cd ..
   ```

2. **Navigate to frontend folder**
   ```cmd
   cd frontend
   ```

3. **Install packages**
   ```cmd
   npm install
   ```
   - Wait 3-5 minutes (this is bigger)
   - Should end with: `added 1500 packages`
   - ✅ SUCCESS!

---

## ⚙️ Part 4: Configure Settings

### Step 1: Set Up Environment Variables

1. **Navigate to backend folder**
   ```cmd
   cd ..\backend
   ```

2. **Open backend folder in File Explorer**
   ```cmd
   explorer .
   ```
   - A window will open showing backend files

3. **Create .env file**
   - Find file named `.env.example`
   - Right-click on it → **Copy**
   - Right-click in empty space → **Paste**
   - Rename the copy to `.env` (remove `.example`)
   - If Windows says "file extension will change", click **Yes**

4. **Edit .env file**
   - Right-click `.env` → **Open with** → **Notepad**
   - Update these lines:
   ```
   EMAIL_USER=your_gmail@gmail.com
   EMAIL_PASS=your_gmail_app_password
   RECEIVER_EMAIL=where_emails_go@gmail.com
   ADMIN_PASSWORD=ChangeThisPassword123
   ```
   - Save and close (Ctrl+S, then close)

---

## 🚀 Part 5: Run the Project

### Step 1: Start Backend Server

1. **Open Command Prompt #1**
   - Press `Windows Key + R`
   - Type `cmd` and press Enter

2. **Navigate to backend**
   ```cmd
   cd Documents\advisory-firm\backend
   ```

3. **Start backend**
   ```cmd
   npm start
   ```
   - Should show: `Server running on port 5000`
   - ✅ Keep this window open!

### Step 2: Start Frontend Server

1. **Open Command Prompt #2** (new window)
   - Press `Windows Key + R`
   - Type `cmd` and press Enter

2. **Navigate to frontend**
   ```cmd
   cd Documents\advisory-firm\frontend
   ```

3. **Start frontend**
   ```cmd
   npm start
   ```
   - Wait 30 seconds
   - Browser will automatically open to `http://localhost:3000`
   - ✅ Website should appear!

---

## ✅ Verification

Your website should now be running! Check:

- [ ] Backend Command Prompt shows: "Server running on port 5000"
- [ ] Frontend Command Prompt shows: "Compiled successfully!"
- [ ] Browser opened automatically to http://localhost:3000
- [ ] Website homepage is visible
- [ ] You can click navigation links

---

## 🛑 How to Stop the Servers

When you're done working:

1. **Stop Frontend**
   - Click on Frontend Command Prompt window
   - Press `Ctrl + C`
   - Type `Y` and press Enter

2. **Stop Backend**
   - Click on Backend Command Prompt window
   - Press `Ctrl + C`
   - Type `Y` and press Enter

3. **Close Command Prompt windows**

---

## 🔄 How to Start Again Later

1. **Open Command Prompt #1**
   ```cmd
   cd Documents\advisory-firm\backend
   npm start
   ```

2. **Open Command Prompt #2**
   ```cmd
   cd Documents\advisory-firm\frontend
   npm start
   ```

3. **Browser opens automatically** or go to: http://localhost:3000

---

## ❌ Common Problems & Solutions

### Problem 1: "node is not recognized"

**Solution:**
- Node.js not installed correctly
- Restart computer
- Reinstall Node.js (make sure "Add to PATH" is checked)

### Problem 2: "npm install" shows errors

**Solution:**
- Close Command Prompt
- Right-click Command Prompt → **Run as Administrator**
- Try `npm install` again

### Problem 3: Port 3000 already in use

**Solution:**
```cmd
netstat -ano | findstr :3000
taskkill /PID [NUMBER] /F
```
Replace [NUMBER] with the number shown

### Problem 4: Can't find .env.example file

**Solution:**
- In File Explorer, click **View** menu
- Check ✅ **Hidden items**
- Check ✅ **File name extensions**
- Now you should see `.env.example`

### Problem 5: Website shows blank page

**Solution:**
- Check both Command Prompts are running
- Check for red error messages
- Press `Ctrl + Shift + R` in browser (hard refresh)
- Close browser and open http://localhost:3000 again

---

## 📁 Project Structure

```
advisory-firm/
├── backend/
│   ├── src/
│   │   └── index.js       ← Main server file
│   ├── data/              ← Data storage
│   ├── .env               ← Your settings (don't share!)
│   └── package.json       ← Backend dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/    ← Reusable components
│   │   ├── pages/         ← Website pages
│   │   └── App.js         ← Main app
│   ├── public/            ← Static files
│   └── package.json       ← Frontend dependencies
│
└── README.md              ← Project info
```

---

## 🎯 Quick Reference Card

### Essential Commands

```cmd
# Navigate to project
cd Documents\advisory-firm

# Start backend
cd backend
npm start

# Start frontend (in new Command Prompt)
cd Documents\advisory-firm\frontend
npm start

# Stop servers
Ctrl + C (then Y and Enter)

# Reinstall if needed
npm install
```

### Important URLs

- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **Backend API**: http://localhost:5000/api/content

---

## 📞 Need More Help?

### Check Installation
```cmd
node --version
npm --version
git --version
```
All should show version numbers.

### View Errors
- Red text in Command Prompt = errors
- Press F12 in browser → Console tab → see errors

### Reset Everything
```cmd
cd backend
rmdir /s node_modules
del package-lock.json
npm install

cd ..\frontend
rmdir /s node_modules
del package-lock.json
npm install
```

---

## 🎉 Success!

You've successfully set up the project on Windows!

**Next Steps:**
1. Explore the website
2. Try the admin panel at `/admin`
3. Make changes and see them live
4. When ready, check `DEPLOYMENT_GUIDE.md` to go live

**Happy Coding! 💻**