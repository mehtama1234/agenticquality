
// components/agents/ExpertRoundtable.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExpertCard } from './ExpertCard';
import { ConversationCanvas } from '../conversation/ConversationCanvas';
import { SynthesisPanel } from '../conversation/SynthesisPanel';

interface Expert {
  id: string;
  name: string;
  domain: 'medical' | 'legal' | 'quality' | 'financial';
  avatar: string;
  confidence: number;
  status: 'thinking' | 'ready' | 'responding' | 'idle';
  personality: 'conservative' | 'moderate' | 'aggressive';
}

interface ExpertRoundtableProps {
  query: string;
  selectedExperts: Expert[];
  onExpertSelect: (expert: Expert) => void;
  onSynthesisRequest: () => void;
}

export const ExpertRoundtable: React.FC<ExpertRoundtableProps> = ({
  query,
  selectedExperts,
  onExpertSelect,
  onSynthesisRequest
}) => {
  const [activeExpert, setActiveExpert] = useState<string | null>(null);
  const [conversationMode, setConversationMode] = useState<'individual' | 'roundtable'>('roundtable');

  return (
    <div className="expert-roundtable w-full h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Expert Circle Layout */}
      <div className="relative w-full h-2/3 flex items-center justify-center">
        <motion.div
          className="relative w-96 h-96"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Central Query Display */}
          <motion.div
            className="absolute inset-16 bg-white rounded-full shadow-xl flex items-center justify-center p-4 border-2 border-indigo-200"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-center text-sm font-medium text-gray-700 leading-tight">
              {query || "What would you like to analyze?"}
            </p>
          </motion.div>

          {/* Expert Positions */}
          {selectedExperts.map((expert, index) => {
            const angle = (index * 360) / selectedExperts.length;
            const radius = 120;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <motion.div
                key={expert.id}
                className="absolute"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <ExpertCard
                  expert={expert}
                  isActive={activeExpert === expert.id}
                  onClick={() => setActiveExpert(expert.id)}
                  showConfidence={true}
                />
              </motion.div>
            );
          })}

          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {selectedExperts.map((expert, index) => {
              if (expert.status === 'responding') {
                const angle = (index * 360) / selectedExperts.length;
                const radius = 120;
                const x1 = 50 + (Math.cos((angle * Math.PI) / 180) * radius * 100) / 384;
                const y1 = 50 + (Math.sin((angle * Math.PI) / 180) * radius * 100) / 384;

                return (
                  <motion.line
                    key={`connection-${expert.id}`}
                    x1="50%"
                    y1="50%"
                    x2={`${x1}%`}
                    y2={`${y1}%`}
                    stroke="#6366f1"
                    strokeWidth="2"
                    strokeOpacity="0.6"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                  />
                );
              }
              return null;
            })}
          </svg>
        </motion.div>
      </div>

      {/* Conversation & Synthesis Area */}
      <div className="h-1/3 px-8 pb-8">
        <div className="grid grid-cols-3 gap-6 h-full">
          <div className="col-span-2">
            <ConversationCanvas
              experts={selectedExperts}
              activeExpert={activeExpert}
              mode={conversationMode}
            />
          </div>
          <div className="col-span-1">
            <SynthesisPanel
              experts={selectedExperts}
              onSynthesisRequest={onSynthesisRequest}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
