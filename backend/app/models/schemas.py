from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class AgentType(str, Enum):
    PROJECT_MANAGER = "project_manager"
    RESEARCHER = "researcher"
    CODER = "coder"
    REVIEWER = "reviewer"

class MessageType(str, Enum):
    THINKING = "thinking"
    ACTION = "action"
    COMPLETE = "complete"
    ERROR = "error"

class AgentMessage(BaseModel):
    id: str
    agent_type: AgentType
    agent_name: str
    agent_icon: str
    agent_color: str
    message_type: MessageType
    content: str
    timestamp: datetime
    metadata: Optional[Dict[str, Any]] = None

class TaskRun(BaseModel):
    id: str
    user_input: str
    status: str  # "running", "completed", "failed"
    created_at: datetime
    completed_at: Optional[datetime] = None
    messages: List[AgentMessage] = []
    final_output: Optional[str] = None
    analytics: Optional[Dict[str, Any]] = None

class AgentResponse(BaseModel):
    agent_type: AgentType
    input: str
    output: str
    timestamp: datetime
    metadata: Optional[Dict[str, Any]] = None

class RunRequest(BaseModel):
    user_input: str
    run_id: Optional[str] = None

class RunResponse(BaseModel):
    run_id: str
    status: str
    message: str
