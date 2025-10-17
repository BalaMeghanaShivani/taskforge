import { Agent } from '../types/Agent';

export const agents: Agent[] = [
  {
    id: 'pm',
    name: 'Project Manager',
    role: 'Planning & Coordination',
    color: 'purple',
    icon: '📋',
    description: 'Plans project milestones and coordinates team workflow',
    isActive: false,
  },
  {
    id: 'researcher',
    name: 'Researcher',
    role: 'Analysis & Requirements',
    color: 'blue',
    icon: '🔍',
    description: 'Gathers requirements and researches best practices',
    isActive: false,
  },
  {
    id: 'coder',
    name: 'Coder',
    role: 'Implementation',
    color: 'green',
    icon: '💻',
    description: 'Implements the solution based on specifications',
    isActive: false,
  },
  {
    id: 'reviewer',
    name: 'Reviewer',
    role: 'Quality Assurance',
    color: 'orange',
    icon: '✓',
    description: 'Reviews code quality and validates implementation',
    isActive: false,
  },
];

export const getAgentActions = (agentId: string, userInput: string): string[] => {
  const actions: { [key: string]: string[] } = {
    pm: [
      `Analyzing project requirements: "${userInput}"`,
      'Creating project timeline and milestones',
      'Defining success criteria and deliverables',
      'Setting up project structure and dependencies',
      'Coordinating with team for project kickoff'
    ],
    researcher: [
      'Researching industry best practices and standards',
      'Analyzing similar projects and case studies',
      'Gathering technical requirements and constraints',
      'Identifying potential challenges and solutions',
      'Compiling comprehensive research findings'
    ],
    coder: [
      'Setting up development environment and tools',
      'Implementing core functionality and features',
      'Writing clean, maintainable code with proper documentation',
      'Integrating components and testing functionality',
      'Optimizing performance and handling edge cases'
    ],
    reviewer: [
      'Reviewing code quality and architecture',
      'Testing functionality and identifying bugs',
      'Validating against requirements and specifications',
      'Performing security and performance audits',
      'Finalizing project with quality assurance sign-off'
    ],
  };

  return actions[agentId] || [];
};
