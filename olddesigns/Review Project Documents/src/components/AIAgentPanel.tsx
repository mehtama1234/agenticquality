import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  Brain, 
  Activity, 
  CheckCircle, 
  AlertTriangle,
  Pause,
  Play,
  MoreHorizontal,
  TrendingUp,
  Database
} from "lucide-react";

interface AIAgent {
  id: string;
  name: string;
  type: 'orchestrator' | 'annotator' | 'quality' | 'optimizer';
  status: 'active' | 'idle' | 'error' | 'learning';
  confidence: number;
  tasksCompleted: number;
  accuracy: number;
  lastUpdate: string;
  pattern: 'rlhf' | 'edge-case' | 'optimization' | 'drift';
}

export function AIAgentPanel() {
  const [agents] = useState<AIAgent[]>([
    {
      id: '1',
      name: 'Meta-Orchestrator Prime',
      type: 'orchestrator',
      status: 'active',
      confidence: 96.8,
      tasksCompleted: 2847,
      accuracy: 98.2,
      lastUpdate: '2 min ago',
      pattern: 'rlhf'
    },
    {
      id: '2', 
      name: 'Annotation Specialist Alpha',
      type: 'annotator',
      status: 'active',
      confidence: 94.2,
      tasksCompleted: 15432,
      accuracy: 97.8,
      lastUpdate: '30 sec ago',
      pattern: 'optimization'
    },
    {
      id: '3',
      name: 'Quality Assurance Beta',
      type: 'quality',
      status: 'learning',
      confidence: 88.4,
      tasksCompleted: 8921,
      accuracy: 99.1,
      lastUpdate: '1 min ago',
      pattern: 'edge-case'
    },
    {
      id: '4',
      name: 'Process Optimizer Gamma',
      type: 'optimizer',
      status: 'idle',
      confidence: 92.7,
      tasksCompleted: 4156,
      accuracy: 96.9,
      lastUpdate: '5 min ago',
      pattern: 'drift'
    }
  ]);

  const getStatusClasses = (status: AIAgent['status']) => {
    switch (status) {
      case 'active': return {
        badge: 'status-badge-completed',
        cardAlert: 'pattern-alert-improving',
        iconContainer: 'icon-confidence-high icon-container icon-container-lg'
      };
      case 'learning': return {
        badge: 'status-badge-automated',
        cardAlert: 'pattern-alert-improving',
        iconContainer: 'icon-confidence-medium icon-container icon-container-lg'
      };
      case 'idle': return {
        badge: 'status-badge-review',
        cardAlert: 'pattern-alert-warning',
        iconContainer: 'icon-confidence-medium icon-container icon-container-lg'
      };
      case 'error': return {
        badge: 'status-badge-escalated',
        cardAlert: 'pattern-alert-critical',
        iconContainer: 'icon-confidence-low icon-container icon-container-lg'
      };
      default: return {
        badge: 'status-badge-review',
        cardAlert: '',
        iconContainer: 'icon-container icon-container-lg'
      };
    }
  };

  const getTypeIcon = (type: AIAgent['type']) => {
    switch (type) {
      case 'orchestrator': return Brain;
      case 'annotator': return Activity;
      case 'quality': return CheckCircle;
      case 'optimizer': return TrendingUp;
      default: return Database;
    }
  };

  const getConfidenceLevel = (confidence: number): 'high' | 'medium' | 'low' => {
    if (confidence >= 95) return 'high';
    if (confidence >= 85) return 'medium';
    return 'low';
  };

  return (
    <div className="space-y-6">
      {/* Panel Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading-section" style={{ color: 'var(--primary)' }}>
            AI Agent Orchestration
          </h2>
          <p className="text-muted-foreground">
            Meta-agentic system with 8 intelligent agents creating and optimizing workflows
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge className="flex items-center gap-2 status-badge-completed">
            <div className="realtime-activity-dot" />
            {agents.filter(a => a.status === 'active').length} Active
          </Badge>
          
          <Badge className="flex items-center gap-2 status-badge-automated">
            <div className="icon-container icon-container-sm" style={{ background: 'var(--insight-subtle)', color: 'var(--insight)' }}>
              <Brain className="w-3 h-3" />
            </div>
            Meta-Learning
          </Badge>
        </div>
      </div>

      {/* Agent Grid - Enhanced with Stagger Animation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 stagger-children">
        {agents.map((agent, index) => {
          const IconComponent = getTypeIcon(agent.type);
          const statusClasses = getStatusClasses(agent.status);
          const confidenceLevel = getConfidenceLevel(agent.confidence);
          
          return (
            <Card 
              key={agent.id}
              className={`glass-morphism-enhanced hover-sophisticated ${statusClasses.cardAlert} cursor-pointer group relative overflow-hidden`}
              style={{ '--index': index } as any}
            >
              {/* Sophisticated gradient overlay */}
              <div 
                className="absolute inset-0 opacity-5"
                style={{
                  background: `linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)`
                }}
              />
              
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={statusClasses.iconContainer}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-heading-subsection">{agent.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        {agent.status === 'active' && (
                          <div className="status-completed">
                            <CheckCircle className="h-4 w-4" />
                            <span>Active</span>
                          </div>
                        )}
                        {agent.status === 'learning' && (
                          <div className="status-automated">
                            <Brain className="h-4 w-4" />
                            <span>Learning</span>
                          </div>
                        )}
                        {agent.status === 'idle' && (
                          <Badge variant="outline" className="text-xs font-medium text-muted-foreground border-muted-foreground">
                            Idle
                          </Badge>
                        )}
                        {agent.status === 'error' && (
                          <div className="status-high-priority">
                            <AlertTriangle className="h-4 w-4" />
                            <span>Error</span>
                          </div>
                        )}
                        <span className="text-caption">
                          {agent.lastUpdate}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 instant-feedback">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Enhanced Confidence Score */}
                <div className="space-y-2">
                  <div className="flex justify-between text-label">
                    <span>AI Confidence</span>
                    <span 
                      className="font-weight-semibold"
                      style={{ 
                        color: confidenceLevel === 'high' ? 'var(--confidence-high)' : 
                               confidenceLevel === 'medium' ? 'var(--confidence-medium)' : 
                               'var(--confidence-low)'
                      }}
                    >
                      {agent.confidence}%
                    </span>
                  </div>
                  
                  <div className="confidence-bar-sophisticated h-3">
                    <div 
                      className="confidence-fill-sophisticated"
                      style={{ 
                        width: `${agent.confidence}%`,
                        background: `linear-gradient(90deg, 
                          ${confidenceLevel === 'high' ? 'var(--confidence-high)' : 
                            confidenceLevel === 'medium' ? 'var(--confidence-medium)' : 
                            'var(--confidence-low)'} 0%, 
                          var(--primary) 100%)`
                      }}
                    />
                  </div>
                </div>

                {/* Key Metrics - Enhanced Styling */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-subtle-neutral p-3 text-center">
                    <div className="metric-primary">
                      {agent.tasksCompleted.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Tasks Completed</div>
                  </div>
                  
                  <div className="bg-subtle-neutral p-3 text-center">
                    <div 
                      className={`${agent.accuracy >= 98 ? 'metric-success' : 
                                    agent.accuracy >= 95 ? 'metric-warning' : 
                                    'metric-insight'}`}
                    >
                      {agent.accuracy}%
                    </div>
                    <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                  </div>
                </div>

                {/* Pattern Recognition Badge */}
                <div className="flex items-center justify-between">
                  {agent.pattern === 'rlhf' && (
                    <Badge className="text-xs" style={{ 
                      background: 'var(--pattern-rlhf-subtle)',
                      color: 'var(--pattern-rlhf)',
                      border: '1px solid var(--pattern-rlhf)'
                    }}>
                      RLHF LEARNING
                    </Badge>
                  )}
                  {agent.pattern === 'optimization' && (
                    <Badge className="text-xs" style={{ 
                      background: 'var(--pattern-optimization-subtle)',
                      color: 'var(--pattern-optimization)',
                      border: '1px solid var(--pattern-optimization)'
                    }}>
                      OPTIMIZATION
                    </Badge>
                  )}
                  {agent.pattern === 'edge-case' && (
                    <Badge className="text-xs" style={{ 
                      background: 'var(--pattern-edge-case-subtle)',
                      color: 'var(--pattern-edge-case)',
                      border: '1px solid var(--pattern-edge-case)'
                    }}>
                      EDGE CASE
                    </Badge>
                  )}
                  {agent.pattern === 'drift' && (
                    <Badge className="text-xs" style={{ 
                      background: 'var(--pattern-drift-subtle)',
                      color: 'var(--pattern-drift)',
                      border: '1px solid var(--pattern-drift)'
                    }}>
                      DRIFT DETECT
                    </Badge>
                  )}
                  
                  {agent.status === 'active' && (
                    <div className="flex items-center gap-1">
                      <div className="realtime-activity-dot" />
                      <span className="text-xs text-muted-foreground">Live</span>
                    </div>
                  )}
                </div>

                {/* Enhanced Agent Controls */}
                <div className="flex items-center gap-2 pt-2">
                  {agent.status === 'active' ? (
                    <Button size="sm" variant="outline" className="flex items-center gap-2 instant-feedback">
                      <Pause className="w-3 h-3" />
                      Pause
                    </Button>
                  ) : (
                    <Button 
                      size="sm" 
                      className="flex items-center gap-2 button-primary-sophisticated"
                    >
                      <Play className="w-3 h-3" />
                      Activate
                    </Button>
                  )}
                  
                  <Button size="sm" variant="ghost" className="flex items-center gap-2 instant-feedback">
                    <Activity className="w-3 h-3" />
                    View Reasoning
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* System Overview - Enhanced Glass Card */}
      <Card className="glass-morphism-enhanced mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-subsection">
            <div className="icon-container icon-container-sm" style={{ background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
              <Database className="w-5 h-5" />
            </div>
            Meta-Agentic Intelligence Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-subtle-neutral p-4 text-center hover-sophisticated">
              <div className="metric-large" style={{ color: 'var(--primary)' }}>
                8
              </div>
              <div className="text-sm text-muted-foreground font-medium">Total AI Agents</div>
              <div className="text-xs text-muted-foreground mt-1">4 Agent Types</div>
            </div>
            
            <div className="bg-subtle-success p-4 text-center hover-sophisticated">
              <div className="metric-success">
                98.2%
              </div>
              <div className="text-sm text-muted-foreground font-medium">Avg Accuracy</div>
              <div className="text-xs text-muted-foreground mt-1">Enterprise Standard</div>
            </div>
            
            <div className="bg-subtle-info p-4 text-center hover-sophisticated">
              <div className="metric-insight">
                2.4M
              </div>
              <div className="text-sm text-muted-foreground font-medium">Knowledge Nodes</div>
              <div className="text-xs text-muted-foreground mt-1">Real-time Learning</div>
            </div>
            
            <div className="bg-subtle-warning p-4 text-center hover-sophisticated">
              <div className="metric-warning">
                94.3%
              </div>
              <div className="text-sm text-muted-foreground font-medium">Meta-Intelligence</div>
              <div className="text-xs text-muted-foreground mt-1">Agents Creating Agents</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}