import { AIProvider, Message } from '../types';

// Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface StreamHandlers {
  onChunk: (chunk: string) => void;
  onEnd: () => void;
  onError: (error: Error) => void;
  onSession?: (sessionId: string) => void;
}

interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

interface SessionResponse {
  sessions: Array<{
    sessionId: string;
    provider: string;
    model: string;
    metadata: {
      totalTokens: number;
      totalCost: number;
      messageCount: number;
    };
    lastActivity: string;
    createdAt: string;
  }>;
}

// Auth Token Management
class AuthManager {
  private static TOKEN_KEY = 'ai_chatbot_token';
  private static USER_KEY = 'ai_chatbot_user';

  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  static setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  static removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  static clearAuth(): void {
    this.removeToken();
  }

  static getUser(): any | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  static setUser(user: any): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  static isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

// API Client
export const apiClient = {
  async register(email: string, password: string, name: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Registration failed');
    }

    const data = await response.json();
    AuthManager.setToken(data.token);
    AuthManager.setUser(data.user);
    return data;
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }

    const data = await response.json();
    AuthManager.setToken(data.token);
    AuthManager.setUser(data.user);
    return data;
  },

  async getCurrentUser(): Promise<any> {
    const token = AuthManager.getToken();
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      if (response.status === 401) {
        AuthManager.removeToken();
      }
      throw new Error('Failed to fetch user');
    }

    return response.json();
  },

  logout(): void {
    AuthManager.removeToken();
  },

  async getSessions(): Promise<any[]> {
    const token = AuthManager.getToken();
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(`${API_BASE_URL}/api/sessions`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch sessions');
    }

    const data = await response.json();
    return data.sessions || [];
  },

  async getSession(sessionId: string): Promise<any> {
    const token = AuthManager.getToken();
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(`${API_BASE_URL}/api/sessions/${sessionId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch session');
    }

    const data = await response.json();
    return data.session;
  },

  async clearSession(sessionId: string): Promise<void> {
    const token = AuthManager.getToken();
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(`${API_BASE_URL}/api/sessions/${sessionId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error('Failed to clear session');
    }
  },

  async summarizeSession(sessionId: string): Promise<string> {
    const token = AuthManager.getToken();
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(`${API_BASE_URL}/api/sessions/${sessionId}/summarize`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error('Failed to summarize session');
    }

    const data = await response.json();
    return data.summary;
  },

  async deleteSession(sessionId: string): Promise<void> {
    const token = AuthManager.getToken();
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(`${API_BASE_URL}/api/sessions/${sessionId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw new Error('Failed to delete session');
    }
  },

  async clearAllSessions(): Promise<void> {
    const token = AuthManager.getToken();
    if (!token) throw new Error('Not authenticated');

    // Get all sessions and delete them
    const sessions = await this.getSessions();
    await Promise.all(sessions.map(session => this.deleteSession(session._id)));
  },
};

// Map frontend provider names to backend format
const mapProviderToBackend = (provider: AIProvider): string => {
  switch (provider) {
    case AIProvider.OPENAI:
      return 'openai';
    case AIProvider.GEMINI:
      return 'gemini';
    case AIProvider.DIALOGFLOW:
      return 'dialogflow';
    default:
      return 'gemini';
  }
};

// Stream Chat Response using SSE
export const streamChatResponse = (
  messages: Message[],
  provider: AIProvider,
  model: string,
  handlers: StreamHandlers,
  sessionId?: string
): (() => void) => {
  const token = AuthManager.getToken();
  
  // If not authenticated, require login
  if (!token) {
    handlers.onError(new Error('Authentication required. Please login.'));
    return () => {}; // Return empty cleanup
  }

  const lastMessage = messages[messages.length - 1];
  const backendProvider = mapProviderToBackend(provider);

  let eventSource: EventSource | null = null;
  let isAborted = false;

  // Create URL with query parameters for GET-based SSE
  const url = new URL(`${API_BASE_URL}/api/chat`);
  
  // Use POST with fetch for SSE (better for sending data)
  fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      message: lastMessage.content,
      provider: backendProvider,
      model,
      sessionId,
      temperature: 0.7,
    }),
  })
    .then(async (response) => {
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to send message');
      }

      // Read the SSE stream
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response stream');
      }

      let buffer = '';

      while (!isAborted) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data.trim()) {
              try {
                const parsed = JSON.parse(data);
                
                if (parsed.type === 'session' && handlers.onSession) {
                  handlers.onSession(parsed.sessionId);
                } else if (parsed.type === 'chunk') {
                  handlers.onChunk(parsed.content);
                } else if (parsed.type === 'done') {
                  handlers.onEnd();
                  return;
                } else if (parsed.type === 'error') {
                  handlers.onError(new Error(parsed.error));
                  return;
                }
              } catch (e) {
                console.warn('Failed to parse SSE data:', data);
              }
            }
          }
        }
      }

      if (isAborted) {
        reader.cancel();
      }
    })
    .catch((error) => {
      if (!isAborted) {
        console.error('Stream error:', error);
        handlers.onError(error);
      }
    });

  // Return cleanup function
  return () => {
    isAborted = true;
    if (eventSource) {
      eventSource.close();
    }
  };
};

export { AuthManager };
