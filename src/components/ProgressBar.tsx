import React from 'react';

interface ProgressBarProps {
  progress: number;
  isRunning: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, isRunning }) => {
  return (
    <div className="w-full bg-gray-700/30 rounded-full h-2 mb-4">
      <div
        className={`
          h-2 rounded-full transition-all duration-500 ease-out
          ${isRunning 
            ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
            : progress === 100 
              ? 'bg-gradient-to-r from-green-500 to-green-400' 
              : 'bg-gray-500'
          }
        `}
        style={{ width: `${progress}%` }}
      >
        {isRunning && (
          <div className="h-full bg-white/20 rounded-full animate-pulse"></div>
        )}
      </div>
      <div className="flex justify-between items-center mt-2">
        <span className="text-sm text-gray-300">
          {isRunning ? 'AI Team Working...' : progress === 100 ? 'Project Complete!' : 'Ready to Start'}
        </span>
        <span className="text-sm text-gray-300 font-mono">
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
