from typing import Dict, Any, Optional
import uuid
from datetime import datetime
import asyncio

from app.agents.project_manager import ProjectManagerAgent
from app.agents.researcher import ResearcherAgent
from app.agents.coder import CoderAgent
from app.agents.reviewer import ReviewerAgent
from app.services.websocket_manager import WebSocketManager
from app.services.database import DatabaseService
from app.models.schemas import TaskRun, AgentMessage, MessageType, AgentType

class AgentOrchestrator:
    def __init__(self, websocket_manager: WebSocketManager):
        self.websocket_manager = websocket_manager
        self.database = DatabaseService()
        
        # Initialize agents
        self.agents = {
            AgentType.PROJECT_MANAGER: ProjectManagerAgent(),
            AgentType.RESEARCHER: ResearcherAgent(),
            AgentType.CODER: CoderAgent(),
            AgentType.REVIEWER: ReviewerAgent()
        }
        
        # Agent execution order
        self.execution_order = [
            AgentType.PROJECT_MANAGER,
            AgentType.RESEARCHER,
            AgentType.CODER,
            AgentType.REVIEWER
        ]
    
    async def run_task(self, user_input: str, run_id: Optional[str] = None) -> str:
        """Execute the complete agent workflow"""
        if not run_id:
            run_id = str(uuid.uuid4())
        
        # Create task run record
        task_run = TaskRun(
            id=run_id,
            user_input=user_input,
            status="running",
            created_at=datetime.utcnow()
        )
        
        await self.database.save_task_run(task_run)
        
        try:
            # Execute agents in sequence
            context = {}
            messages = []
            
            for i, agent_type in enumerate(self.execution_order):
                agent = self.agents[agent_type]
                
                # Send progress update
                progress = int((i / len(self.execution_order)) * 100)
                await self.websocket_manager.send_progress_update(
                    run_id, progress, agent.name
                )
                
                # Send thinking message
                await self.websocket_manager.send_agent_message(
                    run_id, agent.name, agent.icon, agent.color,
                    "thinking", f"{agent.name} is analyzing the task..."
                )
                
                # Simulate thinking time
                await asyncio.sleep(2)
                
                # Process with agent
                agent_response = await agent.process(user_input, context)
                
                # Create message record
                message = AgentMessage(
                    id=str(uuid.uuid4()),
                    agent_type=agent_type,
                    agent_name=agent.name,
                    agent_icon=agent.icon,
                    agent_color=agent.color,
                    message_type=MessageType.ACTION,
                    content=agent_response.output,
                    timestamp=agent_response.timestamp,
                    metadata=agent_response.metadata
                )
                
                messages.append(message)
                
                # Send action message
                await self.websocket_manager.send_agent_message(
                    run_id, agent.name, agent.icon, agent.color,
                    "action", agent_response.output, agent_response.metadata
                )
                
                # Update context for next agent
                context[f"{agent_type.value}_output"] = agent_response.output
                context[f"{agent_type.value}_metadata"] = agent_response.metadata
                
                # Simulate processing time
                await asyncio.sleep(3)
            
            # Generate final output
            final_output = await self._generate_final_output(context)
            
            # Calculate analytics
            analytics = await self._calculate_analytics(messages, context)
            
            # Update task run
            task_run.status = "completed"
            task_run.completed_at = datetime.utcnow()
            task_run.messages = messages
            task_run.final_output = final_output
            task_run.analytics = analytics
            
            await self.database.save_task_run(task_run)
            
            # Send completion
            await self.websocket_manager.send_completion(run_id, final_output, analytics)
            
            return run_id
            
        except Exception as e:
            # Handle errors
            task_run.status = "failed"
            task_run.completed_at = datetime.utcnow()
            await self.database.save_task_run(task_run)
            
            await self.websocket_manager.send_error(run_id, str(e))
            raise e
    
    async def _generate_final_output(self, context: Dict[str, Any]) -> str:
        """Generate final comprehensive output from all agent results"""
        
        project_output = context.get("project_manager_output", "")
        research_output = context.get("researcher_output", "")
        code_output = context.get("coder_output", "")
        review_output = context.get("reviewer_output", "")
        
        final_output = f"""
# TaskForge AI Collaboration Results

## Project Overview
{project_output}

## Research & Analysis
{research_output}

## Implementation
{code_output}

## Review & Recommendations
{review_output}

---
*Generated by TaskForge AI Platform - Multi-Agent Collaboration System*
        """
        
        return final_output.strip()
    
    async def _calculate_analytics(self, messages: list, context: Dict[str, Any]) -> Dict[str, Any]:
        """Calculate analytics from the task run"""
        
        analytics = {
            "total_messages": len(messages),
            "execution_time": 0,  # Will be calculated from timestamps
            "agent_performance": {},
            "code_quality_score": 0,
            "deployment_readiness": 0,
            "technologies_used": [],
            "issues_identified": 0,
            "improvements_suggested": 0
        }
        
        # Extract analytics from each agent's metadata
        for message in messages:
            metadata = message.metadata or {}
            
            if message.agent_type == AgentType.PROJECT_MANAGER:
                analytics["subtasks_created"] = len(metadata.get("subtasks", []))
                analytics["deliverables_defined"] = len(metadata.get("deliverables", []))
            
            elif message.agent_type == AgentType.RESEARCHER:
                analytics["technologies_used"].extend(metadata.get("technologies", []))
                analytics["research_sources"] = len(metadata.get("references", []))
            
            elif message.agent_type == AgentType.CODER:
                analytics["code_blocks_generated"] = len(metadata.get("code_blocks", []))
                analytics["technologies_used"].extend(metadata.get("technologies_used", []))
            
            elif message.agent_type == AgentType.REVIEWER:
                analytics["code_quality_score"] = metadata.get("quality_score", 0)
                analytics["deployment_readiness"] = metadata.get("deployment_readiness", 0)
                analytics["issues_identified"] = len(metadata.get("issues_found", []))
                analytics["improvements_suggested"] = len(metadata.get("improvements", []))
        
        # Remove duplicates from technologies
        analytics["technologies_used"] = list(set(analytics["technologies_used"]))
        
        return analytics
