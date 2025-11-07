import { useState, useCallback, useRef, useEffect } from 'react';
import { Message, MessageRole, AIProvider } from '../types';
import { streamChatResponse, apiClient, AuthManager } from '../services/chatService';

export const useChat = (initialProvider: AIProvider, initialModel: string) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [provider, setProvider] = useState<AIProvider>(initialProvider);
  const [model, setModel] = useState<string>(initialModel);
  const [sessionId, setSessionId] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const stopStreamingRef = useRef<(() => void) | null>(null);

  // Check authentication status
  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(AuthManager.isAuthenticated());
    };
    
    checkAuth();
    // Re-check auth periodically
    const interval = setInterval(checkAuth, 5000);
    return () => clearInterval(interval);
  }, []);

  const sendMessage = useCallback((content: string, isSystemPrompt = false) => {
    if (isLoading) {
      // Stop current stream
      if (stopStreamingRef.current) {
        stopStreamingRef.current();
        setIsLoading(false);
      }
      return;
    }

    if (!content.trim()) {
      return;
    }

    setError(null);

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: isSystemPrompt ? MessageRole.SYSTEM : MessageRole.USER,
      content,
    };

    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    const assistantMessageId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { 
      id: assistantMessageId, 
      role: MessageRole.ASSISTANT, 
      content: '' 
    }]);

    const stopStream = streamChatResponse(
      updatedMessages,
      provider,
      model,
      {
        onSession: (newSessionId) => {
          setSessionId(newSessionId);
        },
        onChunk: (chunk) => {
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessageId
                ? { ...msg, content: msg.content + chunk }
                : msg
            )
          );
        },
        onEnd: () => {
          setIsLoading(false);
          stopStreamingRef.current = null;
        },
        onError: (error) => {
          console.error("Streaming error:", error);
          setError(error.message);
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessageId
                ? { ...msg, content: msg.content || `❌ Error: ${error.message}` }
                : msg
            )
          );
          setIsLoading(false);
          stopStreamingRef.current = null;
        },
      },
      sessionId
    );
    stopStreamingRef.current = stopStream;

  }, [messages, isLoading, provider, model, sessionId]);

  const clearChat = useCallback(async () => {
    if (stopStreamingRef.current) {
      stopStreamingRef.current();
    }
    
    // Clear session on backend if exists
    if (sessionId) {
      try {
        await apiClient.clearSession(sessionId);
      } catch (error) {
        console.error('Failed to clear session on backend:', error);
      }
    }
    
    setMessages([]);
    setIsLoading(false);
    setSessionId(undefined);
    setError(null);
  }, [sessionId]);

  const summarizeChat = useCallback(async () => {
    if (!sessionId || messages.length === 0) {
      setError('No conversation to summarize');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const summary = await apiClient.summarizeSession(sessionId);
      
      const summaryMessage: Message = {
        id: Date.now().toString(),
        role: MessageRole.ASSISTANT,
        content: `📝 **Summary:**\n\n${summary}`,
      };
      
      setMessages(prev => [...prev, summaryMessage]);
    } catch (error: any) {
      console.error('Summarization error:', error);
      setError(error.message || 'Failed to generate summary');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, messages]);

  const loadConversation = useCallback(async (conversationId: string) => {
    if (stopStreamingRef.current) {
      stopStreamingRef.current();
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const session = await apiClient.getSession(conversationId);
      
      // Convert backend messages to frontend format
      const loadedMessages: Message[] = session.messages.map((msg: any, index: number) => ({
        id: `${conversationId}_${index}`,
        role: msg.role as MessageRole,
        content: msg.content,
      }));

      setMessages(loadedMessages);
      setSessionId(session.sessionId || conversationId);
      setProvider(session.provider as AIProvider);
      setModel(session.model);
    } catch (error: any) {
      console.error('Failed to load conversation:', error);
      setError('Failed to load conversation');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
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
    sessionId,
    error,
    isAuthenticated,
  };
};
