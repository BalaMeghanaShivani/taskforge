# TaskForge AI Platform - Architecture

## System Architecture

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

## Data Flow

```
User Input → Task Input Component → FastAPI Backend → Agent Orchestrator
                                                      ↓
WebSocket ← Agent Timeline ← WebSocket Manager ← Agent Processing
    ↓
Real-time Updates → Frontend State → UI Components
```

## Agent Communication Protocol

### Message Format
```json
{
  "type": "agent_message",
  "agent_name": "Project Manager",
  "agent_icon": "📋",
  "agent_color": "purple",
  "message_type": "action",
  "content": "Analyzing requirements and creating project plan...",
  "timestamp": "2024-01-15T10:30:00Z",
  "metadata": {
    "subtasks": ["Setup", "Implement", "Test"],
    "timeline": "2-3 days"
  }
}
```

### WebSocket Events
- `agent_message`: Agent communication
- `progress_update`: Workflow progress
- `completion`: Task completion
- `error`: Error handling

## Database Schema

### TaskRun Collection
```json
{
  "_id": "run_id",
  "user_input": "Build a web scraper",
  "status": "completed",
  "created_at": "2024-01-15T10:00:00Z",
  "completed_at": "2024-01-15T10:30:00Z",
  "messages": [AgentMessage],
  "final_output": "Complete solution...",
  "analytics": {
    "total_messages": 12,
    "execution_time": 1800,
    "code_quality_score": 8.5,
    "deployment_readiness": 9.0,
    "technologies_used": ["python", "requests", "beautifulsoup"]
  }
}
```

## API Endpoints

### REST API
- `POST /api/runs/start` - Start task execution
- `GET /api/runs` - Get task history
- `GET /api/runs/{run_id}` - Get specific task
- `GET /api/analytics/overview` - Analytics overview
- `GET /api/analytics/performance` - Agent performance

### WebSocket API
- `WS /ws/{run_id}` - Real-time communication

## Security Considerations

- API key management through environment variables
- CORS configuration for production domains
- Input validation with Pydantic models
- Rate limiting for API endpoints
- WebSocket connection validation

## Performance Optimizations

- Async/await for non-blocking operations
- WebSocket for real-time communication
- MongoDB indexing for fast queries
- Chroma DB for vector similarity search
- Frontend state management optimization
- Component memoization with React.memo

## Deployment Architecture

### Development
```
Frontend (localhost:3000) ←→ Backend (localhost:8000) ←→ MongoDB (localhost:27017)
```

### Production
```
Vercel (Frontend) ←→ Render/Railway (Backend) ←→ MongoDB Atlas
```

## Monitoring & Observability

- Application logs for debugging
- Performance metrics tracking
- Error handling and reporting
- Analytics dashboard for insights
- Health check endpoints
