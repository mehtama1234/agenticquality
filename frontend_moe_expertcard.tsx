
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
