import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  Filter,
  Search,
  Settings,
  Eye,
  Target,
  GitBranch,
  Layers
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Slider } from '../ui/slider';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';

interface GraphNode {
  id: string;
  label: string;
  type: string;
  x: number;
  y: number;
  radius: number;
  color: string;
  properties: Record<string, any>;
  connections: number;
}

interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  type: string;
  weight: number;
  properties: Record<string, any>;
}

interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  entityTypes: string[];
  relationshipTypes: string[];
}

interface GraphFilter {
  entityTypes: string[];
  relationshipTypes: string[];
  minConnections: number;
  maxConnections: number;
  searchTerm: string;
}

interface InteractiveGraphVisualizationProps {
  graphId: string | null;
  onEntitySelect?: (entityId: string) => void;
  onRelationshipSelect?: (relationshipId: string) => void;
}

export const InteractiveGraphVisualization: React.FC<InteractiveGraphVisualizationProps> = ({
  graphId,
  onEntitySelect,
  onRelationshipSelect
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [selectedNodes, setSelectedNodes] = useState<string[]>([]);
  const [selectedEdges, setSelectedEdges] = useState<string[]>([]);
  const [layoutAlgorithm, setLayoutAlgorithm] = useState<'force' | 'hierarchical' | 'circular'>('force');
  const [filterCriteria, setFilterCriteria] = useState<GraphFilter>({
    entityTypes: [],
    relationshipTypes: [],
    minConnections: 0,
    maxConnections: 100,
    searchTerm: ''
  });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragNode, setDragNode] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [showEdgeLabels, setShowEdgeLabels] = useState(false);
  const [nodeSize, setNodeSize] = useState(50);

  // Mock graph data generation
  useEffect(() => {
    if (!graphId) return;

    const mockNodes: GraphNode[] = [
      {
        id: 'customer1',
        label: 'Premium Customer',
        type: 'Customer',
        x: 300,
        y: 200,
        radius: 30,
        color: '#3B82F6',
        properties: { segment: 'enterprise', revenue: 150000 },
        connections: 5
      },
      {
        id: 'issue1',
        label: 'Login Problem',
        type: 'Issue',
        x: 200,
        y: 100,
        radius: 25,
        color: '#EF4444',
        properties: { severity: 'high', category: 'authentication' },
        connections: 3
      },
      {
        id: 'solution1',
        label: 'Password Reset',
        type: 'Solution',
        x: 400,
        y: 100,
        radius: 28,
        color: '#10B981',
        properties: { effectiveness: 0.95, avgTime: 300 },
        connections: 4
      },
      {
        id: 'agent1',
        label: 'Support Agent',
        type: 'Agent',
        x: 250,
        y: 300,
        radius: 22,
        color: '#8B5CF6',
        properties: { experience: 'senior', specialization: 'technical' },
        connections: 8
      },
      {
        id: 'product1',
        label: 'Enterprise SaaS',
        type: 'Product',
        x: 450,
        y: 250,
        radius: 35,
        color: '#F59E0B',
        properties: { version: '2.1.0', users: 50000 },
        connections: 6
      },
      {
        id: 'category1',
        label: 'Authentication',
        type: 'Category',
        x: 150,
        y: 200,
        radius: 20,
        color: '#6366F1',
        properties: { priority: 'high', frequency: 'common' },
        connections: 2
      }
    ];

    const mockEdges: GraphEdge[] = [
      {
        id: 'e1',
        source: 'customer1',
        target: 'issue1',
        label: 'EXPERIENCES',
        type: 'relationship',
        weight: 1,
        properties: { frequency: 3, lastOccurrence: '2024-01-20' }
      },
      {
        id: 'e2',
        source: 'solution1',
        target: 'issue1',
        label: 'RESOLVES',
        type: 'relationship',
        weight: 2,
        properties: { successRate: 0.95, avgResolutionTime: 300 }
      },
      {
        id: 'e3',
        source: 'agent1',
        target: 'customer1',
        label: 'ASSISTS',
        type: 'relationship',
        weight: 1,
        properties: { interactions: 12, satisfaction: 0.92 }
      },
      {
        id: 'e4',
        source: 'customer1',
        target: 'product1',
        label: 'USES',
        type: 'relationship',
        weight: 1,
        properties: { subscriptionType: 'enterprise', duration: 24 }
      },
      {
        id: 'e5',
        source: 'issue1',
        target: 'category1',
        label: 'BELONGS_TO',
        type: 'classification',
        weight: 1,
        properties: { confidence: 0.98 }
      },
      {
        id: 'e6',
        source: 'agent1',
        target: 'solution1',
        label: 'RECOMMENDS',
        type: 'action',
        weight: 1,
        properties: { confidence: 0.89, timestamp: '2024-01-20T10:30:00Z' }
      }
    ];

    const entityTypes = [...new Set(mockNodes.map(n => n.type))];
    const relationshipTypes = [...new Set(mockEdges.map(e => e.type))];

    setGraphData({
      nodes: mockNodes,
      edges: mockEdges,
      entityTypes,
      relationshipTypes
    });
  }, [graphId]);

  // Apply layout algorithms
  useEffect(() => {
    if (!graphData) return;

    let updatedNodes = [...graphData.nodes];

    switch (layoutAlgorithm) {
      case 'force':
        // Simple force-directed layout simulation
        for (let i = 0; i < 50; i++) {
          updatedNodes = simulateForces(updatedNodes, graphData.edges);
        }
        break;
      case 'hierarchical':
        updatedNodes = applyHierarchicalLayout(updatedNodes, graphData.edges);
        break;
      case 'circular':
        updatedNodes = applyCircularLayout(updatedNodes);
        break;
    }

    setGraphData(prev => prev ? { ...prev, nodes: updatedNodes } : null);
  }, [layoutAlgorithm]);

  const simulateForces = (nodes: GraphNode[], edges: GraphEdge[]): GraphNode[] => {
    const force = 0.1;
    const centerX = 400;
    const centerY = 250;

    return nodes.map(node => {
      let fx = 0;
      let fy = 0;

      // Repulsion from other nodes
      nodes.forEach(other => {
        if (other.id !== node.id) {
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy) || 1;
          const repulsion = 500 / (distance * distance);
          fx += dx * repulsion;
          fy += dy * repulsion;
        }
      });

      // Attraction to connected nodes
      edges.forEach(edge => {
        if (edge.source === node.id || edge.target === node.id) {
          const otherId = edge.source === node.id ? edge.target : edge.source;
          const other = nodes.find(n => n.id === otherId);
          if (other) {
            const dx = other.x - node.x;
            const dy = other.y - node.y;
            const distance = Math.sqrt(dx * dx + dy * dy) || 1;
            const attraction = distance * 0.01;
            fx += dx * attraction;
            fy += dy * attraction;
          }
        }
      });

      // Gravity toward center
      const centerFx = (centerX - node.x) * 0.001;
      const centerFy = (centerY - node.y) * 0.001;

      return {
        ...node,
        x: Math.max(50, Math.min(750, node.x + fx * force + centerFx)),
        y: Math.max(50, Math.min(450, node.y + fy * force + centerFy))
      };
    });
  };

  const applyHierarchicalLayout = (nodes: GraphNode[], edges: GraphEdge[]): GraphNode[] => {
    const levels: Record<string, number> = {};
    const visited = new Set<string>();
    
    // Simple BFS to assign levels
    const queue = [nodes[0].id];
    levels[nodes[0].id] = 0;
    visited.add(nodes[0].id);

    while (queue.length > 0) {
      const nodeId = queue.shift()!;
      const level = levels[nodeId];

      edges.forEach(edge => {
        const otherId = edge.source === nodeId ? edge.target : 
                       edge.target === nodeId ? edge.source : null;
        
        if (otherId && !visited.has(otherId)) {
          levels[otherId] = level + 1;
          visited.add(otherId);
          queue.push(otherId);
        }
      });
    }

    // Position nodes by level
    const maxLevel = Math.max(...Object.values(levels));
    const levelHeight = 400 / (maxLevel + 1);
    const levelCounts: Record<number, number> = {};

    Object.values(levels).forEach(level => {
      levelCounts[level] = (levelCounts[level] || 0) + 1;
    });

    const levelPositions: Record<number, number> = {};

    return nodes.map(node => {
      const level = levels[node.id] || 0;
      const y = 50 + level * levelHeight;
      
      if (!(level in levelPositions)) {
        levelPositions[level] = 0;
      }
      
      const x = 100 + (levelPositions[level] * 600) / levelCounts[level];
      levelPositions[level]++;

      return { ...node, x, y };
    });
  };

  const applyCircularLayout = (nodes: GraphNode[]): GraphNode[] => {
    const centerX = 400;
    const centerY = 250;
    const radius = 150;

    return nodes.map((node, index) => {
      const angle = (index / nodes.length) * 2 * Math.PI;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      return { ...node, x, y };
    });
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodes(prev => 
      prev.includes(nodeId) 
        ? prev.filter(id => id !== nodeId)
        : [...prev, nodeId]
    );
    onEntitySelect?.(nodeId);
  };

  const handleEdgeClick = (edgeId: string) => {
    setSelectedEdges(prev => 
      prev.includes(edgeId) 
        ? prev.filter(id => id !== edgeId)
        : [...prev, edgeId]
    );
    onRelationshipSelect?.(edgeId);
  };

  const handleMouseDown = (e: React.MouseEvent, nodeId?: string) => {
    if (nodeId) {
      setDragNode(nodeId);
    } else {
      setIsDragging(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!graphData) return;

    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left - pan.x) / zoom;
    const y = (e.clientY - rect.top - pan.y) / zoom;

    if (dragNode) {
      setGraphData(prev => prev ? {
        ...prev,
        nodes: prev.nodes.map(node => 
          node.id === dragNode ? { ...node, x, y } : node
        )
      } : null);
    } else if (isDragging) {
      setPan(prev => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragNode(null);
  };

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.max(0.1, Math.min(3, prev + delta)));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const filterNodes = (nodes: GraphNode[]): GraphNode[] => {
    return nodes.filter(node => {
      const typeMatch = filterCriteria.entityTypes.length === 0 || 
                       filterCriteria.entityTypes.includes(node.type);
      const connectionsMatch = node.connections >= filterCriteria.minConnections &&
                              node.connections <= filterCriteria.maxConnections;
      const searchMatch = filterCriteria.searchTerm === '' ||
                         node.label.toLowerCase().includes(filterCriteria.searchTerm.toLowerCase()) ||
                         node.type.toLowerCase().includes(filterCriteria.searchTerm.toLowerCase());
      
      return typeMatch && connectionsMatch && searchMatch;
    });
  };

  const filterEdges = (edges: GraphEdge[], visibleNodes: GraphNode[]): GraphEdge[] => {
    const visibleNodeIds = new Set(visibleNodes.map(n => n.id));
    return edges.filter(edge => {
      const typeMatch = filterCriteria.relationshipTypes.length === 0 ||
                       filterCriteria.relationshipTypes.includes(edge.type);
      const nodesVisible = visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target);
      
      return typeMatch && nodesVisible;
    });
  };

  if (!graphData) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading graph data...</p>
        </div>
      </div>
    );
  }

  const visibleNodes = filterNodes(graphData.nodes);
  const visibleEdges = filterEdges(graphData.edges, visibleNodes);

  return (
    <div className="h-full flex flex-col">
      {/* Controls */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label>Layout:</Label>
            <Select value={layoutAlgorithm} onValueChange={(value: any) => setLayoutAlgorithm(value)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="force">Force</SelectItem>
                <SelectItem value="hierarchical">Hierarchical</SelectItem>
                <SelectItem value="circular">Circular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator orientation="vertical" className="h-6" />

          <div className="flex items-center gap-2">
            <Label htmlFor="show-labels">Labels:</Label>
            <Switch
              id="show-labels"
              checked={showLabels}
              onCheckedChange={setShowLabels}
            />
          </div>

          <div className="flex items-center gap-2">
            <Label>Size:</Label>
            <Slider
              value={[nodeSize]}
              onValueChange={(value) => setNodeSize(value[0])}
              min={20}
              max={80}
              step={5}
              className="w-20"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => handleZoom(0.1)}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={() => handleZoom(-0.1)}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={resetView}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Graph Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Graph Canvas */}
        <div className="flex-1 relative">
          <svg
            ref={svgRef}
            className="w-full h-full cursor-move"
            onMouseDown={(e) => handleMouseDown(e)}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3.5, 0 7"
                  fill="currentColor"
                  className="text-muted-foreground"
                />
              </marker>
            </defs>
            
            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
              {/* Edges */}
              {visibleEdges.map(edge => {
                const sourceNode = visibleNodes.find(n => n.id === edge.source);
                const targetNode = visibleNodes.find(n => n.id === edge.target);
                
                if (!sourceNode || !targetNode) return null;

                const isSelected = selectedEdges.includes(edge.id);
                
                return (
                  <g key={edge.id}>
                    <line
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke={isSelected ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"}
                      strokeWidth={isSelected ? 3 : edge.weight}
                      markerEnd="url(#arrowhead)"
                      className="cursor-pointer hover:stroke-primary/80"
                      onClick={() => handleEdgeClick(edge.id)}
                    />
                    {showEdgeLabels && (
                      <text
                        x={(sourceNode.x + targetNode.x) / 2}
                        y={(sourceNode.y + targetNode.y) / 2}
                        textAnchor="middle"
                        className="fill-current text-xs text-muted-foreground pointer-events-none"
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {visibleNodes.map(node => {
                const isSelected = selectedNodes.includes(node.id);
                const radius = (node.radius * nodeSize) / 50;
                
                return (
                  <g key={node.id}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={radius}
                      fill={node.color}
                      stroke={isSelected ? "hsl(var(--primary))" : "white"}
                      strokeWidth={isSelected ? 3 : 2}
                      className="cursor-pointer hover:opacity-80"
                      onClick={() => handleNodeClick(node.id)}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                        handleMouseDown(e, node.id);
                      }}
                    />
                    {showLabels && (
                      <text
                        x={node.x}
                        y={node.y + radius + 15}
                        textAnchor="middle"
                        className="fill-current text-xs pointer-events-none"
                        style={{ fontSize: Math.max(8, 12 * zoom) }}
                      >
                        {node.label}
                      </text>
                    )}
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      className="fill-white text-xs font-medium pointer-events-none"
                      style={{ fontSize: Math.max(6, 10 * zoom) }}
                    >
                      {node.connections}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Graph Info Overlay */}
          <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border rounded-lg p-3">
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span>{visibleNodes.length} nodes</span>
              </div>
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4" />
                <span>{visibleEdges.length} edges</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <span>{zoom.toFixed(1)}x zoom</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        <div className="w-80 border-l border-border bg-card/30 backdrop-blur-sm">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Graph Filters</h3>
                
                <div className="space-y-4">
                  <div>
                    <Label>Search</Label>
                    <div className="relative">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search nodes..."
                        value={filterCriteria.searchTerm}
                        onChange={(e) => setFilterCriteria(prev => ({ 
                          ...prev, 
                          searchTerm: e.target.value 
                        }))}
                        className="pl-9"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Entity Types</Label>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {graphData.entityTypes.map(type => (
                        <Badge
                          key={type}
                          variant={filterCriteria.entityTypes.includes(type) ? "default" : "outline"}
                          className="cursor-pointer text-xs"
                          onClick={() => setFilterCriteria(prev => ({
                            ...prev,
                            entityTypes: prev.entityTypes.includes(type)
                              ? prev.entityTypes.filter(t => t !== type)
                              : [...prev.entityTypes, type]
                          }))}
                        >
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Relationship Types</Label>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {graphData.relationshipTypes.map(type => (
                        <Badge
                          key={type}
                          variant={filterCriteria.relationshipTypes.includes(type) ? "default" : "outline"}
                          className="cursor-pointer text-xs"
                          onClick={() => setFilterCriteria(prev => ({
                            ...prev,
                            relationshipTypes: prev.relationshipTypes.includes(type)
                              ? prev.relationshipTypes.filter(t => t !== type)
                              : [...prev.relationshipTypes, type]
                          }))}
                        >
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Connection Range</Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Min:</span>
                        <Slider
                          value={[filterCriteria.minConnections]}
                          onValueChange={(value) => setFilterCriteria(prev => ({ 
                            ...prev, 
                            minConnections: value[0] 
                          }))}
                          min={0}
                          max={20}
                          step={1}
                          className="flex-1"
                        />
                        <span className="text-sm w-8">{filterCriteria.minConnections}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Max:</span>
                        <Slider
                          value={[filterCriteria.maxConnections]}
                          onValueChange={(value) => setFilterCriteria(prev => ({ 
                            ...prev, 
                            maxConnections: value[0] 
                          }))}
                          min={0}
                          max={20}
                          step={1}
                          className="flex-1"
                        />
                        <span className="text-sm w-8">{filterCriteria.maxConnections}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Legend */}
              <div>
                <h3 className="font-semibold mb-3">Legend</h3>
                <div className="space-y-2">
                  {graphData.entityTypes.map(type => {
                    const node = graphData.nodes.find(n => n.type === type);
                    return (
                      <div key={type} className="flex items-center gap-2 text-sm">
                        <div
                          className="w-4 h-4 rounded-full border-2 border-white"
                          style={{ backgroundColor: node?.color || '#666' }}
                        />
                        <span>{type}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected Elements */}
              {(selectedNodes.length > 0 || selectedEdges.length > 0) && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-semibold mb-3">Selection</h3>
                    <div className="space-y-2">
                      {selectedNodes.map(nodeId => {
                        const node = graphData.nodes.find(n => n.id === nodeId);
                        return (
                          <div key={nodeId} className="p-2 bg-accent rounded-md">
                            <div className="font-medium text-sm">{node?.label}</div>
                            <div className="text-xs text-muted-foreground">{node?.type}</div>
                          </div>
                        );
                      })}
                      {selectedEdges.map(edgeId => {
                        const edge = graphData.edges.find(e => e.id === edgeId);
                        return (
                          <div key={edgeId} className="p-2 bg-accent rounded-md">
                            <div className="font-medium text-sm">{edge?.label}</div>
                            <div className="text-xs text-muted-foreground">{edge?.type}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};