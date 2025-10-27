from abc import ABC, abstractmethod
from typing import Dict, Any, Optional
from app.models.schemas import AgentType, AgentResponse
import uuid
from datetime import datetime

class BaseAgent(ABC):
    def __init__(self, agent_type: AgentType, name: str, icon: str, color: str):
        self.agent_type = agent_type
        self.name = name
        self.icon = icon
        self.color = color
        self.id = str(uuid.uuid4())
    
    @abstractmethod
    async def process(self, input_data: str, context: Optional[Dict[str, Any]] = None) -> AgentResponse:
        """Process the input and return agent response"""
        pass
    
    def _create_response(self, input_data: str, output: str, metadata: Optional[Dict[str, Any]] = None) -> AgentResponse:
        return AgentResponse(
            agent_type=self.agent_type,
            input=input_data,
            output=output,
            timestamp=datetime.utcnow(),
            metadata=metadata or {}
        )
