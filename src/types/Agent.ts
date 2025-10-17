export interface Agent {
  id: string;
  name: string;
  role: string;
  color: string;
  icon: string;
  description: string;
  isActive: boolean;
}

export interface Message {
  id: string;
  agentId: string;
  agentName: string;
  agentColor: string;
  agentIcon: string;
  content: string;
  timestamp: Date;
  type: 'action' | 'thinking' | 'complete';
}

export interface CodeFile {
  id: string;
  name: string;
  language: string;
  content: string;
  agent: string;
  timestamp: Date;
}

export interface ProjectState {
  isRunning: boolean;
  currentAgentIndex: number;
  progress: number;
  messages: Message[];
  userInput: string;
  codeFiles: CodeFile[];
}
