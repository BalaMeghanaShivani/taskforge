import React from 'react';
import { Agent } from '../types/Agent';

interface AgentCardProps {
  agent: Agent;
  isActive: boolean;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, isActive }) => {
  const colorClasses = {
    purple: 'from-purple-500 to-purple-700',
    blue: 'from-blue-500 to-blue-700',
    green: 'from-green-500 to-green-700',
    orange: 'from-orange-500 to-orange-700',
  };

  const borderClasses = {
    purple: 'border-purple-400',
    blue: 'border-blue-400',
    green: 'border-green-400',
    orange: 'border-orange-400',
  };

  return (
    <div
      className={`
        relative p-4 rounded-xl backdrop-blur-sm bg-white/10 border transition-all duration-300
        ${isActive ? 'scale-105 shadow-2xl' : 'hover:scale-102'}
        ${isActive ? borderClasses[agent.color as keyof typeof borderClasses] : 'border-white/20'}
        ${isActive ? 'animate-pulse-slow' : ''}
      `}
    >
      {/* Active indicator */}
      {isActive && (
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
      )}
      
      {/* Agent icon and gradient background */}
      <div className={`
        absolute inset-0 rounded-xl opacity-20
        bg-gradient-to-br ${colorClasses[agent.color as keyof typeof colorClasses]}
        ${isActive ? 'animate-pulse-slow' : ''}
      `}></div>
      
      <div className="relative z-10">
        {/* Agent icon */}
        <div className="text-3xl mb-3 text-center">
          {agent.icon}
        </div>
        
        {/* Agent name */}
        <h3 className="text-lg font-bold text-white mb-1 text-center">
          {agent.name}
        </h3>
        
        {/* Agent role */}
        <p className="text-sm text-gray-300 text-center mb-2">
          {agent.role}
        </p>
        
        {/* Status indicator */}
        <div className="flex items-center justify-center">
          <div className={`
            w-3 h-3 rounded-full
            ${isActive ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}
          `}></div>
          <span className="ml-2 text-xs text-gray-300">
            {isActive ? 'Active' : 'Waiting'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;
