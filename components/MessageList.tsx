
import React, { useRef, useEffect } from 'react';
import { Message as MessageType } from '../types';
import { Message } from './Message';
import { TypingIndicator } from './TypingIndicator';

interface MessageListProps {
  messages: MessageType[];
  isLoading?: boolean;
}

const StarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
  </svg>
);

const suggestionPrompts = [
  { icon: "💡", text: "Explain quantum computing in simple terms", category: "Learning" },
  { icon: "🎨", text: "Help me brainstorm creative ideas", category: "Creative" },
  { icon: "💻", text: "Debug this code snippet", category: "Coding" },
  { icon: "✍️", text: "Write a professional email", category: "Writing" },
];

export const MessageList: React.FC<MessageListProps> = ({ messages, isLoading = false }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const filteredMessages = messages.filter(msg => msg.role !== 'system');
  
  // Only show typing indicator if loading AND last message is not assistant
  // (if last message is assistant, it's already being streamed with typing animation)
  const lastMessage = filteredMessages[filteredMessages.length - 1];
  const shouldShowTypingIndicator = isLoading && (!lastMessage || lastMessage.role !== 'assistant');

  return (
    <div className="flex-1 overflow-y-auto scroll-smooth">
      {filteredMessages.length > 0 ? (
        <>
          {filteredMessages.map((msg, index) => (
            <Message key={msg.id} message={msg} />
          ))}
          {shouldShowTypingIndicator && <TypingIndicator />}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center px-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
            <StarIcon className="w-8 h-8 text-blue-600" />
          </div>
          
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            How can I help you today?
          </h1>
          
          <p className="text-gray-600 max-w-md mb-8">
            Start a conversation with AI. Ask me anything!
          </p>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};
