import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Brain, 
  User, 
  Eye,
  Shield,
  Clock,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Edit3,
  ArrowLeft,
  Activity,
  Cpu,
  Stethoscope,
  FileText,
  BarChart3,
  ArrowRight,
  Loader2
} from 'lucide-react';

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
  keyBenefits: string[];
  dataTypes: string[];
  workflowComplexity: 'simple' | 'medium' | 'complex';
}

interface WorkflowNode {
  id: string;
  name: string;
  benefitTitle: string;
  type: 'orchestrator' | 'ai-agent' | 'human' | 'process' | 'quality-gate';
  description: string;
  status: 'active' | 'idle' | 'processing' | 'completed' | 'blocked';
  icon: React.ElementType;
  confidence?: number;
  processingTime?: string;
  issues?: string[];
}

interface WorkflowViewerProps {
  useCase: UseCase;
  selectedAgentId?: string | null;
  onAgentSelect?: (agentId: string | null) => void;
  onBackToUseCases?: () => void;
}

const WorkflowViewer: React.FC<WorkflowViewerProps> = ({ 
  useCase, 
  selectedAgentId, 
  onAgentSelect,
  onBackToUseCases 
}) => {
  const [zoom, setZoom] = useState(1.0);
  const [isRunning, setIsRunning] = useState(true);

  // Simplified workflow nodes for mercy-radiology project
  const getWorkflowNodes = (): WorkflowNode[] => {
    if (useCase.id === 'mercy-radiology') {
      return [
        {
          id: 'intake',
          name: 'Emergency Scan Intake',
          benefitTitle: 'Instant Patient Scan Processing',
          type: 'process',
          description: 'Automatically processes incoming emergency radiology scans from 47 hospitals',
          status: 'completed',
          icon: Stethoscope,
          confidence: 99,
          processingTime: '0.1 sec'
        },
        {
          id: 'enhancement',
          name: 'Image Enhancement',
          benefitTitle: 'Makes Pictures Crystal Clear',
          type: 'ai-agent',
          description: 'AI-powered clarity improvement for all medical scans',
          status: 'completed',
          icon: Eye,
          confidence: 97,
          processingTime: '0.2 sec'
        },
        {
          id: 'trauma-detection',
          name: 'Trauma Detection',
          benefitTitle: 'Spots Critical Injuries Instantly',
          type: 'ai-agent',
          description: 'Critical injury identification with 97.3% accuracy',
          status: 'active',
          icon: AlertTriangle,
          confidence: 97,
          processingTime: '0.4 sec'
        },
        {
          id: 'radiologist-review',
          name: 'Radiologist Review',
          benefitTitle: 'Expert Human Validation',
          type: 'human',
          description: 'Expert human validation of AI findings',
          status: 'idle',
          icon: User,
          confidence: 98,
          processingTime: '3.2 min'
        },
        {
          id: 'report-generation',
          name: 'Report Generation',
          benefitTitle: 'Automated Clinical Reports',
          type: 'ai-agent',
          description: 'Automated clinical report generation',
          status: 'blocked',
          icon: FileText,
          issues: ['Epic EMR integration pending approval']
        }
      ];
    }

    // Default workflow for other projects
    return [
      {
        id: 'orchestrator',
        name: 'Smart Helper',
        benefitTitle: 'Organizes Everything',
        type: 'orchestrator',
        description: 'Manages the entire workflow process',
        status: 'active',
        icon: Brain,
        confidence: 98
      },
      {
        id: 'processor',
        name: 'Data Processor',
        benefitTitle: 'Handles All Data',
        type: 'ai-agent',
        description: 'Processes incoming data efficiently',
        status: 'active',
        icon: Cpu,
        confidence: 95
      },
      {
        id: 'quality-check',
        name: 'Quality Checker',
        benefitTitle: 'Ensures High Quality',
        type: 'quality-gate',
        description: 'Validates data quality standards',
        status: 'active',
        icon: Shield,
        confidence: 96
      }
    ];
  };

  const workflowNodes = getWorkflowNodes();
  const selectedAgent = selectedAgentId ? workflowNodes.find(n => n.id === selectedAgentId) : null;

  const getNodeStatusColor = (status: WorkflowNode['status']) => {
    switch (status) {
      case 'active': return 'border-green-500 bg-green-50';
      case 'processing': return 'border-blue-500 bg-blue-50';
      case 'completed': return 'border-gray-500 bg-gray-50';
      case 'idle': return 'border-gray-300 bg-gray-50';
      case 'blocked': return 'border-red-500 bg-red-50';
      default: return 'border-gray-300 bg-white';
    }
  };

  const getNodeTypeColor = (type: WorkflowNode['type']) => {
    switch (type) {
      case 'orchestrator': return 'bg-purple-500';
      case 'ai-agent': return 'bg-blue-500';
      case 'human': return 'bg-green-500';
      case 'process': return 'bg-gray-500';
      case 'quality-gate': return 'bg-emerald-500';
      default: return 'bg-gray-500';
    }
  };

  const handleAgentClick = (agent: WorkflowNode) => {
    const newSelectedId = selectedAgentId === agent.id ? null : agent.id;
    onAgentSelect?.(newSelectedId);
  };

  // Calculate overall progress
  const completedCount = workflowNodes.filter(n => n.status === 'completed').length;
  const totalCount = workflowNodes.length;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="h-full w-full flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Workflow Header */}
      <div className="bg-white border-b px-6 py-4 w-full">
        <div className="flex items-center justify-between mb-6">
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
              <h1 className="text-lg font-medium">{useCase.title}</h1>
              <p className="text-sm text-muted-foreground">{useCase.industry}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                workflowNodes.some(n => n.status === 'blocked') ? 'bg-red-500' : 
                workflowNodes.some(n => n.status === 'active') ? 'bg-green-500' : 'bg-gray-500'
              }`}></div>
              <span className="text-sm font-medium">
                {workflowNodes.some(n => n.status === 'blocked') ? 'Issues Detected' : 
                 workflowNodes.some(n => n.status === 'active') ? 'Running Smoothly' : 'All Complete'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Enhanced Visual Workflow Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-medium">Workflow Progress</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">{progressPercentage}% Complete</span>
              <Badge variant="outline" className={`text-xs ${
                workflowNodes.some(n => n.status === 'blocked') ? 'bg-red-50 text-red-700 border-red-200' :
                workflowNodes.some(n => n.status === 'active') ? 'bg-blue-50 text-blue-700 border-blue-200' :
                'bg-green-50 text-green-700 border-green-200'
              }`}>
                {workflowNodes.some(n => n.status === 'blocked') ? 'Attention Needed' :
                 workflowNodes.some(n => n.status === 'active') ? 'In Progress' :
                 'Complete'}
              </Badge>
            </div>
          </div>

          {/* Visual Step-by-Step Progress */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 border">
            <div className="flex items-center justify-between">
              {workflowNodes.map((node, index) => {
                const Icon = node.icon;
                
                return (
                  <React.Fragment key={node.id}>
                    {/* Step */}
                    <div className="flex flex-col items-center space-y-2 flex-1">
                      {/* Icon Container */}
                      <div className={`relative w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        node.status === 'completed' 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : node.status === 'active' 
                          ? 'bg-blue-500 border-blue-500 text-white animate-pulse' 
                          : node.status === 'blocked'
                          ? 'bg-red-500 border-red-500 text-white'
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}>
                        {node.status === 'completed' ? (
                          <CheckCircle className="h-6 w-6" />
                        ) : node.status === 'active' ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : node.status === 'blocked' ? (
                          <AlertTriangle className="h-5 w-5" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                        
                        {/* Active processing indicator */}
                        {node.status === 'active' && (
                          <div className="absolute -inset-1 rounded-full border-2 border-blue-300 animate-ping opacity-75"></div>
                        )}
                      </div>
                      
                      {/* Step Info */}
                      <div className="text-center min-h-[3rem] flex flex-col justify-center">
                        <div className={`text-xs font-medium leading-tight ${
                          node.status === 'completed' ? 'text-green-700' :
                          node.status === 'active' ? 'text-blue-700' :
                          node.status === 'blocked' ? 'text-red-700' :
                          'text-gray-500'
                        }`}>
                          {node.name}
                        </div>
                        
                        {/* Status indicator */}
                        {node.status === 'active' && (
                          <div className="text-xs text-blue-600 mt-1 font-medium">
                            Processing...
                          </div>
                        )}
                        {node.status === 'completed' && (
                          <div className="text-xs text-green-600 mt-1">
                            ✓ Done
                          </div>
                        )}
                        {node.status === 'blocked' && (
                          <div className="text-xs text-red-600 mt-1">
                            ⚠ Blocked
                          </div>
                        )}
                        {(node.status === 'idle' || (!node.status || node.status === 'processing')) && (
                          <div className="text-xs text-gray-500 mt-1">
                            Waiting
                          </div>
                        )}
                        
                        {/* Processing time for active/completed */}
                        {node.processingTime && (node.status === 'active' || node.status === 'completed') && (
                          <div className="text-xs text-muted-foreground mt-1">
                            {node.processingTime}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Connection Arrow */}
                    {index < workflowNodes.length - 1 && (
                      <div className="flex items-center px-2">
                        <ArrowRight className={`h-4 w-4 ${
                          workflowNodes[index].status === 'completed' 
                            ? 'text-green-500' 
                            : workflowNodes[index].status === 'active'
                            ? 'text-blue-500'
                            : workflowNodes[index + 1].status === 'blocked'
                            ? 'text-red-300'
                            : 'text-gray-300'
                        }`} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            
            {/* Issues Summary */}
            {workflowNodes.some(n => n.issues && n.issues.length > 0) && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-red-700 mb-1">Issues Requiring Attention:</div>
                    {workflowNodes
                      .filter(n => n.issues && n.issues.length > 0)
                      .map((node, idx) => (
                        <div key={idx} className="text-sm text-red-600">
                          <span className="font-medium">{node.name}:</span> {node.issues?.[0]}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-5 gap-6">
          <div className="text-center">
            <div className="text-lg font-medium text-blue-600">{workflowNodes.length}</div>
            <div className="text-sm text-muted-foreground">AI Helpers</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-green-600">{useCase.qualityScore}%</div>
            <div className="text-sm text-muted-foreground">Quality Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-purple-600">{useCase.processingSpeed}</div>
            <div className="text-sm text-muted-foreground">Processing Speed</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-orange-600">{useCase.roi}</div>
            <div className="text-sm text-muted-foreground">ROI</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-green-600">{useCase.dataVolume}</div>
            <div className="text-sm text-muted-foreground">Daily Volume</div>
          </div>
        </div>
      </div>

      {/* Main Workflow Area */}
      <div className="flex-1 relative overflow-hidden w-full">
        {/* Toolbar */}
        <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
          <div className="bg-white border rounded-lg px-3 py-2 flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium">{Math.round(zoom * 100)}%</span>
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}>
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="bg-white border rounded-lg px-3 py-2 flex items-center space-x-2">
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
        </div>

        {/* Workflow Canvas */}
        <div 
          className="w-full h-full overflow-auto relative bg-gradient-to-br from-blue-50/30 to-purple-50/30"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top left'
          }}
        >
          {/* Flow Layout - Optimized for single screen view */}
          <div className="p-6 relative min-w-fit">
            <div className="flex items-center space-x-4 justify-center mt-8 max-w-full">
              {workflowNodes.map((node, index) => {
                const Icon = node.icon;
                const isSelected = selectedAgentId === node.id;
                
                return (
                  <div key={node.id} className="flex items-center">
                    <Card
                      className={`cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02] w-48 min-h-[200px] ${
                        isSelected ? 'ring-2 ring-primary shadow-xl' : ''
                      } ${getNodeStatusColor(node.status)}`}
                      onClick={() => handleAgentClick(node)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              node.status === 'blocked' ? 'bg-red-500' :
                              node.status === 'active' ? 'bg-green-500' :
                              node.status === 'completed' ? 'bg-gray-500' :
                              getNodeTypeColor(node.type)
                            }`}>
                              <Icon className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-sm text-green-700 mb-1 leading-tight">
                                {node.benefitTitle}
                              </CardTitle>
                              <p className="text-xs text-muted-foreground">{node.name}</p>
                            </div>
                          </div>
                          
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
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
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{node.description}</p>
                        
                        {/* Key Metrics */}
                        {node.confidence && (
                          <div className="bg-white/60 rounded-lg p-2 mb-3 border">
                            <div className="text-xs text-muted-foreground">
                              • {node.confidence}% accurate
                            </div>
                            {node.processingTime && (
                              <div className="text-xs text-muted-foreground">
                                • {node.processingTime} processing time
                              </div>
                            )}
                          </div>
                        )}
                        
                        {/* Issues */}
                        {node.issues && node.issues.length > 0 && (
                          <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3">
                            <div className="text-xs font-medium text-red-700 mb-1">Issues:</div>
                            {node.issues.map((issue, idx) => (
                              <div key={idx} className="text-xs text-red-600 line-clamp-2">• {issue}</div>
                            ))}
                          </div>
                        )}
                        
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="w-full"
                        >
                          <Edit3 className="h-3 w-3 mr-2" />
                          Customize
                        </Button>
                      </CardContent>
                    </Card>
                    
                    {/* Enhanced arrow between nodes with progress indicator */}
                    {index < workflowNodes.length - 1 && (
                      <div className="mx-3 flex flex-col items-center relative">
                        {/* Main flow line */}
                        <div className={`w-8 h-1 rounded-full ${
                          workflowNodes[index + 1].status === 'blocked' ? 'bg-red-300' :
                          workflowNodes[index].status === 'completed' ? 'bg-green-500' :
                          workflowNodes[index].status === 'active' ? 'bg-blue-500' :
                          'bg-gray-300'
                        }`}></div>
                        
                        {/* Animated flow indicator for active connections */}
                        {workflowNodes[index].status === 'active' && workflowNodes[index + 1].status !== 'blocked' && (
                          <div className="absolute top-0 w-2 h-1 bg-white rounded-full animate-pulse"></div>
                        )}
                        
                        {/* Arrow head */}
                        <div className={`w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 mt-1 ${
                          workflowNodes[index + 1].status === 'blocked' ? 'border-t-red-300' :
                          workflowNodes[index].status === 'completed' ? 'border-t-green-500' :
                          workflowNodes[index].status === 'active' ? 'border-t-blue-500' :
                          'border-t-gray-300'
                        }`}></div>
                        
                        {/* Data flow label */}
                        <div className="absolute -bottom-6 text-xs text-muted-foreground whitespace-nowrap">
                          {workflowNodes[index].status === 'active' ? 'Processing...' :
                           workflowNodes[index].status === 'completed' ? 'Data flowing' :
                           workflowNodes[index + 1].status === 'blocked' ? 'Blocked' :
                           'Ready'}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowViewer;