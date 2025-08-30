import React, { useState, useRef, useEffect } from 'react';
import { Message } from './Message';
import { MessageInput } from './MessageInput';
import { sendMessageToGemini } from '../services/gemini';
import type { Message as MessageType, ChatState } from '../types/chat';

export const ChatContainer: React.FC = () => {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [
      {
        id: '1',
        content: 'Hello! I\'m Vislona\'s AI Assistant. I\'m here to help you with information about our products, services, and policies. How may I assist you today?',
        sender: 'bot',
        timestamp: new Date(),
      }
    ],
    isLoading: false,
    error: null,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatState.messages]);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const handleSendMessage = async (content: string) => {
    const userMessage: MessageType = {
      id: generateId(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };

    // Add user message
    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    // Add typing indicator
    const typingMessage: MessageType = {
      id: generateId(),
      content: '',
      sender: 'bot',
      timestamp: new Date(),
      isTyping: true,
    };

    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, typingMessage],
    }));

    try {
      const botResponse = await sendMessageToGemini(content);
      
      // Remove typing indicator and add actual response
      setChatState(prev => ({
        ...prev,
        messages: prev.messages.slice(0, -1).concat({
          id: generateId(),
          content: botResponse,
          sender: 'bot',
          timestamp: new Date(),
        }),
        isLoading: false,
      }));
    } catch (error) {
      // Remove typing indicator and add error message
      setChatState(prev => ({
        ...prev,
        messages: prev.messages.slice(0, -1).concat({
          id: generateId(),
          content: 'I apologize for the technical difficulty. Please contact Vislona\'s support team at hello@vislona.com or visit www.vislona.com for assistance with your inquiry.',
          sender: 'bot',
          timestamp: new Date(),
        }),
        isLoading: false,
        error: 'Failed to send message',
      }));
    }
  };

  return (
    <div className="flex flex-col h-96">
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
        {chatState.messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput 
        onSendMessage={handleSendMessage} 
        isLoading={chatState.isLoading} 
      />
    </div>
  );
};