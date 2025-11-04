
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
