import { 
  CheckCircle, 
  AlertCircle, 
  AlertTriangle, 
  Clock, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Pause,
  Stethoscope,
  Factory,
  CreditCard,
  Building2,
  Globe
} from 'lucide-react';
import { AIAgentConfig } from '../types';

// Helper functions for workflow visualization following Guidelines.md visual hierarchy
export const getNodeColors = (status: string, type: string) => {
  const baseColors = {
    'input': 'from-blue-500 to-blue-600',
    'ai-agent': 'from-purple-500 to-purple-600', 
    'human-review': 'from-green-500 to-green-600',
    'output': 'from-gray-500 to-gray-600'
  };

  // More subtle status styling following Guidelines.md minimal cognitive load
  const statusOverride = {
    'thriving': 'border-emerald-300 shadow-emerald-100 bg-emerald-50',
    'crisis': 'border-orange-300 shadow-orange-100 bg-orange-50', // More subtle than red
    'warning': 'border-amber-300 shadow-amber-100 bg-amber-50',
    'idle': 'border-gray-300 shadow-gray-100 bg-gray-50'
  };

  return {
    gradient: baseColors[type as keyof typeof baseColors] || 'from-gray-500 to-gray-600',
    border: statusOverride[status as keyof typeof statusOverride] || 'border-gray-300 shadow-gray-100 bg-gray-50'
  };
};

export const getStatusIcon = (status: string) => {
  switch (status) {
    case 'thriving': return CheckCircle;
    case 'crisis': return AlertCircle; // More subtle
    case 'warning': return AlertTriangle;
    case 'idle': return Clock;
    default: return Activity;
  }
};

export const getWorkloadIndicator = (workload: string) => {
  switch (workload) {
    case 'light': return 'w-1.5 h-1.5 bg-green-400 rounded-full';
    case 'heavy': return 'w-1.5 h-1.5 bg-amber-400 rounded-full';
    case 'overloaded': return 'w-1.5 h-1.5 bg-orange-500 rounded-full';
    default: return 'w-1.5 h-1.5 bg-gray-300 rounded-full';
  }
};

export const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up': return TrendingUp;
    case 'down': return TrendingDown;
    default: return Pause;
  }
};

// Calculate predicted performance based on settings
export const getPredictedPerformance = (agentConfig: AIAgentConfig) => {
  const baseAccuracy = 85;
  const accuracyBoost = (agentConfig.speedVsAccuracy / 100) * 10;
  const strictnessBoost = (agentConfig.strictness / 100) * 5;
  const specializationBoost = agentConfig.specialization === 'general' ? 0 : 3;
  const domainBoost = agentConfig.domain !== 'general' ? 2 : 0;
  
  const accuracy = Math.min(99, baseAccuracy + accuracyBoost + strictnessBoost + specializationBoost + domainBoost);
  const speed = agentConfig.speedVsAccuracy < 50 ? 'Fast' : agentConfig.speedVsAccuracy < 80 ? 'Balanced' : 'Thorough';
  
  return {
    accuracy: Math.round(accuracy * 10) / 10,
    speed,
    humanReviews: agentConfig.humanHelp ? Math.max(5, 25 - agentConfig.confidenceThreshold / 4) : 0
  };
};

// Helper function to get domain icon
export const getDomainIcon = (domain: string) => {
  switch (domain) {
    case 'healthcare': return Stethoscope;
    case 'manufacturing': return Factory;
    case 'finance': return CreditCard;
    case 'retail': return Building2;
    default: return Globe;
  }
};

export const getWorkflowDetails = (selectedProject: string | null) => {
  switch (selectedProject) {
    case 'mercy-radiology':
      return {
        title: 'Emergency Radiology Pipeline',
        subtitle: 'Mercy Hospital Network - Medical Imaging AI',
        workflow: 'Medical Scans'
      };
    case 'tesla-vision':
      return {
        title: 'Tesla Autonomous Vision',
        subtitle: 'Tesla Manufacturing - Quality Control AI',
        workflow: 'Vision QC'
      };
    case 'fraud-detection':
      return {
        title: 'Real-Time Fraud Detection',
        subtitle: 'JPMorgan Chase - Transaction Monitoring',
        workflow: 'Fraud Detection'
      };
    default:
      return {
        title: 'Emergency Medical Pipeline',
        subtitle: 'Sample Workflow - Medical Imaging AI',
        workflow: 'Medical Scans'
      };
  }
};