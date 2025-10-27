from fastapi import WebSocket
from typing import Dict, List
import json
import asyncio
from datetime import datetime

class WebSocketManager:
    def __init__(self):
        self.active_connections: Dict[str, WebSocket] = {}
    
    async def connect(self, websocket: WebSocket, run_id: str):
        await websocket.accept()
        self.active_connections[run_id] = websocket
    
    def disconnect(self, run_id: str):
        if run_id in self.active_connections:
            del self.active_connections[run_id]
    
    async def send_message(self, run_id: str, message: dict):
        if run_id in self.active_connections:
            try:
                await self.active_connections[run_id].send_text(json.dumps(message))
            except Exception as e:
                print(f"Error sending message to {run_id}: {e}")
                self.disconnect(run_id)
    
    async def send_agent_message(self, run_id: str, agent_name: str, agent_icon: str, 
                               agent_color: str, message_type: str, content: str, 
                               metadata: dict = None):
        message = {
            "type": "agent_message",
            "agent_name": agent_name,
            "agent_icon": agent_icon,
            "agent_color": agent_color,
            "message_type": message_type,
            "content": content,
            "timestamp": datetime.utcnow().isoformat(),
            "metadata": metadata or {}
        }
        await self.send_message(run_id, message)
    
    async def send_progress_update(self, run_id: str, progress: int, current_agent: str):
        message = {
            "type": "progress_update",
            "progress": progress,
            "current_agent": current_agent,
            "timestamp": datetime.utcnow().isoformat()
        }
        await self.send_message(run_id, message)
    
    async def send_completion(self, run_id: str, final_output: str, analytics: dict):
        message = {
            "type": "completion",
            "final_output": final_output,
            "analytics": analytics,
            "timestamp": datetime.utcnow().isoformat()
        }
        await self.send_message(run_id, message)
    
    async def send_error(self, run_id: str, error_message: str):
        message = {
            "type": "error",
            "error_message": error_message,
            "timestamp": datetime.utcnow().isoformat()
        }
        await self.send_message(run_id, message)
