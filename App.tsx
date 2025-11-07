
import React, { useState, useEffect } from 'react';
import { ChatWindow } from './components/ChatWindow';
import { Sidebar } from './components/Sidebar';
import { AuthModal } from './components/AuthModal';
import './App.css';
import { apiClient, AuthManager } from './services/chatService';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [userName, setUserName] = useState('');
  const [activeConversationId, setActiveConversationId] = useState<string | undefined>();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPrompt, setSelectedPrompt] = useState<string | undefined>();

  useEffect(() => {
    // Check authentication on mount
    const user = AuthManager.getUser();
    if (user) {
      setIsAuthenticated(true);
      setUserName(user.name);
    } else {
      setShowAuthModal(true);
    }
    setIsLoading(false);
  }, []);



  const handleLogin = async (email: string, password: string) => {
    try {
      await apiClient.login(email, password);
      const user = AuthManager.getUser();
      if (user) {
        setUserName(user.name);
        setIsAuthenticated(true);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  };

  const handleSignup = async (email: string, password: string, name: string) => {
    try {
      await apiClient.register(email, password, name);
      // After registration, auto login
      await handleLogin(email, password);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Signup failed');
    }
  };

  const handleLogout = () => {
    AuthManager.clearAuth();
    setIsAuthenticated(false);
    setUserName('');
    setActiveConversationId(undefined);
    setShowAuthModal(true);
  };

  const handleNewChat = () => {
    setActiveConversationId(undefined);
    // This will trigger a new conversation in ChatWindow
  };

  const handlePromptSelect = (prompt: string) => {
    // This will be passed to ChatWindow to send the prompt
    // For now, we'll just start a new chat
    setActiveConversationId(undefined);
    // The prompt will be handled by ChatWindow through a ref or callback
    // Store it in state to pass down
    setSelectedPrompt(prompt);
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
    );
  }

  return (
    <div className="h-screen w-screen bg-white text-text-primary font-sans flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        onNewChat={handleNewChat}
        onLogout={handleLogout}
        onPromptSelect={handlePromptSelect}
        userName={userName}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full">
        <ChatWindow 
          activeConversationId={activeConversationId}
          onConversationUpdate={() => {}}
          selectedPrompt={selectedPrompt}
          onPromptUsed={() => setSelectedPrompt(undefined)}
        />
      </div>
    </div>
  );
}

export default App;
