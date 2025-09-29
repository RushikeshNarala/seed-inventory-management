# Website Deployment Guide

## Overview
Your project has two parts:
1. **Frontend**: React application (builds to `/build` folder)
2. **Backend**: Node.js API server

## Deployment Options

### Option 1: Vercel (Recommended - Free & Easy)

#### Frontend Deployment:
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your repository
5. Vercel will auto-detect it's a React app
6. Deploy!

#### Backend Deployment:
1. In Vercel dashboard, create another project
2. Choose your backend folder (`/backend`)
3. Set build command: `npm install`
4. Set output directory: `.` (root)
5. Add environment variables in Vercel dashboard

### Option 2: Netlify (Free Frontend Hosting)

#### Frontend:
1. Go to [netlify.com](https://netlify.com)
2. Sign up and connect GitHub
3. Click "New site from Git"
4. Choose your repository
5. Set build command: `npm run build`
6. Set publish directory: `build`
7. Deploy!

### Option 3: Railway (Full-Stack - Easy)

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project
4. Add two services:
   - Frontend service (point to root)
   - Backend service (point to `/backend` folder)

## Environment Variables Setup

### Frontend (.env.production):
```
REACT_APP_API_URL=https://your-backend-url.railway.app/api
```

### Backend (.env):
```
NODE_ENV=production
PORT=5001
JWT_SECRET=your-super-secret-jwt-key
DB_PATH=./database/inventory.db
```

## Step-by-Step Deployment Process

### 1. Prepare Your Code
- [x] Build frontend: `npm run build`
- [x] Test locally: `npm start`
- [x] Test backend: `cd backend && npm start`

### 2. Choose Hosting Platform
- **Easiest**: Railway (handles both frontend & backend)
- **Most Popular**: Vercel (frontend) + Railway (backend)
- **Free Option**: Netlify (frontend) + Railway (backend)

### 3. Deploy Backend First
1. Push your code to GitHub
2. Connect Railway to your repository
3. Deploy backend service
4. Note the backend URL (e.g., `https://your-app.railway.app`)

### 4. Update Frontend Configuration
Update your frontend's API URL to point to your deployed backend.

### 5. Deploy Frontend
Deploy your frontend to Vercel/Netlify with the updated API URL.

## Cost Breakdown

### Free Options:
- **Vercel**: Free for personal projects
- **Netlify**: Free for personal projects  
- **Railway**: $5/month after free credits
- **Render**: Free tier available

### Paid Options (if you need more resources):
- **DigitalOcean App Platform**: $5-12/month
- **AWS**: Pay-as-you-go
- **Google Cloud**: Pay-as-you-go

## Domain Setup (Optional)
1. Buy domain from Namecheap, GoDaddy, or Google Domains
2. Point DNS to your hosting provider
3. Configure SSL certificate (usually automatic)

## Testing Your Deployment
1. Test all frontend pages load
2. Test login functionality
3. Test API endpoints
4. Test database operations
5. Test on mobile devices

## Troubleshooting
- Check browser console for errors
- Verify environment variables are set
- Ensure CORS is configured on backend
- Check database file permissions
