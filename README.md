# Advisory Firm Website
## React + Node.js Full-Stack Setup

---

## 📁 Project Structure

```
advisory-firm/
├── frontend/          # React app
│   └── src/
│       ├── components/   Navbar, Footer
│       ├── pages/        Home, About, Services, Career, Contact, Admin
│       ├── api.js        API helper functions
│       └── App.js        Router + layout
│
├── backend/           # Node.js + Express
│   ├── src/
│   │   └── index.js      Main server
│   ├── data/             JSON files (auto-created on first run)
│   │   ├── content.json  All text content
│   │   └── services.json All services
│   └── .env.example      Environment variables template
```

---

## 🚀 Setup Instructions

### Step 1: Clone / Extract and install dependencies

```bash
# Backend
cd advisory-firm/backend
npm install

# Frontend
cd ../frontend
npm install
```

---

### Step 2: Configure Backend Environment

```bash
cd advisory-firm/backend
cp .env.example .env
```

Edit `.env` with your actual values:

```env
# Gmail SMTP (use App Password - not your regular Gmail password)
# Create at: https://myaccount.google.com/apppasswords
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
RECEIVER_EMAIL=email_to_receive_enquiries@gmail.com

# WhatsApp via CallMeBot (FREE)
# How to get API key:
#   1. Save +34 644 52 73 62 in your contacts as "CallMeBot"
#   2. Send "I allow callmebot to send me messages" on WhatsApp to that number
#   3. You'll receive your apikey in reply
WHATSAPP_PHONE=919876543210    # Your number with country code, no +
WHATSAPP_APIKEY=123456          # The key CallMeBot sends you

# Server
PORT=5000
FRONTEND_URL=http://localhost:3000

# Admin login
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change_this_password
```

---

### Step 3: Start Development Servers

**Terminal 1 – Backend:**
```bash
cd advisory-firm/backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 – Frontend:**
```bash
cd advisory-firm/frontend
npm start
# Runs on http://localhost:3000
```

---

## 📄 Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero, services preview, testimonials |
| About Us | `/about` | Company story, founder, process |
| Services | `/services` | All 10 service categories |
| Career | `/career` | Job openings + application form |
| Contact Us | `/contact` | Enquiry form → email + WhatsApp |
| Admin Panel | `/admin` | Edit all content and services |

---

## 🔧 Admin Panel

Visit `/admin` (default: admin / admin123)

**You can edit:**
- Company name, tagline, contact info, social links
- About text, founder details
- Hero stats and "Why Us" points
- Testimonials (add/edit/remove)
- Job openings (add/edit/remove)
- All services and sub-items (add/edit/remove)

Changes are saved to JSON files and reflected immediately on the site.

---

## 📧 Enquiry Form

When a visitor fills the contact/career form:
1. **Email** is sent via Gmail SMTP to your receiver email
2. **WhatsApp message** is sent to your number via CallMeBot API

Both are free to set up and use.

---

## 🏗️ Production Deployment

### Backend (e.g., on Railway / Render / VPS):
```bash
cd backend
npm start
```
Set all environment variables in your hosting dashboard.

### Frontend:
```bash
cd frontend
REACT_APP_API_URL=https://your-backend-url.com/api npm run build
```
Deploy the `build/` folder to Netlify, Vercel, or any static host.

Or serve both from the same Express server:
```js
// Add to backend/src/index.js
app.use(express.static(path.join(__dirname, '../../frontend/build')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../../frontend/build/index.html')));
```

---

## ✏️ Customization

### Company Branding
Edit `backend/data/content.json` directly or use the Admin Panel.

### Colors
Edit CSS variables in `frontend/src/index.css`:
```css
:root {
  --navy: #1a2332;    /* Dark background */
  --gold: #c8a96e;    /* Accent color */
}
```

### Logo / Images
Replace images in `frontend/public/` and update references in `Home.js`.

---

## 🛠 Tech Stack

- **Frontend**: React 18, React Router v6, CSS Variables
- **Backend**: Node.js, Express, Nodemailer, Axios
- **Email**: Gmail SMTP via Nodemailer
- **WhatsApp**: CallMeBot Free API
- **Data**: JSON file storage (no database needed)
- **Fonts**: Cormorant Garamond + Jost (Google Fonts)
