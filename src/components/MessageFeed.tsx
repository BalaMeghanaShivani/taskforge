import React, { useEffect, useRef } from 'react';
import { Message } from '../types/Agent';

interface MessageFeedProps {
  messages: Message[];
}

const MessageFeed: React.FC<MessageFeedProps> = ({ messages }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getMessageTypeStyles = (type: string) => {
    switch (type) {
      case 'thinking':
        return 'bg-blue-500/20 border-blue-400/30';
      case 'action':
        return 'bg-white/10 border-white/20';
      case 'complete':
        return 'bg-green-500/20 border-green-400/30';
      default:
        return 'bg-white/10 border-white/20';
    }
  };

  const getAgentColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      purple: 'text-purple-300',
      blue: 'text-blue-300',
      green: 'text-green-300',
      orange: 'text-orange-300',
    };
    return colorMap[color] || 'text-white';
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.length === 0 ? (
        <div className="text-center text-gray-400 mt-8">
          <div className="text-6xl mb-4">🤖</div>
          <p className="text-lg">No project running</p>
          <p className="text-sm">Describe what you want to build and start the AI team!</p>
        </div>
      ) : (
        messages.map((message) => (
          <div
            key={message.id}
            className={`
              p-4 rounded-lg border backdrop-blur-sm animate-fade-in
              ${getMessageTypeStyles(message.type)}
            `}
          >
            <div className="flex items-start space-x-3">
              {/* Agent icon */}
              <div className="text-2xl flex-shrink-0">
                {message.agentIcon}
              </div>
              
              <div className="flex-1 min-w-0">
                {/* Agent name and timestamp */}
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-semibold ${getAgentColorClasses(message.agentColor)}`}>
                    {message.agentName}
                  </span>
                  <span className="text-xs text-gray-400">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                
                {/* Message content */}
                <p className="text-white text-sm leading-relaxed">
                  {message.content}
                </p>
                
                {/* Thinking indicator */}
                {message.type === 'thinking' && (
                  <div className="flex items-center mt-2 space-x-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <span className="text-xs text-blue-300 ml-2">Thinking...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageFeed;
