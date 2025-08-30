import React from 'react';
import { MessageSquare, Globe } from 'lucide-react';

export const ChatHeader: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-800 to-blue-900 text-white p-6 rounded-t-2xl">
      <div className="flex items-center space-x-4">
        <div className="bg-white bg-opacity-20 rounded-full p-3">
          <MessageSquare className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Vislona AI Assistant</h1>
          <p className="text-blue-100 text-sm flex items-center mt-1">
            <Globe className="w-4 h-4 mr-2" />
            Professional support powered by AI
          </p>
        </div>
      </div>
      <div className="mt-4 p-4 bg-white bg-opacity-10 rounded-lg border border-white border-opacity-20">
        <p className="text-sm text-blue-50 leading-relaxed">
          Welcome to Vislona official AI assistant. I'm here to help you with information about our products, services, and policies. 
          Ask me anything about Vislona and I'll provide professional, accurate responses.
        </p>
      </div>
    </div>
  );
};