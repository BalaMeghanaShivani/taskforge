from fastapi import APIRouter, HTTPException, BackgroundTasks
from typing import List, Optional
import uuid
from app.models.schemas import RunRequest, RunResponse, TaskRun
from app.services.agent_orchestrator import AgentOrchestrator
from app.services.websocket_manager import WebSocketManager

router = APIRouter()

# Initialize services
websocket_manager = WebSocketManager()
agent_orchestrator = AgentOrchestrator(websocket_manager)

@router.post("/start", response_model=RunResponse)
async def start_task_run(request: RunRequest, background_tasks: BackgroundTasks):
    """Start a new task run with AI agents"""
    try:
        # Generate a unique run ID if not provided
        run_id = request.run_id or str(uuid.uuid4())
        
        # Start the task run in the background
        background_tasks.add_task(
            agent_orchestrator.run_task,
            request.user_input,
            run_id
        )
        
        return RunResponse(
            run_id=run_id,
            status="started",
            message="Task run started successfully"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{run_id}", response_model=TaskRun)
async def get_task_run(run_id: str):
    """Get a specific task run by ID"""
    task_run = await agent_orchestrator.database.get_task_run(run_id)
    if not task_run:
        raise HTTPException(status_code=404, detail="Task run not found")
    return task_run

@router.get("/", response_model=List[TaskRun])
async def get_task_runs(limit: int = 50, skip: int = 0):
    """Get recent task runs"""
    return await agent_orchestrator.database.get_task_runs(limit, skip)

@router.delete("/{run_id}")
async def delete_task_run(run_id: str):
    """Delete a task run"""
    result = await agent_orchestrator.database.task_runs.delete_one({"_id": run_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Task run not found")
    return {"message": "Task run deleted successfully"}
