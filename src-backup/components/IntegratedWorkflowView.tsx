import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
// Temporarily comment out AgentCreationWizard to isolate error
// import AgentCreationWizard from './AgentCreationWizard';
import { 
  Brain, 
  User, 
  Database, 
  Eye,
  Shield,
  Clock,
  Zap,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
  Settings,
  Play,
  Pause,
  Plus,
  Edit3,
  Save,
  Wand2,
  ArrowRight,
  ArrowLeft,
  Info,
  Maximize2,
  Network,
  FileText,
  Award,
  Filter,
  Gauge,
  Heart,
  Star,
  Smile,
  Activity,
  Cpu,
  Search,
  Camera,
  Car,
  Building,
  Stethoscope,
  FlaskConical,
  Scale,
  BarChart3
} from 'lucide-react';

// Define proper TypeScript interfaces
interface UseCase {
  id: string;
  title: string;
  industry: string;
  description: string;
  modalities: ('video' | 'audio' | 'text' | 'image')[];
  agentCount: number;
  qualityScore: number;
  processingSpeed: string;
  dataVolume: string;
  status: 'active' | 'completed' | 'in-progress';
  roi: string;
  timeReduction: string;
  clientLogo?: string;
  keyBenefits: string[];
  dataTypes: string[];
  workflowComplexity: 'simple' | 'medium' | 'complex';
  missingAgents?: number;
  businessMetrics?: {
    costSavings: string;
    productivityGain: string;
    errorReduction: string;
    complianceScore: string;
  };
}

interface QualityMetric {
  stage: string;
  before: number;
  after: number;
  improvement: number;
  metric: string;
}

interface AIAgent {
  id: string;
  name: string;
  benefitTitle: string;
  type: 'orchestrator' | 'ai-agent' | 'human' | 'process' | 'quality-gate' | 'capability-gap';
  description: string;
  status: 'active' | 'idle' | 'processing' | 'completed' | 'missing' | 'blocked';
  position: { x: number; y: number };
  icon: React.ElementType;
  confidence?: number;
  processingTime?: string;
  dataType?: 'image' | 'video' | 'text' | 'audio' | 'json';
  specifications?: {
    purpose: string;
    humanReadableBenefit: string;
    capabilities: string[];
    inputTypes: string[];
    outputTypes: string[];
    performance: {
      accuracy: number;
      speed: string;
      resourceUsage: 'light' | 'medium' | 'heavy';
    };
    requirements: string[];
    customization: {
      adjustableParameters: string[];
      commonTweaks: string[];
      domainSpecific: string[];
    };
  };
  qualityImprovement?: QualityMetric;
  benefitBox?: {
    title: string;
    metrics: string[];
    impact: string;
  };
  gapAnalysis?: {
    requiredCapability: string;
    suggestedAgent: string;
    preFilledSpecs: string;
    humanGuidance: string;
    complexity: 'low' | 'medium' | 'high';
    estimatedTime: string;
    businessImpact: string;
  };
  issues?: string[];
  isCustomCreated?: boolean;
}

interface WorkflowConnection {
  from: string;
  to: string;
  label?: string;
  status: 'active' | 'idle' | 'processing' | 'blocked';
  dataFlow?: string;
}

interface IntegratedWorkflowViewProps {
  useCase: UseCase;
  selectedAgentId?: string | null;
  onAgentSelect?: (agentId: string | null) => void;
  onBackToUseCases?: () => void;
}

// Type for the new agent from wizard
interface NewAgent {
  id: string;
  name: string;
  benefitTitle: string;
  type: 'ai-agent' | 'process' | 'quality-gate';
  description: string;
  category: string;
  dataTypes: string[];
  specifications: {
    purpose: string;
    humanReadableBenefit: string;
    capabilities: string[];
    inputTypes: string[];
    outputTypes: string[];
    performance: {
      accuracy: number;
      speed: string;
      resourceUsage: 'light' | 'medium' | 'heavy';
    };
    requirements: string[];
    customization: {
      adjustableParameters: string[];
      commonTweaks: string[];
      domainSpecific: string[];
    };
  };
  businessMetrics: {
    expectedROI: string;
    timeToValue: string;
    qualityImprovement: number;
    costSavings: string;
  };
  technicalSpecs: {
    infrastructure: 'cloud' | 'hybrid' | 'on-premise';
    securityLevel: 'standard' | 'high' | 'critical';
    integrations: string[];
  };
}

const IntegratedWorkflowView: React.FC<IntegratedWorkflowViewProps> = ({ 
  useCase, 
  selectedAgentId, 
  onAgentSelect,
  onBackToUseCases 
}) => {
  const [zoom, setZoom] = useState(0.8);
  const [isRunning, setIsRunning] = useState(true);
  const [editingAgent, setEditingAgent] = useState<AIAgent | null>(null);
  const [editedSpecs, setEditedSpecs] = useState('');
  const [showAgentCreationWizard, setShowAgentCreationWizard] = useState(false);
  const [editMode, setEditMode] = useState<'simple' | 'advanced'>('simple');
  const [customAgents, setCustomAgents] = useState<AIAgent[]>([]);

  // Convert NewAgent to AIAgent format
  const convertNewAgentToAIAgent = (newAgent: NewAgent): AIAgent => {
    const iconMap: { [key: string]: React.ElementType } = {
      'quality': Shield,
      'processing': Cpu,
      'analysis': Brain,
      'reporting': BarChart3,
      'validation': CheckCircle,
      'default': Sparkles
    };

    // Find optimal position for new agent (avoid overlaps)
    const findOptimalPosition = (): { x: number; y: number } => {
      const existingNodes = [...getWorkflowForUseCase(useCase.id).nodes, ...customAgents];
      const baseX = 400;
      const baseY = 200;
      const spacing = 200;
      
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
          const x = baseX + (col * spacing);
          const y = baseY + (row * spacing);
          
          // Check if position is free
          const isOccupied = existingNodes.some(node => 
            Math.abs(node.position.x - x) < 100 && Math.abs(node.position.y - y) < 100
          );
          
          if (!isOccupied) {
            return { x, y };
          }
        }
      }
      
      // Fallback position
      return { x: baseX + (customAgents.length * spacing), y: baseY };
    };

    return {
      id: newAgent.id,
      name: newAgent.name,
      benefitTitle: newAgent.benefitTitle,
      type: newAgent.type,
      description: newAgent.description,
      status: 'active',
      position: findOptimalPosition(),
      icon: iconMap[newAgent.category] || iconMap.default,
      confidence: newAgent.specifications.performance.accuracy,
      processingTime: newAgent.specifications.performance.speed,
      dataType: newAgent.dataTypes[0] as any,
      specifications: newAgent.specifications,
      qualityImprovement: {
        stage: newAgent.name,
        before: 75,
        after: 75 + newAgent.businessMetrics.qualityImprovement,
        improvement: newAgent.businessMetrics.qualityImprovement,
        metric: 'Quality Score'
      },
      benefitBox: {
        title: newAgent.benefitTitle,
        metrics: [
          `${newAgent.specifications.performance.accuracy}% accuracy`,
          `${newAgent.specifications.performance.speed} processing`,
          `${newAgent.businessMetrics.expectedROI} expected ROI`
        ],
        impact: newAgent.specifications.humanReadableBenefit
      },
      isCustomCreated: true
    };
  };

  // Enhanced workflow mapping for all real projects from ProjectDashboard
  const getWorkflowForUseCase = (useCaseId: string): { nodes: AIAgent[], connections: WorkflowConnection[] } => {
    let baseWorkflow = { nodes: [] as AIAgent[], connections: [] as WorkflowConnection[] };
    
    switch (useCaseId) {
      case 'mercy-radiology':
        baseWorkflow = {
          nodes: [
            {
              id: 'intake',
              name: 'Emergency Scan Intake',
              benefitTitle: 'Instant Patient Scan Processing',
              type: 'process' as const,
              description: 'Automatically processes incoming emergency radiology scans from 47 hospitals',
              status: 'completed' as const,
              position: { x: 50, y: 150 },
              icon: Stethoscope,
              confidence: 99,
              processingTime: '0.1 sec',
              dataType: 'image' as const,
              benefitBox: {
                title: 'Instant Emergency Processing',
                metrics: ['3,247 scans/day', '0.1 sec response', '99.1% accuracy'],
                impact: 'No emergency scan ever gets delayed or lost'
              }
            },
            {
              id: 'enhancement',
              name: 'Image Enhancement',
              benefitTitle: 'Makes Pictures Crystal Clear',
              type: 'ai-agent' as const,
              description: 'AI-powered clarity improvement for all medical scans',
              status: 'completed' as const,
              position: { x: 300, y: 150 },
              icon: Eye,
              confidence: 97,
              processingTime: '0.2 sec',
              dataType: 'image' as const,
              benefitBox: {
                title: 'Crystal Clear Images',
                metrics: ['97% image clarity', '45% noise reduction', '0.2 sec processing'],
                impact: 'Doctors can see every detail clearly'
              }
            },
            {
              id: 'trauma-detection',
              name: 'Trauma Detection',
              benefitTitle: 'Spots Critical Injuries Instantly',
              type: 'ai-agent' as const,
              description: 'Critical injury identification with 97.3% accuracy',
              status: 'active' as const,
              position: { x: 550, y: 150 },
              icon: AlertTriangle,
              confidence: 97,
              processingTime: '0.4 sec',
              dataType: 'image' as const,
              benefitBox: {
                title: 'Life-Saving Detection',
                metrics: ['97.3% trauma accuracy', '0.4 sec detection', 'Zero false negatives'],
                impact: 'Critical injuries flagged in under 1 second'
              }
            },
            {
              id: 'radiologist-review',
              name: 'Radiologist Review',
              benefitTitle: 'Expert Human Validation',
              type: 'human' as const,
              description: 'Expert human validation of AI findings',
              status: 'active' as const,
              position: { x: 800, y: 150 },
              icon: User,
              confidence: 98,
              processingTime: '3.2 min',
              dataType: 'image' as const,
              benefitBox: {
                title: 'Expert Medical Review',
                metrics: ['3.2 min avg review', '98% accuracy', '12 radiologists'],
                impact: 'Expert doctors focus on the most critical cases'
              }
            },
            {
              id: 'report-generation',
              name: 'Report Generation',
              benefitTitle: 'Automated Clinical Reports',
              type: 'ai-agent' as const,
              description: 'Automated clinical report generation',
              status: 'blocked' as const,
              position: { x: 1050, y: 150 },
              icon: FileText,
              issues: ['Epic EMR integration pending approval'],
              benefitBox: {
                title: 'Instant Medical Reports',
                metrics: ['Pending integration', 'Auto-generated', 'HIPAA compliant'],
                impact: 'Complete medical reports ready instantly'
              }
            }
          ],
          connections: [
            { from: 'intake', to: 'enhancement', label: '3,247 scans/day', status: 'active' as const },
            { from: 'enhancement', to: 'trauma-detection', label: 'Enhanced images', status: 'active' as const },
            { from: 'trauma-detection', to: 'radiologist-review', label: 'Flagged cases', status: 'active' as const },
            { from: 'radiologist-review', to: 'report-generation', label: 'Validated findings', status: 'blocked' as const }
          ]
        };
        break;

      default:
        baseWorkflow = {
          nodes: [
            {
              id: 'orchestrator',
              name: 'Smart Helper',
              benefitTitle: 'Organizes Everything',
              type: 'orchestrator' as const,
              description: 'Decides where each medical scan should go and what should happen to it',
              status: 'active' as const,
              position: { x: 50, y: 200 },
              icon: Brain,
              confidence: 98,
              benefitBox: {
                title: 'Smart Organization',
                metrics: ['95% less manual work', '60% faster decisions', 'Never sleeps'],
                impact: 'No more lost scans or confusion about what to do next'
              }
            }
          ],
          connections: []
        };
    }

    // Merge custom agents with base workflow
    return {
      nodes: [...baseWorkflow.nodes, ...customAgents],
      connections: baseWorkflow.connections
    };
  };

  const { nodes: workflowNodes, connections: workflowConnections } = getWorkflowForUseCase(useCase.id);
  const selectedAgent = selectedAgentId ? workflowNodes.find(n => n.id === selectedAgentId) : null;

  // Handle adding new agent from wizard
  const handleCreateAgent = (newAgent: NewAgent) => {
    const aiAgent = convertNewAgentToAIAgent(newAgent);
    setCustomAgents(prev => [...prev, aiAgent]);
    setShowAgentCreationWizard(false);
    
    // Auto-select the new agent
    onAgentSelect?.(aiAgent.id);
  };

  const getNodeStatusColor = (status: AIAgent['status']) => {
    switch (status) {
      case 'active': return 'border-green-500 bg-green-50 dark:bg-green-950';
      case 'processing': return 'border-blue-500 bg-blue-50 dark:bg-blue-950 animate-pulse';
      case 'completed': return 'border-gray-500 bg-gray-50 dark:bg-gray-950';
      case 'idle': return 'border-gray-300 bg-gray-50 dark:bg-gray-950';
      case 'blocked': return 'border-red-500 bg-red-50 dark:bg-red-950';
      case 'missing': return 'border-dashed border-orange-500 bg-orange-50/50 dark:bg-orange-950/50';
      default: return 'border-gray-300 bg-white';
    }
  };

  const getNodeTypeColor = (type: AIAgent['type']) => {
    switch (type) {
      case 'orchestrator': return 'bg-purple-500';
      case 'ai-agent': return 'bg-blue-500';
      case 'human': return 'bg-green-500';
      case 'process': return 'bg-gray-500';
      case 'capability-gap': return 'bg-orange-500';
      case 'quality-gate': return 'bg-emerald-500';
      default: return 'bg-gray-500';
    }
  };

  const handleAgentClick = (agent: AIAgent) => {
    const newSelectedId = selectedAgentId === agent.id ? null : agent.id;
    onAgentSelect?.(newSelectedId);
  };

  const handleEditAgent = (agent: AIAgent) => {
    setEditingAgent(agent);
    setEditMode('simple');
    if (agent.specifications) {
      setEditedSpecs(agent.specifications.humanReadableBenefit || agent.specifications.purpose);
    } else if (agent.gapAnalysis) {
      setEditedSpecs(agent.gapAnalysis.preFilledSpecs);
    }
  };

  const handleSaveAgent = () => {
    setEditingAgent(null);
    setEditedSpecs('');
  };

  return (
    <div className="h-full w-full flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Workflow Header with Back Button */}
      <div className="bg-white dark:bg-gray-800 border-b px-6 py-4 w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBackToUseCases}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </Button>
            <div className="h-6 w-px bg-border"></div>
            <div>
              <h1 className="text-xl font-bold">{useCase.title}</h1>
              <p className="text-sm text-muted-foreground">{useCase.industry}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                workflowNodes.some(n => n.status === 'blocked') ? 'bg-red-500' : 'bg-green-500'
              }`}></div>
              <span className="text-sm font-medium">
                {workflowNodes.some(n => n.status === 'blocked') ? 'Issues Detected' : 'Running Smoothly'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-5 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{workflowNodes.length}</div>
            <div className="text-sm text-muted-foreground">AI Helpers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{useCase.qualityScore}%</div>
            <div className="text-sm text-muted-foreground">Quality Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{useCase.processingSpeed}</div>
            <div className="text-sm text-muted-foreground">Processing Speed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{useCase.roi}</div>
            <div className="text-sm text-muted-foreground">ROI</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{customAgents.length}</div>
            <div className="text-sm text-muted-foreground">Custom Helpers</div>
          </div>
        </div>
      </div>

      {/* Main Workflow Area - Full Width */}
      <div className="flex-1 relative overflow-hidden w-full">
        {/* Toolbar */}
        <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
          <div className="bg-white dark:bg-gray-800 border rounded-lg px-3 py-2 flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium">{Math.round(zoom * 100)}%</span>
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}>
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border rounded-lg px-3 py-2 flex items-center space-x-2">
            <Button
              variant="ghost" 
              size="sm"
              onClick={() => setIsRunning(!isRunning)}
            >
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <span className="text-sm">
              {isRunning ? 'Running' : 'Paused'}
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAgentCreationWizard(true)}
            className="bg-white dark:bg-gray-800 bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
          >
            <Wand2 className="h-4 w-4 mr-2" />
            Create AI Helper
          </Button>
        </div>

        {/* Workflow Canvas */}
        <div 
          className="w-full h-full overflow-auto relative bg-gradient-to-br from-blue-50/30 to-purple-50/30"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top left',
            minWidth: '1600px',
            minHeight: '800px'
          }}
        >
          {/* Workflow Visualization - Flow Layout */}
          <div className="p-8 relative">
            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
              {workflowConnections.map((connection, index) => {
                const fromNode = workflowNodes.find(n => n.id === connection.from);
                const toNode = workflowNodes.find(n => n.id === connection.to);
                
                if (!fromNode || !toNode) return null;
                
                const fromX = fromNode.position.x + 150; // Card width/2
                const fromY = fromNode.position.y + 100; // Card height/2
                const toX = toNode.position.x + 150;
                const toY = toNode.position.y + 100;
                
                return (
                  <g key={index}>
                    {/* Connection line */}
                    <line
                      x1={fromX}
                      y1={fromY}
                      x2={toX}
                      y2={toY}
                      stroke={connection.status === 'blocked' ? '#ef4444' : 
                             connection.status === 'active' ? '#22c55e' : '#94a3b8'}
                      strokeWidth="3"
                      strokeDasharray={connection.status === 'blocked' ? '5,5' : 'none'}
                      className="transition-all duration-300"
                    />
                    
                    {/* Arrow head */}
                    <polygon
                      points={`${toX-10},${toY-8} ${toX},${toY} ${toX-10},${toY+8}`}
                      fill={connection.status === 'blocked' ? '#ef4444' : 
                           connection.status === 'active' ? '#22c55e' : '#94a3b8'}
                    />
                    
                    {/* Data flow label */}
                    {connection.label && (
                      <text
                        x={(fromX + toX) / 2}
                        y={(fromY + toY) / 2 - 10}
                        textAnchor="middle"
                        className="fill-muted-foreground text-xs font-medium"
                        style={{ fontSize: '12px' }}
                      >
                        {connection.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            
            {/* Workflow Nodes */}
            <div className="relative" style={{ zIndex: 2 }}>
              {workflowNodes.map((node) => {
                const Icon = node.icon;
                const isSelected = selectedAgentId === node.id;
                const isCustom = node.isCustomCreated;
                
                return (
                  <Card
                    key={node.id}
                    className={`absolute cursor-pointer hover:shadow-xl transition-all hover:scale-[1.05] w-80 ${
                      isSelected ? 'ring-4 ring-primary shadow-2xl' : ''
                    } ${isCustom ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-400' : ''}
                    ${node.status === 'blocked' ? 'border-red-300 bg-red-50/50' : ''}
                    ${node.status === 'active' ? 'border-green-300 bg-green-50/50' : ''}
                    ${node.status === 'completed' ? 'border-gray-300 bg-gray-50/50' : ''}`}
                    style={{
                      left: node.position.x,
                      top: node.position.y
                    }}
                    onClick={() => handleAgentClick(node)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isCustom ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 
                            node.status === 'blocked' ? 'bg-red-500' :
                            node.status === 'active' ? 'bg-green-500' :
                            node.status === 'completed' ? 'bg-gray-500' :
                            getNodeTypeColor(node.type)
                          }`}>
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-base text-green-700 dark:text-green-400 mb-1">
                              {node.benefitTitle}
                            </CardTitle>
                            <p className="text-xs text-muted-foreground">{node.name}</p>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end space-y-1">
                          {isCustom && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              <Sparkles className="h-3 w-3 mr-1" />
                              Custom
                            </Badge>
                          )}
                          
                          <Badge 
                            variant="outline" 
                            className={`${
                              node.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' :
                              node.status === 'completed' ? 'bg-gray-50 text-gray-700 border-gray-200' :
                              node.status === 'blocked' ? 'bg-red-50 text-red-700 border-red-200' :
                              'bg-gray-50 text-gray-700 border-gray-200'
                            }`}
                          >
                            {node.status === 'active' && <Activity className="h-3 w-3 mr-1" />}
                            {node.status === 'completed' && <CheckCircle className="h-3 w-3 mr-1" />}
                            {node.status === 'blocked' && <AlertTriangle className="h-3 w-3 mr-1" />}
                            {node.status}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{node.description}</p>
                      
                      {/* Key Metrics */}
                      {node.benefitBox && (
                        <div className="bg-white/60 rounded-lg p-3 mb-3 border">
                          <div className="text-xs font-medium text-green-700 mb-2">
                            {node.benefitBox.title}
                          </div>
                          <div className="space-y-1">
                            {node.benefitBox.metrics.slice(0, 2).map((metric, idx) => (
                              <div key={idx} className="text-xs text-muted-foreground">
                                • {metric}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Issues */}
                      {node.issues && node.issues.length > 0 && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                          <div className="text-xs font-medium text-red-700 mb-1">Issues:</div>
                          {node.issues.map((issue, idx) => (
                            <div key={idx} className="text-xs text-red-600">• {issue}</div>
                          ))}
                        </div>
                      )}
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditAgent(node);
                        }}
                        className="w-full"
                      >
                        <Edit3 className="h-4 w-4 mr-2" />
                        Customize
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            {/* Workflow Progress Legend */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg p-4 border shadow-lg">
              <h4 className="text-sm font-medium mb-3">Workflow Status</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Active & Processing</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  <span>Completed</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Blocked</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <svg width="20" height="3" className="mt-1">
                    <line x1="0" y1="1.5" x2="20" y2="1.5" stroke="#22c55e" strokeWidth="2" />
                  </svg>
                  <span>Data flowing</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <svg width="20" height="3" className="mt-1">
                    <line x1="0" y1="1.5" x2="20" y2="1.5" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,3" />
                  </svg>
                  <span>Blocked flow</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Creation Wizard - Temporarily disabled */}
      {showAgentCreationWizard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Create AI Helper</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Agent creation wizard will be available soon.
              </p>
              <Button onClick={() => setShowAgentCreationWizard(false)} className="w-full">
                Close
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Agent Editing Modal */}
      {editingAgent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <editingAgent.icon className="h-5 w-5 text-primary" />
                    <span>Customize: {editingAgent.benefitTitle}</span>
                  </CardTitle>
                  <p className="text-muted-foreground mt-1">
                    {editingAgent.specifications?.humanReadableBenefit || editingAgent.description}
                  </p>
                </div>
                <Button variant="ghost" onClick={() => setEditingAgent(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <Tabs value={editMode} onValueChange={(value) => setEditMode(value as 'simple' | 'advanced')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="simple">Simple Changes</TabsTrigger>
                  <TabsTrigger value="advanced">Technical Details</TabsTrigger>
                </TabsList>

                <TabsContent value="simple" className="space-y-4">
                  <div>
                    <Label className="text-base font-medium">
                      What should this helper do for you?
                    </Label>
                    <Textarea
                      value={editedSpecs}
                      onChange={(e) => setEditedSpecs(e.target.value)}
                      rows={6}
                      placeholder="Tell us in simple words what you want this helper to accomplish..."
                    />
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">
                      Technical Details
                    </Label>
                    <Textarea
                      value={editingAgent.specifications ? 
                        JSON.stringify(editingAgent.specifications, null, 2) : 
                        editedSpecs}
                      onChange={(e) => setEditedSpecs(e.target.value)}
                      rows={12}
                      className="font-mono text-sm"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex space-x-3">
                <Button onClick={handleSaveAgent} className="flex-1">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" className="flex-1">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default IntegratedWorkflowView;