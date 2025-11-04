#!/usr/bin/env python3
"""
Frontend-MoE Component Prototypes & Design System
Creates mock implementations of key components for the new AI-first architecture
"""

def generate_expert_roundtable_component():
    """Generate the core ExpertRoundtable component"""
    return '''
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
'''

def generate_expert_card_component():
    """Generate the ExpertCard component"""
    return '''
// components/agents/ExpertCard.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { ConfidenceVisualizer } from './ConfidenceVisualizer';

interface ExpertCardProps {
  expert: Expert;
  isActive: boolean;
  onClick: () => void;
  showConfidence: boolean;
}

export const ExpertCard: React.FC<ExpertCardProps> = ({
  expert,
  isActive,
  onClick,
  showConfidence
}) => {
  const getExpertColor = (domain: string) => {
    const colors = {
      medical: 'from-red-400 to-pink-500',
      legal: 'from-blue-400 to-indigo-500',
      quality: 'from-green-400 to-emerald-500',
      financial: 'from-yellow-400 to-orange-500'
    };
    return colors[domain] || 'from-gray-400 to-gray-500';
  };

  const getStatusEffect = (status: string) => {
    switch (status) {
      case 'thinking':
        return { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] };
      case 'responding':
        return { scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] };
      default:
        return {};
    }
  };

  return (
    <motion.div
      className={`relative cursor-pointer transition-all duration-300 $}{
        isActive ? 'z-20' : 'z-10'
      }`}
      onClick={onClick}
      animate={getStatusEffect(expert.status)}
      transition={{ duration: 2, repeat: expert.status !== 'idle' ? Infinity : 0 }}
      whileHover={{ scale: 1.1, z: 30 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Expert Avatar */}
      <div className={`
        w-20 h-20 rounded-full bg-gradient-to-br ${getExpertColor(expert.domain)}
        flex items-center justify-center text-white font-bold text-lg
        shadow-lg border-4 ${isActive ? 'border-white' : 'border-gray-200'}
      `}>
        {expert.avatar}
      </div>

      {/* Status Indicator */}
      <div className="absolute -top-1 -right-1">
        {expert.status === 'thinking' && (
          <motion.div
            className="w-4 h-4 bg-yellow-400 rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
        {expert.status === 'responding' && (
          <motion.div
            className="w-4 h-4 bg-green-400 rounded-full"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}
      </div>

      {/* Confidence Indicator */}
      {showConfidence && (
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
          <ConfidenceVisualizer
            confidence={expert.confidence}
            size="sm"
          />
        </div>
      )}

      {/* Expert Name */}
      <motion.div
        className={`
          absolute top-full mt-2 left-1/2 transform -translate-x-1/2
          px-2 py-1 bg-white rounded-md shadow-md text-xs font-medium
          ${isActive ? 'opacity-100' : 'opacity-0'}
        `}
        animate={{ opacity: isActive ? 1 : 0 }}
      >
        {expert.name}
      </motion.div>
    </motion.div>
  );
};
'''

def generate_conversation_canvas():
    """Generate the ConversationCanvas component"""
    return '''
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
'''

def generate_evidence_trail():
    """Generate the EvidenceTrail component"""
    return '''
// components/evidence/EvidenceTrail.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, FileText, Brain, AlertTriangle } from 'lucide-react';

interface Evidence {
  id: string;
  type: 'document' | 'reasoning' | 'data' | 'conflict';
  source: string;
  content: string;
  confidence: number;
  expertId: string;
}

interface EvidenceTrailProps {
  evidences: Evidence[];
  experts: Expert[];
  onEvidenceClick: (evidence: Evidence) => void;
}

export const EvidenceTrail: React.FC<EvidenceTrailProps> = ({
  evidences,
  experts,
  onEvidenceClick
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const getEvidenceIcon = (type: string) => {
    switch (type) {
      case 'document': return <FileText className="w-4 h-4" />;
      case 'reasoning': return <Brain className="w-4 h-4" />;
      case 'conflict': return <AlertTriangle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getEvidenceColor = (type: string) => {
    switch (type) {
      case 'document': return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'reasoning': return 'bg-green-100 border-green-300 text-green-800';
      case 'conflict': return 'bg-red-100 border-red-300 text-red-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900 flex items-center">
          <Brain className="w-5 h-5 mr-2 text-indigo-600" />
          Evidence Trail
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          How experts reached their conclusions
        </p>
      </div>

      <div className="max-h-96 overflow-y-auto">
        <AnimatePresence>
          {evidences.map((evidence) => {
            const expert = experts.find(e => e.id === evidence.expertId);
            const isExpanded = expandedItems.has(evidence.id);

            return (
              <motion.div
                key={evidence.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="border-b border-gray-100 last:border-b-0"
              >
                <div
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleExpanded(evidence.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg border ${getEvidenceColor(evidence.type)}`}>
                        {getEvidenceIcon(evidence.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-sm text-gray-900">
                            {evidence.source}
                          </span>
                          <span className="text-xs text-gray-500">
                            by {expert?.name}
                          </span>
                        </div>
                        <div className="flex items-center mt-1">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <motion.div
                              className="bg-indigo-600 h-2 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${evidence.confidence}%` }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                            />
                          </div>
                          <span className="ml-2 text-xs text-gray-600">
                            {evidence.confidence}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </motion.div>
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 text-sm text-gray-700 bg-gray-50">
                        {evidence.content}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onEvidenceClick(evidence);
                          }}
                          className="mt-2 text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          View Details →
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
'''

def generate_design_system():
    """Generate the design system configuration"""
    return '''
// design-system/tokens.ts
export const designTokens = {
  colors: {
    // AI Expert Domains
    medical: {
      primary: '#ef4444',    // red-500
      light: '#fecaca',      // red-200
      dark: '#dc2626',       // red-600
    },
    legal: {
      primary: '#3b82f6',    // blue-500
      light: '#bfdbfe',      // blue-200
      dark: '#2563eb',       // blue-600
    },
    quality: {
      primary: '#10b981',    // emerald-500
      light: '#a7f3d0',      // emerald-200
      dark: '#059669',       // emerald-600
    },
    financial: {
      primary: '#f59e0b',    // amber-500
      light: '#fde68a',      // amber-200
      dark: '#d97706',       // amber-600
    },

    // Confidence Levels
    confidence: {
      high: '#10b981',       // emerald-500
      medium: '#f59e0b',     // amber-500
      low: '#ef4444',        // red-500
    },

    // AI States
    thinking: '#8b5cf6',     // violet-500
    responding: '#06b6d4',   // cyan-500
    idle: '#6b7280',         // gray-500
    error: '#ef4444',        // red-500
  },

  spacing: {
    expertCircle: '120px',
    roundtableRadius: '192px',
    messageBubble: '16px',
    evidenceTrail: '12px',
  },

  animations: {
    thinking: {
      duration: '2s',
      easing: 'ease-in-out',
    },
    confidence: {
      duration: '0.8s',
      delay: '0.2s',
    },
    expertTransition: {
      duration: '0.5s',
      stagger: '0.1s',
    },
  },

  typography: {
    expertName: {
      fontSize: '14px',
      fontWeight: '600',
      lineHeight: '20px',
    },
    userMessage: {
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '24px',
    },
    expertResponse: {
      fontSize: '15px',
      fontWeight: '400',
      lineHeight: '22px',
    },
    evidence: {
      fontSize: '13px',
      fontWeight: '400',
      lineHeight: '18px',
    },
  },
};

// Component Variants
export const componentVariants = {
  expertCard: {
    idle: {
      scale: 1,
      opacity: 0.8,
    },
    thinking: {
      scale: [1, 1.1, 1],
      opacity: [0.8, 1, 0.8],
      transition: { duration: 2, repeat: Infinity },
    },
    responding: {
      scale: [1, 1.2, 1],
      opacity: [0.8, 1, 0.8],
      transition: { duration: 1.5, repeat: Infinity },
    },
    active: {
      scale: 1.1,
      opacity: 1,
      boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
    },
  },

  messageBubble: {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  },

  evidenceItem: {
    collapsed: {
      height: 0,
      opacity: 0,
    },
    expanded: {
      height: 'auto',
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
      },
    },
  },
};
'''

def generate_ai_hooks():
    """Generate custom hooks for AI interactions"""
    return '''
// hooks/useExpertOrchestration.ts
import { useState, useEffect, useCallback } from 'react';
import { Expert, ExpertResponse } from '../types/experts';

interface UseExpertOrchestrationProps {
  experts: Expert[];
  query: string;
  mode: 'parallel' | 'sequential' | 'collaborative';
}

export const useExpertOrchestration = ({
  experts,
  query,
  mode
}: UseExpertOrchestrationProps) => {
  const [responses, setResponses] = useState<ExpertResponse[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [synthesis, setSynthesis] = useState<string | null>(null);

  const orchestrateExperts = useCallback(async () => {
    if (!query.trim() || experts.length === 0) return;

    setIsProcessing(true);
    setResponses([]);

    try {
      switch (mode) {
        case 'parallel':
          // All experts respond simultaneously
          const parallelPromises = experts.map(expert =>
            callExpertAPI(expert, query)
          );
          const parallelResponses = await Promise.all(parallelPromises);
          setResponses(parallelResponses);
          break;

        case 'sequential':
          // Experts respond one after another, building on previous responses
          const sequentialResponses: ExpertResponse[] = [];
          for (const expert of experts) {
            const context = sequentialResponses.map(r => r.content).join('\\n');
            const response = await callExpertAPI(expert, query, context);
            sequentialResponses.push(response);
            setResponses([...sequentialResponses]);
          }
          break;

        case 'collaborative':
          // Experts can see and respond to each other's responses
          const collaborativeResponses = await runCollaborativeSession(experts, query);
          setResponses(collaborativeResponses);
          break;
      }

      // Generate synthesis
      const synthesisResult = await generateSynthesis(responses, query);
      setSynthesis(synthesisResult);

    } catch (error) {
      console.error('Expert orchestration failed:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [experts, query, mode, responses]);

  const callExpertAPI = async (
    expert: Expert,
    query: string,
    context?: string
  ): Promise<ExpertResponse> => {
    // Simulate API call to expert
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    return {
      expertId: expert.id,
      content: `Expert ${expert.name} response to: "${query}"${context ? ` (considering: ${context.slice(0, 100)}...)` : ''}`,
      confidence: 0.7 + Math.random() * 0.3,
      evidence: [
        { type: 'document', source: 'guideline-section-3.2.pdf' },
        { type: 'reasoning', source: 'domain-specific-analysis' }
      ],
      timestamp: new Date(),
    };
  };

  const generateSynthesis = async (
    responses: ExpertResponse[],
    query: string
  ): Promise<string> => {
    // Simulate synthesis generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    return `Synthesized response combining insights from ${responses.length} experts regarding: "${query}"`;
  };

  const runCollaborativeSession = async (
    experts: Expert[],
    query: string
  ): Promise<ExpertResponse[]> => {
    // Simulate collaborative expert session
    const rounds = 2;
    let allResponses: ExpertResponse[] = [];

    for (let round = 0; round < rounds; round++) {
      const roundPromises = experts.map(async expert => {
        const otherResponses = allResponses
          .filter(r => r.expertId !== expert.id)
          .map(r => r.content)
          .join('\\n');

        return callExpertAPI(expert, query, otherResponses);
      });

      const roundResponses = await Promise.all(roundPromises);
      allResponses = [...allResponses, ...roundResponses];
      setResponses([...allResponses]);
    }

    return allResponses;
  };

  return {
    responses,
    synthesis,
    isProcessing,
    orchestrateExperts,
  };
};
'''

def main():
    """Generate all prototype components"""
    print("🎨 Generating Frontend-MoE Component Prototypes...")

    components = {
        "ExpertRoundtable": generate_expert_roundtable_component(),
        "ExpertCard": generate_expert_card_component(),
        "ConversationCanvas": generate_conversation_canvas(),
        "EvidenceTrail": generate_evidence_trail(),
        "DesignSystem": generate_design_system(),
        "AIHooks": generate_ai_hooks(),
    }

    # Write each component to a file
    for name, content in components.items():
        filename = f"/home/anishehta/agenticquality/frontend_moe_{name.lower()}.tsx"
        with open(filename, 'w') as f:
            f.write(content)
        print(f"✅ Generated: {filename}")

    print("\n🚀 Prototype Components Generated!")
    print("📁 Files created:")
    for name in components.keys():
        print(f"   - frontend_moe_{name.lower()}.tsx")

if __name__ == "__main__":
    main()