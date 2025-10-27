from app.agents.base_agent import BaseAgent
from app.models.schemas import AgentType, AgentResponse
from typing import Dict, Any, Optional
import openai
import os
import httpx

class ResearcherAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_type=AgentType.RESEARCHER,
            name="Researcher",
            icon="🔍",
            color="blue"
        )
        api_key = os.getenv("OPENAI_API_KEY")
        if api_key and api_key != "your_openai_api_key_here":
            self.client = openai.OpenAI(api_key=api_key)
        else:
            self.client = None
    
    async def process(self, input_data: str, context: Optional[Dict[str, Any]] = None) -> AgentResponse:
        """Research and gather context for the project"""
        
        # Extract project details from context if available
        project_context = ""
        if context and "project_plan" in context:
            project_context = context["project_plan"]
        
        prompt = f"""
        You are a Researcher AI agent. Your role is to:
        1. Research best practices and methodologies for the given project
        2. Identify relevant technologies, frameworks, and tools
        3. Gather requirements and specifications
        4. Find similar projects or case studies for reference
        
        Project Context: {project_context}
        User Request: {input_data}
        
        Please provide:
        - Research findings and best practices
        - Recommended technologies and tools
        - Requirements analysis
        - Similar project references
        - Potential challenges and solutions
        
        Format your response as a comprehensive research report.
        """
        
        try:
            # Get web search results if needed
            web_results = await self._web_search(input_data)
            
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "user", "content": prompt},
                    {"role": "assistant", "content": f"Web search results: {web_results}"}
                ],
                temperature=0.7,
                max_tokens=1200
            )
            
            output = response.choices[0].message.content
            
            metadata = {
                "web_search_results": web_results,
                "technologies": self._extract_technologies(output),
                "requirements": self._extract_requirements(output),
                "references": self._extract_references(output)
            }
            
            return self._create_response(input_data, output, metadata)
            
        except Exception as e:
            error_output = f"Error in research: {str(e)}"
            return self._create_response(input_data, error_output, {"error": str(e)})
    
    async def _web_search(self, query: str) -> str:
        """Perform web search for additional context"""
        try:
            # Using a simple search API - can be replaced with Google Search API or others
            async with httpx.AsyncClient() as client:
                # This is a placeholder - in production, use proper search API
                response = await client.get(
                    f"https://api.duckduckgo.com/?q={query}&format=json&no_html=1&skip_disambig=1",
                    timeout=5.0
                )
                if response.status_code == 200:
                    data = response.json()
                    abstracts = [result.get("Abstract", "") for result in data.get("Results", [])[:3]]
                    return " ".join(abstracts)
        except Exception:
            pass
        return "Web search unavailable"
    
    def _extract_technologies(self, output: str) -> list:
        """Extract mentioned technologies"""
        tech_keywords = ["python", "javascript", "react", "node", "api", "database", "framework", "library"]
        technologies = []
        for tech in tech_keywords:
            if tech.lower() in output.lower():
                technologies.append(tech)
        return technologies
    
    def _extract_requirements(self, output: str) -> list:
        """Extract requirements from research output"""
        lines = output.split('\n')
        requirements = []
        for line in lines:
            if any(keyword in line.lower() for keyword in ['requirement', 'need', 'must', 'should']):
                requirements.append(line.strip())
        return requirements[:5]
    
    def _extract_references(self, output: str) -> list:
        """Extract references and links"""
        lines = output.split('\n')
        references = []
        for line in lines:
            if any(keyword in line.lower() for keyword in ['reference', 'link', 'source', 'example']):
                references.append(line.strip())
        return references[:3]
