
// components/conversation/ConversationCanvas.tsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageBubble } from './MessageBubble';
import { ThinkingIndicator } from './ThinkingIndicator';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'expert';
  expertId?: string;
  timestamp: Date;
  confidence?: number;
  evidenceLinks?: string[];
}

interface ConversationCanvasProps {
  experts: Expert[];
  activeExpert: string | null;
  mode: 'individual' | 'roundtable';
}

export const ConversationCanvas: React.FC<ConversationCanvasProps> = ({
  experts,
  activeExpert,
  mode
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsProcessing(true);

    // Simulate expert responses
    setTimeout(() => {
      const activeExperts = mode === 'individual' && activeExpert
        ? experts.filter(e => e.id === activeExpert)
        : experts.filter(e => e.status !== 'idle');

      activeExperts.forEach((expert, index) => {
        setTimeout(() => {
          const expertMessage: Message = {
            id: `expert-msg-${Date.now()}-${expert.id}`,
            content: `Expert ${expert.name} response to: "${inputValue}"`,
            sender: 'expert',
            expertId: expert.id,
            timestamp: new Date(),
            confidence: expert.confidence,
            evidenceLinks: ['doc1.pdf', 'section-3.2']
          };
          setMessages(prev => [...prev, expertMessage]);
        }, index * 800);
      });

      setIsProcessing(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              expert={experts.find(e => e.id === message.expertId)}
            />
          ))}
        </AnimatePresence>

        {isProcessing && (
          <ThinkingIndicator experts={experts} />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={
              mode === 'individual' && activeExpert
                ? `Ask ${experts.find(e => e.id === activeExpert)?.name}...`
                : "Ask your expert team..."
            }
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={isProcessing}
          />
          <motion.button
            onClick={handleSendMessage}
            disabled={isProcessing || !inputValue.trim()}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isProcessing ? 'Processing...' : 'Send'}
          </motion.button>
        </div>
      </div>
    </div>
  );
};
