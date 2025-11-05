import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Settings, 
  Clock, 
  FileText, 
  RotateCcw, 
  Activity, 
  Zap,
  Terminal,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Wifi,
  WifiOff,
  HardDrive
} from 'lucide-react';

interface AgentStatusDetails {
  id: string;
  name: string;
  status: 'active' | 'warning' | 'error' | 'maintenance';
  statusMessage: string;
  lastSuccessfulAction: {
    timestamp: string;
    action: string;
    duration: number; // ms
  };
  errorDetails?: {
    code: string;
    message: string;
    stackTrace?: string;
    affectedSystems: string[];
    severity: 'low' | 'medium' | 'high' | 'critical';
  };
  systemHealth: {
    cpuUsage: number;
    memoryUsage: number;
    connectionStatus: 'connected' | 'disconnected' | 'unstable';
    responseTime: number;
  };
  recentLogs: {
    timestamp: string;
    level: 'info' | 'warning' | 'error';
    message: string;
  }[];
}

interface AgentStatusCardProps {
  agent: AgentStatusDetails;
  onViewLogs?: (agentId: string) => void;
  onRestart?: (agentId: string) => void;
  onViewMetrics?: (agentId: string) => void;
  compact?: boolean;
}

export function AgentStatusCard({ 
  agent, 
  onViewLogs, 
  onRestart, 
  onViewMetrics,
  compact = false 
}: AgentStatusCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const getStatusConfig = () => {
    switch (agent.status) {
      case 'active':
        return {
          icon: CheckCircle,
          iconClass: 'text-confidence-high',
          cardClass: 'glass-accent-active',
          bgClass: 'bg-confidence-high-subtle',
          borderClass: 'border-confidence-high',
          statusText: 'Operational',
          description: 'All systems functioning normally'
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          iconClass: 'text-confidence-medium',
          cardClass: 'glass-accent-warning',
          bgClass: 'bg-confidence-medium-subtle',
          borderClass: 'border-confidence-medium',
          statusText: 'Performance Issues',
          description: 'Some degradation detected, monitoring closely'
        };
      case 'error':
        return {
          icon: XCircle,
          iconClass: 'text-confidence-low',
          cardClass: 'glass-accent-error pulse-critical',
          bgClass: 'bg-confidence-low-subtle',
          borderClass: 'border-confidence-low',
          statusText: 'System Failure',
          description: 'Critical errors requiring immediate attention'
        };
      case 'maintenance':
        return {
          icon: Settings,
          iconClass: 'text-muted-foreground',
          cardClass: 'glass-accent-maintenance',
          bgClass: 'bg-muted',
          borderClass: 'border-muted',
          statusText: 'Scheduled Maintenance',
          description: 'System updates in progress'
        };
    }
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'critical':
        return { color: 'text-confidence-low', bg: 'bg-confidence-low-subtle' };
      case 'high':
        return { color: 'text-warning', bg: 'bg-warning-subtle' };
      case 'medium':
        return { color: 'text-confidence-medium', bg: 'bg-confidence-medium-subtle' };
      default:
        return { color: 'text-info', bg: 'bg-info-subtle' };
    }
  };

  const getLogLevelConfig = (level: string) => {
    switch (level) {
      case 'error':
        return { color: 'text-confidence-low', icon: XCircle };
      case 'warning':
        return { color: 'text-confidence-medium', icon: AlertTriangle };
      default:
        return { color: 'text-muted-foreground', icon: Activity };
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getHealthStatus = (value: number, type: 'cpu' | 'memory') => {
    if (value > 90) return 'text-confidence-low';
    if (value > 70) return 'text-confidence-medium';
    return 'text-confidence-high';
  };

  if (compact) {
    return (
      <div className={`p-4 ${statusConfig.cardClass} hover-sophisticated cursor-pointer`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`icon-container icon-container-sm ${statusConfig.iconClass}`}>
              <StatusIcon className="w-4 h-4" />
            </div>
            <div>
              <div className="font-medium">{agent.name}</div>
              <div className="text-sm text-muted-foreground">{statusConfig.statusText}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" onClick={() => onViewLogs?.(agent.id)}>
              <FileText className="w-4 h-4" />
            </Button>
            {agent.status === 'error' && (
              <Button size="sm" variant="ghost" onClick={() => onRestart?.(agent.id)}>
                <RotateCcw className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className={`${statusConfig.cardClass} hover-sophisticated transition-all duration-300`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`icon-container icon-container-lg ${statusConfig.iconClass}`}>
              <StatusIcon className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-heading-subsection">{agent.name}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <div className={`status-badge-sophisticated ${statusConfig.bgClass} ${statusConfig.borderClass}`}>
                  {statusConfig.statusText}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  {agent.systemHealth.connectionStatus === 'connected' ? (
                    <Wifi className="w-4 h-4 text-confidence-high" />
                  ) : (
                    <WifiOff className="w-4 h-4 text-confidence-low" />
                  )}
                  <span>{agent.systemHealth.responseTime}ms</span>
                </div>
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center gap-2"
          >
            {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            Details
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Status Message */}
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">Status Description</div>
          <div className="font-medium">{agent.statusMessage}</div>
          <div className="text-sm text-muted-foreground">{statusConfig.description}</div>
        </div>

        {/* Last Successful Action */}
        <div className="bg-subtle-neutral p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Clock className="w-4 h-4 text-confidence-high" />
            Last Successful Action
          </div>
          <div className="space-y-1">
            <div className="text-sm">{agent.lastSuccessfulAction.action}</div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>{formatTimestamp(agent.lastSuccessfulAction.timestamp)}</span>
              <span>Duration: {agent.lastSuccessfulAction.duration}ms</span>
            </div>
          </div>
        </div>

        {/* Error Details (if error status) */}
        {agent.status === 'error' && agent.errorDetails && (
          <div className="bg-confidence-low-subtle p-4 border border-confidence-low rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-confidence-low" />
                <span className="font-medium text-confidence-low">Error Details</span>
              </div>
              <Badge className={getSeverityConfig(agent.errorDetails.severity).bg}>
                {agent.errorDetails.severity.toUpperCase()}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div>
                <div className="text-xs text-muted-foreground">Error Code</div>
                <div className="font-mono text-sm">{agent.errorDetails.code}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Message</div>
                <div className="text-sm">{agent.errorDetails.message}</div>
              </div>
              {agent.errorDetails.affectedSystems.length > 0 && (
                <div>
                  <div className="text-xs text-muted-foreground">Affected Systems</div>
                  <div className="flex gap-1 mt-1">
                    {agent.errorDetails.affectedSystems.map((system) => (
                      <Badge key={system} variant="outline" className="text-xs">
                        {system}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* System Health */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-subtle-neutral">
            <div className={`metric-small ${getHealthStatus(agent.systemHealth.cpuUsage, 'cpu')}`}>
              {agent.systemHealth.cpuUsage}%
            </div>
            <div className="text-xs text-muted-foreground">CPU Usage</div>
          </div>
          <div className="text-center p-3 bg-subtle-neutral">
            <div className={`metric-small ${getHealthStatus(agent.systemHealth.memoryUsage, 'memory')}`}>
              {agent.systemHealth.memoryUsage}%
            </div>
            <div className="text-xs text-muted-foreground">Memory</div>
          </div>
          <div className="text-center p-3 bg-subtle-neutral">
            <div className="metric-small text-primary">
              {agent.systemHealth.responseTime}ms
            </div>
            <div className="text-xs text-muted-foreground">Response</div>
          </div>
        </div>

        {/* Expanded Details */}
        {showDetails && (
          <>
            <Separator />
            
            {/* Recent Logs */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span className="font-medium">Recent Logs</span>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto enhanced-scroll">
                {agent.recentLogs.map((log, index) => {
                  const logConfig = getLogLevelConfig(log.level);
                  const LogIcon = logConfig.icon;
                  
                  return (
                    <div key={index} className="flex items-start gap-3 text-sm p-2 bg-subtle-neutral rounded">
                      <LogIcon className={`w-4 h-4 mt-0.5 ${logConfig.color}`} />
                      <div className="flex-1 min-w-0">
                        <div className="font-mono text-xs text-muted-foreground">
                          {formatTimestamp(log.timestamp)}
                        </div>
                        <div className="break-words">{log.message}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stack Trace (if available) */}
            {agent.errorDetails?.stackTrace && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-confidence-low" />
                  <span className="font-medium text-confidence-low">Stack Trace</span>
                </div>
                <div className="bg-muted p-3 rounded-lg max-h-32 overflow-y-auto enhanced-scroll">
                  <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap">
                    {agent.errorDetails.stackTrace}
                  </pre>
                </div>
              </div>
            )}
          </>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onViewLogs?.(agent.id)}
            className="flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            View Logs
          </Button>
          
          {(agent.status === 'error' || agent.status === 'warning') && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onRestart?.(agent.id)}
              className="flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Restart
            </Button>
          )}
          
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onViewMetrics?.(agent.id)}
            className="flex items-center gap-2"
          >
            <Activity className="w-4 h-4" />
            Metrics
          </Button>
          
          <Button
            size="sm"
            variant="ghost"
            className="flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Dashboard
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}