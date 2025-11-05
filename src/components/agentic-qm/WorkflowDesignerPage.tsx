import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useGuidelines } from '../../contexts/GuidelinesContext';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  ConnectionMode,
  Background,
  Controls,
  MiniMap,
  Panel,
  ReactFlowProvider,
  MarkerType,
  Handle,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { 
  Play, 
  Square, 
  GitBranch, 
  Database, 
  MessageSquare, 
  Zap, 
  Settings,
  Save,
  Eye,
  CheckCircle,
  AlertTriangle,
  Plus,
  Brain,
  User,
  Cog,
  Plug,
  FileText,
  DollarSign,
  Clock,
  Filter
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ScrollArea } from '../ui/scroll-area';

// Custom Node Data Types
interface StartNodeData {
  label: string;
  description: string;
  inputSchema?: Record<string, any>;
}

interface ProcessNodeData {
  label: string;
  description: string;
  processingType: 'transform' | 'validate' | 'enrich' | 'filter';
  configuration: Record<string, any>;
  status: 'configured' | 'partial' | 'empty';
}

interface DecisionNodeData {
  label: string;
  description: string;
  conditions: Array<{
    id: string;
    expression: string;
    description: string;
  }>;
  defaultPath: string;
  status: 'configured' | 'partial' | 'empty';
}

interface AINodeData {
  label: string;
  description: string;
  modelConfig: {
    provider: 'openai' | 'anthropic' | 'local';
    model: string;
    temperature: number;
    maxTokens: number;
    systemPrompt: string;
  };
  costBudget: {
    maxCostPerExecution: number;
  };
  status: 'configured' | 'partial' | 'empty';
}

interface IntegrationNodeData {
  label: string;
  description: string;
  integrationType: 'rest-api' | 'graphql' | 'webhook' | 'database';
  endpoint: {
    url: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  };
  status: 'configured' | 'partial' | 'empty';
}

interface HumanControlNodeData {
  label: string;
  description: string;
  controlType: 'approval' | 'review' | 'intervention';
  requiredRole: string[];
  timeoutMinutes: number;
  status: 'configured' | 'partial' | 'empty';
}

interface EndNodeData {
  label: string;
  description: string;
  outputSchema?: Record<string, any>;
}

interface WorkflowValidation {
  score: number;
  issues: Array<{
    type: 'error' | 'warning';
    message: string;
    nodeId?: string;
  }>;
}

// Custom Node Components
const StartNode = ({ id, data, selected }: { id: string; data: StartNodeData; selected: boolean }) => {
  return (
    <div className={`relative bg-green-500/10 border-2 border-green-500/30 rounded-full w-16 h-16 flex items-center justify-center backdrop-blur-sm ${
      selected ? 'ring-2 ring-primary' : ''
    }`}>
      <Play className="h-6 w-6 text-green-700 dark:text-green-300" />
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-center min-w-max">
        {data.label}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 bg-green-500 border-2 border-white"
      />
    </div>
  );
};

const ProcessNode = ({ id, data, selected }: { id: string; data: ProcessNodeData; selected: boolean }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'configured': return 'border-green-500/30 bg-green-500/10';
      case 'partial': return 'border-yellow-500/30 bg-yellow-500/10';
      default: return 'border-gray-500/30 bg-gray-500/10';
    }
  };

  return (
    <div className={`relative bg-blue-500/10 border-2 border-blue-500/30 rounded-lg p-4 min-w-48 backdrop-blur-sm ${
      selected ? 'ring-2 ring-primary' : ''
    } ${getStatusColor(data.status)}`}>
      <div className="flex items-center gap-2 mb-2">
        <Cog className="h-4 w-4 text-blue-700 dark:text-blue-300" />
        <span className="font-medium text-sm">{data.label}</span>
        <Badge variant="secondary" className="text-xs">
          {data.processingType}
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2">{data.description}</p>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 bg-blue-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 bg-blue-500 border-2 border-white"
      />
    </div>
  );
};

const DecisionNode = ({ id, data, selected }: { id: string; data: DecisionNodeData; selected: boolean }) => {
  return (
    <div className={`relative bg-yellow-500/10 border-2 border-yellow-500/30 rounded-lg p-4 min-w-48 backdrop-blur-sm ${
      selected ? 'ring-2 ring-primary' : ''
    }`}>
      <div className="flex items-center gap-2 mb-2">
        <GitBranch className="h-4 w-4 text-yellow-700 dark:text-yellow-300" />
        <span className="font-medium text-sm">{data.label}</span>
      </div>
      <p className="text-xs text-muted-foreground">
        {data.conditions.length} condition(s)
      </p>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 bg-yellow-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="true"
        style={{ top: '30%' }}
        className="w-3 h-3 bg-green-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="false"
        style={{ top: '70%' }}
        className="w-3 h-3 bg-red-500 border-2 border-white"
      />
    </div>
  );
};

const AINode = ({ id, data, selected }: { id: string; data: AINodeData; selected: boolean }) => {
  return (
    <div className={`relative bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-purple-500/30 rounded-lg p-4 min-w-48 backdrop-blur-sm ${
      selected ? 'ring-2 ring-primary' : ''
    }`}>
      <div className="flex items-center gap-2 mb-2">
        <Brain className="h-4 w-4 text-purple-700 dark:text-purple-300" />
        <span className="font-medium text-sm">{data.label}</span>
        <Badge variant="secondary" className="text-xs bg-purple-500/10">
          {data.modelConfig.provider}
        </Badge>
      </div>
      <div className="text-xs text-muted-foreground space-y-1">
        <div>{data.modelConfig.model}</div>
        <div className="flex items-center gap-1">
          <DollarSign className="h-3 w-3" />
          <span>${data.costBudget.maxCostPerExecution}</span>
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 bg-purple-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="w-3 h-3 bg-purple-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="error"
        className="w-3 h-3 bg-red-500 border-2 border-white"
      />
    </div>
  );
};

const IntegrationNode = ({ id, data, selected }: { id: string; data: IntegrationNodeData; selected: boolean }) => {
  return (
    <div className={`relative bg-teal-500/10 border-2 border-teal-500/30 rounded-lg p-4 min-w-48 backdrop-blur-sm ${
      selected ? 'ring-2 ring-primary' : ''
    }`}>
      <div className="flex items-center gap-2 mb-2">
        <Plug className="h-4 w-4 text-teal-700 dark:text-teal-300" />
        <span className="font-medium text-sm">{data.label}</span>
        <Badge variant="secondary" className="text-xs">
          {data.integrationType}
        </Badge>
      </div>
      <div className="text-xs text-muted-foreground space-y-1">
        <div>{data.endpoint.method}</div>
        <div className="truncate">{data.endpoint.url || 'Not configured'}</div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 bg-teal-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="success"
        style={{ top: '40%' }}
        className="w-3 h-3 bg-green-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="error"
        className="w-3 h-3 bg-red-500 border-2 border-white"
      />
    </div>
  );
};

const HumanControlNode = ({ id, data, selected }: { id: string; data: HumanControlNodeData; selected: boolean }) => {
  return (
    <div className={`relative bg-orange-500/10 border-2 border-orange-500/30 rounded-lg p-4 min-w-48 backdrop-blur-sm ${
      selected ? 'ring-2 ring-primary' : ''
    }`}>
      <div className="flex items-center gap-2 mb-2">
        <User className="h-4 w-4 text-orange-700 dark:text-orange-300" />
        <span className="font-medium text-sm">{data.label}</span>
        <Badge variant="secondary" className="text-xs">
          {data.controlType}
        </Badge>
      </div>
      <div className="text-xs text-muted-foreground space-y-1">
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          <span>{data.timeoutMinutes}min timeout</span>
        </div>
        <div>{data.requiredRole.join(', ')}</div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 bg-orange-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="approved"
        style={{ top: '40%' }}
        className="w-3 h-3 bg-green-500 border-2 border-white"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="rejected"
        className="w-3 h-3 bg-red-500 border-2 border-white"
      />
    </div>
  );
};

const EndNode = ({ id, data, selected }: { id: string; data: EndNodeData; selected: boolean }) => {
  return (
    <div className={`relative bg-red-500/10 border-2 border-red-500/30 rounded-full w-16 h-16 flex items-center justify-center backdrop-blur-sm ${
      selected ? 'ring-2 ring-primary' : ''
    }`}>
      <Square className="h-6 w-6 text-red-700 dark:text-red-300" />
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-center min-w-max">
        {data.label}
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="w-3 h-3 bg-red-500 border-2 border-white"
      />
    </div>
  );
};

// Node Palette Component
const NodePalette = ({ onNodeAdd }: { onNodeAdd: (nodeType: string) => void }) => {
  const nodeCategories = [
    {
      id: 'flow-control',
      label: 'Flow Control',
      nodes: [
        { type: 'startNode', label: 'Start', icon: Play, color: 'text-green-600' },
        { type: 'endNode', label: 'End', icon: Square, color: 'text-red-600' },
        { type: 'decisionNode', label: 'Decision', icon: GitBranch, color: 'text-yellow-600' },
      ],
    },
    {
      id: 'processing',
      label: 'Processing',
      nodes: [
        { type: 'processNode', label: 'Process', icon: Cog, color: 'text-blue-600' },
        { type: 'aiNode', label: 'AI Model', icon: Brain, color: 'text-purple-600' },
        { type: 'integrationNode', label: 'Integration', icon: Plug, color: 'text-teal-600' },
      ],
    },
    {
      id: 'human-control',
      label: 'Human Control',
      nodes: [
        { type: 'humanControlNode', label: 'Approval', icon: User, color: 'text-orange-600' },
      ],
    },
  ];

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-64 bg-card/50 backdrop-blur-sm border-r border-border">
      <div className="p-4 border-b border-border">
        <h3 className="font-medium">Node Palette</h3>
        <p className="text-sm text-muted-foreground">Drag nodes to canvas</p>
      </div>
      
      <ScrollArea className="h-full">
        <div className="p-4 space-y-6">
          {nodeCategories.map(category => (
            <div key={category.id}>
              <h4 className="text-sm font-medium mb-3 text-muted-foreground">
                {category.label}
              </h4>
              <div className="space-y-2">
                {category.nodes.map(node => (
                  <div
                    key={node.type}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card/50 backdrop-blur-sm cursor-move hover:bg-card/80 transition-colors"
                    draggable
                    onDragStart={(e) => onDragStart(e, node.type)}
                  >
                    <node.icon className={`h-4 w-4 ${node.color}`} />
                    <span className="text-sm font-medium">{node.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export function WorkflowDesignerPage() {
  const { guidelinesData, selectedAgents, setWorkflowDesign, setCurrentStep } = useGuidelines();
  
  // Generate nodes from guideline steps if available
  const generateNodesFromGuidelines = useCallback(() => {
    if (!guidelinesData || !guidelinesData.workflowSteps) {
      return [];
    }
    
    const nodes: Node[] = [];
    const startX = 100;
    const startY = 200;
    const horizontalSpacing = 250;
    const verticalSpacing = 150;
    
    // Add start node
    nodes.push({
      id: 'start',
      type: 'startNode',
      position: { x: startX, y: startY },
      data: {
        label: guidelinesData.documentName || 'Process Start',
        description: 'Workflow initiated from guidelines',
        inputSchema: {}
      }
    });
    
    // Add nodes for each workflow step
    guidelinesData.workflowSteps.forEach((step, index) => {
      const row = Math.floor(index / 3);
      const col = index % 3;
      
      // Determine node type based on step characteristics
      let nodeType = 'processNode';
      if (step.description.toLowerCase().includes('ai') || step.description.toLowerCase().includes('model')) {
        nodeType = 'aiNode';
      } else if (step.validated === false) {
        nodeType = 'humanControlNode';
      }
      
      nodes.push({
        id: `step-${step.id}`,
        type: nodeType,
        position: { 
          x: startX + (col + 1) * horizontalSpacing, 
          y: startY + row * verticalSpacing 
        },
        data: {
          label: step.title,
          description: step.description,
          processingType: 'transform' as const,
          configuration: {
            sourcePage: step.sourcePage,
            confidence: step.confidence,
            validated: step.validated
          },
          status: step.validated ? 'configured' as const : 'partial' as const
        }
      });
    });
    
    // Add end node
    const lastStepIndex = guidelinesData.workflowSteps.length - 1;
    const lastRow = Math.floor(lastStepIndex / 3);
    nodes.push({
      id: 'end',
      type: 'endNode',
      position: { 
        x: startX + 4 * horizontalSpacing, 
        y: startY + lastRow * verticalSpacing 
      },
      data: {
        label: 'Process Complete',
        description: 'Workflow completed successfully'
      }
    });
    
    return nodes;
  }, [guidelinesData]);
  
  // Generate edges from nodes
  const generateEdgesFromNodes = useCallback((nodes: Node[]) => {
    const edges: Edge[] = [];
    
    if (nodes.length < 2) return edges;
    
    // Connect start to first step
    const startNode = nodes.find(n => n.id === 'start');
    const firstStep = nodes.find(n => n.id.startsWith('step-'));
    if (startNode && firstStep) {
      edges.push({
        id: `e-start-${firstStep.id}`,
        source: 'start',
        target: firstStep.id,
        animated: true,
        style: { stroke: '#64748b', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed }
      });
    }
    
    // Connect steps sequentially
    const stepNodes = nodes.filter(n => n.id.startsWith('step-')).sort((a, b) => {
      const aNum = parseInt(a.id.split('-')[1]);
      const bNum = parseInt(b.id.split('-')[1]);
      return aNum - bNum;
    });
    
    for (let i = 0; i < stepNodes.length - 1; i++) {
      edges.push({
        id: `e-${stepNodes[i].id}-${stepNodes[i + 1].id}`,
        source: stepNodes[i].id,
        target: stepNodes[i + 1].id,
        animated: true,
        style: { stroke: '#64748b', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed }
      });
    }
    
    // Connect last step to end
    const lastStep = stepNodes[stepNodes.length - 1];
    const endNode = nodes.find(n => n.id === 'end');
    if (lastStep && endNode) {
      edges.push({
        id: `e-${lastStep.id}-end`,
        source: lastStep.id,
        target: 'end',
        animated: true,
        style: { stroke: '#64748b', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed }
      });
    }
    
    return edges;
  }, []);
  
  // Use guideline nodes if available, otherwise use default
  const guidelineNodes = generateNodesFromGuidelines();
  const guidelineEdges = generateEdgesFromNodes(guidelineNodes);
  
  const defaultNodes: Node[] = [
    {
      id: '1',
      type: 'startNode',
      position: { x: 50, y: 200 },
      data: {
        label: 'Customer Support Request',
        description: 'Incoming support ticket trigger',
        inputSchema: { ticketId: 'string', content: 'string', customer: 'object' }
      },
    },
    {
      id: '2',
      type: 'processNode',
      position: { x: 300, y: 150 },
      data: {
        label: 'Content Analysis',
        description: 'Extract key information from ticket',
        processingType: 'transform' as const,
        configuration: { extractors: ['sentiment', 'keywords', 'category'] },
        status: 'configured' as const
      },
    },
    {
      id: '3',
      type: 'aiNode',
      position: { x: 600, y: 100 },
      data: {
        label: 'Priority Classification',
        description: 'AI-powered priority assessment',
        modelConfig: {
          provider: 'openai' as const,
          model: 'gpt-4',
          temperature: 0.1,
          maxTokens: 500,
          systemPrompt: 'Analyze customer support tickets and assign priority levels.'
        },
        costBudget: { maxCostPerExecution: 0.05 },
        status: 'configured' as const
      },
    },
    {
      id: '4',
      type: 'decisionNode',
      position: { x: 900, y: 150 },
      data: {
        label: 'Route Decision',
        description: 'Determine routing based on priority',
        conditions: [
          { id: 'high', expression: 'priority === "high"', description: 'High priority tickets' },
          { id: 'medium', expression: 'priority === "medium"', description: 'Medium priority tickets' }
        ],
        defaultPath: 'low',
        status: 'configured' as const
      },
    },
    {
      id: '5',
      type: 'humanControlNode',
      position: { x: 1200, y: 50 },
      data: {
        label: 'Manager Approval',
        description: 'High priority tickets need approval',
        controlType: 'approval' as const,
        requiredRole: ['manager', 'supervisor'],
        timeoutMinutes: 30,
        status: 'configured' as const
      },
    },
    {
      id: '6',
      type: 'integrationNode',
      position: { x: 1200, y: 200 },
      data: {
        label: 'CRM Update',
        description: 'Update customer record in Salesforce',
        integrationType: 'rest-api' as const,
        endpoint: {
          url: 'https://api.salesforce.com/data/v1/tickets',
          method: 'POST' as const
        },
        status: 'partial' as const
      },
    },
    {
      id: '7',
      type: 'endNode',
      position: { x: 1500, y: 200 },
      data: {
        label: 'Complete',
        description: 'Workflow completed successfully'
      },
    },
  ];

  const defaultEdges: Edge[] = [
    {
      id: 'e1-2',
      source: '1',
      target: '2',
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: 'e2-3',
      source: '2',
      target: '3',
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: 'e3-4',
      source: '3',
      target: '4',
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: 'e4-5',
      source: '4',
      target: '5',
      sourceHandle: 'true',
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
      label: 'High Priority',
      style: { stroke: '#f59e0b' },
    },
    {
      id: 'e4-6',
      source: '4',
      target: '6',
      sourceHandle: 'false',
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
      label: 'Medium/Low Priority',
      style: { stroke: '#3b82f6' },
    },
    {
      id: 'e5-6',
      source: '5',
      target: '6',
      sourceHandle: 'approved',
      targetHandle: 'input',
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: 'e6-7',
      source: '6',
      target: '7',
      sourceHandle: 'success',
      targetHandle: 'input',
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
    },
  ];

  // React Flow state
  // Use guideline-based nodes/edges if available
  const initialNodes = guidelineNodes.length > 0 ? guidelineNodes : defaultNodes;
  const initialEdges = guidelineEdges.length > 0 ? guidelineEdges : defaultEdges;
  
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  
  // Update nodes when guidelines change
  useEffect(() => {
    if (guidelineNodes.length > 0) {
      setNodes(guidelineNodes);
      setEdges(guidelineEdges);
    }
  }, [guidelineNodes, guidelineEdges, setNodes, setEdges]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  
  // Form state for node editing
  const [nodeLabel, setNodeLabel] = useState('');
  const [nodeDescription, setNodeDescription] = useState('');
  
  // Simple collaboration state (optional features)
  const [showComments, setShowComments] = useState(false);
  const [commentPosition, setCommentPosition] = useState({ x: 0, y: 0 });
  const [commentElementId, setCommentElementId] = useState<string>('');
  const canvasRef = useRef<HTMLDivElement>(null);

  // Custom node types
  const nodeTypes = useMemo(() => ({
    startNode: StartNode,
    processNode: ProcessNode,
    decisionNode: DecisionNode,
    aiNode: AINode,
    integrationNode: IntegrationNode,
    humanControlNode: HumanControlNode,
    endNode: EndNode,
  }), []);

  // Validation logic
  const validation = useMemo(() => {
    const issues: Array<{ type: 'error' | 'warning'; message: string; nodeId?: string }> = [];
    
    // Check for start nodes
    const startNodes = nodes.filter(n => n.type === 'startNode');
    if (startNodes.length === 0) {
      issues.push({ type: 'error', message: 'Workflow must have at least one start node' });
    }
    
    // Check for end nodes
    const endNodes = nodes.filter(n => n.type === 'endNode');
    if (endNodes.length === 0) {
      issues.push({ type: 'error', message: 'Workflow must have at least one end node' });
    }
    
    // Check for isolated nodes
    nodes.forEach(node => {
      const hasIncoming = edges.some(e => e.target === node.id);
      const hasOutgoing = edges.some(e => e.source === node.id);
      
      if (node.type !== 'startNode' && !hasIncoming) {
        issues.push({ 
          type: 'warning', 
          message: `Node "${node.data.label}" has no incoming connections`,
          nodeId: node.id 
        });
      }
      
      if (node.type !== 'endNode' && !hasOutgoing) {
        issues.push({ 
          type: 'warning', 
          message: `Node "${node.data.label}" has no outgoing connections`,
          nodeId: node.id 
        });
      }
    });
    
    // Check node configurations
    nodes.forEach(node => {
      if (node.data.status === 'empty') {
        issues.push({
          type: 'error',
          message: `Node "${node.data.label}" is not configured`,
          nodeId: node.id
        });
      } else if (node.data.status === 'partial') {
        issues.push({
          type: 'warning',
          message: `Node "${node.data.label}" configuration is incomplete`,
          nodeId: node.id
        });
      }
    });
    
    const score = Math.max(0, 100 - (issues.filter(i => i.type === 'error').length * 20) - (issues.filter(i => i.type === 'warning').length * 10));
    
    return { score, issues };
  }, [nodes, edges]);

  // Connection handling
  const onConnect = useCallback((connection: Connection) => {
    const edge: Edge = {
      ...connection,
      type: 'smoothstep',
      markerEnd: { type: MarkerType.ArrowClosed },
      style: { stroke: '#3b82f6', strokeWidth: 2 },
    };
    setEdges((eds) => addEdge(edge, eds));
  }, [setEdges]);

  // Node drag and drop from palette
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();

    const reactFlowBounds = event.currentTarget.getBoundingClientRect();
    const type = event.dataTransfer.getData('application/reactflow');

    if (typeof type === 'undefined' || !type) {
      return;
    }

    const position = {
      x: event.clientX - reactFlowBounds.left - 100,
      y: event.clientY - reactFlowBounds.top - 50,
    };

    // Create node data based on type
    let nodeData: any = {
      label: `New ${type.replace('Node', '')}`,
      description: 'Configure this node...',
      status: 'empty' as const
    };

    switch (type) {
      case 'processNode':
        nodeData = {
          ...nodeData,
          processingType: 'transform' as const,
          configuration: {}
        };
        break;
      case 'aiNode':
        nodeData = {
          ...nodeData,
          modelConfig: {
            provider: 'openai' as const,
            model: 'gpt-4',
            temperature: 0.1,
            maxTokens: 500,
            systemPrompt: ''
          },
          costBudget: { maxCostPerExecution: 0.01 }
        };
        break;
      case 'decisionNode':
        nodeData = {
          ...nodeData,
          conditions: [],
          defaultPath: 'default'
        };
        break;
      case 'integrationNode':
        nodeData = {
          ...nodeData,
          integrationType: 'rest-api' as const,
          endpoint: { url: '', method: 'GET' as const }
        };
        break;
      case 'humanControlNode':
        nodeData = {
          ...nodeData,
          controlType: 'approval' as const,
          requiredRole: ['reviewer'],
          timeoutMinutes: 60
        };
        break;
    }

    const newNode: Node = {
      id: `${Date.now()}`,
      type,
      position,
      data: nodeData,
    };

    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  // Selection handling
  const onSelectionChange = useCallback(({ nodes: selectedNodes }: { nodes: Node[] }) => {
    const selectedNode = selectedNodes[0] || null;
    setSelectedNode(selectedNode);
    
    // Update form state when a node is selected
    if (selectedNode) {
      setNodeLabel(selectedNode.data.label || '');
      setNodeDescription(selectedNode.data.description || '');
    } else {
      setNodeLabel('');
      setNodeDescription('');
    }
  }, []);

  // Handle node updates
  const updateSelectedNode = useCallback((updates: Partial<any>) => {
    if (!selectedNode) return;
    
    setNodes(nodes => 
      nodes.map(node => 
        node.id === selectedNode.id 
          ? { ...node, data: { ...node.data, ...updates } }
          : node
      )
    );
  }, [selectedNode, setNodes]);

  // Handle form changes
  const handleLabelChange = useCallback((value: string) => {
    setNodeLabel(value);
    updateSelectedNode({ label: value });
  }, [updateSelectedNode]);

  const handleDescriptionChange = useCallback((value: string) => {
    setNodeDescription(value);
    updateSelectedNode({ description: value });
  }, [updateSelectedNode]);

  // Handle node click for comments
  const handleNodeDoubleClick = useCallback((event: React.MouseEvent, node: Node) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      setCommentPosition({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      });
      setCommentElementId(node.id);
      setShowComments(true);
    }
  }, []);

  // Node adding from palette
  const onNodeAdd = useCallback((nodeType: string) => {
    // This could be used for alternative add methods
    console.log('Adding node:', nodeType);
  }, []);

  // Export workflow to BDD scenarios
  const exportToBDD = useCallback(() => {
    const scenarios: string[] = [];
    
    // Find all paths from start to end nodes
    const startNodes = nodes.filter(n => n.type === 'startNode');
    const endNodes = nodes.filter(n => n.type === 'endNode');
    
    startNodes.forEach((startNode, index) => {
      let scenario = `  Scenario: Workflow Path ${index + 1}\\n`;
      scenario += `    Given the workflow starts at "${startNode.data.label}"\\n`;
      
      // Traverse the workflow
      let currentNode = startNode;
      const visited = new Set();
      
      while (currentNode && !endNodes.some(n => n.id === currentNode.id)) {
        if (visited.has(currentNode.id)) break;
        visited.add(currentNode.id);
        
        const outgoingEdges = edges.filter(e => e.source === currentNode.id);
        if (outgoingEdges.length === 0) break;
        
        const nextEdge = outgoingEdges[0];
        const nextNode = nodes.find(n => n.id === nextEdge.target);
        
        if (nextNode) {
          switch (nextNode.type) {
            case 'processNode':
              scenario += `    When the system processes data using "${nextNode.data.label}"\\n`;
              break;
            case 'aiNode':
              scenario += `    And the AI model "${nextNode.data.modelConfig.model}" analyzes the input\\n`;
              break;
            case 'decisionNode':
              scenario += `    And the system evaluates "${nextNode.data.label}"\\n`;
              break;
            case 'integrationNode':
              scenario += `    And the system integrates with "${nextNode.data.label}"\\n`;
              break;
            case 'humanControlNode':
              scenario += `    And human approval is requested for "${nextNode.data.label}"\\n`;
              break;
            case 'endNode':
              scenario += `    Then the workflow completes at "${nextNode.data.label}"\\n`;
              break;
          }
          currentNode = nextNode;
        } else {
          break;
        }
      }
      
      scenarios.push(scenario);
    });
    
    const bddContent = `Feature: AI Agent Workflow\\n  Generated from workflow designer\\n\\n${scenarios.join('\\n')}`;
    
    // Create and download file
    const blob = new Blob([bddContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow-scenarios.feature';
    a.click();
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  return (
    <ReactFlowProvider>
      <div className="h-full flex">
        {/* Node Palette */}
        <NodePalette onNodeAdd={onNodeAdd} />

        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col">
          {/* Guidelines Banner */}
          {guidelinesData && guidelinesData.workflowSteps.length > 0 && (
            <div className="p-4 bg-blue-50 dark:bg-blue-950/50 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-blue-900 dark:text-blue-100">
                    Workflow generated from {guidelinesData.documentName || 'guidelines'}
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    {guidelinesData.workflowSteps.length} steps extracted • {guidelinesData.workflowSteps.filter(s => s.validated).length} validated
                  </p>
                </div>
                <Button 
                  onClick={() => {
                    setWorkflowDesign({ nodes, edges });
                    setCurrentStep('test');
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Proceed to Testing →
                </Button>
              </div>
            </div>
          )}
          
          {/* Toolbar */}
          <div className="p-4 border-b border-border bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h2 className="font-semibold">Workflow Designer</h2>
                <Badge variant="outline" className="text-xs">
                  {nodes.length} nodes
                </Badge>
                {guidelinesData && (
                  <Badge variant="secondary" className="text-xs">
                    From Guidelines
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={exportToBDD}>
                  <FileText className="h-4 w-4 mr-2" />
                  Export BDD
                </Button>
                <Button variant="outline" size="sm">
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 relative" ref={canvasRef}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onSelectionChange={onSelectionChange}
              onNodeDoubleClick={handleNodeDoubleClick}
              onDragOver={onDragOver}
              onDrop={onDrop}
              nodeTypes={nodeTypes}
              connectionMode={ConnectionMode.Strict}
              fitView
              className="bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-950/30 dark:to-purple-950/30"
            >
              <Background color="#aaa" gap={16} />
              <Controls position="bottom-left" />
              <MiniMap position="bottom-right" pannable zoomable />
              
              {/* Validation Panel */}
              <Panel position="top-right" className="bg-card/80 backdrop-blur-sm border border-border rounded-lg p-4 max-w-sm">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm">Workflow Quality</h3>
                    <Badge variant={validation.score >= 80 ? 'default' : validation.score >= 60 ? 'secondary' : 'destructive'}>
                      {validation.score}%
                    </Badge>
                  </div>
                  <Progress value={validation.score} className="h-2" />
                  
                  {validation.issues.length > 0 && (
                    <div className="space-y-2">
                      {validation.issues.slice(0, 3).map((issue, index) => (
                        <div key={index} className="flex items-start gap-2 text-xs">
                          {issue.type === 'error' ? (
                            <AlertTriangle className="h-3 w-3 text-red-500 mt-0.5 flex-shrink-0" />
                          ) : (
                            <AlertTriangle className="h-3 w-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                          )}
                          <span className="text-muted-foreground">{issue.message}</span>
                        </div>
                      ))}
                      {validation.issues.length > 3 && (
                        <p className="text-xs text-muted-foreground">
                          +{validation.issues.length - 3} more issues
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </Panel>
            </ReactFlow>
          </div>
        </div>

        {/* Properties Panel */}
        {selectedNode && (
          <div className="w-80 bg-card/50 backdrop-blur-sm border-l border-border">
            <div className="p-4 border-b border-border">
              <h3 className="font-medium">Node Properties</h3>
              <p className="text-sm text-muted-foreground">{selectedNode.type}</p>
            </div>
            
            <ScrollArea className="h-full">
              <div className="p-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="node-label">Label</Label>
                  <Input
                    id="node-label"
                    value={nodeLabel}
                    onChange={(e) => handleLabelChange(e.target.value)}
                    placeholder="Node label"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="node-description">Description</Label>
                  <Textarea
                    id="node-description"
                    value={nodeDescription}
                    onChange={(e) => handleDescriptionChange(e.target.value)}
                    placeholder="Node description"
                    rows={3}
                  />
                </div>

                {/* Additional node-specific configurations would go here */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Additional configuration options for {selectedNode.type} nodes would appear here.
                  </p>
                </div>
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    </ReactFlowProvider>
  );
}