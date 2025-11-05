import React, { useState, useCallback, useRef, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  ReactFlowProvider,
  BackgroundVariant
} from 'reactflow';
import 'reactflow/dist/style.css';

import { WorkflowBlockNode } from './WorkflowBlockNode';
import { BlockLibrary } from './BlockLibrary';
import { WorkflowPropertiesPanel } from './WorkflowPropertiesPanel';
import { WorkflowTemplateGallery } from './WorkflowTemplateGallery';
import { WorkflowExecutionViewProvider } from './WorkflowExecutionView';
import { WorkflowErrorDemo } from './WorkflowErrorDemo';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Save, 
  Download, 
  Upload, 
  Zap, 
  Eye, 
  EyeOff,
  Grid3X3,
  Layers,
  Play
} from 'lucide-react';

// Custom node types
const nodeTypes = {
  workflowBlock: WorkflowBlockNode,
};

const defaultEdgeOptions = {
  animated: true,
  style: {
    stroke: 'var(--border-interactive)',
    strokeWidth: 2,
  },
};

let nodeIdCounter = 1;

export function WorkflowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [showMiniMap, setShowMiniMap] = useState(true);
  const [activeTab, setActiveTab] = useState('builder');
  const [hasLoadedDefault, setHasLoadedDefault] = useState(false);
  
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  const onConnect = useCallback((params: Connection) => {
    const edge = {
      ...params,
      id: `edge-${params.source}-${params.target}`,
      animated: true,
      style: {
        stroke: 'var(--border-interactive)',
        strokeWidth: 2,
      },
    };
    setEdges((eds) => addEdge(edge, eds));
  }, [setEdges]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowInstance) return;

      const blockData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: `node-${nodeIdCounter++}`,
        type: 'workflowBlock',
        position,
        data: {
          ...blockData,
          threshold: 90,
          enabled: true,
          priority: 'medium',
          timeout: 30,
          retries: 3
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onDragStart = (event: React.DragEvent, block: any) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(block));
    event.dataTransfer.effectAllowed = 'move';
  };

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onUpdateNode = useCallback((nodeId: string, updates: any) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...updates } }
          : node
      )
    );
  }, [setNodes]);

  const onDeleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId));
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
    setSelectedNode(null);
  }, [setNodes, setEdges]);

  const onDuplicateNode = useCallback((nodeId: string) => {
    const nodeToDuplicate = nodes.find((node) => node.id === nodeId);
    if (!nodeToDuplicate) return;

    const newNode: Node = {
      ...nodeToDuplicate,
      id: `node-${nodeIdCounter++}`,
      position: {
        x: nodeToDuplicate.position.x + 50,
        y: nodeToDuplicate.position.y + 50,
      },
    };

    setNodes((nds) => nds.concat(newNode));
  }, [nodes, setNodes]);

  // Load default template on component mount
  useEffect(() => {
    if (!hasLoadedDefault && nodes.length === 0) {
      // Load the sophisticated linear pipeline template by default
      const defaultTemplate = {
        id: 'sophisticated-linear-pipeline',
        nodes: [
          {
            id: 'data-ingestion',
            type: 'workflowBlock',
            position: { x: 100, y: 200 },
            data: {
              label: 'Data Ingestion',
              category: 'input',
              description: 'PDF, DICOM, HL7 documents',
              icon: 'upload',
              confidence: 100,
              accuracy: 100,
              status: 'active',
              estimatedTime: '2-5 min'
            }
          },
          {
            id: 'parse-extract',
            type: 'workflowBlock',
            position: { x: 350, y: 200 },
            data: {
              label: 'Parse & Extract',
              category: 'process',
              description: 'Document structure analysis',
              icon: 'fileText',
              confidence: 94,
              accuracy: 98,
              estimatedTime: '1-3 min'
            }
          },
          {
            id: 'feature-detection',
            type: 'workflowBlock',
            position: { x: 600, y: 150 },
            data: {
              label: 'Feature Detection',
              category: 'ai',
              description: 'Identify key data patterns',
              icon: 'search',
              confidence: 92,
              accuracy: 95,
              estimatedTime: '30s'
            }
          },
          {
            id: 'ai-preprocessing',
            type: 'workflowBlock',
            position: { x: 600, y: 250 },
            data: {
              label: 'AI Pre-Processing',
              category: 'ai',
              description: 'Machine learning preparation',
              icon: 'brain',
              confidence: 96,
              accuracy: 94,
              estimatedTime: '1-2 min'
            }
          },
          {
            id: 'human-annotation',
            type: 'workflowBlock',
            position: { x: 850, y: 200 },
            data: {
              label: 'Human Annotation',
              category: 'process',
              description: 'Expert review and labeling',
              icon: 'cpu',
              confidence: 98,
              accuracy: 99,
              estimatedTime: '10-30 min'
            }
          },
          {
            id: 'quality-gate',
            type: 'workflowBlock',
            position: { x: 1100, y: 200 },
            data: {
              label: 'Quality Checkpoints',
              category: 'quality',
              description: 'Automated compliance validation',
              icon: 'shield',
              confidence: 99,
              accuracy: 99,
              estimatedTime: '30s'
            }
          },
          {
            id: 'client-delivery',
            type: 'workflowBlock',
            position: { x: 1350, y: 200 },
            data: {
              label: 'Client Delivery',
              category: 'output',
              description: 'Final result transmission',
              icon: 'database',
              confidence: 100,
              accuracy: 100,
              estimatedTime: '1 min'
            }
          }
        ],
        edges: [
          {
            id: 'edge-1',
            source: 'data-ingestion',
            target: 'parse-extract',
            animated: true,
            style: { stroke: 'var(--confidence-high)', strokeWidth: 2 }
          },
          {
            id: 'edge-2',
            source: 'parse-extract',
            target: 'feature-detection',
            animated: true,
            style: { stroke: 'var(--confidence-high)', strokeWidth: 2 }
          },
          {
            id: 'edge-3',
            source: 'parse-extract',
            target: 'ai-preprocessing',
            animated: true,
            style: { stroke: 'var(--confidence-high)', strokeWidth: 2 }
          },
          {
            id: 'edge-4',
            source: 'feature-detection',
            target: 'human-annotation',
            animated: true,
            style: { stroke: 'var(--confidence-high)', strokeWidth: 2 }
          },
          {
            id: 'edge-5',
            source: 'ai-preprocessing',
            target: 'human-annotation',
            animated: true,
            style: { stroke: 'var(--confidence-high)', strokeWidth: 2 }
          },
          {
            id: 'edge-6',
            source: 'human-annotation',
            target: 'quality-gate',
            animated: true,
            style: { stroke: 'var(--confidence-high)', strokeWidth: 2 }
          },
          {
            id: 'edge-7',
            source: 'quality-gate',
            target: 'client-delivery',
            animated: true,
            style: { stroke: 'var(--confidence-high)', strokeWidth: 2 }
          }
        ]
      };
      
      setNodes(defaultTemplate.nodes);
      setEdges(defaultTemplate.edges);
      setHasLoadedDefault(true);
    }
  }, [hasLoadedDefault, nodes.length, setNodes, setEdges]);

  const onSelectTemplate = useCallback((template: any) => {
    if (template.id === 'custom') {
      setActiveTab('builder');
      return;
    }

    // Clear existing workflow
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);

    // Use template nodes and edges directly (new format)
    if (template.nodes && template.edges) {
      setNodes(template.nodes);
      setEdges(template.edges);
      setActiveTab('builder');
      return;
    }

    // Legacy format handling
    const templateNodes: Node[] = template.nodes?.map((nodeData: any, index: number) => ({
      id: `template-node-${index}`,
      type: 'workflowBlock',
      position: { x: index * 250 + 100, y: 200 },
      data: {
        label: nodeData.label,
        category: nodeData.type,
        description: getNodeDescription(nodeData.type, nodeData.label),
        icon: getNodeIcon(nodeData.type),
        confidence: 90 + Math.random() * 8,
        accuracy: 92 + Math.random() * 6,
        threshold: 90,
        enabled: true,
        priority: 'medium',
        timeout: 30,
        retries: 3
      },
    })) || [];

    // Create edges connecting the nodes
    const templateEdges: Edge[] = [];
    for (let i = 0; i < templateNodes.length - 1; i++) {
      templateEdges.push({
        id: `template-edge-${i}`,
        source: templateNodes[i].id,
        target: templateNodes[i + 1].id,
        animated: true,
        style: {
          stroke: 'var(--border-interactive)',
          strokeWidth: 2,
        },
      });
    }

    setNodes(templateNodes);
    setEdges(templateEdges);
    setActiveTab('builder');
  }, [setNodes, setEdges]);

  const handleStartExecution = () => {
    setIsExecuting(true);
    setActiveTab('execution');
    // Add a brief toast to indicate execution is starting
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        // Toast will be handled by the execution view
      }
    }, 100);
  };

  const handlePauseExecution = () => {
    setIsExecuting(false);
  };

  const handleStopExecution = () => {
    setIsExecuting(false);
  };

  const handleResetExecution = () => {
    setIsExecuting(false);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-border bg-background-subtle">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-heading-section text-primary">Visual Workflow Builder</h2>
            <p className="text-caption">Build, configure, and execute AI-powered quality workflows</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button 
              onClick={handleStartExecution}
              disabled={nodes.length === 0 || isExecuting}
              className="button-primary-sophisticated"
            >
              <Play className="w-4 h-4 mr-2" />
              Execute
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          {/* Tab Navigation */}
          <div className="flex-shrink-0 p-4 bg-background-subtle border-b border-border">
            <TabsList className="grid w-full max-w-2xl grid-cols-4 mx-auto">
              <TabsTrigger value="templates" className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Templates
              </TabsTrigger>
              <TabsTrigger value="builder" className="flex items-center gap-2">
                <Grid3X3 className="w-4 h-4" />
                Builder
              </TabsTrigger>
              <TabsTrigger value="execution" className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Execution
              </TabsTrigger>
              <TabsTrigger value="debugging" className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Debug
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            <TabsContent value="templates" className="h-full p-6 overflow-y-auto">
              <WorkflowTemplateGallery onSelectTemplate={onSelectTemplate} />
            </TabsContent>

            <TabsContent value="builder" className="h-full">
              <div className="h-full flex">
                {/* Left Panel - Block Library */}
                <div className="w-80 flex-shrink-0 border-r border-border p-4">
                  <BlockLibrary onDragStart={onDragStart} />
                </div>

                {/* Center Panel - Canvas */}
                <div className="flex-1 relative">
                  <div ref={reactFlowWrapper} className="w-full h-full">
                    <ReactFlow
                      nodes={nodes}
                      edges={edges}
                      onNodesChange={onNodesChange}
                      onEdgesChange={onEdgesChange}
                      onConnect={onConnect}
                      onInit={setReactFlowInstance}
                      onDrop={onDrop}
                      onDragOver={onDragOver}
                      onNodeClick={onNodeClick}
                      onPaneClick={onPaneClick}
                      nodeTypes={nodeTypes}
                      defaultEdgeOptions={defaultEdgeOptions}
                      fitView
                      style={{
                        backgroundColor: 'var(--background)',
                      }}
                    >
                      <Background 
                        variant={BackgroundVariant.Dots}
                        gap={20}
                        size={1}
                        color="var(--border-subtle)"
                      />
                      <Controls 
                        style={{
                          background: 'var(--card)',
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-lg)',
                        }}
                      />
                      {showMiniMap && (
                        <MiniMap 
                          style={{
                            background: 'var(--card)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-lg)',
                          }}
                          nodeColor="var(--primary)"
                          maskColor="var(--background-subtle)"
                        />
                      )}
                    </ReactFlow>
                  </div>

                  {/* Canvas Controls */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowMiniMap(!showMiniMap)}
                    >
                      {showMiniMap ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>

                  {/* Empty State */}
                  {nodes.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <Card className="glass-morphism-card p-8 text-center max-w-md">
                        <Grid3X3 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-heading-subsection mb-2">Start Building Your Workflow</h3>
                        <p className="text-body-small text-muted-foreground">
                          Drag blocks from the library to the canvas or choose a template to get started
                        </p>
                      </Card>
                    </div>
                  )}
                </div>

                {/* Right Panel - Properties */}
                <div className="w-80 flex-shrink-0 border-l border-border p-4">
                  <WorkflowPropertiesPanel
                    selectedNode={selectedNode}
                    onUpdateNode={onUpdateNode}
                    onDeleteNode={onDeleteNode}
                    onDuplicateNode={onDuplicateNode}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="execution" className="h-full overflow-hidden">
              <WorkflowExecutionViewProvider
                nodes={nodes}
                isExecuting={isExecuting}
                onStartExecution={handleStartExecution}
                onPauseExecution={handlePauseExecution}
                onStopExecution={handleStopExecution}
                onResetExecution={handleResetExecution}
              />
            </TabsContent>

            <TabsContent value="debugging" className="h-full p-6 overflow-y-auto">
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h2 className="text-heading-section text-primary mb-2">Workflow Error Debugging</h2>
                  <p className="text-body-small text-muted-foreground">
                    Visualize workflow execution, detect errors, and apply smart fixes
                  </p>
                </div>
                <WorkflowErrorDemo />
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

// Wrapper with ReactFlowProvider
export function WorkflowCanvasProvider() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvas />
    </ReactFlowProvider>
  );
}

// Helper functions
function getNodeDescription(type: string, label: string): string {
  const descriptions: Record<string, string> = {
    'PDF Input': 'Import PDF documents for processing',
    'AI Extractor': 'Machine learning-powered data extraction',
    'Quality Gate': 'Automated quality validation checkpoint',
    'Database Output': 'Save processed data to database',
    'Image Input': 'Upload and process image files',
    'Smart Extractor': 'Advanced AI-powered extraction',
    'Confidence Checker': 'Verify decision confidence levels',
    'API Output': 'Send results to external API',
    'Pattern Recognizer': 'Identify patterns in data',
    'Anomaly Detector': 'Flag unusual cases and outliers',
    'Dashboard Output': 'Send to quality dashboard'
  };
  return descriptions[label] || 'Workflow processing block';
}

function getNodeIcon(type: string): string {
  const icons: Record<string, string> = {
    input: 'fileText',
    ai: 'brain',
    quality: 'shield',
    output: 'database',
    process: 'settings'
  };
  return icons[type] || 'settings';
}