import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Settings,
  Plus,
  Zap,
  TrendingUp,
  Users,
  Target,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Filter,
  Search,
  MoreHorizontal,
  Activity,
  Shield,
  Sparkles,
  Brain,
  ThumbsUp,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  Edit,
  Copy,
  Trash2,
  GitBranch,
  Move,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
  RefreshCw,
  FileText,
  Database,
  Image,
  MessageSquare
} from 'lucide-react';
import { JobScreen, JobStage, WorkflowNode } from '../types';
import { AIInspectorModal } from './AIInspectorModal';

interface WorkflowCanvasDemoProps {
  selectedProject: string | null;
  workflowNodes: WorkflowNode[];
  selectedNode: WorkflowNode | null;
  setSelectedNode: (node: WorkflowNode | null) => void;
  onScreenChange: (screen: JobScreen) => void;
  onStageChange: (stage: JobStage) => void;
  onInspectAI: (node: WorkflowNode) => void;
  showAIInspector: boolean;
  setShowAIInspector: (show: boolean) => void;
  onModifyAI: () => void;
}

interface CanvasNode extends WorkflowNode {
  x: number;
  y: number;
  width: number;
  height: number;
  benefitDescription: string;
  impactMetrics: string[];
  healthStatus: 'excellent' | 'good' | 'needs-attention' | 'critical';
  quickFixes: string[];
  upgradeOpportunities: string[];
  isProcessing: boolean;
  throughputRate: string;
  connectedTo: string[];
}

interface Connection {
  from: string;
  to: string;
  fromPoint: { x: number; y: number };
  toPoint: { x: number; y: number };
  dataType: string;
  throughput: string;
  quality: number;
  flowType: 'primary' | 'validation' | 'feedback';
  dataDescription: string;
}

interface WorkflowStatus {
  overallHealth: 'excellent' | 'good' | 'needs-attention' | 'critical';
  activeIssues: number;
  completedToday: number;
  avgProcessingTime: string;
  qualityScore: number;
  isRunning: boolean;
}

export const WorkflowCanvasDemo: React.FC<WorkflowCanvasDemoProps> = ({
  selectedProject,
  workflowNodes,
  selectedNode,
  setSelectedNode,
  onScreenChange,
  onStageChange,
  onInspectAI,
  showAIInspector,
  setShowAIInspector,
  onModifyAI
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragNode, setDragNode] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; nodeId: string } | null>(null);
  const [showMinimap, setShowMinimap] = useState(true);

  const [workflowStatus, setWorkflowStatus] = useState<WorkflowStatus>({
    overallHealth: 'good',
    activeIssues: 2,
    completedToday: 1247,
    avgProcessingTime: '1.2 minutes',
    qualityScore: 94,
    isRunning: true
  });

  // Helper functions - moved to top to avoid hoisting issues
  const getDataType = (fromType: string, toType: string): string => {
    if (fromType === 'input') return 'Raw Data';
    if (toType === 'validation') return 'Processed Results';
    if (toType === 'output') return 'Validated Output';
    return 'Structured Data';
  };

  const getDataDescription = (fromNode: CanvasNode, toNode: CanvasNode): string => {
    if (fromNode.type === 'input') {
      if (toNode.id === 'cultural-context') return 'Translation text + cultural markers';
      if (toNode.id === 'pediatric-specialist') return 'Medical images + patient data';
      if (toNode.id === 'urban-navigation') return 'GPS + traffic conditions';
    }
    if (fromNode.type === 'ai-agent' && toNode.type === 'validation') {
      return 'AI results + confidence scores';
    }
    if (fromNode.type === 'validation' && toNode.type === 'output') {
      return 'Validated results + status';
    }
    return 'Processed data';
  };

  const getFlowType = (fromNode: CanvasNode, toNode: CanvasNode): 'primary' | 'validation' | 'feedback' => {
    if (toNode.type === 'validation') return 'validation';
    if (fromNode.type === 'validation') return 'primary';
    return 'primary';
  };

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'border-green-400 bg-green-50';
      case 'good': return 'border-blue-400 bg-blue-50';
      case 'needs-attention': return 'border-orange-400 bg-orange-50';
      case 'critical': return 'border-red-400 bg-red-50';
      default: return 'border-gray-400 bg-gray-50';
    }
  };

  const getHealthIcon = (status: string) => {
    switch (status) {
      case 'excellent': return CheckCircle;
      case 'good': return CheckCircle;
      case 'needs-attention': return AlertTriangle;
      case 'critical': return AlertCircle;
      default: return HelpCircle;
    }
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'input': return Database;
      case 'ai-agent': return Brain;
      case 'validation': return Shield;
      case 'output': return FileText;
      default: return Activity;
    }
  };

  // Get project info
  const getProjectInfo = () => {
    switch (selectedProject) {
      case 'indigenous-translation':
        return {
          name: 'Indigenous Language Translation',
          description: 'Preserving cultural meaning in Cree-English translations',
          type: 'Cultural Heritage',
          priority: 'High Cultural Impact'
        };
      case 'pediatric-imaging':
        return {
          name: 'Pediatric Medical Imaging',
          description: 'Specialized analysis for children\'s medical scans',
          type: 'Healthcare Safety',
          priority: 'Patient Critical'
        };
      case 'autonomous-vehicle':
        return {
          name: 'Urban Autonomous Driving',
          description: 'Safe navigation in complex city environments',
          type: 'Transportation Safety',
          priority: 'Safety Critical'
        };
      default:
        return {
          name: 'Data Quality Workflow',
          description: 'Improving data accuracy and processing efficiency',
          type: 'Business Operations',
          priority: 'Operational Excellence'
        };
    }
  };

  const projectInfo = getProjectInfo();

  // Create canvas nodes with optimized sizes for better overview
  const createCanvasNodes = (): CanvasNode[] => {
    const baseNodes = [
      {
        id: 'input-source',
        name: 'Data Receiver',
        type: 'input' as const,
        status: 'active' as const,
        benefitDescription: 'Receives and validates incoming data',
        impactMetrics: ['1,247 items/day', '99.2% uptime', '0.1s response'],
        healthStatus: 'excellent' as const,
        quickFixes: [],
        upgradeOpportunities: ['Real-time validation', 'Batch optimization'],
        isProcessing: true,
        throughputRate: '1,247/day',
        connectedTo: ['cultural-context', 'pediatric-specialist', 'urban-navigation'],
        x: 80,
        y: 150,
        width: 220, // Optimized size for better overview
        height: 140
      },
      {
        id: 'cultural-context',
        name: 'Cultural Context Specialist',
        type: 'ai-agent' as const,
        status: 'needs-attention' as const,
        benefitDescription: 'Preserves cultural meaning in translations',
        impactMetrics: ['85% accuracy', '40% fewer revisions', '2.3x faster'],
        healthStatus: 'needs-attention' as const,
        quickFixes: ['Update language database', 'Add validators'],
        upgradeOpportunities: ['Community feedback', 'Audio pronunciation'],
        isProcessing: false,
        throughputRate: '850/day',
        connectedTo: ['quality-assurance'],
        x: 380,
        y: 80,
        width: 250, // Optimized size
        height: 150
      },
      {
        id: 'pediatric-specialist',
        name: 'Pediatric Imaging Specialist',
        type: 'ai-agent' as const,
        status: 'active' as const,
        benefitDescription: 'Specialized for children\'s medical scans',
        impactMetrics: ['92% accuracy', '35% faster diagnosis', '60% fewer alarms'],
        healthStatus: 'excellent' as const,
        quickFixes: [],
        upgradeOpportunities: ['Growth tracking', 'Parent communication'],
        isProcessing: true,
        throughputRate: '423/day',
        connectedTo: ['quality-assurance'],
        x: 380,
        y: 260,
        width: 250, // Optimized size
        height: 150
      },
      {
        id: 'urban-navigation',
        name: 'Urban Path Optimizer',
        type: 'ai-agent' as const,
        status: 'active' as const,
        benefitDescription: 'Advanced city driving navigation',
        impactMetrics: ['88% accuracy', '25% faster transit', '40% smoother'],
        healthStatus: 'good' as const,
        quickFixes: ['Update construction data'],
        upgradeOpportunities: ['Weather routing', 'Transit integration'],
        isProcessing: true,
        throughputRate: '2,840/day',
        connectedTo: ['quality-assurance'],
        x: 380,
        y: 440,
        width: 250, // Optimized size
        height: 150
      },
      {
        id: 'quality-assurance',
        name: 'Quality Validator',
        type: 'validation' as const,
        status: 'active' as const,
        benefitDescription: 'Ensures output quality standards',
        impactMetrics: ['94% quality score', '99.1% validation', '1.2min avg'],
        healthStatus: 'good' as const,
        quickFixes: ['Optimize validation rules'],
        upgradeOpportunities: ['Predictive scoring', 'Auto-correction'],
        isProcessing: true,
        throughputRate: '1,200/day',
        connectedTo: ['output-delivery'],
        x: 700,
        y: 260,
        width: 220, // Optimized size
        height: 140
      },
      {
        id: 'output-delivery',
        name: 'Result Distributor',
        type: 'output' as const,
        status: 'active' as const,
        benefitDescription: 'Delivers results to right people',
        impactMetrics: ['99.8% delivery', '0.3s avg delivery', '100% audit'],
        healthStatus: 'excellent' as const,
        quickFixes: [],
        upgradeOpportunities: ['Multi-channel delivery', 'Real-time alerts'],
        isProcessing: true,
        throughputRate: '1,195/day',
        connectedTo: [],
        x: 980,
        y: 260,
        width: 220, // Optimized size
        height: 140
      }
    ];

    return baseNodes.map(node => ({
      ...node,
      specs: node
    }));
  };

  const [canvasNodes, setCanvasNodes] = useState<CanvasNode[]>(createCanvasNodes);

  // Create connections between nodes - ENHANCED WITH BETTER FLOW INFO
  const createConnections = (): Connection[] => {
    const connections: Connection[] = [];
    
    canvasNodes.forEach(node => {
      node.connectedTo.forEach(targetId => {
        const targetNode = canvasNodes.find(n => n.id === targetId);
        if (targetNode) {
          connections.push({
            from: node.id,
            to: targetId,
            fromPoint: { x: node.x + node.width, y: node.y + node.height / 2 },
            toPoint: { x: targetNode.x, y: targetNode.y + targetNode.height / 2 },
            dataType: getDataType(node.type, targetNode.type),
            throughput: node.throughputRate,
            quality: Math.floor(Math.random() * 20) + 80, // 80-100%
            flowType: getFlowType(node, targetNode),
            dataDescription: getDataDescription(node, targetNode)
          });
        }
      });
    });
    
    return connections;
  };

  const connections = createConnections();

  const getConnectionColor = (flowType: string) => {
    switch (flowType) {
      case 'primary': return '#3B82F6'; // Blue
      case 'validation': return '#10B981'; // Green
      case 'feedback': return '#F59E0B'; // Orange
      default: return '#6B7280'; // Gray
    }
  };

  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    if (e.button === 0) { // Left mouse button
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const node = canvasNodes.find(n => n.id === nodeId);
        if (node) {
          setIsDragging(true);
          setDragNode(nodeId);
          setDragOffset({
            x: (e.clientX - rect.left) / zoom - node.x,
            y: (e.clientY - rect.top) / zoom - node.y
          });
        }
      }
    }
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && dragNode && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / zoom - dragOffset.x;
      const y = (e.clientY - rect.top) / zoom - dragOffset.y;
      
      setCanvasNodes(nodes => 
        nodes.map(node => 
          node.id === dragNode 
            ? { ...node, x: Math.max(0, x), y: Math.max(0, y) }
            : node
        )
      );
    }
  }, [isDragging, dragNode, dragOffset, zoom]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setDragNode(null);
  }, []);

  // Enhanced zoom functions with mouse wheel support
  const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 0.3));
  const handleZoomReset = () => setZoom(1);

  // Mouse wheel zoom handler
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    
    // Determine zoom direction based on wheel delta
    const delta = e.deltaY;
    const zoomFactor = 1.1;
    
    if (delta < 0) {
      // Zoom in (scroll up)
      setZoom(prev => Math.min(prev * zoomFactor, 3));
    } else {
      // Zoom out (scroll down)
      setZoom(prev => Math.max(prev / zoomFactor, 0.3));
    }
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Add mouse wheel event listener for zooming
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener('wheel', handleWheel, { passive: false });
      return () => {
        canvas.removeEventListener('wheel', handleWheel);
      };
    }
  }, [handleWheel]);

  const handleNodeRightClick = (e: React.MouseEvent, nodeId: string) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, nodeId });
  };

  const handleAddAIHelper = () => {
    // Store context for adding new AI helper
    sessionStorage.setItem('upgradeContext', JSON.stringify({
      action: 'add-new',
      workflowContext: projectInfo,
      position: 'between-nodes'
    }));
    onScreenChange('demo-agent-creation');
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onScreenChange('run-operations')}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Operations
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-medium">{projectInfo.name}</h1>
                <p className="text-gray-600 text-sm">{projectInfo.description}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Workflow Controls */}
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                onClick={() => setWorkflowStatus(prev => ({ ...prev, isRunning: !prev.isRunning }))}
                className={`px-3 py-2 rounded-l-md flex items-center space-x-2 ${
                  workflowStatus.isRunning 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                {workflowStatus.isRunning ? (
                  <>
                    <Pause className="h-4 w-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    <span>Start</span>
                  </>
                )}
              </button>
              
              <button className="px-3 py-2 border-l border-gray-300 bg-white text-gray-700 hover:bg-gray-50">
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="flex items-center border border-gray-300 rounded-md">
              <button onClick={handleZoomOut} className="px-2 py-2 bg-white hover:bg-gray-50 rounded-l-md">
                <ZoomOut className="h-4 w-4" />
              </button>
              <div className="px-3 py-2 border-x border-gray-300 bg-white text-sm font-medium">
                {Math.round(zoom * 100)}%
              </div>
              <button onClick={handleZoomIn} className="px-2 py-2 bg-white hover:bg-gray-50">
                <ZoomIn className="h-4 w-4" />
              </button>
              <button onClick={handleZoomReset} className="px-2 py-2 bg-white hover:bg-gray-50 rounded-r-md border-l border-gray-300">
                <Maximize className="h-4 w-4" />
              </button>
            </div>

            {/* Add AI Helper */}
            <button
              onClick={handleAddAIHelper}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add AI Helper</span>
            </button>

            {/* Workflow Health */}
            <div className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-medium ${
              workflowStatus.overallHealth === 'excellent' ? 'bg-green-100 text-green-800' :
              workflowStatus.overallHealth === 'good' ? 'bg-blue-100 text-blue-800' :
              workflowStatus.overallHealth === 'needs-attention' ? 'bg-orange-100 text-orange-800' :
              'bg-red-100 text-red-800'
            }`}>
              {React.createElement(getHealthIcon(workflowStatus.overallHealth), { className: "h-4 w-4 mr-1" })}
              <span className="capitalize">{workflowStatus.overallHealth.replace('-', ' ')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-blue-50 border-b border-blue-200 px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${workflowStatus.isRunning ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="font-medium">{workflowStatus.isRunning ? 'Running' : 'Stopped'}</span>
            </div>
            <div className="text-blue-800">
              <span className="font-medium">{workflowStatus.completedToday.toLocaleString()}</span> processed today
            </div>
            <div className="text-blue-800">
              <span className="font-medium">{workflowStatus.avgProcessingTime}</span> avg processing time
            </div>
            <div className="text-blue-800">
              <span className="font-medium">{workflowStatus.qualityScore}%</span> quality score
            </div>
            {workflowStatus.activeIssues > 0 && (
              <div className="text-orange-700 bg-orange-100 px-2 py-1 rounded-md text-xs">
                <AlertTriangle className="h-3 w-3 inline mr-1" />
                {workflowStatus.activeIssues} issues need attention
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="text-blue-600 text-sm flex items-center space-x-1">
              <Mouse className="h-3 w-3" />
              <span>Scroll to zoom</span>
            </div>
            <button
              onClick={() => setShowMinimap(!showMinimap)}
              className="text-blue-600 hover:text-blue-700 text-sm flex items-center space-x-1"
            >
              {showMinimap ? <Minimize className="h-3 w-3" /> : <Maximize className="h-3 w-3" />}
              <span>{showMinimap ? 'Hide' : 'Show'} Minimap</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Canvas */}
        <div 
          ref={canvasRef}
          className="w-full h-full bg-gray-100 relative cursor-grab active:cursor-grabbing"
          style={{ 
            transform: `scale(${zoom}) translate(${panOffset.x}px, ${panOffset.y}px)`,
            transformOrigin: '0 0'
          }}
          onClick={() => setContextMenu(null)}
        >
          {/* Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px'
            }}
          />

          {/* Enhanced Connections */}
          <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
            {connections.map((connection, index) => {
              const strokeColor = getConnectionColor(connection.flowType);
              const midX = (connection.fromPoint.x + connection.toPoint.x) / 2;
              const midY = (connection.fromPoint.y + connection.toPoint.y) / 2;
              
              return (
                <g key={`${connection.from}-${connection.to}`}>
                  {/* Main Connection Line */}
                  <path
                    d={`M ${connection.fromPoint.x} ${connection.fromPoint.y} Q ${midX + 60} ${connection.fromPoint.y} ${connection.toPoint.x} ${connection.toPoint.y}`}
                    stroke={strokeColor}
                    strokeWidth="3"
                    fill="none"
                    markerEnd={`url(#arrowhead-${connection.flowType})`}
                    className={workflowStatus.isRunning ? 'animate-pulse' : ''}
                    opacity="0.8"
                  />
                  
                  {/* Data Flow Animation */}
                  {workflowStatus.isRunning && (
                    <>
                      <circle
                        cx={connection.fromPoint.x + 25}
                        cy={connection.fromPoint.y}
                        r="3"
                        fill={strokeColor}
                        className="animate-ping"
                      />
                      <circle
                        cx={midX}
                        cy={midY}
                        r="2"
                        fill={strokeColor}
                        className="animate-pulse"
                      />
                    </>
                  )}
                  
                  {/* Compact Connection Label */}
                  <foreignObject
                    x={midX - 60}
                    y={midY - 20}
                    width="120"
                    height="40"
                    className="pointer-events-none"
                  >
                    <div className="bg-white border border-gray-200 rounded-md px-2 py-1 shadow-sm">
                      <div className="text-xs font-medium text-gray-900 text-center line-clamp-1">
                        {connection.dataDescription}
                      </div>
                      <div className="text-xs text-gray-600 text-center">
                        {connection.throughput.split('/')[0]}/day
                      </div>
                    </div>
                  </foreignObject>
                </g>
              );
            })}
            
            {/* Enhanced Arrow Marker Definitions */}
            <defs>
              <marker id="arrowhead-primary" markerWidth="10" markerHeight="7" 
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#3B82F6" />
              </marker>
              <marker id="arrowhead-validation" markerWidth="10" markerHeight="7" 
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#10B981" />
              </marker>
              <marker id="arrowhead-feedback" markerWidth="10" markerHeight="7" 
                      refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#F59E0B" />
              </marker>
            </defs>
          </svg>

          {/* Optimized Workflow Nodes */}
          {canvasNodes.map((node) => {
            const NodeIcon = getNodeIcon(node.type);
            const HealthIcon = getHealthIcon(node.healthStatus);
            const isHovered = hoveredNode === node.id;
            const isSelected = selectedNode?.id === node.id;
            
            return (
              <div
                key={node.id}
                className={`absolute border-2 rounded-xl bg-white shadow-lg transition-all duration-200 cursor-move select-none ${
                  getHealthColor(node.healthStatus)
                } ${
                  isHovered || isSelected ? 'shadow-xl scale-105' : ''
                } ${
                  isDragging && dragNode === node.id ? 'opacity-80' : ''
                }`}
                style={{
                  left: node.x,
                  top: node.y,
                  width: node.width,
                  height: node.height,
                  zIndex: isHovered || isSelected ? 10 : 2
                }}
                onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onContextMenu={(e) => handleNodeRightClick(e, node.id)}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNode(node);
                }}
              >
                {/* Compact Node Header */}
                <div className="p-3 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        node.type === 'ai-agent' ? 'bg-purple-100 text-purple-600' :
                        node.type === 'input' ? 'bg-blue-100 text-blue-600' :
                        node.type === 'validation' ? 'bg-green-100 text-green-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        <NodeIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-medium leading-tight line-clamp-2">{node.name}</h3>
                        <p className="text-xs text-gray-600 leading-tight capitalize">{node.type.replace('-', ' ')}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      {/* Processing Indicator */}
                      {node.isProcessing && workflowStatus.isRunning && (
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      )}
                      
                      {/* Health Status */}
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        node.healthStatus === 'excellent' ? 'bg-green-100 text-green-600' :
                        node.healthStatus === 'good' ? 'bg-blue-100 text-blue-600' :
                        node.healthStatus === 'needs-attention' ? 'bg-orange-100 text-orange-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        <HealthIcon className="h-3 w-3" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compact Node Content */}
                <div className="p-3">
                  <p className="text-xs text-gray-700 mb-2 leading-tight line-clamp-2">{node.benefitDescription}</p>
                  
                  {/* Key Metrics - Compact */}
                  <div className="space-y-1">
                    {node.impactMetrics.slice(0, 2).map((metric, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 truncate">{metric.split(' ').slice(1).join(' ')}</span>
                        <span className="font-medium text-blue-600 ml-2 flex-shrink-0">{metric.split(' ')[0]}</span>
                      </div>
                    ))}
                  </div>

                  {/* Throughput Rate - Compact */}
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Rate</span>
                      <span className="font-medium text-green-600">{node.throughputRate}</span>
                    </div>
                  </div>

                  {/* Quick Actions - Show on hover */}
                  {isHovered && (
                    <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 flex items-center space-x-1 bg-white border border-gray-200 rounded-lg shadow-lg px-2 py-1 z-20">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectAI(node);
                        }}
                        className="p-1 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded"
                        title="Inspect Details"
                      >
                        <Eye className="h-3 w-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          sessionStorage.setItem('modifyContext', JSON.stringify({
                            nodeId: node.id,
                            nodeName: node.name,
                            currentConfig: node.specs
                          }));
                          onScreenChange('demo-agent-creation');
                        }}
                        className="p-1 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded"
                        title="Modify Helper"
                      >
                        <Edit className="h-3 w-3" />
                      </button>
                      {node.upgradeOpportunities.length > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            sessionStorage.setItem('upgradeContext', JSON.stringify({
                              nodeId: node.id,
                              nodeName: node.name,
                              upgradeReason: node.upgradeOpportunities[0],
                              currentMetrics: node.impactMetrics
                            }));
                            onScreenChange('demo-agent-creation');
                          }}
                          className="p-1 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded"
                          title="Enhance Helper"
                        >
                          <Sparkles className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Issues/Opportunities Indicator */}
                {(node.quickFixes.length > 0 || node.upgradeOpportunities.length > 0) && (
                  <div className="absolute -top-1 -right-1 flex space-x-1">
                    {node.quickFixes.length > 0 && (
                      <div className="w-4 h-4 bg-orange-500 text-white rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold">{node.quickFixes.length}</span>
                      </div>
                    )}
                    {node.upgradeOpportunities.length > 0 && (
                      <div className="w-4 h-4 bg-purple-500 text-white rounded-full flex items-center justify-center">
                        <Sparkles className="h-2 w-2" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Drop Zones for Adding New Nodes */}
          <div
            className="absolute border-2 border-dashed border-blue-400 bg-blue-50 rounded-xl flex items-center justify-center cursor-pointer hover:bg-blue-100 hover:border-blue-500 transition-colors"
            style={{ left: 380, top: 620, width: 250, height: 80 }}
            onClick={handleAddAIHelper}
          >
            <div className="text-center">
              <Plus className="h-6 w-6 text-blue-600 mx-auto mb-1" />
              <p className="text-sm font-medium text-blue-600">Add AI Helper</p>
              <p className="text-xs text-blue-500">Click to configure</p>
            </div>
          </div>
        </div>

        {/* Compact Minimap */}
        {showMinimap && (
          <div className="absolute bottom-4 right-4 w-64 h-48 bg-white border border-gray-300 rounded-lg shadow-lg p-2">
            <div className="w-full h-full bg-gray-100 rounded relative overflow-hidden">
              <div className="text-xs font-medium mb-1 text-gray-600">Workflow Overview</div>
              {/* Miniaturized nodes */}
              {canvasNodes.map((node) => (
                <div
                  key={`mini-${node.id}`}
                  className={`absolute border rounded ${getHealthColor(node.healthStatus)} opacity-80`}
                  style={{
                    left: node.x * 0.15,
                    top: node.y * 0.15 + 15,
                    width: node.width * 0.15,
                    height: node.height * 0.15
                  }}
                />
              ))}
              {/* Miniaturized connections */}
              {connections.map((connection, index) => (
                <svg
                  key={`mini-conn-${index}`}
                  className="absolute top-0 left-0 pointer-events-none"
                  style={{ width: '100%', height: '100%' }}
                >
                  <line
                    x1={connection.fromPoint.x * 0.15}
                    y1={(connection.fromPoint.y * 0.15) + 15}
                    x2={connection.toPoint.x * 0.15}
                    y2={(connection.toPoint.y * 0.15) + 15}
                    stroke={getConnectionColor(connection.flowType)}
                    strokeWidth="1"
                    opacity="0.6"
                  />
                </svg>
              ))}
            </div>
          </div>
        )}

        {/* Context Menu */}
        {contextMenu && (
          <div
            className="absolute bg-white border border-gray-200 rounded-lg shadow-xl py-2 z-50"
            style={{ left: contextMenu.x - 200, top: contextMenu.y - 100 }}
          >
            <button
              onClick={() => {
                const node = canvasNodes.find(n => n.id === contextMenu.nodeId);
                if (node) onInspectAI(node);
                setContextMenu(null);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-2 text-sm"
            >
              <Eye className="h-4 w-4" />
              <span>Inspect Details</span>
            </button>
            <button
              onClick={() => {
                const node = canvasNodes.find(n => n.id === contextMenu.nodeId);
                if (node) {
                  sessionStorage.setItem('modifyContext', JSON.stringify({
                    nodeId: node.id,
                    nodeName: node.name,
                    currentConfig: node.specs
                  }));
                  onScreenChange('demo-agent-creation');
                }
                setContextMenu(null);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-2 text-sm"
            >
              <Edit className="h-4 w-4" />
              <span>Modify Helper</span>
            </button>
            <button
              onClick={() => {
                console.log('Duplicate node:', contextMenu.nodeId);
                setContextMenu(null);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-2 text-sm"
            >
              <Copy className="h-4 w-4" />
              <span>Duplicate</span>
            </button>
            <hr className="my-1" />
            <button
              onClick={() => {
                console.log('Delete node:', contextMenu.nodeId);
                setContextMenu(null);
              }}
              className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center space-x-2 text-sm"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>

      {/* AI Inspector Modal */}
      {showAIInspector && selectedNode && (
        <AIInspectorModal
          node={selectedNode}
          onClose={() => setShowAIInspector(false)}
          onModify={onModifyAI}
        />
      )}
    </div>
  );
};

// Mouse Icon Component (in case it's not available)
const Mouse: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="12" rx="9" ry="9"/>
    <path d="M12 7v4"/>
  </svg>
);