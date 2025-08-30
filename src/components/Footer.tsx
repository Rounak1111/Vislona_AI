import React from 'react';
import { Mail, Globe, Shield, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <div className="bg-gray-800 text-gray-200 p-6 rounded-b-2xl">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Professional Support
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            This AI assistant provides instant support based on official Vislona documentation and policies. 
            For complex inquiries or account-specific issues, our human support team is ready to help.
          </p>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              Online 24/7
            </div>
            <div className="flex items-center text-blue-400">
              <Clock className="w-4 h-4 mr-1" />
              Instant responses
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Need More Help?</h3>
          <div className="space-y-3">
            <a 
              href="mailto:hello@vislona.com" 
              className="flex items-center text-sm text-gray-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 mr-2" />
              hello@vislona.com
            </a>
            <a 
              href="https://www.vislona.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center text-sm text-gray-300 hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4 mr-2" />
              www.vislona.com
            </a>
          </div>
          <div className="mt-4 p-3 bg-gray-700 rounded-lg">
            <p className="text-xs text-gray-400">
              Powered by Gemini AI • Responses are based on official Vislona sources
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};