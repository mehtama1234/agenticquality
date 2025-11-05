import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, Shield, Zap, Target, FileCheck, AlertTriangle, 
  GitBranch, Users, Activity, Bot, Sparkles, Settings,
  CheckCircle, XCircle, Clock, BarChart3, Eye, Cpu,
  Database, Search, Filter, Code, Play, Power, MoreVertical,
  TrendingUp, TrendingDown, Star, Plus, Copy, Trash2,
  DollarSign
} from 'lucide-react';

interface ProcessingCapability {
  name: string;
  description: string;
  icon: React.ElementType;
  performance: {
    speed: number; // items/minute
    accuracy: number; // percentage
  };
}

interface AIAgent {
  id: string;
  name: string;
  type: 'processing' | 'quality' | 'orchestrator';
  description: string;
  icon: React.ElementType;
  status: 'active' | 'idle' | 'training';
  featured?: boolean;
  rating?: number;
  uses?: number;
  capabilities: ProcessingCapability[];
  integrations: {
    inputs: string[];
    outputs: string[];
    linkedRubrics: string[];
  };
  performance: {
    uptime: number;
    processedToday: number;
    avgProcessingTime: number;
    successRate: number;
    trend?: 'up' | 'down' | 'neutral';
  };
  configuration: {
    model: string;
    threshold: number;
    batchSize: number;
  };
  roi?: string;
  costSavings?: string;
}

interface QualityAgent {
  id: string;
  name: string;
  validationFunction: string;
  description: string;
  triggeredBy: string[];
  qualityChecks: {
    name: string;
    type: 'automated' | 'manual' | 'hybrid';
    frequency: string;
  }[];
}

// Enhanced Agent Card Component
const EnhancedAgentCard: React.FC<{ agent: AIAgent; isSelected: boolean; onSelect: () => void; onDeploy: () => void; onPreview: () => void; isFeatured?: boolean }> = ({ 
  agent, 
  isSelected, 
  onSelect, 
  onDeploy, 
  onPreview,
  isFeatured = false 
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const getStatusColor = (status: AIAgent['status']) => {
    switch (status) {
      case 'active': return 'bg-green-50 text-green-700 border-green-300';
      case 'idle': return 'bg-gray-50 text-gray-700 border-gray-300';
      case 'training': return 'bg-blue-50 text-blue-700 border-blue-300';
      default: return 'bg-gray-50 text-gray-700 border-gray-300';
    }
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 95) return 'text-green-600 bg-green-50';
    if (accuracy >= 85) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const renderStars = (rating: number = 4.5) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) 
            ? 'fill-yellow-500 text-yellow-500' 
            : i < rating 
            ? 'fill-yellow-500/50 text-yellow-500' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const getTrendIcon = () => {
    if (agent.performance.trend === 'up') {
      return <TrendingUp className="w-3 h-3 text-green-600" />;
    } else if (agent.performance.trend === 'down') {
      return <TrendingDown className="w-3 h-3 text-red-600" />;
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      onClick={onPreview}
      className={`relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden border cursor-pointer ${
        isSelected ? 'border-purple-500 bg-purple-50/30' : 'border-gray-200'
      } ${isFeatured ? 'ring-2 ring-purple-500/20' : ''}`}
    >
      {/* Status Badge */}
      <div className="absolute top-4 right-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(agent.status)}`}>
          <span className="w-2 h-2 rounded-full bg-current mr-1.5" />
          {agent.status}
        </span>
      </div>

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
            agent.type === 'processing' ? 'bg-blue-100' :
            agent.type === 'quality' ? 'bg-purple-100' :
            'bg-indigo-100'
          }`}>
            <agent.icon className={`w-8 h-8 ${
              agent.type === 'processing' ? 'text-blue-600' :
              agent.type === 'quality' ? 'text-purple-600' :
              'text-indigo-600'
            }`} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
              {agent.featured && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Featured
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">{agent.description}</p>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Accuracy</span>
              <div className={`px-2 py-0.5 rounded text-xs font-medium ${getAccuracyColor(agent.performance.successRate)}`}>
                {agent.performance.successRate}%
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Speed</span>
              <div className="flex items-center gap-1">
                <span className="text-xs font-medium">{agent.performance.avgProcessingTime}s</span>
                {getTrendIcon()}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Processed</span>
              <span className="text-xs font-medium">
                {agent.performance.processedToday > 1000 
                  ? `${(agent.performance.processedToday / 1000).toFixed(1)}K`
                  : agent.performance.processedToday}/day
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Uptime</span>
              <span className="text-xs font-medium text-green-600">{agent.performance.uptime}%</span>
            </div>
          </div>
        </div>

        {/* Progress bar for processing capacity */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-600">Processing Capacity</span>
            <span className="text-xs text-gray-600">{Math.round((agent.performance.processedToday / 20000) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((agent.performance.processedToday / 20000) * 100, 100)}%` }}
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
            />
          </div>
        </div>

        {/* Rating and Usage */}
        {(agent.rating || agent.uses) && (
          <div className="flex items-center justify-between mb-4 py-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {renderStars(agent.rating || 4.5)}
              </div>
              <span className="text-sm font-medium text-gray-700">{agent.rating || 4.5}/5</span>
            </div>
            {agent.uses && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>{agent.uses.toLocaleString()} uses</span>
              </div>
            )}
          </div>
        )}

        {/* Capabilities Preview */}
        <div className="mb-4">
          <h4 className="text-xs font-medium text-gray-700 mb-2">Key Capabilities</h4>
          <div className="flex flex-wrap gap-2">
            {agent.capabilities.slice(0, 3).map((cap, idx) => (
              <span key={idx} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                <cap.icon className="w-3 h-3 mr-1" />
                {cap.name}
              </span>
            ))}
            {agent.capabilities.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-500">
                +{agent.capabilities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* ROI Information */}
        {agent.roi && (
          <div className="flex items-center justify-between py-2 px-3 bg-green-50 rounded-lg mb-4">
            <span className="text-xs text-gray-600">Estimated ROI</span>
            <span className="text-sm font-semibold text-green-700">{agent.roi}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDeploy();
            }}
            className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4" />
            {agent.status === 'active' ? 'Redeploy' : 'Deploy'}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPreview();
            }}
            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowDropdown(!showDropdown);
              }}
              className="p-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {showDropdown && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Configure
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                  <Copy className="w-4 h-4" />
                  Clone
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600">
                  <Trash2 className="w-4 h-4" />
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Selection indicator */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className={`absolute top-4 left-4 w-6 h-6 rounded-full border-2 transition-all ${
            isSelected 
              ? 'bg-purple-600 border-purple-600' 
              : 'bg-white border-gray-300 hover:border-purple-400'
          }`}
        >
          {isSelected && <CheckCircle className="w-3 h-3 text-white mx-auto" />}
        </button>
      </div>

      {/* Quick action overlay on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white/95 to-transparent opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
        <div className="flex items-center justify-end gap-2 pointer-events-auto">
          <button className="p-1.5 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <BarChart3 className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-1.5 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Code className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Mock data with enhanced information
const enhancedMockAgents: AIAgent[] = [
  {
    id: 'text-extractor',
    name: 'Advanced Text Extraction AI',
    type: 'processing',
    description: 'State-of-the-art OCR and NLP for extracting text from complex documents with 99.5% accuracy',
    icon: FileCheck,
    status: 'active',
    featured: true,
    rating: 4.8,
    uses: 15420,
    capabilities: [
      {
        name: 'OCR Processing',
        description: 'Optical character recognition for scanned documents',
        icon: Eye,
        performance: { speed: 120, accuracy: 98.5 }
      },
      {
        name: 'Layout Analysis',
        description: 'Identifies document structure and sections',
        icon: GitBranch,
        performance: { speed: 200, accuracy: 95 }
      },
      {
        name: 'Language Detection',
        description: 'Automatically detects document language',
        icon: Search,
        performance: { speed: 500, accuracy: 99.2 }
      }
    ],
    integrations: {
      inputs: ['PDF', 'DOCX', 'Images'],
      outputs: ['Structured Text', 'Metadata', 'Sections'],
      linkedRubrics: ['accuracy-rubric', 'speed-rubric']
    },
    performance: {
      uptime: 99.8,
      processedToday: 15420,
      avgProcessingTime: 2.3,
      successRate: 97.5,
      trend: 'up'
    },
    configuration: {
      model: 'TextractorV3',
      threshold: 0.85,
      batchSize: 50
    },
    roi: '$45K/month',
    costSavings: '73% reduction'
  },
  {
    id: 'quality-validator',
    name: 'Quality Validation Agent',
    type: 'quality',
    description: 'Validates annotation quality against defined rubrics and standards',
    icon: Shield,
    status: 'active',
    rating: 4.9,
    uses: 8934,
    capabilities: [
      {
        name: 'Accuracy Validation',
        description: 'Checks annotation accuracy against ground truth',
        icon: Target,
        performance: { speed: 300, accuracy: 99.5 }
      },
      {
        name: 'Consistency Check',
        description: 'Ensures consistent labeling across similar items',
        icon: GitBranch,
        performance: { speed: 250, accuracy: 97 }
      },
      {
        name: 'Completeness Audit',
        description: 'Verifies all required fields are annotated',
        icon: CheckCircle,
        performance: { speed: 400, accuracy: 100 }
      }
    ],
    integrations: {
      inputs: ['Annotations', 'Guidelines', 'Historical Data'],
      outputs: ['Quality Scores', 'Validation Reports', 'Feedback'],
      linkedRubrics: ['accuracy-rubric', 'compliance-rubric']
    },
    performance: {
      uptime: 99.9,
      processedToday: 8934,
      avgProcessingTime: 1.2,
      successRate: 98.7,
      trend: 'neutral'
    },
    configuration: {
      model: 'QualityNetV2',
      threshold: 0.95,
      batchSize: 100
    },
    roi: '$32K/month'
  },
  {
    id: 'workflow-orchestrator',
    name: 'Master Workflow Orchestrator',
    type: 'orchestrator',
    description: 'Intelligently coordinates all agents and manages end-to-end workflow execution',
    icon: Brain,
    status: 'active',
    featured: true,
    rating: 5.0,
    uses: 3421,
    capabilities: [
      {
        name: 'Agent Coordination',
        description: 'Manages communication between all agents',
        icon: Users,
        performance: { speed: 2000, accuracy: 99.9 }
      },
      {
        name: 'Workflow Planning',
        description: 'Creates optimal execution plans',
        icon: GitBranch,
        performance: { speed: 50, accuracy: 94 }
      },
      {
        name: 'Error Recovery',
        description: 'Handles failures and retries gracefully',
        icon: Shield,
        performance: { speed: 100, accuracy: 98 }
      }
    ],
    integrations: {
      inputs: ['All Agent Outputs', 'System Status', 'User Requests'],
      outputs: ['Workflow Plans', 'Execution Status', 'Reports'],
      linkedRubrics: ['all']
    },
    performance: {
      uptime: 99.99,
      processedToday: 3421,
      avgProcessingTime: 0.1,
      successRate: 99.5,
      trend: 'up'
    },
    configuration: {
      model: 'OrchestratorV4',
      threshold: 0.99,
      batchSize: 1000
    },
    roi: '$125K/month',
    costSavings: '85% efficiency gain'
  },
  {
    id: 'medical-classifier',
    name: 'Medical Image Classifier',
    type: 'processing',
    description: 'Specialized AI for medical image analysis and diagnosis assistance',
    icon: Activity,
    status: 'active',
    rating: 4.9,
    uses: 7823,
    capabilities: [
      {
        name: 'X-Ray Analysis',
        description: 'Detects abnormalities in chest X-rays',
        icon: Activity,
        performance: { speed: 80, accuracy: 97.8 }
      },
      {
        name: 'CT Scan Processing',
        description: 'Processes CT scan slices for 3D reconstruction',
        icon: Database,
        performance: { speed: 150, accuracy: 96.5 }
      },
      {
        name: 'Anomaly Detection',
        description: 'Identifies potential areas of concern',
        icon: AlertTriangle,
        performance: { speed: 200, accuracy: 98.2 }
      }
    ],
    integrations: {
      inputs: ['DICOM', 'JPG', 'PNG'],
      outputs: ['Classification Report', 'Heatmaps', 'Confidence Scores'],
      linkedRubrics: ['medical-accuracy', 'fda-compliance']
    },
    performance: {
      uptime: 99.7,
      processedToday: 7823,
      avgProcessingTime: 4.5,
      successRate: 96.8,
      trend: 'up'
    },
    configuration: {
      model: 'MedVisionNet',
      threshold: 0.92,
      batchSize: 25
    },
    roi: '$72K/month',
    costSavings: '68% reduction'
  },
  {
    id: 'bias-detector',
    name: 'Bias Detection Engine',
    type: 'quality',
    description: 'Advanced bias detection and fairness analysis for annotation data',
    icon: AlertTriangle,
    status: 'idle',
    rating: 4.7,
    uses: 5234,
    capabilities: [
      {
        name: 'Demographic Bias',
        description: 'Detects bias across demographic groups',
        icon: Users,
        performance: { speed: 450, accuracy: 94.3 }
      },
      {
        name: 'Label Distribution',
        description: 'Analyzes label distribution fairness',
        icon: BarChart3,
        performance: { speed: 300, accuracy: 96.7 }
      },
      {
        name: 'Fairness Metrics',
        description: 'Calculates standard fairness metrics',
        icon: Target,
        performance: { speed: 200, accuracy: 99.1 }
      }
    ],
    integrations: {
      inputs: ['Annotation Data', 'Demographic Info', 'Guidelines'],
      outputs: ['Bias Report', 'Fairness Scores', 'Recommendations'],
      linkedRubrics: ['fairness-rubric', 'ethics-compliance']
    },
    performance: {
      uptime: 98.9,
      processedToday: 5234,
      avgProcessingTime: 3.2,
      successRate: 95.4,
      trend: 'neutral'
    },
    configuration: {
      model: 'FairnessAnalyzer',
      threshold: 0.88,
      batchSize: 75
    },
    roi: '$28K/month'
  },
  {
    id: 'edge-processor',
    name: 'Edge Case Specialist',
    type: 'processing',
    description: 'Handles complex edge cases that standard processors struggle with',
    icon: Zap,
    status: 'training',
    featured: true,
    rating: 4.6,
    uses: 3456,
    capabilities: [
      {
        name: 'Rare Case Detection',
        description: 'Identifies and flags rare cases',
        icon: Search,
        performance: { speed: 100, accuracy: 93.2 }
      },
      {
        name: 'Adaptive Learning',
        description: 'Learns from new edge cases',
        icon: Brain,
        performance: { speed: 50, accuracy: 91.5 }
      },
      {
        name: 'Confidence Scoring',
        description: 'Provides detailed confidence analysis',
        icon: Target,
        performance: { speed: 150, accuracy: 97.8 }
      }
    ],
    integrations: {
      inputs: ['Complex Cases', 'Historical Failures', 'Expert Feedback'],
      outputs: ['Processing Strategy', 'Confidence Report', 'Learning Updates'],
      linkedRubrics: ['edge-case-handling', 'adaptive-quality']
    },
    performance: {
      uptime: 97.5,
      processedToday: 3456,
      avgProcessingTime: 8.7,
      successRate: 91.2,
      trend: 'down'
    },
    configuration: {
      model: 'EdgeNetAdaptive',
      threshold: 0.75,
      batchSize: 10
    },
    roi: '$52K/month',
    costSavings: '45% on edge cases'
  }
];

// Agent Details Panel Component
const AgentDetailsPanel: React.FC<{ agent: AIAgent; onClose: () => void }> = ({ agent, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-2xl"
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                agent.type === 'processing' ? 'bg-blue-100' :
                agent.type === 'quality' ? 'bg-purple-100' :
                'bg-indigo-100'
              }`}>
                <agent.icon className={`w-8 h-8 ${
                  agent.type === 'processing' ? 'text-blue-600' :
                  agent.type === 'quality' ? 'text-purple-600' :
                  'text-indigo-600'
                }`} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{agent.name}</h2>
                <p className="text-sm text-gray-600">{agent.type} agent</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <XCircle className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-8">
              {/* Purpose Statement */}
              <div className="bg-purple-50 rounded-lg p-4">
                <h3 className="font-semibold text-purple-900 mb-2">Purpose</h3>
                <p className="text-purple-800 italic">
                  "{agent.description}"
                </p>
              </div>

              {/* Performance Metrics Grid */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Accuracy</span>
                      <Target className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">{agent.performance.successRate}%</div>
                    <div className="text-xs text-gray-500 mt-1">Above industry standard</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Processing Speed</span>
                      <Zap className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-blue-600">{agent.performance.avgProcessingTime}s</div>
                    <div className="text-xs text-gray-500 mt-1">Average per task</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Daily Volume</span>
                      <Activity className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {agent.performance.processedToday > 1000 
                        ? `${(agent.performance.processedToday / 1000).toFixed(1)}K`
                        : agent.performance.processedToday}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Items processed</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Uptime</span>
                      <Shield className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">{agent.performance.uptime}%</div>
                    <div className="text-xs text-gray-500 mt-1">System reliability</div>
                  </div>
                </div>
              </div>

              {/* Capabilities */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Key Capabilities</h3>
                <div className="space-y-3">
                  {agent.capabilities.map((capability, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mt-0.5">
                            <capability.icon className="w-5 h-5 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{capability.name}</h4>
                            <p className="text-sm text-gray-600 mt-1">{capability.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">Performance</div>
                          <div className="text-sm font-medium text-purple-600">{capability.performance.accuracy}%</div>
                          <div className="text-xs text-gray-500">{capability.performance.speed}/min</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Integration Details */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Integration Details</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Supported Inputs</h4>
                    <div className="flex flex-wrap gap-2">
                      {agent.integrations.inputs.map((input, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                          {input}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Output Formats</h4>
                    <div className="flex flex-wrap gap-2">
                      {agent.integrations.outputs.map((output, idx) => (
                        <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                          {output}
                        </span>
                      ))}
                    </div>
                  </div>
                  {agent.integrations.linkedRubrics.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Quality Rubrics</h4>
                      <div className="flex flex-wrap gap-2">
                        {agent.integrations.linkedRubrics.map((rubric, idx) => (
                          <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                            {rubric}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Technical Configuration */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Technical Configuration</h3>
                <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-gray-600">Model:</span>
                      <span className="ml-2 text-gray-900 font-medium">{agent.configuration.model}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Threshold:</span>
                      <span className="ml-2 text-gray-900 font-medium">{agent.configuration.threshold}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Batch Size:</span>
                      <span className="ml-2 text-gray-900 font-medium">{agent.configuration.batchSize}</span>
                    </div>
                    {agent.status === 'active' && (
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <span className="ml-2 text-green-600 font-medium">● Running</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Business Impact */}
              {agent.roi && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Business Impact</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Estimated ROI</span>
                      </div>
                      <div className="text-2xl font-bold text-green-700">{agent.roi}</div>
                    </div>
                    {agent.costSavings && (
                      <div className="bg-blue-50 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">Cost Savings</span>
                        </div>
                        <div className="text-2xl font-bold text-blue-700">{agent.costSavings}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Footer */}
          <div className="border-t border-gray-200 p-6">
            <div className="flex gap-3">
              <button className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Deploy Agent
              </button>
              <button className="px-6 py-3 border border-gray-300 hover:bg-gray-50 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                <Code className="w-5 h-5" />
                View Code
              </button>
              <button className="px-6 py-3 border border-gray-300 hover:bg-gray-50 rounded-lg font-medium transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface AIAgentsDisplayEnhancedProps {
  agents?: AIAgent[];
  showOrchestration?: boolean;
}

export const AIAgentsDisplayEnhanced: React.FC<AIAgentsDisplayEnhancedProps> = ({ 
  agents = enhancedMockAgents,
  showOrchestration = true
}) => {
  const [selectedAgents, setSelectedAgents] = useState<Set<string>>(new Set());
  const [agentFilter, setAgentFilter] = useState<'all' | 'processing' | 'quality' | 'orchestrator'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailAgent, setDetailAgent] = useState<AIAgent | null>(null);

  const filteredAgents = agents.filter(agent => {
    if (agentFilter !== 'all' && agent.type !== agentFilter) return false;
    if (searchQuery && !agent.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const toggleAgentSelection = (agentId: string) => {
    const newSet = new Set(selectedAgents);
    if (newSet.has(agentId)) {
      newSet.delete(agentId);
    } else {
      newSet.add(agentId);
    }
    setSelectedAgents(newSet);
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Agents & Quality Systems</h2>
        <p className="text-gray-600">Intelligent agents powering the annotation workflow with real-time quality validation</p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
        <div className="flex gap-2">
          {(['all', 'processing', 'quality', 'orchestrator'] as const).map(filter => (
            <button
              key={filter}
              onClick={() => setAgentFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                agentFilter === filter 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Agents Count */}
      {selectedAgents.size > 0 && (
        <div className="mb-4 p-3 bg-purple-50 rounded-lg flex items-center justify-between">
          <span className="text-sm font-medium text-purple-700">
            {selectedAgents.size} agent{selectedAgents.size !== 1 ? 's' : ''} selected
          </span>
          <button
            onClick={() => setSelectedAgents(new Set())}
            className="text-sm text-purple-600 hover:text-purple-700 font-medium"
          >
            Clear selection
          </button>
        </div>
      )}

      {/* Agents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAgents.map(agent => (
          <EnhancedAgentCard
            key={agent.id}
            agent={agent}
            isSelected={selectedAgents.has(agent.id)}
            isFeatured={agent.featured}
            onSelect={() => toggleAgentSelection(agent.id)}
            onDeploy={() => setDetailAgent(agent)}
            onPreview={() => setDetailAgent(agent)}
          />
        ))}
      </div>

      {/* Agent Details Panel */}
      <AnimatePresence>
        {detailAgent && (
          <AgentDetailsPanel
            agent={detailAgent}
            onClose={() => setDetailAgent(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIAgentsDisplayEnhanced;