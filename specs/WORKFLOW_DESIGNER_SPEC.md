# Workflow Designer - React Flow Implementation Specification

## Overview

The Workflow Designer is the core visual interface that transforms business requirements into executable AI agent workflows. Built on React Flow, it provides an intuitive drag-and-drop experience for both naive users and technical reviewers to create, modify, and validate agent behavior specifications.

## Core Architecture

### React Flow Configuration

```typescript
// Core workflow designer setup
const WorkflowDesigner: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [viewport, setViewport] = useState({ x: 0, y: 0, zoom: 1 });

  const nodeTypes = {
    startNode: StartNode,
    processNode: ProcessNode,
    decisionNode: DecisionNode,
    aiNode: AINode,
    integrationNode: IntegrationNode,
    endNode: EndNode,
    humanControlNode: HumanControlNode,
  };

  const edgeTypes = {
    dataEdge: DataEdge,
    controlEdge: ControlEdge,
    conditionalEdge: ConditionalEdge,
  };

  return (
    <ReactFlowProvider>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onConnect={onConnect}
        onNodeDrag={onNodeDrag}
        onSelectionChange={onSelectionChange}
        fitView
        minZoom={0.1}
        maxZoom={2}
        snapToGrid
        snapGrid={[10, 10]}
      >
        <Background variant="lines" gap={20} size={1} />
        <MiniMap 
          nodeColor="#3B82F6"
          maskColor="#F3F4F6"
          position="bottom-left"
        />
        <Controls showInteractive={false} />
        <Panel position="top-right">
          <WorkflowValidation />
        </Panel>
      </ReactFlow>
    </ReactFlowProvider>
  );
};
```

## Node Types & Specifications

### 1. Start Node

**Purpose**: Entry point for all workflows
**Visual Design**: Circular green node with play icon
**User Interaction**: Non-deletable, single instance per workflow

```typescript
interface StartNodeData {
  label: string;
  description?: string;
  inputSchema: JsonSchema;
  metadata: {
    version: string;
    author: string;
    created: Date;
  };
}

const StartNode: React.FC<NodeProps<StartNodeData>> = ({ data, selected }) => {
  return (
    <div className={`start-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <Play className="node-icon" />
        <span className="node-title">{data.label}</span>
      </div>
      <div className="node-body">
        <div className="input-schema">
          <JsonSchemaViewer schema={data.inputSchema} />
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="handle-output"
      />
    </div>
  );
};
```

### 2. Process Node

**Purpose**: Data transformation and processing steps
**Visual Design**: Rectangular blue node with gear icon
**User Interaction**: Configurable processing logic

```typescript
interface ProcessNodeData {
  label: string;
  description: string;
  processingType: 'transform' | 'validate' | 'enrich' | 'filter';
  configuration: {
    rules: ProcessingRule[];
    outputFormat: string;
    errorHandling: ErrorHandlingStrategy;
  };
  performance: {
    expectedDuration: number;
    resourceRequirements: ResourceRequirements;
  };
}

const ProcessNode: React.FC<NodeProps<ProcessNodeData>> = ({ data, selected }) => {
  const [configOpen, setConfigOpen] = useState(false);

  return (
    <div className={`process-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <Cog className="node-icon" />
        <span className="node-title">{data.label}</span>
        <button 
          className="config-button"
          onClick={() => setConfigOpen(true)}
        >
          <Settings size={14} />
        </button>
      </div>
      <div className="node-body">
        <div className="processing-type">
          <Badge variant={data.processingType}>
            {data.processingType}
          </Badge>
        </div>
        <div className="description">
          {data.description}
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="handle-input"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="handle-output"
      />
      
      {configOpen && (
        <ProcessNodeConfig
          data={data}
          onSave={(updates) => {
            // Update node data
            setConfigOpen(false);
          }}
          onClose={() => setConfigOpen(false)}
        />
      )}
    </div>
  );
};
```

### 3. Decision Node

**Purpose**: Conditional branching logic
**Visual Design**: Diamond-shaped yellow node with branch icon
**User Interaction**: Multiple output paths with conditions

```typescript
interface DecisionNodeData {
  label: string;
  description: string;
  conditionType: 'simple' | 'complex' | 'ml-based';
  conditions: DecisionCondition[];
  defaultPath: string;
  evaluationMode: 'all' | 'any' | 'priority';
}

interface DecisionCondition {
  id: string;
  expression: string;
  description: string;
  priority: number;
  outputPath: string;
}

const DecisionNode: React.FC<NodeProps<DecisionNodeData>> = ({ data, selected }) => {
  return (
    <div className={`decision-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <GitBranch className="node-icon" />
        <span className="node-title">{data.label}</span>
      </div>
      <div className="node-body">
        <div className="conditions-summary">
          {data.conditions.length} condition(s)
        </div>
        <div className="evaluation-mode">
          Mode: {data.evaluationMode}
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="handle-input"
      />
      {data.conditions.map((condition, index) => (
        <Handle
          key={condition.id}
          type="source"
          position={Position.Right}
          id={`output-${condition.id}`}
          style={{ top: `${30 + index * 20}px` }}
          className="handle-output-conditional"
        />
      ))}
      <Handle
        type="source"
        position={Position.Bottom}
        id="default"
        className="handle-output-default"
      />
    </div>
  );
};
```

### 4. AI Node

**Purpose**: LLM and AI model integration points
**Visual Design**: Rounded rectangle with purple gradient and brain icon
**User Interaction**: Model selection, prompt configuration

```typescript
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
  inputMapping: Record<string, string>;
  outputMapping: Record<string, string>;
  fallbackBehavior: FallbackStrategy;
  costBudget: {
    maxCostPerExecution: number;
    dailyLimit: number;
  };
}

const AINode: React.FC<NodeProps<AINodeData>> = ({ data, selected }) => {
  const [promptEditor, setPromptEditor] = useState(false);

  return (
    <div className={`ai-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <Brain className="node-icon" />
        <span className="node-title">{data.label}</span>
        <div className="model-indicator">
          <Badge variant="ai">
            {data.modelConfig.provider}
          </Badge>
        </div>
      </div>
      <div className="node-body">
        <div className="model-info">
          <div className="model-name">{data.modelConfig.model}</div>
          <div className="temperature">T: {data.modelConfig.temperature}</div>
        </div>
        <div className="prompt-preview">
          <button 
            className="prompt-button"
            onClick={() => setPromptEditor(true)}
          >
            <FileText size={14} />
            Edit Prompt
          </button>
        </div>
        <div className="cost-indicator">
          <DollarSign size={12} />
          <span>${data.costBudget.maxCostPerExecution}</span>
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="handle-input"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="handle-output"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="error"
        className="handle-error"
      />

      {promptEditor && (
        <PromptEditor
          systemPrompt={data.modelConfig.systemPrompt}
          inputMapping={data.inputMapping}
          outputMapping={data.outputMapping}
          onSave={(updates) => {
            // Update node data
            setPromptEditor(false);
          }}
          onClose={() => setPromptEditor(false)}
        />
      )}
    </div>
  );
};
```

### 5. Integration Node

**Purpose**: External API and service connections
**Visual Design**: Hexagonal teal node with plug icon
**User Interaction**: API configuration, authentication setup

```typescript
interface IntegrationNodeData {
  label: string;
  description: string;
  integrationType: 'rest-api' | 'graphql' | 'webhook' | 'database' | 'file-system';
  endpoint: {
    url: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    headers: Record<string, string>;
    authentication: AuthenticationConfig;
  };
  dataMapping: {
    requestMapping: Record<string, string>;
    responseMapping: Record<string, string>;
  };
  errorHandling: {
    retryStrategy: RetryStrategy;
    timeoutMs: number;
    fallbackBehavior: string;
  };
}

const IntegrationNode: React.FC<NodeProps<IntegrationNodeData>> = ({ data, selected }) => {
  const [testConnection, setTestConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  return (
    <div className={`integration-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <Plug className="node-icon" />
        <span className="node-title">{data.label}</span>
        <div className="connection-status">
          <StatusIndicator status={connectionStatus} />
        </div>
      </div>
      <div className="node-body">
        <div className="integration-type">
          <Badge variant="integration">
            {data.integrationType}
          </Badge>
        </div>
        <div className="endpoint-info">
          <div className="method">{data.endpoint.method}</div>
          <div className="url">{data.endpoint.url}</div>
        </div>
        <button 
          className="test-button"
          onClick={() => testConnectionHandler()}
          disabled={connectionStatus === 'testing'}
        >
          <Zap size={14} />
          Test Connection
        </button>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="handle-input"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="success"
        className="handle-output-success"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="error"
        className="handle-output-error"
      />
    </div>
  );
};
```

### 6. Human Control Node

**Purpose**: Human intervention and approval points
**Visual Design**: Octagonal orange node with user icon
**User Interaction**: Approval workflows, escalation rules

```typescript
interface HumanControlNodeData {
  label: string;
  description: string;
  controlType: 'approval' | 'review' | 'intervention' | 'escalation';
  requiredRole: UserRole[];
  timeoutBehavior: {
    timeoutMinutes: number;
    defaultAction: 'approve' | 'reject' | 'escalate';
  };
  escalationRules: EscalationRule[];
  notificationConfig: {
    channels: ('email' | 'slack' | 'webhook')[];
    urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  };
}

const HumanControlNode: React.FC<NodeProps<HumanControlNodeData>> = ({ data, selected }) => {
  return (
    <div className={`human-control-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <User className="node-icon" />
        <span className="node-title">{data.label}</span>
        <div className="urgency-indicator">
          <UrgencyBadge level={data.notificationConfig.urgencyLevel} />
        </div>
      </div>
      <div className="node-body">
        <div className="control-type">
          <Badge variant="control">
            {data.controlType}
          </Badge>
        </div>
        <div className="required-roles">
          {data.requiredRole.map(role => (
            <RoleBadge key={role} role={role} />
          ))}
        </div>
        <div className="timeout-info">
          <Clock size={12} />
          <span>{data.timeoutBehavior.timeoutMinutes}min timeout</span>
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="handle-input"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="approved"
        className="handle-output-approved"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="rejected"
        className="handle-output-rejected"
      />
    </div>
  );
};
```

## Edge Types & Data Flow

### Data Edge

**Purpose**: Represents data flow between nodes
**Visual**: Solid line with arrow, color-coded by data type

```typescript
interface DataEdgeData {
  dataType: 'string' | 'number' | 'object' | 'array' | 'file';
  schema?: JsonSchema;
  transformation?: TransformationRule[];
  validation?: ValidationRule[];
}

const DataEdge: React.FC<EdgeProps<DataEdgeData>> = ({ 
  id, 
  sourceX, 
  sourceY, 
  targetX, 
  targetY, 
  data 
}) => {
  const path = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    borderRadius: 10,
  });

  return (
    <g>
      <path
        id={id}
        className={`data-edge data-type-${data?.dataType}`}
        d={path}
        markerEnd="url(#arrow)"
        strokeWidth={2}
      />
      <text className="edge-label">
        <textPath href={`#${id}`} startOffset="50%">
          {data?.dataType || 'data'}
        </textPath>
      </text>
    </g>
  );
};
```

### Control Edge

**Purpose**: Represents execution flow and control logic
**Visual**: Dashed line, different colors for different control types

```typescript
interface ControlEdgeData {
  controlType: 'sequence' | 'conditional' | 'parallel' | 'loop';
  condition?: string;
  priority?: number;
}

const ControlEdge: React.FC<EdgeProps<ControlEdgeData>> = ({ 
  id, 
  sourceX, 
  sourceY, 
  targetX, 
  targetY, 
  data 
}) => {
  return (
    <g>
      <path
        id={id}
        className={`control-edge control-type-${data?.controlType}`}
        d={getSmoothStepPath({ sourceX, sourceY, targetX, targetY })}
        strokeDasharray="5,5"
        markerEnd="url(#control-arrow)"
      />
      {data?.condition && (
        <text className="edge-condition-label">
          <textPath href={`#${id}`} startOffset="30%">
            {data.condition}
          </textPath>
        </text>
      )}
    </g>
  );
};
```

## Workflow Validation System

### Real-time Validation

```typescript
interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
  suggestions: ValidationSuggestion[];
}

interface ValidationError {
  id: string;
  type: 'connection' | 'configuration' | 'logic' | 'performance';
  severity: 'error' | 'warning' | 'info';
  message: string;
  nodeId?: string;
  edgeId?: string;
  fix?: () => void;
}

const useWorkflowValidation = (nodes: Node[], edges: Edge[]) => {
  return useMemo(() => {
    const errors: ValidationError[] = [];
    const warnings: ValidationWarning[] = [];
    const suggestions: ValidationSuggestion[] = [];

    // Validate workflow structure
    const startNodes = nodes.filter(n => n.type === 'startNode');
    if (startNodes.length === 0) {
      errors.push({
        id: 'no-start-node',
        type: 'logic',
        severity: 'error',
        message: 'Workflow must have at least one start node',
      });
    }

    // Validate node connections
    nodes.forEach(node => {
      const incomingEdges = edges.filter(e => e.target === node.id);
      const outgoingEdges = edges.filter(e => e.source === node.id);

      if (node.type !== 'startNode' && incomingEdges.length === 0) {
        warnings.push({
          id: `isolated-node-${node.id}`,
          type: 'connection',
          severity: 'warning',
          message: `Node "${node.data.label}" has no incoming connections`,
          nodeId: node.id,
        });
      }
    });

    // Validate AI node configurations
    const aiNodes = nodes.filter(n => n.type === 'aiNode');
    aiNodes.forEach(node => {
      const data = node.data as AINodeData;
      if (!data.modelConfig.systemPrompt) {
        errors.push({
          id: `empty-prompt-${node.id}`,
          type: 'configuration',
          severity: 'error',
          message: `AI node "${data.label}" requires a system prompt`,
          nodeId: node.id,
        });
      }
    });

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
      suggestions,
    };
  }, [nodes, edges]);
};
```

## Node Palette & Drag-and-Drop

### Categorized Node Palette

```typescript
const NodePalette: React.FC = () => {
  const nodeCategories = [
    {
      id: 'flow-control',
      label: 'Flow Control',
      nodes: [
        { type: 'startNode', label: 'Start', icon: Play },
        { type: 'endNode', label: 'End', icon: Square },
        { type: 'decisionNode', label: 'Decision', icon: GitBranch },
      ],
    },
    {
      id: 'processing',
      label: 'Processing',
      nodes: [
        { type: 'processNode', label: 'Process', icon: Cog },
        { type: 'aiNode', label: 'AI Model', icon: Brain },
        { type: 'integrationNode', label: 'Integration', icon: Plug },
      ],
    },
    {
      id: 'human-control',
      label: 'Human Control',
      nodes: [
        { type: 'humanControlNode', label: 'Approval', icon: User },
      ],
    },
  ];

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="node-palette">
      {nodeCategories.map(category => (
        <div key={category.id} className="palette-category">
          <h3 className="category-label">{category.label}</h3>
          <div className="category-nodes">
            {category.nodes.map(node => (
              <div
                key={node.type}
                className="palette-node"
                draggable
                onDragStart={(e) => onDragStart(e, node.type)}
              >
                <node.icon size={20} />
                <span>{node.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
```

## Collaboration Features

### Real-time Collaboration

```typescript
interface CollaborativeWorkflow {
  workflowId: string;
  connectedUsers: CollaborativeUser[];
  liveCursors: Map<string, CursorPosition>;
  liveSelections: Map<string, string[]>;
  changeHistory: WorkflowChange[];
}

const useCollaborativeWorkflow = (workflowId: string) => {
  const socket = useSocket();
  const [collaborators, setCollaborators] = useState<CollaborativeUser[]>([]);
  const [liveCursors, setLiveCursors] = useState<Map<string, CursorPosition>>(new Map());

  useEffect(() => {
    if (!socket) return;

    // Join workflow room
    socket.emit('join-workflow', workflowId);

    // Listen for collaborator updates
    socket.on('user-joined', (user: CollaborativeUser) => {
      setCollaborators(prev => [...prev, user]);
    });

    socket.on('user-left', (userId: string) => {
      setCollaborators(prev => prev.filter(u => u.id !== userId));
    });

    // Listen for cursor updates
    socket.on('cursor-moved', (data: { userId: string; position: CursorPosition }) => {
      setLiveCursors(prev => new Map(prev.set(data.userId, data.position)));
    });

    return () => {
      socket.emit('leave-workflow', workflowId);
      socket.off('user-joined');
      socket.off('user-left');
      socket.off('cursor-moved');
    };
  }, [socket, workflowId]);

  const broadcastCursorPosition = useCallback((position: CursorPosition) => {
    socket?.emit('cursor-move', { workflowId, position });
  }, [socket, workflowId]);

  return {
    collaborators,
    liveCursors,
    broadcastCursorPosition,
  };
};
```

## Workflow Export & Import

### BDD Scenario Export

```typescript
const exportToBDD = (nodes: Node[], edges: Edge[]): string => {
  const scenarios: string[] = [];
  
  // Find all execution paths
  const paths = findAllPaths(nodes, edges);
  
  paths.forEach((path, index) => {
    const scenario = generateBDDScenario(path, index + 1);
    scenarios.push(scenario);
  });
  
  return `
Feature: Generated Agent Workflow

${scenarios.join('\n\n')}
  `;
};

const generateBDDScenario = (path: Node[], scenarioIndex: number): string => {
  const steps: string[] = [];
  
  path.forEach((node, index) => {
    switch (node.type) {
      case 'startNode':
        steps.push(`  Given the workflow starts with input: "${node.data.inputSchema}"`);
        break;
      case 'processNode':
        steps.push(`  When the system processes data using "${node.data.label}"`);
        break;
      case 'aiNode':
        steps.push(`  And the AI model "${node.data.modelConfig.model}" processes the request`);
        break;
      case 'decisionNode':
        steps.push(`  And the system evaluates decision "${node.data.label}"`);
        break;
      case 'endNode':
        steps.push(`  Then the workflow completes successfully`);
        break;
    }
  });
  
  return `
  Scenario: Execution Path ${scenarioIndex}
${steps.join('\n')}
  `;
};
```

This comprehensive specification provides the foundation for building a sophisticated workflow designer that serves both naive users and technical reviewers with appropriate levels of complexity and control.