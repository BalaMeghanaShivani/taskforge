from motor.motor_asyncio import AsyncIOMotorClient
from typing import List, Optional, Dict, Any
from datetime import datetime
import os
from app.models.schemas import TaskRun, AgentMessage

class DatabaseService:
    def __init__(self):
        self.client = AsyncIOMotorClient(os.getenv("MONGODB_URL", "mongodb://localhost:27017"))
        self.db = self.client.taskforge
        self.task_runs = self.db.task_runs
        self.analytics = self.db.analytics
    
    async def save_task_run(self, task_run: TaskRun):
        """Save a task run to the database"""
        task_dict = task_run.dict()
        task_dict["_id"] = task_run.id
        await self.task_runs.replace_one(
            {"_id": task_run.id}, 
            task_dict, 
            upsert=True
        )
    
    async def get_task_run(self, run_id: str) -> Optional[TaskRun]:
        """Get a task run by ID"""
        task_dict = await self.task_runs.find_one({"_id": run_id})
        if task_dict:
            task_dict.pop("_id", None)
            return TaskRun(**task_dict)
        return None
    
    async def get_task_runs(self, limit: int = 50, skip: int = 0) -> List[TaskRun]:
        """Get recent task runs"""
        cursor = self.task_runs.find().sort("created_at", -1).skip(skip).limit(limit)
        tasks = []
        async for task_dict in cursor:
            task_dict.pop("_id", None)
            tasks.append(TaskRun(**task_dict))
        return tasks
    
    async def get_analytics_data(self) -> Dict[str, Any]:
        """Get aggregated analytics data"""
        pipeline = [
            {
                "$group": {
                    "_id": None,
                    "total_runs": {"$sum": 1},
                    "completed_runs": {
                        "$sum": {"$cond": [{"$eq": ["$status", "completed"]}, 1, 0]}
                    },
                    "failed_runs": {
                        "$sum": {"$cond": [{"$eq": ["$status", "failed"]}, 1, 0]}
                    },
                    "avg_execution_time": {"$avg": "$analytics.execution_time"},
                    "avg_quality_score": {"$avg": "$analytics.code_quality_score"},
                    "avg_deployment_readiness": {"$avg": "$analytics.deployment_readiness"}
                }
            }
        ]
        
        result = await self.task_runs.aggregate(pipeline).to_list(1)
        if result:
            return result[0]
        return {}
    
    async def get_agent_performance(self) -> Dict[str, Any]:
        """Get performance metrics for each agent"""
        pipeline = [
            {"$unwind": "$messages"},
            {
                "$group": {
                    "_id": "$messages.agent_type",
                    "total_messages": {"$sum": 1},
                    "avg_response_time": {"$avg": "$messages.response_time"},
                    "success_rate": {
                        "$avg": {"$cond": [{"$ne": ["$messages.metadata.error", None]}, 0, 1]}
                    }
                }
            }
        ]
        
        results = await self.task_runs.aggregate(pipeline).to_list(None)
        return {result["_id"]: result for result in results}
    
    async def close(self):
        """Close database connection"""
        self.client.close()
