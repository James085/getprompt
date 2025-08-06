# 🚀 GetPrompt Deployment Guide

## 📋 Prerequisites

- Node.js 16+ installed
- MongoDB database (local or Atlas)
- OpenAI API key
- Git repository
- Vercel account (for frontend)
- Render/Railway account (for backend)

## 🔧 Local Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/getprompt.git
cd getprompt
```

### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
Frontend runs at: `http://localhost:3000`

### 3. Backend Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

### 4. Configure Environment Variables
Edit `server/.env`:
```env
OPENAI_API_KEY=sk-your-openai-key-here
MONGODB_URI=mongodb://localhost:27017/getprompt
PORT=5000
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### 5. Start Backend
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```
Backend runs at: `http://localhost:5000`

## 🌐 Production Deployment

### Frontend Deployment (Vercel)

#### Method 1: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

#### Method 2: Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

#### Environment Variables (Vercel)
Add in Vercel dashboard under Settings > Environment Variables:
```
VITE_API_URL=https://your-backend-url.render.com
```

### Backend Deployment (Render)

#### 1. Create New Web Service
1. Go to [render.com](https://render.com)
2. Click "New" > "Web Service"
3. Connect your GitHub repository
4. Configure service:
   - **Name:** `getprompt-api`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Auto-Deploy:** `Yes`

#### 2. Environment Variables (Render)
Add in Render dashboard:
```
OPENAI_API_KEY=sk-your-openai-key-here
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/getprompt
PORT=10000
CLIENT_URL=https://your-frontend.vercel.app
NODE_ENV=production
```

### Backend Deployment (Railway)

#### 1. Railway CLI Setup
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Add service
railway add

# Deploy
railway up
```

#### 2. Environment Variables (Railway)
```bash
railway variables set OPENAI_API_KEY=sk-your-key-here
railway variables set MONGODB_URI=mongodb+srv://...
railway variables set CLIENT_URL=https://your-frontend.vercel.app
```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free cluster
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for development)
5. Get connection string
6. Replace in MONGODB_URI

### Local MongoDB
```bash
# Install MongoDB
brew install mongodb/brew/mongodb-community

# Start MongoDB
brew services start mongodb-community

# Connection string
MONGODB_URI=mongodb://localhost:27017/getprompt
```

## 🔑 API Keys Setup

### OpenAI API Key
1. Go to [platform.openai.com](https://platform.openai.com)
2. Create account and add payment method
3. Go to API Keys section
4. Create new secret key
5. Copy and add to environment variables

## 🔄 CI/CD Pipeline

### GitHub Actions (Optional)
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Render
        run: |
          curl -X POST ${{ secrets.RENDER_DEPLOY_HOOK }}
```

## 🔍 Health Checks

### Frontend Health Check
```javascript
// Add to App.tsx
useEffect(() => {
  fetch('/api/health')
    .then(res => res.json())
    .then(data => console.log('Backend status:', data.status))
    .catch(err => console.error('Backend offline:', err));
}, []);
```

### Backend Health Check
Visit: `https://your-backend-url.com/api/health`

Expected response:
```json
{
  "status": "OK",
  "message": "GetPrompt API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🐛 Troubleshooting

### Common Issues

#### 1. CORS Errors
```javascript
// Ensure CLIENT_URL matches frontend domain
CLIENT_URL=https://your-exact-frontend-domain.vercel.app
```

#### 2. OpenAI API Errors
```bash
# Check API key format
OPENAI_API_KEY=sk-proj-... (starts with sk-proj or sk-)

# Check billing/quota
curl https://api.openai.com/v1/usage \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 3. MongoDB Connection Issues
```javascript
// Test connection
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB error:', err));
```

#### 4. Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node version
node --version  # Should be 16+
```

## 📊 Monitoring

### Vercel Analytics
Enable in Vercel dashboard for frontend metrics

### Render Metrics
Monitor in Render dashboard:
- Response times
- Memory usage
- Error rates

### Custom Logging
```javascript
// Add to server.js
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
```

## 🔄 Updates & Maintenance

### Frontend Updates
```bash
# Update dependencies
npm update

# Deploy to Vercel
git push origin main  # Auto-deploys if connected
```

### Backend Updates
```bash
# Update dependencies
cd server
npm update

# Deploy to Render
git push origin main  # Auto-deploys if connected
```

### Database Maintenance
```javascript
// Add indexes for better performance
db.prompts.createIndex({ userId: 1, createdAt: -1 })
db.prompts.createIndex({ createdAt: -1 })
```

## 🎯 Performance Optimization

### Frontend
- Enable Vercel Edge Functions
- Use Vercel Image Optimization
- Implement service worker caching

### Backend
- Enable MongoDB connection pooling
- Add Redis caching layer
- Implement response compression

This deployment guide covers everything needed to get GetPrompt running in production!