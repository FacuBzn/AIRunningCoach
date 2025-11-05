import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  metadata?: {
    requiresPlanAdjustment?: boolean;
    suggestedAdjustment?: {
      reason: string;
      changes: string;
    };
  };
  createdAt: string;
}

export interface SendMessageResponse {
  userMessage: Message;
  assistantMessage: Message;
}

export const aiCoachService = {
  async createConversation(title?: string): Promise<Conversation> {
    const response = await api.post<Conversation>('/ai-coach/conversations', {
      title,
    });
    return response.data;
  },

  async getUserConversations(): Promise<Conversation[]> {
    const response = await api.get<Conversation[]>('/ai-coach/conversations');
    return response.data;
  },

  async getConversationMessages(conversationId: string): Promise<Message[]> {
    const response = await api.get<Message[]>(
      `/ai-coach/conversations/${conversationId}/messages`
    );
    return response.data;
  },

  async sendMessage(
    conversationId: string,
    content: string
  ): Promise<SendMessageResponse> {
    const response = await api.post<SendMessageResponse>(
      `/ai-coach/conversations/${conversationId}/messages`,
      { content }
    );
    return response.data;
  },

  async deleteConversation(conversationId: string): Promise<void> {
    await api.delete(`/ai-coach/conversations/${conversationId}`);
  },
};

