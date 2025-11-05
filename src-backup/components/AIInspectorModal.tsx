import React from 'react';
import { 
  X, 
  Brain, 
  Settings, 
  BarChart3, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Edit,
  Zap
} from 'lucide-react';
import { WorkflowNode } from '../types';

interface AIInspectorModalProps {
  showAIInspector: boolean;
  selectedNode: WorkflowNode | null;
  onClose: () => void;
  onModify?: () => void;
}

export const AIInspectorModal: React.FC<AIInspectorModalProps> = ({
  showAIInspector,
  selectedNode,
  onClose,
  onModify
}) => {
  if (!showAIInspector || !selectedNode || selectedNode.type !== 'ai-agent') {
    return null;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-orange-600 bg-orange-100';
      case 'crisis':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return CheckCircle;
      case 'warning':
        return AlertTriangle;
      case 'crisis':
        return AlertTriangle;
      default:
        return Clock;
    }
  };

  const StatusIcon = getStatusIcon(selectedNode.status);

  // Mock AI brain configuration data
  const aiConfig = {
    model: 'GPT-4-Vision-Enhanced',
    version: 'v2.3.1',
    accuracy: selectedNode.specs.accuracy || '95.2%',
    confidence: '87%',
    learningRate: '0.001',
    batchSize: '32',
    lastTrained: '2 hours ago',
    trainingData: '2.4M samples',
    specializations: [
      'Pattern Recognition',
      'Anomaly Detection', 
      'Real-time Processing'
    ],
    currentLoad: selectedNode.workload || 'normal',
    memoryUsage: '2.1 GB',
    cpuUsage: '34%'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-medium">{selectedNode.name}</h2>
                <p className="text-purple-100">AI Brain Inspector & Configuration</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {onModify && (
                <button
                  onClick={onModify}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Modify AI</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Status & Performance */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                  Current Status
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Status</span>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(selectedNode.status)}`}>
                      <StatusIcon className="h-3 w-3" />
                      <span className="capitalize">{selectedNode.status}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Accuracy</span>
                    <span className="text-sm font-medium">{aiConfig.accuracy}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Confidence</span>
                    <span className="text-sm font-medium">{aiConfig.confidence}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Throughput</span>
                    <span className="text-sm font-medium">{selectedNode.specs.throughput}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Queue Size</span>
                    <span className={`text-sm font-medium ${selectedNode.specs.queueSize > 5 ? 'text-orange-600' : 'text-green-600'}`}>
                      {selectedNode.specs.queueSize}
                    </span>
                  </div>
                </div>
              </div>

              {/* Performance Issues */}
              {selectedNode.needsUpgrade && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-medium text-yellow-900 mb-2 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Performance Issues Detected
                  </h3>
                  <p className="text-sm text-yellow-800 mb-3">{selectedNode.needsUpgrade}</p>
                  {onModify && (
                    <button
                      onClick={onModify}
                      className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center space-x-2"
                    >
                      <Zap className="h-4 w-4" />
                      <span>Create Improved Version</span>
                    </button>
                  )}
                </div>
              )}

              {/* System Resources */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                  <Settings className="h-5 w-5 mr-2 text-gray-600" />
                  System Resources
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">CPU Usage</span>
                      <span className="font-medium">{aiConfig.cpuUsage}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: aiConfig.cpuUsage }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Memory Usage</span>
                      <span className="font-medium">{aiConfig.memoryUsage}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Configuration */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-4 flex items-center">
                  <Brain className="h-5 w-5 mr-2 text-purple-600" />
                  AI Model Configuration
                </h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Model</span>
                    <span className="text-sm font-medium">{aiConfig.model}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Version</span>
                    <span className="text-sm font-medium">{aiConfig.version}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Learning Rate</span>
                    <span className="text-sm font-medium">{aiConfig.learningRate}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Batch Size</span>
                    <span className="text-sm font-medium">{aiConfig.batchSize}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Last Trained</span>
                    <span className="text-sm font-medium">{aiConfig.lastTrained}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Training Data</span>
                    <span className="text-sm font-medium">{aiConfig.trainingData}</span>
                  </div>
                </div>
              </div>

              {/* Specializations */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-4">Specializations</h3>
                <div className="flex flex-wrap gap-2">
                  {aiConfig.specializations.map((spec, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* What This AI Does */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">What This AI Does</h3>
                <p className="text-sm text-blue-800">{selectedNode.outcomeDescription}</p>
              </div>

              {/* Modification Actions */}
              {onModify && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-4">Modification Options</h3>
                  <div className="space-y-2">
                    <button
                      onClick={onModify}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium flex items-center justify-center space-x-2"
                    >
                      <Edit className="h-4 w-4" />
                      <span>Adjust AI Parameters</span>
                    </button>
                    <button
                      onClick={onModify}
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm font-medium flex items-center justify-center space-x-2"
                    >
                      <Zap className="h-4 w-4" />
                      <span>Retrain with New Data</span>
                    </button>
                    <button
                      onClick={onModify}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-md text-sm font-medium flex items-center justify-center space-x-2"
                    >
                      <Brain className="h-4 w-4" />
                      <span>Create Enhanced Version</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};