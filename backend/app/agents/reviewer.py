from app.agents.base_agent import BaseAgent
from app.models.schemas import AgentType, AgentResponse
from typing import Dict, Any, Optional
import openai
import os

class ReviewerAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_type=AgentType.REVIEWER,
            name="Reviewer",
            icon="✓",
            color="orange"
        )
        api_key = os.getenv("OPENAI_API_KEY")
        if api_key and api_key != "your_openai_api_key_here":
            self.client = openai.OpenAI(api_key=api_key)
        else:
            self.client = None
    
    async def process(self, input_data: str, context: Optional[Dict[str, Any]] = None) -> AgentResponse:
        """Review and evaluate the complete solution"""
        
        # Gather all previous agent outputs
        project_plan = context.get("project_plan", "") if context else ""
        research_findings = context.get("research_findings", "") if context else ""
        code_solution = context.get("code_solution", "") if context else ""
        
        prompt = f"""
        You are a Reviewer AI agent. Your role is to:
        1. Evaluate the complete solution against the original requirements
        2. Check code quality, best practices, and potential issues
        3. Suggest improvements and optimizations
        4. Provide final validation and recommendations
        
        Original Request: {input_data}
        
        Project Plan: {project_plan}
        Research Findings: {research_findings}
        Code Solution: {code_solution}
        
        Please provide:
        - Overall solution assessment
        - Code quality review
        - Security considerations
        - Performance analysis
        - Improvement suggestions
        - Final recommendations
        - Deployment readiness score (1-10)
        
        Format your response as a comprehensive review report.
        """
        
        try:
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.5,
                max_tokens=1500
            )
            
            output = response.choices[0].message.content
            
            metadata = {
                "quality_score": self._extract_quality_score(output),
                "issues_found": self._extract_issues(output),
                "improvements": self._extract_improvements(output),
                "deployment_readiness": self._extract_deployment_score(output),
                "security_concerns": self._extract_security_concerns(output)
            }
            
            return self._create_response(input_data, output, metadata)
            
        except Exception as e:
            error_output = f"Error in review process: {str(e)}"
            return self._create_response(input_data, error_output, {"error": str(e)})
    
    def _extract_quality_score(self, output: str) -> int:
        """Extract overall quality score from review"""
        # Look for score patterns in the output
        lines = output.split('\n')
        for line in lines:
            if 'score' in line.lower() and any(char.isdigit() for char in line):
                # Extract first number found
                for char in line:
                    if char.isdigit():
                        return int(char)
        return 7  # Default score
    
    def _extract_issues(self, output: str) -> list:
        """Extract identified issues"""
        lines = output.split('\n')
        issues = []
        
        for line in lines:
            if any(keyword in line.lower() for keyword in ['issue', 'problem', 'concern', 'error', 'bug']):
                issues.append(line.strip())
        
        return issues[:5]
    
    def _extract_improvements(self, output: str) -> list:
        """Extract suggested improvements"""
        lines = output.split('\n')
        improvements = []
        
        for line in lines:
            if any(keyword in line.lower() for keyword in ['improve', 'suggest', 'recommend', 'optimize', 'enhance']):
                improvements.append(line.strip())
        
        return improvements[:5]
    
    def _extract_deployment_score(self, output: str) -> int:
        """Extract deployment readiness score"""
        lines = output.split('\n')
        for line in lines:
            if 'deployment' in line.lower() and any(char.isdigit() for char in line):
                for char in line:
                    if char.isdigit():
                        return int(char)
        return 8  # Default deployment score
    
    def _extract_security_concerns(self, output: str) -> list:
        """Extract security-related concerns"""
        lines = output.split('\n')
        security_concerns = []
        
        for line in lines:
            if any(keyword in line.lower() for keyword in ['security', 'vulnerability', 'risk', 'safe', 'protect']):
                security_concerns.append(line.strip())
        
        return security_concerns[:3]
