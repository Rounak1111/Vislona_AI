import React from 'react';
import { Bot, User, Clock } from 'lucide-react';
import type { Message as MessageType } from '../types/chat';

interface MessageProps {
  message: MessageType;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isBot = message.sender === 'bot';
  
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`flex max-w-xs lg:max-w-md xl:max-w-lg ${isBot ? 'flex-row' : 'flex-row-reverse'} items-end space-x-2`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isBot ? 'bg-blue-600 ml-0 mr-3' : 'bg-gray-600 mr-0 ml-3'
        }`}>
          {isBot ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
        </div>
        
        <div className={`px-4 py-3 rounded-2xl ${
          isBot 
            ? 'bg-white border border-gray-200 shadow-sm' 
            : 'bg-blue-600 text-white shadow-md'
        } ${isBot ? 'rounded-bl-md' : 'rounded-br-md'}`}>
          {message.isTyping ? (
            <div className="flex items-center space-x-1">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <span className="text-xs text-gray-500 ml-2">Typing...</span>
            </div>
          ) : (
            <>
              <p className={`text-sm leading-relaxed whitespace-pre-wrap ${isBot ? 'text-gray-800' : 'text-white'}`}>
                {message.content}
              </p>
              <div className={`flex items-center mt-2 text-xs ${isBot ? 'text-gray-500' : 'text-blue-100'}`}>
                <Clock className="w-3 h-3 mr-1" />
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};