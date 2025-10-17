import React from 'react';
import { Play, X } from 'lucide-react';

interface UserInputProps {
  userInput: string;
  setUserInput: (input: string) => void;
  isRunning: boolean;
  onStartProject: () => void;
  onClearProject: () => void;
}

const UserInput: React.FC<UserInputProps> = ({
  userInput,
  setUserInput,
  isRunning,
  onStartProject,
  onClearProject,
}) => {
  return (
    <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
      <h2 className="text-xl font-bold text-white mb-4">Describe Your Project</h2>
      
      <div className="space-y-4">
        {/* Text input */}
        <div>
          <textarea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Describe what you want to build... (e.g., 'A todo app with user authentication and real-time updates')"
            className="w-full p-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            rows={3}
            disabled={isRunning}
          />
        </div>
        
        {/* Action buttons */}
        <div className="flex space-x-3">
          <button
            onClick={onStartProject}
            disabled={!userInput.trim() || isRunning}
            className={`
              flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200
              ${!userInput.trim() || isRunning
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 hover:scale-105 active:scale-95'
              }
            `}
          >
            <Play className="w-5 h-5" />
            <span>{isRunning ? 'AI Team Working...' : 'Start Project'}</span>
          </button>
          
          <button
            onClick={onClearProject}
            disabled={isRunning}
            className={`
              flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200
              ${isRunning
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105 active:scale-95'
              }
            `}
          >
            <X className="w-5 h-5" />
            <span>Clear</span>
          </button>
        </div>
        
        {/* Status message */}
        {isRunning && (
          <div className="flex items-center space-x-2 text-blue-300 animate-pulse">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
            <span className="text-sm">AI agents are collaborating on your project...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserInput;
