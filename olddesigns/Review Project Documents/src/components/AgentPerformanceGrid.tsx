import { Brain, Activity, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';

interface AgentMetrics {
  id: string;
  name: string;
  type: 'cv' | 'nlp' | 'multimodal' | 'specialist';
  accuracy: number;
  decisionsToday: number;
  avgConfidence: number;
  status: 'active' | 'warning' | 'error' | 'maintenance';
  trend: {
    accuracy: number;
    isPositive: boolean;
  };
  lastDecision: string;
  specialization: string;
  processingTime: number; // ms
  alertsCount: number;
}

interface AgentPerformanceGridProps {
  agents: AgentMetrics[];
  onAgentClick?: (agent: AgentMetrics) => void;
  onConfigureAgent?: (agentId: string) => void;
}

const agentTypeConfig = {
  cv: {
    icon: Brain,
    color: 'text-modality-image',
    bgColor: 'bg-modality-image',
    label: 'Computer Vision'
  },
  nlp: {
    icon: Activity,
    color: 'text-modality-text',
    bgColor: 'bg-modality-text',
    label: 'Natural Language'
  },
  multimodal: {
    icon: Zap,
    color: 'text-insight',
    bgColor: 'bg-insight',
    label: 'Multi-Modal'
  },
  specialist: {
    icon: CheckCircle,
    color: 'text-primary',
    bgColor: 'bg-primary',
    label: 'Specialist'
  }
};

const statusConfig = {
  active: {
    color: 'text-confidence-high',
    bgColor: 'bg-confidence-high-subtle',
    borderColor: 'border-confidence-high',
    label: 'Active',
    icon: CheckCircle
  },
  warning: {
    color: 'text-confidence-medium',
    bgColor: 'bg-confidence-medium-subtle',
    borderColor: 'border-confidence-medium',
    label: 'Warning',
    icon: AlertTriangle
  },
  error: {
    color: 'text-confidence-low',
    bgColor: 'bg-confidence-low-subtle',
    borderColor: 'border-confidence-low',
    label: 'Error',
    icon: AlertTriangle
  },
  maintenance: {
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
    borderColor: 'border-muted',
    label: 'Maintenance',
    icon: Clock
  }
};

export function AgentPerformanceGrid({ agents, onAgentClick, onConfigureAgent }: AgentPerformanceGridProps) {
  const renderSparkline = (agent: AgentMetrics) => {
    // Mock sparkline data - in real app this would come from historical data
    const points = [92, 94, 91, 95, 93, agent.accuracy];
    const width = 60;
    const height = 20;
    const max = Math.max(...points);
    const min = Math.min(...points);
    
    const path = points
      .map((value, index) => {
        const x = (index / (points.length - 1)) * width;
        const y = height - ((value - min) / (max - min)) * height;
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');

    return (
      <svg width={width} height={height} className="text-confidence-high">
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="drop-shadow-sm"
        />
      </svg>
    );
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 95) return 'text-confidence-high';
    if (accuracy >= 85) return 'text-confidence-medium';
    return 'text-confidence-low';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 stagger-children">
      {agents.map((agent) => {
        const typeConfig = agentTypeConfig[agent.type];
        const statusConf = statusConfig[agent.status];
        const TypeIcon = typeConfig.icon;
        const StatusIcon = statusConf.icon;

        return (
          <div
            key={agent.id}
            className={`p-6 hover-lift cursor-pointer transition-all duration-300 ${
              agent.status === 'active' ? 'glass-accent-active' : 
              agent.status === 'warning' ? 'glass-accent-warning pulse-warning' : 
              agent.status === 'error' ? 'glass-accent-error pulse-critical' : 
              'glass-accent-maintenance'
            }`}
            onClick={() => onAgentClick?.(agent)}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${typeConfig.bgColor} text-white flex items-center justify-center shadow-sm`}>
                  <TypeIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-base text-foreground">{agent.name}</h3>
                  <p className="text-sm text-muted-foreground">{agent.specialization} v2.1</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {agent.status === 'active' && (
                  <div className="status-automated">
                    <StatusIcon className="h-4 w-4" />
                    <span>Automated</span>
                  </div>
                )}
                {agent.status === 'warning' && (
                  <div className="status-high-priority">
                    <StatusIcon className="h-4 w-4" />
                    <span>Warning</span>
                  </div>
                )}
                {agent.status === 'error' && (
                  <div className="status-high-priority">
                    <StatusIcon className="h-4 w-4" />
                    <span>High Priority</span>
                  </div>
                )}
                {agent.alertsCount > 0 && (
                  <Badge variant="destructive" className="text-xs px-2 py-1">
                    {agent.alertsCount}
                  </Badge>
                )}
              </div>
            </div>

            {/* Accuracy Gauge */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground font-medium">Accuracy</span>
                <div className="flex flex-col items-end">
                  <div className="metric-success mb-1">
                    {agent.accuracy}%
                  </div>
                  <div className="text-sm text-muted-foreground">Confidence</div>
                </div>
              </div>
              <Progress value={agent.accuracy} className="h-3" />
            </div>

            {/* Sparkline */}
            <div className="mb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Trend</span>
                {renderSparkline(agent)}
              </div>
            </div>

            {/* Stats Section */}
            <div className="bg-subtle-neutral p-4 mb-4">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="decisions-highlight">{agent.decisionsToday.toLocaleString()}</span>
                <span className="text-sm font-medium text-muted-foreground">decisions today</span>
                <span className="decisions-status">- improving</span>
              </div>
              <div className="text-sm text-muted-foreground">
                {agent.specialization} specialized processing with {agent.processingTime}ms avg response
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-xl font-bold text-insight">{agent.avgConfidence}%</div>
                <div className="text-sm text-muted-foreground">Confidence</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-foreground">{agent.processingTime}ms</div>
                <div className="text-sm text-muted-foreground">Avg Time</div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-confidence-high rounded-full"></div>
                <span>{agent.lastDecision}</span>
              </div>
              
              <div className="text-right text-sm">
                <div className="text-insight font-medium">
                  {agent.type === 'cv' ? 'IMAGE' : 
                   agent.type === 'nlp' ? 'TEXT' : 
                   agent.type === 'multimodal' ? 'MULTI' : 'SPEC'} • {agent.processingTime}ms
                </div>
              </div>
              
              <Button
                size="sm"
                variant="ghost"
                className="text-sm h-8 px-3 hover-sophisticated"
                onClick={(e) => {
                  e.stopPropagation();
                  onConfigureAgent?.(agent.id);
                }}
              >
                View Reasoning
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}