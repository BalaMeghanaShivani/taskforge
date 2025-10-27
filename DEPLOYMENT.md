# TaskForge AI Platform - Deployment Guide

## 🚀 Quick Start (Recommended)

### Option 1: Docker Compose (Easiest)
```bash
# Clone and navigate to project
cd /Users/balashivanisp/PycharmProjects/taskforge

# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Option 2: Manual Development Setup
```bash
# Terminal 1 - Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp env.example .env
# Edit .env with your API keys
uvicorn main:app --reload

# Terminal 2 - Frontend
cd frontend
npm install
cp env.local.example .env.local
# Edit .env.local with your configuration
npm run dev
```

## 🔧 Environment Setup

### Required API Keys
1. **OpenAI API Key**: Get from https://platform.openai.com/api-keys
2. **MongoDB**: Use local MongoDB or MongoDB Atlas (free tier available)

### Backend Environment (.env)
```env
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URL=mongodb://localhost:27017/taskforge
CHROMA_PERSIST_DIRECTORY=./chroma_db
PORT=8000
HOST=0.0.0.0
FRONTEND_URL=http://localhost:3000
LOG_LEVEL=INFO
ENVIRONMENT=development
```

### Frontend Environment (.env.local)
```env
BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
```

## 🌐 Production Deployment

### Option 1: Vercel + Render (Recommended)

#### Frontend (Vercel)
1. **Connect GitHub Repository**
   ```bash
   # Push your code to GitHub
   git add .
   git commit -m "Initial TaskForge AI Platform"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com
   - Import your GitHub repository
   - Set build command: `npm run build`
   - Set output directory: `.next`
   - Add environment variables:
     ```
     BACKEND_URL=https://your-backend-url.onrender.com
     NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
     NEXT_PUBLIC_WS_URL=wss://your-backend-url.onrender.com
     ```

#### Backend (Render)
1. **Create Render Service**
   - Go to https://render.com
   - Create new "Web Service"
   - Connect your GitHub repository
   - Use these settings:
     ```
     Build Command: pip install -r backend/requirements.txt
     Start Command: cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
     ```

2. **Environment Variables**
   ```
   OPENAI_API_KEY=your_openai_api_key
   MONGODB_URL=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/taskforge
   CHROMA_PERSIST_DIRECTORY=./chroma_db
   PORT=10000
   ```

### Option 2: Railway (Alternative)

#### Deploy Both Services
1. **Connect GitHub**
   - Go to https://railway.app
   - Connect your repository

2. **Configure Services**
   - **Frontend Service**:
     ```
     Build Command: npm run build
     Start Command: npm start
     Port: 3000
     ```
   - **Backend Service**:
     ```
     Build Command: pip install -r backend/requirements.txt
     Start Command: cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
     Port: 8000
     ```

### Option 3: AWS/GCP/Azure

#### Using Docker Containers
```bash
# Build images
docker build -t taskforge-backend ./backend
docker build -t taskforge-frontend ./frontend

# Push to container registry
docker tag taskforge-backend your-registry/taskforge-backend
docker tag taskforge-frontend your-registry/taskforge-frontend
docker push your-registry/taskforge-backend
docker push your-registry/taskforge-frontend

# Deploy using your cloud provider's container service
```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended for Production)
1. **Create Account**: https://www.mongodb.com/atlas
2. **Create Cluster**: Choose free tier (M0)
3. **Get Connection String**: 
   ```
   mongodb+srv://your-username:your-password@your-cluster.mongodb.net/taskforge
   ```
4. **Update Environment**: Use connection string in your deployment

### Local MongoDB (Development)
```bash
# Install MongoDB
brew install mongodb-community  # macOS
# or
sudo apt-get install mongodb   # Ubuntu

# Start MongoDB
brew services start mongodb-community  # macOS
# or
sudo systemctl start mongod    # Ubuntu
```

## 🔍 Testing Your Deployment

### Health Checks
```bash
# Backend health
curl https://your-backend-url.com/health

# Frontend
curl https://your-frontend-url.com

# API documentation
https://your-backend-url.com/docs
```

### Test Agent Workflow
1. Open your frontend URL
2. Enter a task: "Build a simple calculator app"
3. Click "Start AI Collaboration"
4. Watch agents work in real-time
5. Check analytics dashboard

## 🚨 Troubleshooting

### Common Issues

#### WebSocket Connection Failed
```bash
# Check WebSocket URL in frontend environment
NEXT_PUBLIC_WS_URL=wss://your-backend-url.com  # Note: wss:// for production
```

#### MongoDB Connection Error
```bash
# Verify connection string format
mongodb+srv://your-username:your-password@your-cluster.mongodb.net/database

# Check network access in MongoDB Atlas
# Add your IP address to whitelist
```

#### OpenAI API Errors
```bash
# Check API key validity
curl -H "Authorization: Bearer $OPENAI_API_KEY" https://api.openai.com/v1/models

# Verify billing and usage limits
# Check https://platform.openai.com/usage
```

#### Build Failures
```bash
# Frontend build issues
cd frontend
npm install
npm run build

# Backend build issues
cd backend
pip install -r requirements.txt
python -c "import fastapi; print('FastAPI installed')"
```

## 📊 Monitoring & Maintenance

### Logs
```bash
# Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Production logs
# Vercel: Check dashboard logs
# Render: Check service logs
# Railway: Check deployment logs
```

### Performance Monitoring
- **Frontend**: Vercel Analytics, Web Vitals
- **Backend**: Application logs, response times
- **Database**: MongoDB Atlas monitoring
- **AI Usage**: OpenAI usage dashboard

### Updates
```bash
# Update dependencies
cd backend && pip install -r requirements.txt --upgrade
cd frontend && npm update

# Redeploy
git add .
git commit -m "Update dependencies"
git push origin main
```

## 🔐 Security Checklist

- [ ] Environment variables secured
- [ ] API keys not exposed in code
- [ ] CORS properly configured
- [ ] HTTPS enabled in production
- [ ] Database access restricted
- [ ] Rate limiting implemented
- [ ] Input validation active

## 📈 Scaling Considerations

### Horizontal Scaling
- **Load Balancer**: For multiple backend instances
- **Database**: MongoDB Atlas auto-scaling
- **CDN**: Vercel Edge Network
- **Caching**: Redis for session management

### Performance Optimization
- **Frontend**: Next.js optimization, image optimization
- **Backend**: Async operations, connection pooling
- **Database**: Proper indexing, query optimization
- **AI**: Prompt optimization, response caching

---

## 🎯 Quick Commands Summary

```bash
# Development
docker-compose up --build

# Production (Vercel + Render)
git push origin main  # Auto-deploys

# Local testing
curl http://localhost:8000/health
curl http://localhost:3000

# View logs
docker-compose logs -f
```

Your TaskForge AI Platform is now ready for production deployment! 🚀
