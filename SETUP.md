# TaskForge AI Platform - Development Setup

## Quick Start Commands

### Backend Development
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp env.example .env
# Edit .env with your API keys
uvicorn main:app --reload
```

### Frontend Development
```bash
cd frontend
npm install
cp env.local.example .env.local
# Edit .env.local with your configuration
npm run dev
```

### Docker Development
```bash
docker-compose up --build
```

## Environment Variables

### Backend (.env)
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

### Frontend (.env.local)
```env
BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
```

## Testing

### Backend Tests
```bash
cd backend
python -m pytest tests/ -v --cov=app
```

### Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

## Production Deployment

### Using Docker
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment
1. Build frontend: `cd frontend && npm run build`
2. Start backend: `cd backend && uvicorn main:app --host 0.0.0.0 --port 8000`
3. Serve frontend: `cd frontend && npm start`

## Troubleshooting

### Common Issues
1. **WebSocket Connection Failed**: Check BACKEND_URL and NEXT_PUBLIC_WS_URL
2. **MongoDB Connection Error**: Verify MONGODB_URL and MongoDB service
3. **OpenAI API Error**: Check OPENAI_API_KEY and API limits
4. **Port Conflicts**: Change PORT in backend or frontend configuration

### Logs
- Backend logs: Check console output or logs directory
- Frontend logs: Browser developer console
- Docker logs: `docker-compose logs -f [service_name]`
