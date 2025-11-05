'use client';

import { useState, useRef, useEffect } from 'react';
import { aiCoachService, Message as ApiMessage } from '@/services/ai-coach.service';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: any;
}

interface ChatbotProps {
  conversationId?: string;
  onConversationCreated?: (id: string) => void;
  suggestedQuestion?: string;
  onSuggestedQuestionUsed?: () => void;
}

export default function Chatbot({ conversationId, onConversationCreated, suggestedQuestion, onSuggestedQuestionUsed }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(conversationId || null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load conversation messages
  useEffect(() => {
    const loadMessages = async () => {
      if (!currentConversationId) {
        // Create initial greeting message
        setMessages([{
          id: 'welcome',
          role: 'assistant',
          content: '¡Hola! Soy tu AI Running Coach. ¿En qué puedo ayudarte hoy? Puedo responder dudas sobre entrenamiento, nutrición, técnica de carrera o motivación.',
          timestamp: new Date(),
        }]);
        setIsLoading(false);
        return;
      }

      try {
        const apiMessages = await aiCoachService.getConversationMessages(currentConversationId);
        // Remove any temp messages before loading real ones
        setMessages(prev => {
          const realMessages = apiMessages.map(msg => ({
            ...msg,
            timestamp: new Date(msg.createdAt),
          }));
          // Filter out any temp messages and add real ones
          const filteredPrev = prev.filter(msg => !msg.id.startsWith('temp-') && !msg.id.startsWith('error-'));
          return [...filteredPrev, ...realMessages];
        });
      } catch (error) {
        console.error('Error loading messages:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMessages();
  }, [currentConversationId]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userInput = input.trim();
    
    // Add user message immediately for better UX
    const tempUserMessage: Message = {
      id: `temp-user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      role: 'user',
      content: userInput,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, tempUserMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Create conversation if it doesn't exist
      let convId = currentConversationId;
      if (!convId) {
        const newConversation = await aiCoachService.createConversation();
        convId = newConversation.id;
        setCurrentConversationId(convId);
        if (onConversationCreated) {
          onConversationCreated(convId);
        }
      }

      // Send message and get response
      const response = await aiCoachService.sendMessage(convId, userInput);

      // Replace temp message with real messages
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== tempUserMessage.id);
        return [
          ...filtered,
          {
            ...response.userMessage,
            timestamp: new Date(response.userMessage.createdAt),
          },
          {
            ...response.assistantMessage,
            timestamp: new Date(response.assistantMessage.createdAt),
          },
        ];
      });
    } catch (error) {
      console.error('Error sending message:', error);
      // Remove temp message and add error message
      setMessages(prev => {
        const filtered = prev.filter(msg => msg.id !== tempUserMessage.id);
        return [
          ...filtered,
          {
            id: `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            role: 'assistant',
            content: 'Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta nuevamente.',
            timestamp: new Date(),
          },
        ];
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Handle suggested question from parent
  useEffect(() => {
    if (suggestedQuestion) {
      setInput(suggestedQuestion);
      // Focus the input
      if (inputRef.current) {
        inputRef.current.focus();
      }
      // Notify parent that question was applied
      if (onSuggestedQuestionUsed) {
        onSuggestedQuestionUsed();
      }
    }
  }, [suggestedQuestion, onSuggestedQuestionUsed]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-muted">Cargando conversación...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`
                max-w-[80%] md:max-w-[70%] rounded-2xl px-6 py-4
                ${
                  message.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-dark-lighter border border-dark-light text-text-primary'
                }
              `}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">
                  {message.role === 'user' ? '👤' : '🤖'}
                </span>
                <div className="flex-1">
                  <p className="text-body leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  
                  {/* Show plan adjustment badge */}
                  {message.metadata?.requiresPlanAdjustment && (
                    <div className="mt-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-warning text-lg">⚠️</span>
                        <span className="text-warning font-semibold text-sm">
                          Sugerencia de ajuste de plan
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary">
                        {message.metadata.suggestedAdjustment?.reason}
                      </p>
                    </div>
                  )}

                  <p
                    className={`
                      text-xs mt-2
                      ${message.role === 'user' ? 'text-white/70' : 'text-text-muted'}
                    `}
                  >
                    {message.timestamp.toLocaleTimeString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-dark-lighter border border-dark-light rounded-2xl px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🤖</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-dark-light p-6 bg-dark-lighter">
        <div className="flex gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu pregunta aquí..."
            rows={1}
            className="flex-1 bg-dark border border-dark-light rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:ring-2 focus:ring-primary focus:border-primary transition resize-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="px-6 py-3 bg-primary hover:bg-primary-light text-white rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <span>Enviar</span>
            <span>📤</span>
          </button>
        </div>
        <p className="text-xs text-text-muted mt-2">
          Presiona Enter para enviar • Shift + Enter para nueva línea
        </p>
      </div>
    </div>
  );
}

