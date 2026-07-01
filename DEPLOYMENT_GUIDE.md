# 🚀 Deployment Guide - Advisory Firm Website

This guide covers deploying your full-stack application (React frontend + Node.js backend) to production.

## 📋 Pre-Deployment Checklist

- [ ] Gmail App Password configured in `.env`
- [ ] All features tested locally
- [ ] Git repository initialized
- [ ] `.env` file added to `.gitignore` (already done)

---

## 🎯 Recommended Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend) - **EASIEST & FREE**

This is the recommended approach for beginners.

#### **Step 1: Deploy Backend to Render**

1. **Create Render Account**
   - Go to https://render.com
   - Sign up with GitHub

2. **Push Code to GitHub**
   ```bash
   cd /Users/priyasingh/Downloads/advisory-firm
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/advisory-firm.git
   git push -u origin main
   ```

3. **Create Web Service on Render**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: advisory-firm-backend
     - **Root Directory**: `backend`
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Plan**: Free

4. **Add Environment Variables**
   Click "Environment" and add:
   ```
   EMAIL_USER=nohkaliak@gmail.com
   EMAIL_PASS=your_gmail_app_password
   RECEIVER_EMAIL=1705429@kiit.ac.in
   WHATSAPP_PHONE=919560704550
   WHATSAPP_APIKEY=CallMeBot
   PORT=5000
   FRONTEND_URL=https://your-frontend-url.vercel.app
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=your_secure_password
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Copy your backend URL: `https://advisory-firm-backend.onrender.com`

#### **Step 2: Deploy Frontend to Vercel**

1. **Update Frontend API URL**
   Create `frontend/.env.production`:
   ```env
   REACT_APP_API_URL=https://advisory-firm-backend.onrender.com
   ```

2. **Update API Configuration**
   Edit `frontend/src/api.js` to use environment variable:
   ```javascript
   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
   ```

3. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

4. **Deploy Frontend**
   ```bash
   cd frontend
   vercel
   ```
   
   Follow prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **advisory-firm**
   - Directory? **./frontend**
   - Override settings? **N**

5. **Get Your URL**
   - Vercel will provide a URL like: `https://advisory-firm.vercel.app`
   - Copy this URL

6. **Update Backend FRONTEND_URL**
   - Go back to Render dashboard
   - Update `FRONTEND_URL` environment variable with your Vercel URL
   - Redeploy backend

---

### Option 2: Railway (Full Stack) - **SIMPLE**

Deploy both frontend and backend on Railway.

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Deploy Backend**
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Add environment variables (same as Render)
   - Railway will auto-detect Node.js

3. **Deploy Frontend**
   - Add another service to the same project
   - Configure build command: `cd frontend && npm install && npm run build`
   - Configure start command: `cd frontend && npx serve -s build`

---

### Option 3: Heroku (Full Stack) - **TRADITIONAL**

1. **Install Heroku CLI**
   ```bash
   brew install heroku/brew/heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku Apps**
   ```bash
   # Backend
   heroku create advisory-firm-backend
   
   # Frontend
   heroku create advisory-firm-frontend
   ```

4. **Deploy Backend**
   ```bash
   cd backend
   git init
   heroku git:remote -a advisory-firm-backend
   heroku config:set EMAIL_USER=nohkaliak@gmail.com
   heroku config:set EMAIL_PASS=your_app_password
   # ... add all other env variables
   git add .
   git commit -m "Deploy backend"
   git push heroku main
   ```

5. **Deploy Frontend**
   - Update `frontend/src/api.js` with backend URL
   - Similar process as backend

---

### Option 4: VPS (DigitalOcean/AWS/Linode) - **ADVANCED**

For full control, deploy on a VPS.

1. **Create Droplet/Instance**
   - Ubuntu 22.04 LTS
   - 1GB RAM minimum

2. **SSH into Server**
   ```bash
   ssh root@your_server_ip
   ```

3. **Install Dependencies**
   ```bash
   # Update system
   apt update && apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
   apt install -y nodejs
   
   # Install Nginx
   apt install -y nginx
   
   # Install PM2
   npm install -g pm2
   ```

4. **Clone Repository**
   ```bash
   cd /var/www
   git clone https://github.com/YOUR_USERNAME/advisory-firm.git
   cd advisory-firm
   ```

5. **Setup Backend**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   nano .env
   # Paste your environment variables
   
   # Start with PM2
   pm2 start src/index.js --name advisory-backend
   pm2 save
   pm2 startup
   ```

6. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   npm run build
   ```

7. **Configure Nginx**
   ```bash
   nano /etc/nginx/sites-available/advisory-firm
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       # Frontend
       location / {
           root /var/www/advisory-firm/frontend/build;
           try_files $uri /index.html;
       }
       
       # Backend API
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Enable site:
   ```bash
   ln -s /etc/nginx/sites-available/advisory-firm /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

8. **Setup SSL (Optional but Recommended)**
   ```bash
   apt install certbot python3-certbot-nginx
   certbot --nginx -d your-domain.com
   ```

---

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Use strong Gmail App Password
- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS origins
- [ ] Don't commit `.env` file
- [ ] Use environment variables for all secrets
- [ ] Enable rate limiting (optional)

---

## 🧪 Testing Deployment

1. **Test Backend**
   ```bash
   curl https://your-backend-url.com/api/content
   ```

2. **Test Frontend**
   - Visit your frontend URL
   - Test all pages
   - Submit contact form
   - Check if email arrives

3. **Test Admin Panel**
   - Go to `/admin`
   - Login with credentials
   - Try editing content

---

## 📊 Monitoring

### Free Monitoring Tools

1. **Render/Vercel Dashboard**
   - Built-in logs and metrics

2. **UptimeRobot** (https://uptimerobot.com)
   - Free uptime monitoring
   - Email alerts

3. **Google Analytics**
   - Add to `frontend/public/index.html`

---

## 🔄 Continuous Deployment

### Auto-deploy on Git Push

**Vercel**: Automatically deploys on push to main branch

**Render**: Enable auto-deploy in settings

**Railway**: Automatically deploys on push

---

## 🆘 Troubleshooting

### Backend Issues

**Error: Cannot connect to database**
- Check environment variables
- Verify file permissions for `backend/data/`

**Error: Email not sending**
- Verify Gmail App Password
- Check SMTP settings
- Look at backend logs

### Frontend Issues

**Error: API calls failing**
- Check CORS settings in backend
- Verify API URL in frontend
- Check browser console

**Error: Build fails**
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node version: `node -v` (should be 16+)

---

## 💰 Cost Estimate

### Free Tier (Recommended for Start)
- **Vercel**: Free (Frontend)
- **Render**: Free (Backend, sleeps after 15 min inactivity)
- **Total**: $0/month

### Paid Tier (Production Ready)
- **Vercel Pro**: $20/month
- **Render Starter**: $7/month
- **Total**: $27/month

### VPS Option
- **DigitalOcean Droplet**: $6/month
- **Domain**: $10-15/year
- **Total**: ~$6-7/month

---

## 📞 Support

If you encounter issues:
1. Check deployment logs
2. Verify environment variables
3. Test locally first
4. Check service status pages

---

## ✅ Post-Deployment

- [ ] Test all features
- [ ] Submit test contact form
- [ ] Verify email delivery
- [ ] Test admin panel
- [ ] Set up monitoring
- [ ] Configure custom domain (optional)
- [ ] Add Google Analytics (optional)
- [ ] Share with stakeholders

---

**Recommended Path for Beginners:**
1. Start with Vercel (Frontend) + Render (Backend)
2. Both have generous free tiers
3. Easy to set up and maintain
4. Automatic deployments from GitHub
5. Built-in SSL certificates