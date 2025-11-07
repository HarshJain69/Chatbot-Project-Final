
import React from 'react';
import { ChatHeader } from './ChatHeader';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { useChat } from '../hooks/useChat';
import { AIProvider } from '../types';
import { MODELS } from '../constants';

interface ChatWindowProps {
  activeConversationId?: string;
  onConversationUpdate?: () => void;
  selectedPrompt?: string;
  onPromptUsed?: () => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  activeConversationId, 
  onConversationUpdate,
  selectedPrompt,
  onPromptUsed 
}) => {
  const initialProvider = AIProvider.GEMINI;
  const initialModel = MODELS.find(m => m.provider === initialProvider)?.id || '';
  
  const {
    messages,
    isLoading,
    sendMessage,
    clearChat,
    summarizeChat,
    loadConversation,
    provider,
    setProvider,
    model,
    setModel,
    error,
    isAuthenticated,
  } = useChat(initialProvider, initialModel);

  // Load conversation when activeConversationId changes
  React.useEffect(() => {
    if (activeConversationId) {
      loadConversation(activeConversationId);
    }
  }, [activeConversationId, loadConversation]);

  // Send selected prompt when it changes
  React.useEffect(() => {
    if (selectedPrompt) {
      sendMessage(selectedPrompt);
      onPromptUsed?.();
    }
  }, [selectedPrompt, sendMessage, onPromptUsed]);

  return (
    <div className="flex flex-col h-full bg-white">
      <ChatHeader
        provider={provider}
        setProvider={setProvider}
        model={model}
        setModel={setModel}
        onClear={clearChat}
        onSummarize={summarizeChat}
        isSummarizeDisabled={messages.length === 0 || isLoading}
      />
      
      {/* Error Banner */}
      {error && (
        <div className="px-4 py-3 bg-red-50 border-b border-red-200">
          <div className="flex items-center justify-center gap-3 text-sm">
            <svg className="w-5 h-5 text-red-600 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
            <span className="text-red-800 font-medium">{error}</span>
          </div>
        </div>
      )}
      
      <MessageList messages={messages} isLoading={isLoading} />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
};
