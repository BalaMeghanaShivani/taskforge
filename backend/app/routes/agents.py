from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from app.models.schemas import AgentType
from app.services.database import DatabaseService

router = APIRouter()
database = DatabaseService()

@router.get("/")
async def get_agents():
    """Get available AI agents"""
    agents = [
        {
            "type": AgentType.PROJECT_MANAGER,
            "name": "Project Manager",
            "icon": "📋",
            "color": "purple",
            "description": "Analyzes requirements and creates project plans"
        },
        {
            "type": AgentType.RESEARCHER,
            "name": "Researcher",
            "icon": "🔍",
            "color": "blue",
            "description": "Gathers context and researches best practices"
        },
        {
            "type": AgentType.CODER,
            "name": "Coder",
            "icon": "💻",
            "color": "green",
            "description": "Generates clean, production-ready code"
        },
        {
            "type": AgentType.REVIEWER,
            "name": "Reviewer",
            "icon": "✓",
            "color": "orange",
            "description": "Reviews code quality and provides recommendations"
        }
    ]
    return agents

@router.get("/{agent_type}/performance")
async def get_agent_performance(agent_type: AgentType):
    """Get performance metrics for a specific agent"""
    performance_data = await database.get_agent_performance()
    agent_data = performance_data.get(agent_type.value)
    
    if not agent_data:
        raise HTTPException(status_code=404, detail="Agent performance data not found")
    
    return agent_data
