import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  GitBranch, 
  Brain,
  Activity,
  Target,
  Users,
  ChevronDown,
  ChevronRight,
  Play,
  Pause,
  Eye,
  Settings,
  Workflow
} from "lucide-react";

interface TreeNode {
  id: string;
  label: string;
  type: 'meta' | 'agent' | 'process' | 'task';
  confidence: 'high' | 'medium' | 'low';
  status: 'active' | 'idle' | 'training' | 'optimizing';
  children: TreeNode[];
  isExpanded: boolean;
  depth: number;
  createdBy?: string;
  performance: number;
}

export function HierarchicalTree() {
  const [treeData, setTreeData] = useState<TreeNode>(() => {
    const rootNode: TreeNode = {
      id: 'meta-orchestrator',
      label: 'Meta-Orchestrator Prime',
      type: 'meta',
      confidence: 'high',
      status: 'active',
      isExpanded: true,
      depth: 0,
      performance: 98.4,
      children: [
        {
          id: 'agent-creator-1',
          label: 'Agent Creator Alpha',
          type: 'agent',
          confidence: 'high',
          status: 'active',
          isExpanded: true,
          depth: 1,
          createdBy: 'meta-orchestrator',
          performance: 96.7,
          children: [
            {
              id: 'created-agent-1a',
              label: 'Vision Specialist',
              type: 'agent',
              confidence: 'high',
              status: 'training',
              isExpanded: false,
              depth: 2,
              createdBy: 'agent-creator-1',
              performance: 94.2,
              children: [
                {
                  id: 'task-1a1',
                  label: 'Image Classification',
                  type: 'task',
                  confidence: 'high',
                  status: 'active',
                  isExpanded: false,
                  depth: 3,
                  performance: 97.8,
                  children: []
                },
                {
                  id: 'task-1a2',
                  label: 'Object Detection',
                  type: 'task',
                  confidence: 'medium',
                  status: 'optimizing',
                  isExpanded: false,
                  depth: 3,
                  performance: 89.3,
                  children: []
                }
              ]
            },
            {
              id: 'created-agent-1b',
              label: 'NLP Processor',
              type: 'agent',
              confidence: 'medium',
              status: 'active',
              isExpanded: false,
              depth: 2,
              createdBy: 'agent-creator-1',
              performance: 92.1,
              children: [
                {
                  id: 'task-1b1',
                  label: 'Sentiment Analysis',
                  type: 'task',
                  confidence: 'high',
                  status: 'active',
                  isExpanded: false,
                  depth: 3,
                  performance: 95.6,
                  children: []
                }
              ]
            }
          ]
        },
        {
          id: 'agent-creator-2',
          label: 'Agent Creator Beta',
          type: 'agent',
          confidence: 'high',
          status: 'active',
          isExpanded: true,
          depth: 1,
          createdBy: 'meta-orchestrator',
          performance: 97.3,
          children: [
            {
              id: 'created-agent-2a',
              label: 'Data Synthesizer',
              type: 'agent',
              confidence: 'high',
              status: 'active',
              isExpanded: false,
              depth: 2,
              createdBy: 'agent-creator-2',
              performance: 95.8,
              children: []
            },
            {
              id: 'created-agent-2b',
              label: 'Quality Validator',
              type: 'agent',
              confidence: 'medium',
              status: 'training',
              isExpanded: false,
              depth: 2,
              createdBy: 'agent-creator-2',
              performance: 91.4,
              children: []
            }
          ]
        },
        {
          id: 'workflow-engine',
          label: 'Workflow Intelligence Engine',
          type: 'agent',
          confidence: 'high',
          status: 'active',
          isExpanded: false,
          depth: 1,
          createdBy: 'meta-orchestrator',
          performance: 98.9,
          children: [
            {
              id: 'process-1',
              label: 'Data Annotation Pipeline',
              type: 'process',
              confidence: 'high',
              status: 'active',
              isExpanded: false,
              depth: 2,
              performance: 97.2,
              children: []
            },
            {
              id: 'process-2',
              label: 'Quality Assurance Flow',
              type: 'process',
              confidence: 'high',
              status: 'active',
              isExpanded: false,
              depth: 2,
              performance: 96.8,
              children: []
            }
          ]
        }
      ]
    };
    return rootNode;
  });

  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [expandedCount, setExpandedCount] = useState(0);

  const toggleNode = (nodeId: string) => {
    const updateNode = (node: TreeNode): TreeNode => {
      if (node.id === nodeId) {
        return { ...node, isExpanded: !node.isExpanded };
      }
      return {
        ...node,
        children: node.children.map(updateNode)
      };
    };

    setTreeData(updateNode(treeData));
  };

  const countNodes = (node: TreeNode): number => {
    return 1 + node.children.reduce((sum, child) => sum + countNodes(child), 0);
  };

  const countExpandedNodes = (node: TreeNode): number => {
    let count = node.isExpanded ? 1 : 0;
    if (node.isExpanded) {
      count += node.children.reduce((sum, child) => sum + countExpandedNodes(child), 0);
    }
    return count;
  };

  const renderTreeNode = (node: TreeNode): React.ReactNode => {
    const hasChildren = node.children.length > 0;
    const indentLevel = node.depth * 24;
    
    const getNodeIcon = () => {
      switch (node.type) {
        case 'meta': return Brain;
        case 'agent': return Activity;
        case 'process': return Workflow;
        case 'task': return Target;
        default: return Activity;
      }
    };

    const getStatusColor = () => {
      switch (node.status) {
        case 'active': return 'status-completed';
        case 'training': return 'status-automated';
        case 'optimizing': return 'bg-warning-subtle text-warning border-warning';
        case 'idle': return 'bg-muted-foreground/20 text-muted-foreground border-muted-foreground';
        default: return 'status-completed';
      }
    };

    const getConfidenceColor = () => {
      switch (node.confidence) {
        case 'high': return 'text-confidence-high';
        case 'medium': return 'text-confidence-medium';
        case 'low': return 'text-confidence-low';
        default: return 'text-muted-foreground';
      }
    };

    const IconComponent = getNodeIcon();

    return (
      <div key={node.id} className="space-y-2">
        <div 
          className={`glass-morphism-card hover-sophisticated cursor-pointer transition-all duration-300 ${
            selectedNode?.id === node.id ? 'ring-2 ring-primary bg-primary/5' : ''
          }`}
          style={{ marginLeft: `${indentLevel}px` }}
          onClick={() => setSelectedNode(node)}
        >
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Expand/Collapse Button */}
                {hasChildren && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-6 h-6 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleNode(node.id);
                    }}
                  >
                    {node.isExpanded ? 
                      <ChevronDown className="w-4 h-4" /> : 
                      <ChevronRight className="w-4 h-4" />
                    }
                  </Button>
                )}
                
                {/* Node Icon */}
                <div className={`icon-container icon-container-md ${
                  node.confidence === 'high' ? 'icon-confidence-high' :
                  node.confidence === 'medium' ? 'icon-confidence-medium' :
                  'icon-confidence-low'
                }`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                
                {/* Node Info */}
                <div>
                  <div className="text-sm font-medium">{node.label}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    <span>Type: {node.type}</span>
                    {node.createdBy && (
                      <span>• Created by: {node.createdBy}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Status & Performance */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className={`metric-primary ${getConfidenceColor()}`}>
                    {node.performance}%
                  </div>
                  <div className="text-xs text-muted-foreground">Performance</div>
                </div>
                
                <Badge className={getStatusColor()}>
                  {node.status.toUpperCase()}
                </Badge>
              </div>
            </div>
            
            {/* Creation Link */}
            {node.createdBy && (
              <div className="mt-2 pt-2 border-t border-border-subtle">
                <div className="text-xs text-insight flex items-center gap-1">
                  <GitBranch className="w-3 h-3" />
                  <span>Meta-learning pathway from {node.createdBy}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Children */}
        {node.isExpanded && node.children.map(child => renderTreeNode(child))}
      </div>
    );
  };

  const expandAll = () => {
    const expandNode = (node: TreeNode): TreeNode => ({
      ...node,
      isExpanded: true,
      children: node.children.map(expandNode)
    });
    
    setTreeData(expandNode(treeData));
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const collapseAll = () => {
    const collapseNode = (node: TreeNode): TreeNode => ({
      ...node,
      isExpanded: node.depth === 0, // Keep root expanded
      children: node.children.map(collapseNode)
    });
    
    setTreeData(collapseNode(treeData));
  };

  const totalNodes = countNodes(treeData);
  const visibleNodes = countExpandedNodes(treeData);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-heading-section flex items-center gap-2">
            <GitBranch className="w-6 h-6" style={{ color: 'var(--primary)' }} />
            Enterprise Tree Clusters
          </h3>
          <p className="text-muted-foreground">
            Structured hierarchy showing meta-agentic learning pathways
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={expandAll}>
            <ChevronDown className="w-4 h-4 mr-2" />
            Expand All
          </Button>
          <Button variant="outline" size="sm" onClick={collapseAll}>
            <ChevronRight className="w-4 h-4 mr-2" />
            Collapse
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Tree View */}
        <div className="lg:col-span-3">
          <Card className="glass-morphism-enhanced">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Agent Creation Hierarchy
                </CardTitle>
                
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary-subtle text-primary border-primary">
                    {visibleNodes} of {totalNodes} visible
                  </Badge>
                  
                  <div className="status-automated">
                    <div className="realtime-activity-dot" />
                    <span>Live Tracking</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className={`space-y-2 max-h-96 overflow-y-auto ${isAnimating ? 'stagger-children' : ''}`}>
                {renderTreeNode(treeData)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Statistics */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Hierarchy Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-subtle-neutral p-3 text-center">
                <div className="metric-large">8</div>
                <div className="text-xs text-muted-foreground">Total Agents</div>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                <div className="bg-subtle-info p-2 text-center">
                  <div className="metric-success">6</div>
                  <div className="text-2xs text-muted-foreground">Active Agents</div>
                </div>
                <div className="bg-subtle-warning p-2 text-center">
                  <div className="metric-warning">127</div>
                  <div className="text-2xs text-muted-foreground">Sub-Processes</div>
                </div>
                <div className="bg-subtle-success p-2 text-center">
                  <div className="metric-primary">6</div>
                  <div className="text-2xs text-muted-foreground">Max Depth</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Selected Node Details */}
          {selectedNode && (
            <Card className="glass-gradient-primary">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Node Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium">{selectedNode.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {selectedNode.type} • Depth: {selectedNode.depth}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Performance</span>
                    <span className="font-medium">{selectedNode.performance}%</span>
                  </div>
                  <div className="confidence-bar-sophisticated h-2">
                    <div 
                      className="confidence-fill-sophisticated h-full bg-confidence-high"
                      style={{ width: `${selectedNode.performance}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge 
                    className={`${
                      selectedNode.confidence === 'high' ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                      selectedNode.confidence === 'medium' ? 'bg-confidence-medium-subtle text-confidence-medium border-confidence-medium' :
                      'bg-confidence-low-subtle text-confidence-low border-confidence-low'
                    }`}
                  >
                    {selectedNode.confidence.toUpperCase()}
                  </Badge>
                  
                  <Badge 
                    className={
                      selectedNode.status === 'active' ? 'status-completed' :
                      selectedNode.status === 'training' ? 'status-automated' :
                      'bg-warning-subtle text-warning border-warning'
                    }
                  >
                    {selectedNode.status.toUpperCase()}
                  </Badge>
                </div>
                
                {selectedNode.createdBy && (
                  <div className="bg-insight-subtle p-2 rounded text-xs">
                    <div className="font-medium text-insight">Meta-Learning Path</div>
                    <div className="text-muted-foreground">Created by: {selectedNode.createdBy}</div>
                  </div>
                )}
                
                <div>
                  <div className="text-xs text-muted-foreground mb-1">
                    Children: {selectedNode.children.length}
                  </div>
                  <Button size="sm" className="w-full">
                    <Activity className="w-4 h-4 mr-2" />
                    View Learning Path
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Controls */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Tree Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="text-xs font-medium">Expansion</div>
                <div className="grid grid-cols-1 gap-2">
                  <Button variant="outline" size="sm" onClick={expandAll}>
                    <ChevronDown className="w-3 h-3 mr-2" />
                    Expand All Nodes
                  </Button>
                  <Button variant="outline" size="sm" onClick={collapseAll}>
                    <ChevronRight className="w-3 h-3 mr-2" />
                    Collapse All
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-xs font-medium">Focus</div>
                <Button variant="outline" size="sm" className="w-full">
                  <Target className="w-3 h-3 mr-2" />
                  Focus on Selected
                </Button>
              </div>
              
              <div className="text-xs text-muted-foreground p-2 bg-subtle-info">
                💡 Click any node to see detailed meta-learning information
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}