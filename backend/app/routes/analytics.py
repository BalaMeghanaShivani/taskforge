from fastapi import APIRouter, HTTPException
from typing import Dict, Any
from app.services.database import DatabaseService

router = APIRouter()
database = DatabaseService()

@router.get("/overview")
async def get_analytics_overview():
    """Get overall analytics overview"""
    try:
        analytics_data = await database.get_analytics_data()
        return analytics_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/performance")
async def get_agent_performance():
    """Get performance metrics for all agents"""
    try:
        performance_data = await database.get_agent_performance()
        return performance_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/trends")
async def get_performance_trends():
    """Get performance trends over time"""
    try:
        # This would typically involve time-series analysis
        # For now, return mock data
        trends = {
            "daily_runs": [
                {"date": "2024-01-01", "count": 5},
                {"date": "2024-01-02", "count": 8},
                {"date": "2024-01-03", "count": 12},
                {"date": "2024-01-04", "count": 7},
                {"date": "2024-01-05", "count": 15}
            ],
            "quality_scores": [
                {"date": "2024-01-01", "score": 7.2},
                {"date": "2024-01-02", "score": 7.8},
                {"date": "2024-01-03", "score": 8.1},
                {"date": "2024-01-04", "score": 7.9},
                {"date": "2024-01-05", "score": 8.3}
            ]
        }
        return trends
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
