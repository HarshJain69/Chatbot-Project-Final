import React, { useState, useEffect } from 'react';
import './TypingIndicator.css';

const thinkingMessages = [
  '🤔 Thinking...',
  '💭 Processing your request...',
  '🧠 Analyzing...',
  '✨ Crafting a response...',
  '🔍 Searching knowledge base...',
  '⚡ Computing...',
  '🎯 Formulating answer...',
  '🚀 Almost there...',
];

export const TypingIndicator: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showParticles, setShowParticles] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % thinkingMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-start gap-4 px-4 py-6 bg-gray-50 relative overflow-hidden">
      {/* Subtle animated background effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* AI Avatar with pulse */}
      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 relative z-10 animate-pulse">
        <svg className="w-5 h-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C9.25 2 7 4.25 7 7C7 8.67 7.84 10.13 9 11V12H5V14H9V15C7.34 15 6 16.34 6 18C6 19.66 7.34 21 9 21H15C16.66 21 18 19.66 18 18C18 16.34 16.66 15 15 15V14H19V12H15V11C16.16 10.13 17 8.67 17 7C17 4.25 14.75 2 12 2Z" />
        </svg>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-3xl relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-semibold text-gray-900">Vexera</span>
        </div>
        
        {/* Rotating thinking messages with fade animation */}
        <div className="mb-3">
          <span className="text-sm text-gray-600 font-medium inline-block animate-fade-in">
            {thinkingMessages[messageIndex]}
          </span>
        </div>

        {/* Creative thinking visualization */}
        <div className="flex items-center gap-3">
          {/* Animated gradient bar */}
          <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-slide-right"></div>
          </div>
          
          {/* Animated dots */}
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></div>
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce animation-delay-150"></div>
            <div className="w-2 h-2 rounded-full bg-pink-500 animate-bounce animation-delay-300"></div>
          </div>
        </div>

        {/* Floating particles */}
        {showParticles && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-2 left-4 w-1 h-1 bg-blue-400 rounded-full animate-float"></div>
            <div className="absolute top-4 left-12 w-1.5 h-1.5 bg-purple-400 rounded-full animate-float animation-delay-500"></div>
            <div className="absolute top-1 left-20 w-1 h-1 bg-pink-400 rounded-full animate-float animation-delay-1000"></div>
          </div>
        )}
      </div>
    </div>
  );
};
