# TaskForge AI Platform

A modern, production-grade multi-agent AI collaboration platform that demonstrates advanced GenAI engineering capabilities. TaskForge orchestrates autonomous AI agents (Project Manager, Researcher, Coder, Reviewer) to solve complex development tasks through real-time collaboration.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        TaskForge AI Platform                    │
├─────────────────────────────────────────────────────────────────┤
│  Frontend (Next.js 14)          │  Backend (FastAPI)            │
│  ┌─────────────────────────────┐ │  ┌─────────────────────────────┐ │
│  │ • App Router + TypeScript   │ │  │ • Agent Orchestration      │ │
│  │ • shadcn/ui + Tailwind CSS  │ │  │ • WebSocket Streaming      │ │
│  │ • Framer Motion Animations  │ │  │ • OpenAI GPT-4 Integration │ │
│  │ • Real-time Agent Timeline  │ │  │ • MongoDB + Chroma DB       │ │
│  │ • Analytics Dashboard       │ │  │ • Multi-agent Workflow     │ │
│  └─────────────────────────────┘ │  └─────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│                    AI Agent Collaboration                       │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│  │ Project     │ │ Researcher  │ │ Coder       │ │ Reviewer    │ │
│  │ Manager     │ │             │ │             │ │             │ │
│  │ 📋          │ │ 🔍          │ │ 💻          │ │ ✓           │ │
│  │             │ │             │ │             │ │             │ │
│  │ • Plans     │ │ • Researches│ │ • Generates │ │ • Reviews    │ │
│  │ • Analyzes  │ │ • Gathers   │ │ • Implements│ │ • Optimizes  │ │
│  │ • Coordinates│ │ • Searches │ │ • Tests     │ │ • Validates │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 🚀 Key Features

### Multi-Agent Collaboration
- **Project Manager**: Analyzes requirements, creates project plans, and coordinates workflow
- **Researcher**: Gathers context, researches best practices, and identifies technologies
- **Coder**: Generates clean, production-ready code with proper documentation
- **Reviewer**: Evaluates solutions, suggests improvements, and validates quality

### Real-Time Communication
- WebSocket-based streaming for live agent communication
- Interactive timeline showing agent "thinking" states and progress
- Real-time progress tracking and status updates

### Modern Tech Stack
- **Frontend**: Next.js 14 with App Router, TypeScript, shadcn/ui, Tailwind CSS
- **Backend**: FastAPI with Python 3.11+, WebSocket support, async/await
- **AI Integration**: OpenAI GPT-4 API with structured prompts and context
- **Database**: MongoDB Atlas for persistence, Chroma DB for vector embeddings
- **Deployment**: Docker containers with GitHub Actions CI/CD

### Analytics & Insights
- Performance metrics for each agent
- Quality scores and deployment readiness
- Technology usage tracking
- Historical run analysis with Recharts visualizations

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI (Python 3.11+)
- **AI Integration**: OpenAI GPT-4 API
- **Database**: MongoDB Atlas + Chroma DB
- **WebSocket**: FastAPI WebSocket support
- **Orchestration**: Custom agent workflow engine

### Infrastructure
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel (Frontend) + Render/Railway (Backend)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- MongoDB (local or Atlas)
- OpenAI API key

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/taskforge.git
   cd taskforge
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   cp env.example .env
   # Edit .env with your API keys
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   cp env.local.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Environment Configuration**
   
   **Backend (.env)**:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   MONGODB_URL=mongodb://localhost:27017/taskforge
   CHROMA_PERSIST_DIRECTORY=./chroma_db
   PORT=8000
   ```

   **Frontend (.env.local)**:
   ```env
   BACKEND_URL=http://localhost:8000
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_WS_URL=ws://localhost:8000
   ```

5. **Run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

   Or run individually:
   ```bash
   # Terminal 1 - Backend
   cd backend && uvicorn main:app --reload

   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## 🤖 Agent Workflow

### Sequential Execution
1. **Project Manager** analyzes the user request and creates a structured project plan
2. **Researcher** gathers context, researches best practices, and identifies technologies
3. **Coder** generates clean, production-ready code based on requirements
4. **Reviewer** evaluates the solution, suggests improvements, and validates quality

### Message Flow
```json
{
  "agent": "Project Manager",
  "input": "Build a web scraper for news articles",
  "output": "Project plan with 5 deliverables and timeline",
  "timestamp": "2024-01-15T10:30:00Z",
  "metadata": {
    "subtasks": ["Setup environment", "Implement scraper", "Add sentiment analysis"],
    "timeline": "2-3 days",
    "deliverables": ["Working scraper", "Documentation", "Tests"]
  }
}
```

## 📊 Analytics Dashboard

The analytics dashboard provides insights into:
- **Agent Performance**: Message counts, success rates, response times
- **Quality Metrics**: Code quality scores, deployment readiness
- **Technology Usage**: Most used frameworks and tools
- **Trends**: Performance over time, success rates

## 🔧 API Endpoints

### Task Runs
- `POST /api/runs/start` - Start a new task run
- `GET /api/runs` - Get task run history
- `GET /api/runs/{run_id}` - Get specific task run

### Analytics
- `GET /api/analytics/overview` - Overall analytics
- `GET /api/analytics/performance` - Agent performance metrics
- `GET /api/analytics/trends` - Performance trends

### WebSocket
- `WS /ws/{run_id}` - Real-time agent communication

## 🚀 Deployment

### Production Deployment

1. **Frontend (Vercel)**
   ```bash
   cd frontend
   vercel --prod
   ```

2. **Backend (Render/Railway)**
   - Connect your GitHub repository
   - Set environment variables
   - Deploy with Dockerfile

3. **Database**
   - MongoDB Atlas for production
   - Configure connection strings

### Environment Variables
Set these in your deployment platform:
- `OPENAI_API_KEY`
- `MONGODB_URL`
- `CHROMA_PERSIST_DIRECTORY`
- `FRONTEND_URL`

## 🧪 Testing

### Backend Tests
```bash
cd backend
python -m pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Integration Tests
```bash
docker-compose -f docker-compose.test.yml up --build
```

## 📈 Performance Considerations

- **Agent Response Time**: Optimized prompts and context management
- **WebSocket Efficiency**: Minimal message overhead
- **Database Indexing**: Optimized MongoDB queries
- **Caching**: Chroma DB for vector similarity search
- **Scalability**: Horizontal scaling with load balancers

## 🔒 Security

- **API Keys**: Environment variable management
- **CORS**: Configured for production domains
- **Input Validation**: Pydantic models for data validation
- **Rate Limiting**: Implemented for API endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Next.js team for the amazing framework
- FastAPI for the high-performance backend
- shadcn/ui for beautiful components
- MongoDB and Chroma for data persistence

## 📞 Support

For support, email support@taskforge.ai or join our Discord community.

---

**TaskForge AI Platform** - Where AI agents collaborate to build the future of development.