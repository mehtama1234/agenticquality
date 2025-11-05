import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { 
  Brain,
  Database,
  GitBranch,
  Zap,
  Shield,
  Target,
  Activity,
  RefreshCw,
  Play,
  Pause,
  BarChart3,
  Code,
  Globe,
  Eye,
  Settings
} from 'lucide-react';

interface ArchitectureNode {
  id: string;
  name: string;
  type: 'input' | 'processor' | 'output';
  category: string;
  description: string;
  icon: React.ElementType;
  color: string;
  status: 'active' | 'idle' | 'processing';
  metrics?: Record<string, number | string>;
}

const architectureNodes: ArchitectureNode[] = [
  // Input Sources
  {
    id: 'ai-models',
    name: 'AI Models',
    type: 'input',
    category: 'Input Sources',
    description: 'GPT-4, Claude, Gemini',
    icon: Brain,
    color: '#0066CC',
    status: 'active',
    metrics: { models: 4, samples: 10000, rate: '234/sec' }
  },
  {
    id: 'code-repos',
    name: 'Code Repositories',
    type: 'input',
    category: 'Input Sources',
    description: 'GitHub, GitLab, Internal',
    icon: GitBranch,
    color: '#0066CC',
    status: 'active',
    metrics: { repos: 1234, files: 45678, size: '2.4GB' }
  },
  
  // Output Streams
  {
    id: 'assessment',
    name: 'Assessment Results',
    type: 'output',
    category: 'Outputs',
    description: 'Quality scores, issues, patterns',
    icon: BarChart3,
    color: '#22C55E',
    status: 'processing',
    metrics: { processed: 33333, quality: '87.3%', issues: 1247 }
  },
  {
    id: 'curation',
    name: 'Curated Training Data',
    type: 'output',
    category: 'Outputs',
    description: 'High-quality samples',
    icon: Database,
    color: '#F59E0B',
    status: 'processing',
    metrics: { curated: 12847, patterns: 347, diversity: '92%' }
  },
  {
    id: 'feedback',
    name: 'Feedback Loop',
    type: 'output',
    category: 'Outputs',
    description: 'Continuous improvement',
    icon: RefreshCw,
    color: '#DC2626',
    status: 'active',
    metrics: { iterations: 47, improvement: '+18%', cycles: 'Daily' }
  }
];

const analyzerCategories = [
  { name: 'Security & Risk', count: 5, color: '#DC2626', icon: Shield },
  { name: 'Code Quality', count: 6, color: '#0066CC', icon: Target },
  { name: 'Performance', count: 4, color: '#F59E0B', icon: Zap },
  { name: 'Web Standards', count: 4, color: '#22C55E', icon: Globe },
  { name: 'Documentation', count: 3, color: '#8B5CF6', icon: Code }
];

function ArchitectureNode({ 
  node, 
  position, 
  onNodeClick 
}: { 
  node: ArchitectureNode; 
  position: { x: number; y: number };
  onNodeClick: (node: ArchitectureNode) => void;
}) {
  const Icon = node.icon;
  
  const getStatusColor = () => {
    switch (node.status) {
      case 'active': return '#22C55E';
      case 'processing': return '#F59E0B';
      default: return '#71717A';
    }
  };

  return (
    <g transform={`translate(${position.x}, ${position.y})`}>
      {/* Node Background */}
      <rect
        x="0"
        y="0"
        width="200"
        height="100"
        rx="8"
        fill={`${node.color}15`}
        stroke={node.color}
        strokeWidth="2"
        className="cursor-pointer hover:stroke-4 transition-all"
        onClick={() => onNodeClick(node)}
      />
      
      {/* Status Indicator */}
      <circle
        cx="190"
        cy="10"
        r="5"
        fill={getStatusColor()}
        className={node.status === 'processing' ? 'animate-pulse' : ''}
      />
      
      {/* Icon */}
      <foreignObject x="10" y="10" width="24" height="24">
        <Icon className="h-6 w-6" style={{ color: node.color }} />
      </foreignObject>
      
      {/* Node Title */}
      <text
        x="40"
        y="25"
        className="text-sm font-medium fill-[#1A1A1A]"
      >
        {node.name}
      </text>
      
      {/* Node Description */}
      <text
        x="40"
        y="42"
        className="text-xs fill-[#6B7280]"
      >
        {node.description}
      </text>
      
      {/* Metrics */}
      <text
        x="10"
        y="65"
        className="text-xs fill-[#1A1A1A] font-medium"
      >
        {Object.entries(node.metrics || {}).slice(0, 2).map(([key, value], index) => (
          <tspan key={key} x="10" dy={index === 0 ? 0 : 12}>
            {key}: {typeof value === 'number' ? value.toLocaleString() : value}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function AnalyzerHub({ 
  position, 
  activeAnalyzers, 
  onHubClick 
}: { 
  position: { x: number; y: number };
  activeAnalyzers: number;
  onHubClick: () => void;
}) {
  return (
    <g transform={`translate(${position.x}, ${position.y})`}>
      {/* Outer Circle */}
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#0066CC"
        strokeWidth="3"
        strokeDasharray="10,5"
        className="animate-spin"
        style={{ animationDuration: '20s' }}
      />
      
      {/* Inner Hub */}
      <circle
        cx="100"
        cy="100"
        r="60"
        fill="#0066CC"
        fillOpacity="0.1"
        stroke="#0066CC"
        strokeWidth="2"
        className="cursor-pointer hover:fill-opacity-20 transition-all"
        onClick={onHubClick}
      />
      
      {/* Hub Label */}
      <text
        x="100"
        y="85"
        textAnchor="middle"
        className="text-lg font-medium fill-[#0066CC]"
      >
        22 Analyzers
      </text>
      
      <text
        x="100"
        y="105"
        textAnchor="middle"
        className="text-sm fill-[#6B7280]"
      >
        Parallel Processing
      </text>
      
      <text
        x="100"
        y="125"
        textAnchor="middle"
        className="text-xs fill-[#22C55E] font-medium"
      >
        {activeAnalyzers} Active
      </text>
      
      {/* Mini Analyzer Dots */}
      {[...Array(22)].map((_, i) => {
        const angle = (i * 360 / 22) * Math.PI / 180;
        const radius = 50;
        const x = 100 + radius * Math.cos(angle);
        const y = 100 + radius * Math.sin(angle);
        const isActive = i < activeAnalyzers;
        
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3"
            fill={isActive ? '#22C55E' : '#71717A'}
            className={isActive ? 'animate-pulse' : ''}
          />
        );
      })}
    </g>
  );
}

function FlowArrow({ 
  from, 
  to, 
  animated = false 
}: { 
  from: { x: number; y: number };
  to: { x: number; y: number };
  animated?: boolean;
}) {
  const pathData = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  
  return (
    <g>
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 10 3, 0 6" fill="#6B7280" />
        </marker>
      </defs>
      
      <path
        d={pathData}
        fill="none"
        stroke="#6B7280"
        strokeWidth="2"
        markerEnd="url(#arrowhead)"
        strokeDasharray={animated ? "5,5" : "none"}
        className={animated ? 'animate-pulse' : ''}
      />
    </g>
  );
}

export function SystemArchitectureDiagram() {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode | null>(null);
  const [activeAnalyzers, setActiveAnalyzers] = useState(14);
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAnalyzers(prev => {
        const newCount = prev + (Math.random() > 0.5 ? 1 : -1);
        return Math.max(8, Math.min(22, newCount));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleNodeClick = (node: ArchitectureNode) => {
    setSelectedNode(node);
  };

  const handleHubClick = () => {
    console.log('Navigate to Analyzer Dashboard');
  };

  const toggleProcessing = () => {
    setIsProcessing(!isProcessing);
  };

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Code Intelligence Architecture
            </CardTitle>
            <CardDescription>
              Real-time view of the dual-purpose analysis and curation system
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <Badge 
              variant="outline" 
              className={`${
                isProcessing ? 'text-[#22C55E] bg-green-50' : 'text-[#71717A] bg-gray-50'
              }`}
            >
              {isProcessing ? 'Processing' : 'Idle'}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleProcessing}
              className="gap-2"
            >
              {isProcessing ? (
                <>
                  <Pause className="h-4 w-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Start
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="h-4 w-4" />
              Configure
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Main Architecture Diagram */}
          <div className="bg-[#F9FAFB] rounded-lg p-6 overflow-x-auto">
            <svg viewBox="0 0 1200 600" className="w-full min-w-[1000px]">
              {/* Input Sources */}
              <ArchitectureNode
                node={architectureNodes[0]} // AI Models
                position={{ x: 50, y: 100 }}
                onNodeClick={handleNodeClick}
              />
              <ArchitectureNode
                node={architectureNodes[1]} // Code Repos
                position={{ x: 50, y: 250 }}
                onNodeClick={handleNodeClick}
              />
              
              {/* Central Analyzer Hub */}
              <AnalyzerHub
                position={{ x: 400, y: 100 }}
                activeAnalyzers={activeAnalyzers}
                onHubClick={handleHubClick}
              />
              
              {/* Output Streams */}
              <ArchitectureNode
                node={architectureNodes[2]} // Assessment
                position={{ x: 850, y: 50 }}
                onNodeClick={handleNodeClick}
              />
              <ArchitectureNode
                node={architectureNodes[3]} // Curation
                position={{ x: 850, y: 200 }}
                onNodeClick={handleNodeClick}
              />
              <ArchitectureNode
                node={architectureNodes[4]} // Feedback
                position={{ x: 850, y: 350 }}
                onNodeClick={handleNodeClick}
              />
              
              {/* Flow Arrows */}
              <FlowArrow
                from={{ x: 250, y: 150 }}
                to={{ x: 400, y: 180 }}
                animated={isProcessing}
              />
              <FlowArrow
                from={{ x: 250, y: 300 }}
                to={{ x: 400, y: 220 }}
                animated={isProcessing}
              />
              <FlowArrow
                from={{ x: 600, y: 150 }}
                to={{ x: 850, y: 100 }}
                animated={isProcessing}
              />
              <FlowArrow
                from={{ x: 600, y: 180 }}
                to={{ x: 850, y: 250 }}
                animated={isProcessing}
              />
              <FlowArrow
                from={{ x: 600, y: 210 }}
                to={{ x: 850, y: 400 }}
                animated={isProcessing}
              />
              
              {/* Feedback Loop - Curved Arrow */}
              <path
                d="M 950 450 Q 150 550 150 350"
                fill="none"
                stroke="#DC2626"
                strokeWidth="2"
                strokeDasharray="8,4"
                markerEnd="url(#arrowhead)"
                className={isProcessing ? 'animate-pulse' : ''}
              />
            </svg>
          </div>

          {/* Analyzer Categories Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {analyzerCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.name} className="text-center p-3 border rounded-lg">
                  <Icon 
                    className="h-6 w-6 mx-auto mb-2" 
                    style={{ color: category.color }} 
                  />
                  <div className="text-sm font-medium text-[#1A1A1A]">
                    {category.name}
                  </div>
                  <div className="text-xs text-[#71717A]">
                    {category.count} analyzers
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 p-4 bg-[#F9FAFB] rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#0066CC] rounded" />
              <span className="text-sm text-[#6B7280]">Processing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#22C55E] rounded" />
              <span className="text-sm text-[#6B7280]">Assessment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#F59E0B] rounded" />
              <span className="text-sm text-[#6B7280]">Curation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#DC2626] rounded" />
              <span className="text-sm text-[#6B7280]">Feedback</span>
            </div>
          </div>

          {/* Selected Node Details */}
          {selectedNode && (
            <div className="p-4 border rounded-lg bg-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <selectedNode.icon 
                    className="h-5 w-5" 
                    style={{ color: selectedNode.color }} 
                  />
                  <h3 className="text-base font-medium text-[#1A1A1A]">
                    {selectedNode.name}
                  </h3>
                  <Badge 
                    className={`text-xs ${
                      selectedNode.status === 'active' ? 'text-[#22C55E] bg-green-50' :
                      selectedNode.status === 'processing' ? 'text-[#F59E0B] bg-yellow-50' :
                      'text-[#71717A] bg-gray-50'
                    }`}
                  >
                    {selectedNode.status}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedNode(null)}
                >
                  ×
                </Button>
              </div>
              
              <p className="text-sm text-[#71717A] mb-3">
                {selectedNode.description}
              </p>
              
              {selectedNode.metrics && (
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(selectedNode.metrics).map(([key, value]) => (
                    <div key={key} className="text-center p-2 bg-[#F9FAFB] rounded">
                      <div className="text-sm font-medium text-[#1A1A1A]">
                        {typeof value === 'number' ? value.toLocaleString() : value}
                      </div>
                      <div className="text-xs text-[#71717A] capitalize">
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* System Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#1A1A1A]">89%</div>
              <div className="text-xs text-[#71717A]">System Efficiency</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#22C55E]">{activeAnalyzers}/22</div>
              <div className="text-xs text-[#71717A]">Active Analyzers</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#0066CC]">234/sec</div>
              <div className="text-xs text-[#71717A]">Processing Rate</div>
            </div>
            <div className="text-center p-3 bg-[#F9FAFB] rounded-lg">
              <div className="text-lg font-medium text-[#F59E0B]">87.3%</div>
              <div className="text-xs text-[#71717A]">Quality Score</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Export as default for lazy loading
export default SystemArchitectureDiagram;