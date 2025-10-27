from app.agents.base_agent import BaseAgent
from app.models.schemas import AgentType, AgentResponse
from typing import Dict, Any, Optional
import openai
import os

class ProjectManagerAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_type=AgentType.PROJECT_MANAGER,
            name="Project Manager",
            icon="📋",
            color="purple"
        )
        api_key = os.getenv("OPENAI_API_KEY")
        if api_key and api_key != "your_openai_api_key_here":
            self.client = openai.OpenAI(api_key=api_key)
        else:
            self.client = None
    
    async def process(self, input_data: str, context: Optional[Dict[str, Any]] = None) -> AgentResponse:
        """Analyze user request and create project plan"""
        
        prompt = f"""
        You are a Project Manager AI agent. Your role is to:
        1. Understand the user's request
        2. Break it down into clear, actionable sub-tasks
        3. Create a project timeline and deliverables
        
        User Request: {input_data}
        
        Please provide:
        - Project overview and objectives
        - Key deliverables and milestones
        - Estimated timeline
        - Required resources and dependencies
        - Success criteria
        
        Format your response as a structured project plan.
        """
        
        try:
            if self.client is None:
                # Mock response when OpenAI API key is not configured
                output = f"""
# Project Plan for: {input_data}

## Overview
This is a mock project plan generated for demonstration purposes. To get real AI-generated project plans, please configure your OpenAI API key.

## Key Deliverables
1. Requirements Analysis
2. Technical Implementation
3. Testing and Validation
4. Documentation

## Timeline
Estimated duration: 2-3 weeks

## Next Steps
1. Configure OpenAI API key in .env file
2. Restart the backend server
3. Try the task again for real AI-generated results
                """
                
                metadata = {
                    "subtasks": ["Requirements Analysis", "Technical Implementation", "Testing", "Documentation"],
                    "timeline": "2-3 weeks",
                    "deliverables": ["Requirements Analysis", "Technical Implementation", "Testing and Validation", "Documentation"]
                }
                
                return self._create_response(input_data, output, metadata)
            
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=1000
            )
            
            output = response.choices[0].message.content
            
            metadata = {
                "subtasks": self._extract_subtasks(output),
                "timeline": self._extract_timeline(output),
                "deliverables": self._extract_deliverables(output)
            }
            
            return self._create_response(input_data, output, metadata)
            
        except Exception as e:
            error_output = f"Error in project planning: {str(e)}"
            return self._create_response(input_data, error_output, {"error": str(e)})
    
    def _extract_subtasks(self, output: str) -> list:
        """Extract subtasks from project plan output"""
        # Simple extraction logic - can be enhanced with NLP
        lines = output.split('\n')
        subtasks = []
        for line in lines:
            if any(keyword in line.lower() for keyword in ['task', 'step', 'deliverable', 'milestone']):
                subtasks.append(line.strip())
        return subtasks[:5]  # Limit to 5 subtasks
    
    def _extract_timeline(self, output: str) -> str:
        """Extract timeline information"""
        # Simple extraction - look for time-related keywords
        if 'timeline' in output.lower() or 'schedule' in output.lower():
            return "Timeline identified in project plan"
        return "Timeline to be determined"
    
    def _extract_deliverables(self, output: str) -> list:
        """Extract deliverables from output"""
        lines = output.split('\n')
        deliverables = []
        for line in lines:
            if any(keyword in line.lower() for keyword in ['deliverable', 'output', 'result', 'product']):
                deliverables.append(line.strip())
        return deliverables[:3]  # Limit to 3 deliverables
