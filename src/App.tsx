import React, { useState, useCallback } from 'react';
import { Agent, Message, ProjectState } from './types/Agent';
import { agents, getAgentActions } from './data/agents';
import AgentCard from './components/AgentCard';
import MessageFeed from './components/MessageFeed';
import ProgressBar from './components/ProgressBar';
import UserInput from './components/UserInput';

function App() {
  const [projectState, setProjectState] = useState<ProjectState>({
    isRunning: false,
    currentAgentIndex: 0,
    progress: 0,
    messages: [],
    userInput: '',
  });

  const addMessage = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    };
    
    setProjectState(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage],
    }));
  }, []);

  const updateAgentStatus = useCallback((agentIndex: number, isActive: boolean) => {
    setProjectState(prev => ({
      ...prev,
      currentAgentIndex: agentIndex,
    }));
  }, []);

  const simulateAgentWork = useCallback(async (agent: Agent, userInput: string) => {
    const actions = getAgentActions(agent.id, userInput);
    
    // Add thinking message
    addMessage({
      agentId: agent.id,
      agentName: agent.name,
      agentColor: agent.color,
      agentIcon: agent.icon,
      content: `${agent.name} is analyzing the requirements...`,
      type: 'thinking',
    });

    // Simulate thinking time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Execute each action with delays
    for (let i = 0; i < actions.length; i++) {
      const action = actions[i];
      
      addMessage({
        agentId: agent.id,
        agentName: agent.name,
        agentColor: agent.color,
        agentIcon: agent.icon,
        content: action,
        type: 'action',
      });

      // Simulate work time between actions
      if (i < actions.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000));
      }
    }

    // Add completion message
    addMessage({
      agentId: agent.id,
      agentName: agent.name,
      agentColor: agent.color,
      agentIcon: agent.icon,
      content: `${agent.name} has completed their tasks!`,
      type: 'complete',
    });

    // Update progress
    const progressIncrement = 25;
    setProjectState(prev => ({
      ...prev,
      progress: Math.min(prev.progress + progressIncrement, 100),
    }));
  }, [addMessage]);

  const startProject = useCallback(async () => {
    if (!projectState.userInput.trim() || projectState.isRunning) return;

    setProjectState(prev => ({
      ...prev,
      isRunning: true,
      currentAgentIndex: 0,
      progress: 0,
      messages: [],
    }));

    // Add initial project message
    addMessage({
      agentId: 'system',
      agentName: 'System',
      agentColor: 'purple',
      agentIcon: '🚀',
      content: `Starting new project: "${projectState.userInput}"`,
      type: 'action',
    });

    // Execute each agent sequentially
    for (let i = 0; i < agents.length; i++) {
      const agent = agents[i];
      
      // Update active agent
      updateAgentStatus(i, true);
      
      // Simulate agent work
      await simulateAgentWork(agent, projectState.userInput);
      
      // Brief pause between agents
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Project completion
    addMessage({
      agentId: 'system',
      agentName: 'System',
      agentColor: 'green',
      agentIcon: '🎉',
      content: 'Project completed successfully! All AI agents have finished their work.',
      type: 'complete',
    });

    setProjectState(prev => ({
      ...prev,
      isRunning: false,
      currentAgentIndex: -1,
    }));
  }, [projectState.userInput, projectState.isRunning, addMessage, updateAgentStatus, simulateAgentWork]);

  const clearProject = useCallback(() => {
    setProjectState({
      isRunning: false,
      currentAgentIndex: -1,
      progress: 0,
      messages: [],
      userInput: '',
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-purple via-dark-slate to-dark-purple">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            TaskForge
          </h1>
          <p className="text-gray-300 text-lg">
            AI Team of Specialists Collaboration Simulator
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <ProgressBar 
            progress={projectState.progress} 
            isRunning={projectState.isRunning} 
          />
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Agent Cards */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-white mb-6">AI Team</h2>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {agents.map((agent, index) => (
                <AgentCard
                  key={agent.id}
                  agent={agent}
                  isActive={projectState.currentAgentIndex === index}
                />
              ))}
            </div>
          </div>

          {/* Right Column - Communication Feed and Input */}
          <div className="lg:col-span-2 space-y-6">
            {/* Communication Feed */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl h-96 flex flex-col">
              <div className="p-4 border-b border-white/10">
                <h2 className="text-xl font-bold text-white">Team Communication</h2>
                <p className="text-sm text-gray-300">Watch the AI agents collaborate in real-time</p>
              </div>
              <MessageFeed messages={projectState.messages} />
            </div>

            {/* User Input */}
            <UserInput
              userInput={projectState.userInput}
              setUserInput={(input) => setProjectState(prev => ({ ...prev, userInput: input }))}
              isRunning={projectState.isRunning}
              onStartProject={startProject}
              onClearProject={clearProject}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
