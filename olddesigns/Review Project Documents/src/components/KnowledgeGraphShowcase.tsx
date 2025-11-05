import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Network, 
  GitBranch, 
  Grid3X3, 
  Layers3,
  Brain,
  Zap,
  Activity,
  Eye,
  Settings,
  ChevronRight,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Database,
  Search,
  Play
} from "lucide-react";

import { ForceDirectedNetwork } from "./visualizations/ForceDirectedNetwork";
import { HierarchicalTree } from "./visualizations/HierarchicalTree";
import { MatrixGrid } from "./visualizations/MatrixGrid";
import { LayeredThreeD } from "./visualizations/LayeredThreeD";

type VisualizationOption = 'force-directed' | 'hierarchical' | 'matrix-grid' | 'layered-3d' | 'showcase';

export function KnowledgeGraphShowcase() {
  const [selectedViz, setSelectedViz] = useState<VisualizationOption>('showcase');
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const visualizationOptions = [
    {
      id: 'force-directed' as const,
      title: "Force-Directed Network",
      subtitle: "Classic AI relationship mapping",
      icon: Network,
      complexity: "Medium",
      interactivity: "High",
      description: "Interactive node-link network with real-time pattern detection and RLHF feedback loops",
      features: [
        "2.4M nodes with dynamic clustering",
        "Real-time pattern highlighting",
        "Zoom & pan with smooth animations", 
        "Node confidence sizing",
        "RLHF pathway visualization"
      ],
      designNotes: "Uses your glass morphism panels for node details, sophisticated pulse animations for live updates"
    },
    {
      id: 'hierarchical' as const,
      title: "Enterprise Tree Clusters",
      subtitle: "Structured knowledge hierarchy",
      icon: GitBranch,
      complexity: "Low",
      interactivity: "Medium", 
      description: "Organized tree structure showing meta-agentic learning pathways and agent-created-agent relationships",
      features: [
        "Clear enterprise hierarchy",
        "Collapsible agent clusters",
        "Meta-learning pathway tracing",
        "Process workflow visualization",
        "Clean drill-down navigation"
      ],
      designNotes: "Perfect for showcasing the 8 agents creating other agents, uses your status badge system"
    },
    {
      id: 'matrix-grid' as const,
      title: "Intelligence Matrix View",
      subtitle: "Data-driven grid analysis", 
      icon: Grid3X3,
      complexity: "Low",
      interactivity: "High",
      description: "Sophisticated grid showing confidence correlations, pattern frequencies, and quality metrics",
      features: [
        "Confidence heatmap visualization",
        "Pattern frequency analysis",
        "Interactive filtering by agent type",
        "Real-time quality metrics overlay",
        "Export enterprise reports"
      ],
      designNotes: "Leverages your sophisticated number highlighting and metric color system extensively"
    },
    {
      id: 'layered-3d' as const,
      title: "3D Knowledge Layers",
      subtitle: "Immersive depth visualization",
      icon: Layers3,
      complexity: "High", 
      interactivity: "High",
      description: "Multi-dimensional view showing knowledge depth, learning progression, and temporal patterns",
      features: [
        "3D depth representing learning stages",
        "Temporal pattern evolution",
        "Edge case detection in 3D space",
        "Immersive agent orchestration view",
        "Camera controls & perspectives"
      ],
      designNotes: "Advanced option using your glass morphism for floating panels, most visually impressive"
    }
  ];

  const currentOption = visualizationOptions.find(opt => opt.id === selectedViz) || visualizationOptions[0];

  // If interactive mode is selected, render the actual component
  if (selectedViz === 'force-directed') {
    return (
      <div className="space-y-4">
        <Button 
          variant="outline" 
          onClick={() => setSelectedViz('showcase')}
          className="mb-4"
        >
          <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
          Back to Showcase
        </Button>
        <ForceDirectedNetwork />
      </div>
    );
  }
  
  if (selectedViz === 'hierarchical') {
    return (
      <div className="space-y-4">
        <Button 
          variant="outline" 
          onClick={() => setSelectedViz('showcase')}
          className="mb-4"
        >
          <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
          Back to Showcase
        </Button>
        <HierarchicalTree />
      </div>
    );
  }
  
  if (selectedViz === 'matrix-grid') {
    return (
      <div className="space-y-4">
        <Button 
          variant="outline" 
          onClick={() => setSelectedViz('showcase')}
          className="mb-4"
        >
          <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
          Back to Showcase
        </Button>
        <MatrixGrid />
      </div>
    );
  }
  
  if (selectedViz === 'layered-3d') {
    return (
      <div className="space-y-4">
        <Button 
          variant="outline" 
          onClick={() => setSelectedViz('showcase')}
          className="mb-4"
        >
          <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
          Back to Showcase
        </Button>
        <LayeredThreeD />
      </div>
    );
  }

  const mockPatternData = {
    'force-directed': {
      nodes: 2400000,
      activePatterns: 47,
      rlhfConnections: 1247,
      edgeCases: 23,
      agentClusters: 8
    },
    'hierarchical': {
      topLevelAgents: 8,
      subProcesses: 127,
      workflowSteps: 847,
      hierarchyDepth: 6,
      activePathways: 34
    },
    'matrix-grid': {
      correlationMatrix: "94x94",
      heatmapCells: 8836,
      patternFrequencies: 156,
      qualityMetrics: 23,
      filterOptions: 12
    },
    'layered-3d': {
      knowledgeLayers: 7,
      spatialNodes: 2400000,
      temporalFrames: 168,
      cameraAngles: 12,
      interactionDepth: "Infinite"
    }
  };

  const renderVisualizationPreview = () => {
    switch (selectedViz) {
      case 'force-directed':
        return (
          <div className="relative h-80 bg-gradient-to-br from-primary/5 to-insight/5 rounded-xl overflow-hidden">
            {/* Simulated Network Nodes */}
            <div className="absolute inset-0 p-4">
              {/* Main cluster center */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="icon-confidence-high icon-container icon-container-lg">
                  <Brain className="w-6 h-6" />
                </div>
              </div>
              
              {/* Connected nodes */}
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className={`absolute ${
                    i % 3 === 0 ? 'icon-confidence-high' :
                    i % 3 === 1 ? 'icon-confidence-medium' : 
                    'icon-confidence-low'
                  } icon-container icon-container-sm`}
                  style={{
                    top: `${20 + (i * 8) % 60}%`,
                    left: `${15 + (i * 12) % 70}%`,
                    animation: `pulse ${1.5 + (i * 0.2)}s ease-in-out infinite`
                  }}
                >
                  <Activity className="w-3 h-3" />
                </div>
              ))}
              
              {/* Connecting lines simulation */}
              <svg className="absolute inset-0 w-full h-full">
                <defs>
                  <linearGradient id="connection" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--confidence-high)" stopOpacity="0.6"/>
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.3"/>
                  </linearGradient>
                </defs>
                {[...Array(8)].map((_, i) => (
                  <line
                    key={i}
                    x1="50%"
                    y1="50%"
                    x2={`${25 + (i * 8) % 50}%`}
                    y2={`${30 + (i * 10) % 40}%`}
                    stroke="url(#connection)"
                    strokeWidth="2"
                    opacity="0.7"
                  />
                ))}
              </svg>
            </div>
            
            {/* Real-time indicator */}
            <div className="absolute top-4 right-4 status-automated">
              <div className="realtime-activity-dot" />
              <span>Live Patterns</span>
            </div>
          </div>
        );
        
      case 'hierarchical':
        return (
          <div className="relative h-80 bg-gradient-to-br from-success/5 to-primary/5 rounded-xl overflow-hidden p-6">
            {/* Root node */}
            <div className="flex flex-col items-center space-y-4">
              <div className="icon-confidence-high icon-container icon-container-lg">
                <Brain className="w-6 h-6" />
              </div>
              <div className="text-sm font-medium">Meta-Orchestrator Prime</div>
              
              {/* First level branches */}
              <div className="flex space-x-8">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center space-y-2">
                    <div className="icon-confidence-medium icon-container icon-container-md">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="text-xs">Agent {i + 1}</div>
                    
                    {/* Sub nodes */}
                    <div className="flex space-x-2">
                      {[...Array(2)].map((_, j) => (
                        <div key={j} className="icon-confidence-low icon-container icon-container-sm">
                          <Target className="w-3 h-3" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Tree connector lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path
                d="M 50% 25% L 50% 35%"
                stroke="var(--border-strong)"
                strokeWidth="2"
              />
              <path
                d="M 30% 35% L 70% 35%"
                stroke="var(--border-strong)"
                strokeWidth="2"
              />
            </svg>
            
            <div className="absolute bottom-4 left-4 status-completed">
              <CheckCircle className="h-4 w-4" />
              <span>Organized</span>
            </div>
          </div>
        );
        
      case 'matrix-grid':
        return (
          <div className="relative h-80 bg-gradient-to-br from-warning/5 to-metric/5 rounded-xl overflow-hidden p-4">
            {/* Grid simulation */}
            <div className="grid grid-cols-8 gap-1 h-full">
              {[...Array(64)].map((_, i) => (
                <div
                  key={i}
                  className={`rounded transition-all duration-300 hover:scale-110 cursor-pointer ${
                    i % 7 === 0 ? 'bg-confidence-high/20' :
                    i % 5 === 0 ? 'bg-confidence-medium/20' :
                    i % 3 === 0 ? 'bg-insight/20' :
                    'bg-muted/20'
                  }`}
                  style={{
                    opacity: 0.3 + (i % 4) * 0.2
                  }}
                />
              ))}
            </div>
            
            {/* Heatmap legend */}
            <div className="absolute top-4 left-4 space-y-1">
              <div className="text-xs font-medium">Confidence Heatmap</div>
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-confidence-high rounded"></div>
                <div className="w-3 h-3 bg-confidence-medium rounded"></div>
                <div className="w-3 h-3 bg-confidence-low rounded"></div>
              </div>
            </div>
            
            <div className="absolute bottom-4 right-4 status-automated">
              <TrendingUp className="h-4 w-4" />
              <span>Analytics Ready</span>
            </div>
          </div>
        );
        
      case 'layered-3d':
        return (
          <div className="relative h-80 bg-gradient-to-br from-insight/5 to-destructive/5 rounded-xl overflow-hidden">
            {/* 3D layer simulation */}
            <div className="absolute inset-0 p-6">
              {/* Back layer */}
              <div 
                className="absolute inset-0 opacity-30 transform perspective-1000 rotateX-12"
                style={{ transform: 'perspective(1000px) rotateX(12deg) translateZ(-50px)' }}
              >
                <div className="w-full h-full border-2 border-insight/40 rounded-xl bg-insight/10"></div>
              </div>
              
              {/* Middle layer */}
              <div 
                className="absolute inset-2 opacity-60 transform perspective-1000 rotateX-6"
                style={{ transform: 'perspective(1000px) rotateX(6deg) translateZ(-25px)' }}
              >
                <div className="w-full h-full border-2 border-primary/60 rounded-xl bg-primary/10"></div>
              </div>
              
              {/* Front layer */}
              <div className="absolute inset-4 bg-card/80 backdrop-blur-sm border border-border rounded-xl">
                <div className="p-4 h-full flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="icon-confidence-high icon-container icon-container-lg mx-auto">
                      <Layers3 className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-medium">Knowledge Depth</div>
                    <div className="text-xs text-muted-foreground">7 Layers Active</div>
                  </div>
                </div>
              </div>
              
              {/* Floating nodes at different depths */}
              <div className="absolute top-8 right-8 icon-confidence-medium icon-container icon-container-sm opacity-80">
                <Database className="w-3 h-3" />
              </div>
              <div className="absolute bottom-12 left-12 icon-confidence-high icon-container icon-container-sm opacity-90">
                <Zap className="w-3 h-3" />
              </div>
            </div>
            
            <div className="absolute bottom-4 left-4 status-high-priority">
              <Eye className="h-4 w-4" />
              <span>Immersive</span>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-heading-section" style={{ color: 'var(--primary)' }}>
          Knowledge Graph Visualization Showcase
        </h1>
        <p className="text-muted-foreground">
          Choose your preferred approach for visualizing <span className="decisions-highlight">2.4M</span> knowledge nodes • 
          Real-time pattern detection • RLHF learning pathways
        </p>
      </div>

      {/* Visualization Option Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {visualizationOptions.map((option) => {
          const IconComponent = option.icon;
          const isSelected = selectedViz === option.id;
          
          return (
            <Card
              key={option.id}
              className={`cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                isSelected ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-md'
              }`}
              onClick={() => setSelectedViz(option.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className={`icon-container icon-container-md ${
                    isSelected ? 'icon-confidence-high' : 'bg-muted text-muted-foreground'
                  }`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-sm">{option.title}</CardTitle>
                    <p className="text-xs text-muted-foreground">{option.subtitle}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs">
                    {option.complexity} Complexity
                  </Badge>
                  <Badge 
                    className="text-xs"
                    style={{
                      background: option.interactivity === 'High' ? 'var(--confidence-high-subtle)' :
                                 option.interactivity === 'Medium' ? 'var(--confidence-medium-subtle)' :
                                 'var(--muted)',
                      color: option.interactivity === 'High' ? 'var(--confidence-high)' :
                             option.interactivity === 'Medium' ? 'var(--confidence-medium)' :
                             'var(--muted-foreground)'
                    }}
                  >
                    {option.interactivity} Interactive
                  </Badge>
                </div>
                
                <p className="text-xs text-muted-foreground">
                  {option.description}
                </p>
                
                <Button 
                  size="sm" 
                  className="w-full button-primary-sophisticated"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedViz(option.id);
                  }}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Launch Interactive
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Selected Visualization Detailed View - Only show in showcase mode */}
      {selectedViz === 'showcase' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Visualization Preview */}
          <Card className="glass-morphism-enhanced">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <currentOption.icon className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                {currentOption.title} Preview
              </CardTitle>
            </CardHeader>
          <CardContent>
            {renderVisualizationPreview()}
            
            {/* Mock Data Display */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              {Object.entries(mockPatternData[currentOption.id] || {}).map(([key, value]) => (
                <div key={key} className="bg-subtle-neutral p-3 text-center">
                  <div className="metric-primary">{value}</div>
                  <div className="text-xs text-muted-foreground">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Features & Details */}
        <Card className="glass-morphism">
          <CardHeader>
            <CardTitle>Features & Implementation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Key Features */}
            <div>
              <h4 className="text-sm font-medium mb-3">Key Features</h4>
              <div className="space-y-2">
                {currentOption.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-confidence-high" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Design Notes */}
            <div>
              <h4 className="text-sm font-medium mb-3">Design Integration</h4>
              <p className="text-sm text-muted-foreground bg-subtle-info p-3 rounded-lg">
                {currentOption.designNotes}
              </p>
            </div>
            
            {/* Technical Specs */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-subtle-neutral p-3 text-center">
                <div className="metric-insight">{currentOption.complexity}</div>
                <div className="text-xs text-muted-foreground">Development</div>
              </div>
              <div className="bg-subtle-success p-3 text-center">
                <div className="metric-success">{currentOption.interactivity}</div>
                <div className="text-xs text-muted-foreground">Interactivity</div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                className="w-full button-primary-sophisticated"
                onClick={() => setActiveDemo(currentOption.id)}
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview Interactive Demo
              </Button>
              
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Customize
                </Button>
                <Button variant="outline" size="sm">
                  <Search className="w-4 h-4 mr-2" />
                  Compare
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      ) : null}

      {/* Implementation Complexity Comparison */}
      <Card className="glass-morphism-enhanced">
        <CardHeader>
          <CardTitle>Implementation Comparison</CardTitle>
          <p className="text-sm text-muted-foreground">
            Development effort and enterprise readiness for each visualization approach
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {visualizationOptions.map((option, index) => {
              const IconComponent = option.icon;
              const complexity = option.complexity === 'High' ? 3 : option.complexity === 'Medium' ? 2 : 1;
              const interactivity = option.interactivity === 'High' ? 3 : option.interactivity === 'Medium' ? 2 : 1;
              
              return (
                <div 
                  key={option.id}
                  className={`pattern-frequency-container hover-sophisticated ${
                    selectedViz === option.id ? 'ring-1 ring-primary' : ''
                  }`}
                  style={{ '--index': index } as any}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="icon-container icon-container-sm" style={{ 
                        background: 'var(--primary-subtle)', 
                        color: 'var(--primary)' 
                      }}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">{option.title}</h4>
                        <p className="text-xs text-muted-foreground">{option.subtitle}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-xs text-muted-foreground mb-1">Dev Time</div>
                        <div className="flex gap-1">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i < complexity ? 'bg-warning' : 'bg-muted'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-xs text-muted-foreground mb-1">Enterprise</div>
                        <div className="flex gap-1">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i < interactivity ? 'bg-confidence-high' : 'bg-muted'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedViz(option.id)}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recommendation */}
      <Card className="bg-subtle-success">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-confidence-high" />
            Recommendation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Based on your <strong>"Maximum Signal, Minimum Noise"</strong> design philosophy and enterprise requirements:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-confidence-high">🎯 Best for Enterprise</h4>
              <p className="text-xs text-muted-foreground">
                <strong>Force-Directed Network</strong> - Perfect balance of sophistication and usability. 
                Showcases 2.4M nodes beautifully while maintaining professional enterprise aesthetic.
              </p>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-insight">🚀 Most Impressive</h4>
              <p className="text-xs text-muted-foreground">
                <strong>3D Knowledge Layers</strong> - Ultimate wow factor for demos and showcasing 
                the sophistication of your Intelligence Infrastructure platform.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-4">
            <div className="status-automated">
              <Brain className="h-4 w-4" />
              <span>Ready to implement with your existing design system</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}