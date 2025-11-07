
import React from 'react';
import { Message as MessageType, MessageRole } from '../types';
import TextType from './typinganimation.tsx';
import './TypingIndicator.css';

interface MessageProps {
  message: MessageType;
}

const UserIcon: React.FC = () => (
  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  </div>
);

const AssistantIcon: React.FC = () => (
  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
    <svg className="w-5 h-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
       <path d="M12 2C9.25 2 7 4.25 7 7C7 8.67 7.84 10.13 9 11V12H5V14H9V15C7.34 15 6 16.34 6 18C6 19.66 7.34 21 9 21H15C16.66 21 18 19.66 18 18C18 16.34 16.66 15 15 15V14H19V12H15V11C16.16 10.13 17 8.67 17 7C17 4.25 14.75 2 12 2Z" />
    </svg>
  </div>
);


export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === MessageRole.USER;
  const isEmptyAssistant = !isUser && !message.content;

  return (
    <div className={`flex items-start gap-4 px-4 py-6 ${isUser ? 'bg-white' : 'bg-gray-50'}`}>
      {isUser ? <UserIcon /> : <AssistantIcon />}
      <div className="flex-1 max-w-3xl">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-gray-900">
            {isUser ? 'You' : 'Vexera'}
          </span>
          {isEmptyAssistant && (
            <span className="text-xs text-blue-600 font-medium animate-pulse ml-2">
              ⚡ Thinking...
            </span>
          )}
        </div>
        {isUser ? (
          <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">{message.content}</p>
        ) : message.content ? (
          <TextType
            text={message.content}
            as="div"
            className="text-gray-800 whitespace-pre-wrap leading-relaxed"
            typingSpeed={15}
            loop={false}
            showCursor={false}
          />
        ) : (
          <div className="flex items-center gap-2 text-gray-500">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></div>
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce animation-delay-150"></div>
            <div className="w-2 h-2 rounded-full bg-pink-500 animate-bounce animation-delay-300"></div>
          </div>
        )}
      </div>
    </div>
  );
};
