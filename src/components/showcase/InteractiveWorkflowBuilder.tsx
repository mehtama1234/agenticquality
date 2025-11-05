import React, { useState, useCallback } from 'react';
import { 
  ReactFlow, 
  Node, 
  Edge, 
  Background, 
  Controls,
  useNodesState,
  useEdgesState,
  ConnectionMode,
  NodeTypes,
  MarkerType,
  addEdge,
  Connection
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { 
  CheckBadgeIcon,
  PhotoIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  UserIcon,
  ClockIcon,
  CpuChipIcon,
  EyeIcon,
  ArrowRightIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  Squares2X2Icon,
  MicrophoneIcon,
  ShieldCheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface WorkflowNodeData {
  title: string;
  type: 'ai_powered' | 'ai_assisted' | 'human_expert';
  timeOriginal: string;
  timeOptimized: string;
  description: string;
  confidence?: number;
  icon: React.ComponentType<{ className?: string }>;
}

interface DetailModalData {
  isOpen: boolean;
  node: Node<WorkflowNodeData> | null;
}

interface AIAgent {
  id: string;
  name: string;
  category: 'vision' | 'speech' | 'text' | 'safety';
  description: string;
  accuracy: string;
  speed: string;
  icon: React.ComponentType<{ className?: string }>;
  status: 'active' | 'training' | 'ready';
}

// AI Agents Library - Selection from the 26 agents
const aiAgentsLibrary: AIAgent[] = [
  // Vision Agents
  { id: 'medical-vision', name: 'Medical Image Analyzer', category: 'vision', description: 'Detects abnormalities in X-rays, CT, MRI', accuracy: '98.5%', speed: '2.3s', icon: EyeIcon, status: 'active' },
  { id: 'ocr-extractor', name: 'OCR Document Extractor', category: 'vision', description: 'Extracts text from financial documents', accuracy: '99.2%', speed: '1.1s', icon: DocumentTextIcon, status: 'active' },
  { id: 'object-detector', name: 'Object Detection Agent', category: 'vision', description: 'Identifies objects in images/video', accuracy: '97.8%', speed: '0.8s', icon: PhotoIcon, status: 'active' },
  { id: 'quality-checker', name: 'Quality Assessment', category: 'vision', description: 'Automated image quality validation', accuracy: '96.2%', speed: '0.5s', icon: CheckBadgeIcon, status: 'active' },
  
  // Speech Agents
  { id: 'medical-transcriber', name: 'Medical Transcription', category: 'speech', description: 'Specialized medical dictation', accuracy: '97.5%', speed: 'Real-time', icon: MicrophoneIcon, status: 'active' },
  { id: 'voice-analyzer', name: 'Voice Analytics', category: 'speech', description: 'Sentiment and emotion detection', accuracy: '92.3%', speed: 'Real-time', icon: MicrophoneIcon, status: 'active' },
  
  // Text Agents
  { id: 'intent-classifier', name: 'Intent Classification', category: 'text', description: 'Customer support ticket routing', accuracy: '96.8%', speed: '0.2s', icon: DocumentTextIcon, status: 'active' },
  { id: 'entity-extractor', name: 'Entity Recognition', category: 'text', description: 'Extracts people, places, organizations', accuracy: '97.3%', speed: '0.3s', icon: MagnifyingGlassIcon, status: 'active' },
  
  // Safety Agents
  { id: 'content-moderator', name: 'Content Moderation', category: 'safety', description: 'Detects inappropriate content', accuracy: '98.9%', speed: '0.1s', icon: ShieldCheckIcon, status: 'active' },
  { id: 'pii-detector', name: 'PII Detection', category: 'safety', description: 'Identifies sensitive information', accuracy: '99.5%', speed: '0.2s', icon: ShieldCheckIcon, status: 'active' },
];

const CustomWorkflowNode = ({ data, selected }: { data: WorkflowNodeData; selected: boolean }) => {
  const Icon = data.icon;
  
  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'ai_powered':
        return {
          borderColor: 'border-green-500',
          bgColor: 'bg-green-50',
          iconColor: 'text-green-600',
          tagBg: 'bg-green-100',
          tagText: 'text-green-800'
        };
      case 'ai_assisted':
        return {
          borderColor: 'border-blue-500',
          bgColor: 'bg-blue-50',
          iconColor: 'text-blue-600',
          tagBg: 'bg-blue-100',
          tagText: 'text-blue-800'
        };
      case 'human_expert':
        return {
          borderColor: 'border-orange-500',
          bgColor: 'bg-orange-50',
          iconColor: 'text-orange-600',
          tagBg: 'bg-orange-100',
          tagText: 'text-orange-800'
        };
      default:
        return {
          borderColor: 'border-gray-300',
          bgColor: 'bg-gray-50',
          iconColor: 'text-gray-600',
          tagBg: 'bg-gray-100',
          tagText: 'text-gray-800'
        };
    }
  };

  const config = getTypeConfig(data.type);
  
  return (
    <div className={`relative bg-white border-2 rounded-xl p-4 w-60 shadow-lg transition-all duration-200 cursor-pointer ${
      config.borderColor
    } ${selected ? 'ring-2 ring-blue-300' : ''} hover:shadow-xl hover:-translate-y-1`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${config.bgColor}`}>
          <Icon className={`w-6 h-6 ${config.iconColor}`} />
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.tagBg} ${config.tagText}`}>
          {data.type.replace('_', ' ')}
        </span>
      </div>
      
      {/* Title */}
      <h3 className="font-semibold text-slate-900 mb-2 leading-tight">
        {data.title}
      </h3>
      
      {/* Time Improvement */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-1">
          <ClockIcon className="w-4 h-4 text-slate-500" />
          <span className="text-sm text-slate-600">{data.timeOriginal}</span>
        </div>
        <ArrowRightIcon className="w-4 h-4 text-slate-400" />
        <div className="flex items-center space-x-1">
          <ClockIcon className="w-4 h-4 text-green-500" />
          <span className="text-sm font-medium text-green-600">{data.timeOptimized}</span>
        </div>
      </div>
      
      {/* Description */}
      <p className="text-xs text-slate-600 mb-3 leading-relaxed">
        {data.description}
      </p>
      
      {/* Confidence Meter (for AI nodes) */}
      {data.confidence && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>Confidence</span>
            <span>{data.confidence}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                data.confidence >= 90 ? 'bg-green-500' :
                data.confidence >= 70 ? 'bg-blue-500' : 'bg-orange-500'
              }`}
              style={{ width: `${data.confidence}%` }}
            />
          </div>
        </div>
      )}

      {/* Action Buttons - Show on selected */}
      {selected && (
        <div className="absolute -top-2 -right-2 flex gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="p-1 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors shadow-md"
            title="Edit Agent"
          >
            <PencilIcon className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="p-1 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors shadow-md"
            title="Remove Agent"
          >
            <TrashIcon className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Click indicator */}
      <div className="absolute bottom-2 right-2">
        <EyeIcon className="w-4 h-4 text-slate-400" />
      </div>
    </div>
  );
};

const nodeTypes: NodeTypes = {
  workflowNode: CustomWorkflowNode,
};

const initialNodes: Node<WorkflowNodeData>[] = [
  {
    id: '1',
    type: 'workflowNode',
    position: { x: 100, y: 50 },
    data: {
      title: 'Quality Assessment',
      type: 'ai_powered',
      timeOriginal: '30s',
      timeOptimized: '5s',
      description: 'Automated image quality validation using trained models',
      confidence: 96,
      icon: CheckBadgeIcon,
    },
  },
  {
    id: '2',
    type: 'workflowNode',
    position: { x: 450, y: 50 },
    data: {
      title: 'Lung Segmentation',
      type: 'ai_assisted',
      timeOriginal: '2min',
      timeOptimized: '15s',
      description: 'AI generates lung boundaries for radiologist review',
      confidence: 94,
      icon: PhotoIcon,
    },
  },
  {
    id: '3',
    type: 'workflowNode',
    position: { x: 800, y: 50 },
    data: {
      title: 'Abnormality Detection',
      type: 'ai_assisted',
      timeOriginal: '5min',
      timeOptimized: '2min',
      description: 'AI highlights suspicious regions for expert analysis',
      confidence: 78,
      icon: MagnifyingGlassIcon,
    },
  },
  {
    id: '4',
    type: 'workflowNode',
    position: { x: 625, y: 350 },
    data: {
      title: 'Clinical Classification',
      type: 'human_expert',
      timeOriginal: '5min',
      timeOptimized: '1min',
      description: 'Radiologist makes final diagnostic decision',
      icon: UserIcon,
    },
  },
  {
    id: '5',
    type: 'workflowNode',
    position: { x: 275, y: 350 },
    data: {
      title: 'Report Generation',
      type: 'ai_powered',
      timeOriginal: '2min',
      timeOptimized: '10s',
      description: 'Structured report generated from findings',
      confidence: 92,
      icon: DocumentTextIcon,
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
    style: { stroke: '#64748b', strokeWidth: 2 },
  },
  {
    id: 'e2-3',
    source: '2',
    target: '3',
    markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
    style: { stroke: '#64748b', strokeWidth: 2 },
  },
  {
    id: 'e3-4',
    source: '3',
    target: '4',
    markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
    style: { stroke: '#64748b', strokeWidth: 2 },
  },
  {
    id: 'e4-5',
    source: '4',
    target: '5',
    markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
    style: { stroke: '#64748b', strokeWidth: 2 },
  },
];

export function InteractiveWorkflowBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [showTraditional, setShowTraditional] = useState(false);
  const [showAgentLibrary, setShowAgentLibrary] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'vision' | 'speech' | 'text' | 'safety'>('vision');
  const [detailModal, setDetailModal] = useState<DetailModalData>({ isOpen: false, node: null });

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node<WorkflowNodeData>) => {
    setDetailModal({ isOpen: true, node });
  }, []);

  const closeModal = useCallback(() => {
    setDetailModal({ isOpen: false, node: null });
  }, []);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addAgentToWorkflow = useCallback((agent: AIAgent) => {
    const newNode: Node<WorkflowNodeData> = {
      id: `agent-${Date.now()}`,
      type: 'workflowNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 200 + 100 },
      data: {
        title: agent.name,
        type: agent.status === 'active' ? 'ai_powered' : 'ai_assisted',
        timeOriginal: '5min',
        timeOptimized: agent.speed,
        description: agent.description,
        confidence: parseFloat(agent.accuracy),
        icon: agent.icon,
      },
    };
    setNodes((nds) => [...nds, newNode]);
  }, [setNodes]);

  const calculateTimeSavings = () => {
    const originalTime = 30 + 120 + 300 + 300 + 120; // seconds
    const optimizedTime = 5 + 15 + 120 + 60 + 10; // seconds
    const savings = Math.round(((originalTime - optimizedTime) / originalTime) * 100);
    return { originalTime, optimizedTime, savings };
  };

  const timeSavings = calculateTimeSavings();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Enhanced Workflow Builder
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Build custom AI workflows by selecting from our 26 AI agents library. 
            Connect nodes to create powerful automation pipelines.
          </p>
          
          {/* Enhanced Controls */}
          <div className="flex items-center justify-center flex-wrap gap-4 mb-8">
            <button
              onClick={() => setShowTraditional(!showTraditional)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                showTraditional 
                  ? 'bg-red-100 text-red-700 border border-red-200' 
                  : 'bg-green-100 text-green-700 border border-green-200'
              }`}
            >
              {showTraditional ? 'Hide' : 'Show'} Traditional Workflow
            </button>
            
            <button
              onClick={() => setShowAgentLibrary(!showAgentLibrary)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                showAgentLibrary
                  ? 'bg-purple-100 text-purple-700 border border-purple-200'
                  : 'bg-blue-100 text-blue-700 border border-blue-200'
              }`}
            >
              <Squares2X2Icon className="w-5 h-5" />
              {showAgentLibrary ? 'Hide' : 'Show'} Agent Library
            </button>

            <button
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200 flex items-center gap-2"
            >
              <PlusIcon className="w-5 h-5" />
              Create New Agent
            </button>
          </div>

          {/* Time Savings Banner */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-2xl p-6 mb-8 shadow-lg">
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold">{timeSavings.savings}%</div>
                <div className="text-green-100">Time Saved</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">7 min</div>
                <div className="text-green-100">vs 22 min manual</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">5</div>
                <div className="text-green-100">AI Agents</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex gap-6">
          {/* Agent Library Panel */}
          {showAgentLibrary && (
            <div className="w-80 bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900">AI Agent Library</h3>
                <button
                  onClick={() => setShowAgentLibrary(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Category Tabs */}
              <div className="flex gap-2 mb-4">
                {(['vision', 'speech', 'text', 'safety'] as const).map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Agents List */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {aiAgentsLibrary
                  .filter(agent => agent.category === selectedCategory)
                  .map((agent) => {
                    const Icon = agent.icon;
                    return (
                      <div
                        key={agent.id}
                        className="p-3 border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer"
                        onClick={() => addAgentToWorkflow(agent)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-50 rounded-lg">
                            <Icon className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm text-slate-900 truncate">
                              {agent.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {agent.description}
                            </div>
                            <div className="flex gap-2 mt-1">
                              <span className="text-xs text-green-600 font-medium">{agent.accuracy}</span>
                              <span className="text-xs text-blue-600">{agent.speed}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-500 text-center">
                  Click any agent to add to workflow
                </div>
              </div>
            </div>
          )}

          {/* Workflow Canvas */}
          <div className={`bg-white rounded-2xl shadow-lg border border-slate-200 h-[700px] relative overflow-hidden ${
            showAgentLibrary ? 'flex-1' : 'w-full'
          }`}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              nodeTypes={nodeTypes}
              connectionMode={ConnectionMode.Loose}
              fitView={true}
              fitViewOptions={{ padding: 0.1, minZoom: 0.5, maxZoom: 1.5 }}
              defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
              panOnDrag={true}
              panOnScroll={false}
              zoomOnScroll={true}
              zoomOnPinch={true}
              zoomOnDoubleClick={true}
              preventScrolling={false}
            >
              <Background color="#f1f5f9" gap={20} />
              <Controls />
            </ReactFlow>
            
            {/* Legend & Controls Help */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="text-xs font-medium text-slate-700 mb-2">Node Types</div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-slate-600">AI Powered</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-xs text-slate-600">AI Assisted</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-xs text-slate-600">Human Expert</span>
                </div>
              </div>
              
              <div className="border-t border-slate-200 pt-2 mt-3">
                <div className="text-xs font-medium text-slate-700 mb-1">Controls</div>
                <div className="text-xs text-slate-500 space-y-1">
                  <div>• Scroll to zoom</div>
                  <div>• Drag to pan</div>
                  <div>• Click nodes for details</div>
                  <div>• Drag between nodes to connect</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Traditional Workflow Comparison */}
        {showTraditional && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-red-900 mb-6">Traditional Manual Workflow</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { name: 'Manual Quality Check', time: '2min', issue: 'Time-consuming inspection' },
                { name: 'Hand-drawn Segmentation', time: '5min', issue: 'Tedious manual tracing' },
                { name: 'Visual Search', time: '8min', issue: 'Easy to miss subtle signs' },
                { name: 'Clinical Decision', time: '3min', issue: 'Good use of expert time' },
                { name: 'Manual Report', time: '4min', issue: 'Repetitive writing task' },
              ].map((step, index) => (
                <div key={index} className="bg-white border border-red-300 rounded-xl p-4 text-center">
                  <div className="font-medium text-red-900 mb-2">{step.name}</div>
                  <div className="text-sm text-red-700 font-medium mb-2">{step.time}</div>
                  <div className="text-xs text-red-600">{step.issue}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <div className="text-2xl font-bold text-red-900">Total: 22 minutes</div>
              <div className="text-sm text-red-700">Only 3 minutes on actual diagnosis</div>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {detailModal.isOpen && detailModal.node && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">
                  {detailModal.node.data.title}
                </h2>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  detailModal.node.data.type === 'ai_powered' ? 'bg-green-100 text-green-800' :
                  detailModal.node.data.type === 'ai_assisted' ? 'bg-blue-100 text-blue-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {detailModal.node.data.type.replace('_', ' ')}
                </span>
              </div>
              
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 p-2"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Description</h3>
                <p className="text-slate-700 leading-relaxed">{detailModal.node.data.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Time Improvement</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-600">{detailModal.node.data.timeOriginal}</span>
                    <ArrowRightIcon className="w-4 h-4 text-slate-400" />
                    <span className="font-semibold text-green-600">{detailModal.node.data.timeOptimized}</span>
                  </div>
                </div>
                
                {detailModal.node.data.confidence && (
                  <div>
                    <h4 className="font-medium text-slate-900 mb-2">Confidence</h4>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div
                          className="h-2 bg-green-500 rounded-full"
                          style={{ width: `${detailModal.node.data.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-slate-900">
                        {detailModal.node.data.confidence}%
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={closeModal}
                className="w-full py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}