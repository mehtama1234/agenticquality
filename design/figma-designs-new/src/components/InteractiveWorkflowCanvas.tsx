import React, { useState } from 'react';
import { 
  Network, 
  Camera, 
  Brain, 
  CheckCircle, 
  AlertTriangle,
  Settings,
  Edit3,
  Users,
  Zap,
  Eye,
  TestTube,
  Clock,
  TrendingUp,
  AlertCircle,
  Cpu,
  FileText,
  Activity,
  Plus,
  Microscope,
  ArrowLeft
} from 'lucide-react';

interface WorkflowNode {
  id: string;
  name: string;
  type: 'input' | 'ai-agent' | 'human-review' | 'output';
  icon: React.ElementType;
  status: 'thriving' | 'crisis' | 'warning' | 'idle';
  position: { x: number; y: number };
  description: string;
  specs: {
    accuracy?: string;
    speed?: string;
    confidence?: string;
    humanRequired?: boolean;
    throughput?: string;
    queueSize?: number;
  };
  connections: string[];
  workload: 'light' | 'heavy' | 'overloaded';
  aiAgent?: {
    id: string;
    name: string;
    purpose: string;
    type: string;
    performance: {
      accuracy: number;
      speed: string;
      confidence: number;
      throughput: string;
    };
  };
}

export const InteractiveWorkflowCanvas: React.FC<{
  onCreateAIHelper?: () => void;
  onNavigateToIntelligence?: () => void;
  onNavigateToAgentCreation?: () => void;
  onExitDemo?: () => void;
}> = ({ onCreateAIHelper, onNavigateToIntelligence, onNavigateToAgentCreation, onExitDemo }) => {
  const [zoom, setZoom] = useState(100);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [pulseActive, setPulseActive] = useState(true);
  const [showAIInspector, setShowAIInspector] = useState(false);

  const workflowNodes: WorkflowNode[] = [
    {
      id: 'input-1',
      name: 'Hospital Scan Intake',
      type: 'input',
      icon: Camera,
      status: 'thriving',
      position: { x: 80, y: 180 },
      description: 'Emergency X-ray and CT scans from hospital systems',
      specs: { throughput: '3.2K/hour', speed: '~2 sec upload' },
      connections: ['ai-1'],
      workload: 'heavy'
    },
    {
      id: 'ai-1',
      name: 'Emergency Triage AI',
      type: 'ai-agent',
      icon: Brain,
      status: 'thriving',
      position: { x: 300, y: 120 },
      description: 'Instantly identifies life-threatening conditions',
      specs: { accuracy: '97.2%', speed: '0.3 sec', confidence: '96%', throughput: '3.1K/hour' },
      connections: ['human-1', 'ai-2'],
      workload: 'heavy',
      aiAgent: {
        id: 'triage-ai-001',
        name: 'Emergency Triage AI',
        purpose: 'Instantly identifies life-threatening conditions in medical scans',
        type: 'Medical Image Analysis',
        performance: {
          accuracy: 97,
          speed: '0.3 sec',
          confidence: 96,
          throughput: '3.1K/hour'
        }
      }
    },
    {
      id: 'ai-2',
      name: 'Detailed Analysis AI',
      type: 'ai-agent',
      icon: Cpu,
      status: 'crisis',
      position: { x: 300, y: 240 },
      description: '🚨 BLOCKED: Pattern recognition failing on new scan types',
      specs: { accuracy: '67%', speed: '1.2 sec', confidence: '54%', throughput: '0/hour', queueSize: 847 },
      connections: ['output-1'],
      workload: 'overloaded'
    },
    {
      id: 'human-1',
      name: 'Critical Case Review',
      type: 'human-review',
      icon: Users,
      status: 'warning',
      position: { x: 520, y: 120 },
      description: 'Board-certified radiologists review urgent cases',
      specs: { humanRequired: true, throughput: '45/hour', queueSize: 23 },
      connections: ['output-1'],
      workload: 'heavy'
    },
    {
      id: 'output-1',
      name: 'Medical Report System',
      type: 'output',
      icon: FileText,
      status: 'warning',
      position: { x: 700, y: 180 },
      description: 'Final diagnostic reports with confidence scores',
      specs: { throughput: '45/hour' },
      connections: [],
      workload: 'light'
    }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setPulseActive(prev => !prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNodeClick = (node: WorkflowNode) => {
    setSelectedNode(node);
  };

  const handleInspectAI = (node: WorkflowNode) => {
    if (node.type === 'ai-agent' && node.aiAgent) {
      setShowAIInspector(true);
    }
  };

  const getNodeColors = (status: string, type: string) => {
    const baseColors = {
      'input': 'from-blue-500 to-blue-600',
      'ai-agent': 'from-purple-500 to-purple-600', 
      'human-review': 'from-green-500 to-green-600',
      'output': 'from-gray-500 to-gray-600'
    };

    const statusOverride = {
      'thriving': 'border-emerald-400 shadow-emerald-200',
      'crisis': 'border-red-500 shadow-red-200 animate-pulse',
      'warning': 'border-amber-400 shadow-amber-200',
      'idle': 'border-gray-300 shadow-gray-100'
    };

    return {
      gradient: baseColors[type as keyof typeof baseColors] || 'from-gray-500 to-gray-600',
      border: statusOverride[status as keyof typeof statusOverride] || 'border-gray-300 shadow-gray-100'
    };
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'thriving': return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      case 'crisis': return <AlertCircle className={`h-5 w-5 text-red-500 ${pulseActive ? 'animate-pulse' : ''}`} />;
      case 'warning': return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'idle': return <Clock className="h-5 w-5 text-gray-400" />;
      default: return <Activity className="h-5 w-5 text-gray-400" />;
    }
  };

  const getWorkloadIndicator = (workload: string) => {
    switch (workload) {
      case 'light': return <div className="w-2 h-2 bg-green-400 rounded-full"></div>;
      case 'heavy': return <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>;
      case 'overloaded': return <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>;
      default: return <div className="w-2 h-2 bg-gray-300 rounded-full"></div>;
    }
  };

  const crisisNodes = workflowNodes.filter(n => n.status === 'crisis');

  return (
    <div className="h-full bg-gradient-to-br from-slate-50 via-white to-purple-50 relative">
      {/* AI Inspector Modal */}
      {showAIInspector && selectedNode?.aiAgent && (
        <div className="fixed inset-0 bg-white z-50 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 border-b border-gray-200 p-6">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-lg">
                  <Brain className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    🧠 {selectedNode.aiAgent.name} - AI Brain Inspector
                  </h1>
                  <p className="text-xl text-gray-600">
                    {selectedNode.aiAgent.purpose} • {selectedNode.aiAgent.type}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAIInspector(false)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 font-medium"
              >
                Close Inspector
              </button>
            </div>
          </div>
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">🧠 AI Agent Deep Inspection</h2>
            <p className="text-lg text-gray-600 mb-6">Advanced AI reasoning analysis and performance tuning would be displayed here.</p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl mx-auto">
              <h3 className="text-lg font-bold text-blue-900 mb-2">Agent Performance</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Accuracy: {selectedNode.aiAgent.performance.accuracy}%</div>
                <div>Speed: {selectedNode.aiAgent.performance.speed}</div>
                <div>Confidence: {selectedNode.aiAgent.performance.confidence}%</div>
                <div>Throughput: {selectedNode.aiAgent.performance.throughput}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-gray-200 p-6 sticky top-0 z-40">
        {/* Demo Navigation */}
        <div className="flex items-center justify-center space-x-3 mb-4">
          <button
            onClick={onNavigateToIntelligence}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 font-medium"
          >
            <Activity className="h-4 w-4 mr-2" />
            Workflow Intelligence
          </button>
          <button
            className="inline-flex items-center px-3 py-2 border bg-blue-600 text-white border-blue-600 rounded-md font-medium"
          >
            <Network className="h-4 w-4 mr-2" />
            Workflow Canvas
          </button>
          <button
            onClick={onNavigateToAgentCreation}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 font-medium"
          >
            <Brain className="h-4 w-4 mr-2" />
            AI Agent Creation
          </button>
          <button
            onClick={onExitDemo}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Exit Demo
          </button>
        </div>
        
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Crisis Alert */}
          {crisisNodes.length > 0 && (
            <div className="bg-red-100 border-2 border-red-400 rounded-xl p-4 flex-1 mr-6">
              <div className="flex items-center space-x-4">
                <AlertCircle className={`h-8 w-8 text-red-500 ${pulseActive ? 'animate-pulse' : ''}`} />
                <div>
                  <div className="text-xl font-bold text-red-900">
                    🚨 WORKFLOW BOTTLENECK DETECTED
                  </div>
                  <div className="text-red-700">
                    {crisisNodes[0].name} failing - {crisisNodes[0].specs.queueSize} items backed up
                  </div>
                </div>
                <button 
                  onClick={onCreateAIHelper}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-md animate-pulse"
                >
                  <Zap className="h-5 w-5 mr-2 inline" />
                  CREATE AI HELPER NOW
                </button>
              </div>
            </div>
          )}

          {/* Normal Header */}
          {crisisNodes.length === 0 && (
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Network className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Emergency Medical Pipeline</h2>
                <p className="text-lg text-gray-600">AI + Human Intelligence Working Together</p>
              </div>
            </div>
          )}
          
          {/* Controls */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-gray-100 border border-gray-200 rounded-xl px-4 py-2">
              <button 
                onClick={() => setZoom(Math.max(zoom - 25, 50))}
                className="p-2 h-8 w-8 hover:bg-gray-200 rounded"
              >
                -
              </button>
              <span className="text-sm font-bold min-w-12 text-center">{zoom}%</span>
              <button 
                onClick={() => setZoom(Math.min(zoom + 25, 200))}
                className="p-2 h-8 w-8 hover:bg-gray-200 rounded"
              >
                +
              </button>
            </div>

            {crisisNodes.length === 0 && (
              <button 
                onClick={onCreateAIHelper}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-6 py-3 rounded-md"
              >
                <Plus className="h-5 w-5 mr-2 inline" />
                ✨ ADD AI HELPER
              </button>
            )}
          </div>
        </div>
      </div>

      {/* WORKFLOW CANVAS */}
      <div className="flex-1 overflow-hidden">
        <div className="flex h-full">
          {/* Canvas Area */}
          <div className="flex-1 relative bg-gradient-to-br from-gray-50/50 to-blue-50/30 p-8">
            <div 
              className="relative w-full h-full"
              style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}
            >
              {/* Workflow Nodes */}
              {workflowNodes.map(node => {
                const IconComponent = node.icon;
                const colors = getNodeColors(node.status, node.type);
                
                return (
                  <div
                    key={node.id}
                    className="absolute cursor-pointer transform transition-all hover:scale-105 z-20"
                    style={{ 
                      left: node.position.x, 
                      top: node.position.y,
                      width: '200px'
                    }}
                    onClick={() => handleNodeClick(node)}
                  >
                    <div className={`border-4 ${colors.border} shadow-lg hover:shadow-xl transition-all bg-white/95 backdrop-blur-sm rounded-lg`}>
                      <div className="p-4">
                        {/* Node Header */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 bg-gradient-to-br ${colors.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                              <IconComponent className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-bold text-gray-900 line-clamp-1">
                                {node.name}
                              </div>
                              <div className="flex items-center space-x-1 mt-1">
                                {getStatusIcon(node.status)}
                                {getWorkloadIndicator(node.workload)}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Performance Metrics */}
                        <div className="space-y-2 mb-3">
                          {node.specs.throughput && (
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Throughput:</span>
                              <span className={`font-bold ${
                                node.specs.throughput === '0/hour' ? 'text-red-600' : 'text-blue-600'
                              }`}>
                                {node.specs.throughput}
                              </span>
                            </div>
                          )}
                          {node.specs.accuracy && (
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">Accuracy:</span>
                              <span className={`font-bold ${
                                parseFloat(node.specs.accuracy) >= 90 ? 'text-emerald-600' : 'text-red-600'
                              }`}>
                                {node.specs.accuracy}
                              </span>
                            </div>
                          )}
                          {node.specs.queueSize && node.specs.queueSize > 0 && (
                            <div className="bg-red-100 border border-red-300 rounded-lg p-2">
                              <div className="text-xs text-red-800 font-bold">
                                🚨 QUEUE: {node.specs.queueSize} items
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex justify-between items-center">
                          <div className="flex space-x-1">
                            <button className="h-7 px-2 text-xs hover:bg-gray-100 rounded">
                              <Edit3 className="h-3 w-3 mr-1 inline" />
                              Edit
                            </button>
                            {node.type === 'ai-agent' && node.aiAgent && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedNode(node);
                                  handleInspectAI(node);
                                }}
                                className="h-7 px-2 text-xs bg-purple-100 hover:bg-purple-200 text-purple-700 rounded"
                              >
                                <Microscope className="h-3 w-3 mr-1 inline" />
                                🧠 Inspect AI
                              </button>
                            )}
                          </div>
                          {node.status === 'crisis' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onCreateAIHelper?.();
                              }}
                              className="h-7 px-2 text-xs bg-red-600 hover:bg-red-700 text-white animate-pulse rounded"
                            >
                              <Zap className="h-3 w-3 mr-1 inline" />
                              Fix Now
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Inspector Panel */}
          {selectedNode && (
            <div className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">{selectedNode.name}</h3>
                <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Configure
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Status Overview */}
                <div>
                  <div className="text-sm font-bold text-gray-700 mb-2">Current Status</div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(selectedNode.status)}
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      selectedNode.status === 'thriving' ? 'bg-emerald-500 text-white' :
                      selectedNode.status === 'crisis' ? 'bg-red-500 text-white' :
                      selectedNode.status === 'warning' ? 'bg-amber-500 text-white' :
                      'bg-gray-500 text-white'
                    }`}>
                      {selectedNode.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                {/* Description */}
                <div>
                  <div className="text-sm font-bold text-gray-700 mb-2">Function</div>
                  <p className="text-sm text-gray-600">{selectedNode.description}</p>
                </div>
                
                {/* AI Agent Special Section */}
                {selectedNode.type === 'ai-agent' && selectedNode.aiAgent && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 text-purple-800 mb-3">
                      <Brain className="h-5 w-5" />
                      <span className="text-sm font-bold">🤖 AI BRAIN AVAILABLE</span>
                    </div>
                    <p className="text-sm text-purple-700 mb-4">
                      This is an AI agent. You can inspect how it thinks, see examples of its reasoning, and tune its performance.
                    </p>
                    <button
                      onClick={() => handleInspectAI(selectedNode)}
                      className="bg-purple-600 hover:bg-purple-700 text-white w-full font-bold py-2 px-4 rounded"
                    >
                      <Microscope className="h-4 w-4 mr-2 inline" />
                      🧠 INSPECT AI BRAIN
                    </button>
                  </div>
                )}
                
                {/* Performance Details */}
                <div>
                  <div className="text-sm font-bold text-gray-700 mb-3">Performance Metrics</div>
                  <div className="space-y-3">
                    {Object.entries(selectedNode.specs).map(([key, value]) => {
                      if (!value) return null;
                      return (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                          <span className="font-medium text-gray-900">{value.toString()}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                {/* Crisis Actions */}
                {selectedNode.status === 'crisis' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 text-red-800 mb-3">
                      <AlertTriangle className="h-5 w-5" />
                      <span className="text-sm font-bold">IMMEDIATE ACTION REQUIRED</span>
                    </div>
                    <p className="text-sm text-red-700 mb-4">
                      This component is blocking the entire workflow. Create an AI helper to resolve the bottleneck.
                    </p>
                    <button
                      onClick={onCreateAIHelper}
                      className="bg-red-600 hover:bg-red-700 text-white w-full font-bold py-2 px-4 rounded"
                    >
                      <Zap className="h-4 w-4 mr-2 inline" />
                      🚨 CREATE AI HELPER
                    </button>
                  </div>
                )}
                
                {/* Quick Actions */}
                <div className="pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-2">
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-xs">
                      <Eye className="h-3 w-3 mr-1" />
                      View Logs
                    </button>
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-xs">
                      <TestTube className="h-3 w-3 mr-1" />
                      Run Test
                    </button>
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-xs">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Analytics
                    </button>
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-xs">
                      <Settings className="h-3 w-3 mr-1" />
                      Settings
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};