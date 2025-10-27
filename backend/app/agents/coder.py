from app.agents.base_agent import BaseAgent
from app.models.schemas import AgentType, AgentResponse
from typing import Dict, Any, Optional
import openai
import os
import subprocess
import tempfile

class CoderAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            agent_type=AgentType.CODER,
            name="Coder",
            icon="💻",
            color="green"
        )
        api_key = os.getenv("OPENAI_API_KEY")
        if api_key and api_key != "your_openai_api_key_here":
            self.client = openai.OpenAI(api_key=api_key)
        else:
            self.client = None
    
    async def process(self, input_data: str, context: Optional[Dict[str, Any]] = None) -> AgentResponse:
        """Generate code solutions based on project requirements"""
        
        # Extract project and research context
        project_context = context.get("project_plan", "") if context else ""
        research_context = context.get("research_findings", "") if context else ""
        
        prompt = f"""
        You are a Coder AI agent. Your role is to:
        1. Generate clean, production-ready code solutions
        2. Implement the project requirements using best practices
        3. Include proper error handling and documentation
        4. Write tests and examples where appropriate
        
        Project Plan: {project_context}
        Research Findings: {research_context}
        User Request: {input_data}
        
        Please provide:
        - Complete code implementation
        - Setup instructions
        - Usage examples
        - Testing approach
        - Deployment considerations
        
        Format your response with clear code blocks and explanations.
        """
        
        try:
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3,  # Lower temperature for more consistent code
                max_tokens=2000
            )
            
            output = response.choices[0].message.content
            
            # Extract and validate code
            code_blocks = self._extract_code_blocks(output)
            validated_code = await self._validate_code(code_blocks)
            
            metadata = {
                "code_blocks": code_blocks,
                "validation_results": validated_code,
                "technologies_used": self._extract_technologies(output),
                "setup_instructions": self._extract_setup_instructions(output)
            }
            
            return self._create_response(input_data, output, metadata)
            
        except Exception as e:
            error_output = f"Error in code generation: {str(e)}"
            return self._create_response(input_data, error_output, {"error": str(e)})
    
    def _extract_code_blocks(self, output: str) -> list:
        """Extract code blocks from the output"""
        code_blocks = []
        lines = output.split('\n')
        current_block = []
        in_code_block = False
        
        for line in lines:
            if line.strip().startswith('```'):
                if in_code_block and current_block:
                    code_blocks.append('\n'.join(current_block))
                    current_block = []
                in_code_block = not in_code_block
            elif in_code_block:
                current_block.append(line)
        
        return code_blocks
    
    async def _validate_code(self, code_blocks: list) -> Dict[str, Any]:
        """Validate generated code"""
        validation_results = {}
        
        for i, code in enumerate(code_blocks):
            if not code.strip():
                continue
                
            # Simple syntax validation for Python
            if any(keyword in code.lower() for keyword in ['def ', 'import ', 'class ']):
                try:
                    # Create temporary file and validate syntax
                    with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
                        f.write(code)
                        temp_file = f.name
                    
                    result = subprocess.run(
                        ['python', '-m', 'py_compile', temp_file],
                        capture_output=True,
                        text=True,
                        timeout=10
                    )
                    
                    validation_results[f"block_{i}"] = {
                        "valid": result.returncode == 0,
                        "errors": result.stderr if result.stderr else None
                    }
                    
                    # Clean up temp file
                    subprocess.run(['rm', temp_file])
                    
                except Exception as e:
                    validation_results[f"block_{i}"] = {
                        "valid": False,
                        "errors": str(e)
                    }
            else:
                validation_results[f"block_{i}"] = {
                    "valid": True,
                    "note": "Non-Python code block"
                }
        
        return validation_results
    
    def _extract_technologies(self, output: str) -> list:
        """Extract technologies used in the code"""
        tech_patterns = {
            'python': ['import ', 'def ', 'class '],
            'javascript': ['function', 'const ', 'let ', 'var '],
            'react': ['import React', 'useState', 'useEffect'],
            'fastapi': ['from fastapi', 'FastAPI'],
            'mongodb': ['pymongo', 'motor'],
            'sql': ['SELECT', 'INSERT', 'UPDATE', 'DELETE']
        }
        
        technologies = []
        for tech, patterns in tech_patterns.items():
            if any(pattern in output for pattern in patterns):
                technologies.append(tech)
        
        return technologies
    
    def _extract_setup_instructions(self, output: str) -> list:
        """Extract setup and installation instructions"""
        lines = output.split('\n')
        instructions = []
        
        for line in lines:
            if any(keyword in line.lower() for keyword in ['install', 'setup', 'pip install', 'npm install', 'run']):
                instructions.append(line.strip())
        
        return instructions[:5]
