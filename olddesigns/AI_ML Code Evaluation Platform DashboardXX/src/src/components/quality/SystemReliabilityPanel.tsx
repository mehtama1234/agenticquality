import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Server,
  Wifi,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Activity,
  Database,
  Globe,
  RefreshCw,
  TrendingUp,
  Wrench
} from 'lucide-react';

interface QualityIssue {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  fixTime: string;
  autoFixable: boolean;
  priority: number;
}

interface SystemHealth {
  endpoints: {
    total: number;
    working: number;
    failing: number;
    slow: number;
  };
  websockets: {
    total: number;
    connected: number;
    disconnected: number;
  };
}

interface EndpointStatus {
  endpoint: string;
  status: 'healthy' | 'slow' | 'failing' | 'timeout';
  responseTime: number;
  successRate: number;
  lastError?: string;
  errorCount: number;
}

interface SystemReliabilityPanelProps {
  issues: QualityIssue[];
  systemHealth: SystemHealth;
  onFixIssue: (issueId: string) => void;
}

export function SystemReliabilityPanel({
  issues,
  systemHealth,
  onFixIssue
}: SystemReliabilityPanelProps) {
  const [endpointStatuses] = useState<EndpointStatus[]>([
    {
      endpoint: '/api/v1/analyze',
      status: 'slow',
      responseTime: 4200,
      successRate: 85,
      errorCount: 12,
      lastError: 'Request timeout (15% rate)'
    },
    {
      endpoint: '/api/v1/models/compare',
      status: 'healthy',
      responseTime: 1200,
      successRate: 99,
      errorCount: 1
    },
    {
      endpoint: '/api/v1/costs/breakdown',
      status: 'healthy',
      responseTime: 800,
      successRate: 100,
      errorCount: 0
    },
    {
      endpoint: '/api/v1/patterns/detect',
      status: 'slow',
      responseTime: 3800,
      successRate: 92,
      errorCount: 8,
      lastError: 'Memory allocation timeout'
    },
    {
      endpoint: '/api/v1/benchmarks/run',
      status: 'healthy',
      responseTime: 2100,
      successRate: 98,
      errorCount: 2
    },
    {
      endpoint: '/ws/realtime-updates',
      status: 'healthy',
      responseTime: 150,
      successRate: 97,
      errorCount: 3
    }
  ]);

  const [websocketConnections] = useState([
    { id: 'analysis-progress', status: 'connected', latency: 45, reconnects: 0 },
    { id: 'live-metrics', status: 'connected', latency: 32, reconnects: 1 },
    { id: 'notifications', status: 'connected', latency: 28, reconnects: 0 }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'connected':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'slow':
        return <Clock className="h-4 w-4 text-warning" />;
      case 'failing':
      case 'timeout':
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'connected':
        return 'border-success/20 bg-success/5';
      case 'slow':
        return 'border-warning/20 bg-warning/5';
      case 'failing':
      case 'timeout':
        return 'border-destructive/20 bg-destructive/5';
      default:
        return 'border-border';
    }
  };

  const criticalIssues = issues.filter(issue => issue.severity === 'critical').length;
  const highIssues = issues.filter(issue => issue.severity === 'high').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg text-foreground">System Reliability</h2>
          <p className="text-sm text-muted-foreground">
            Monitor endpoint stability, WebSocket health, and data validation
          </p>
        </div>
        <div className="flex items-center gap-2">
          {criticalIssues > 0 && (
            <Badge variant="destructive" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              {criticalIssues} Critical
            </Badge>
          )}
          {highIssues > 0 && (
            <Badge variant="secondary" className="gap-1">
              <Clock className="h-3 w-3" />
              {highIssues} High Priority
            </Badge>
          )}
        </div>
      </div>

      {/* Reliability Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Server className="h-5 w-5" />
              Endpoint Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Working</span>
                <span className="text-sm text-success">
                  {systemHealth.endpoints.working}/{systemHealth.endpoints.total}
                </span>
              </div>
              <Progress 
                value={(systemHealth.endpoints.working / systemHealth.endpoints.total) * 100} 
                className="h-2" 
              />
              <div className="text-xs text-muted-foreground">
                {systemHealth.endpoints.slow} endpoints running slow
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Wifi className="h-5 w-5" />
              WebSocket Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Connected</span>
                <span className="text-sm text-success">
                  {systemHealth.websockets.connected}/{systemHealth.websockets.total}
                </span>
              </div>
              <Progress 
                value={(systemHealth.websockets.connected / systemHealth.websockets.total) * 100} 
                className="h-2" 
              />
              <div className="text-xs text-muted-foreground">
                Average latency: 35ms
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="h-5 w-5" />
              Data Validation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Success Rate</span>
                <span className="text-sm text-success">98.5%</span>
              </div>
              <Progress value={98.5} className="h-2" />
              <div className="text-xs text-muted-foreground">
                12 validation errors today
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Endpoint Status Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Endpoint Status Monitor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {endpointStatuses.map((endpoint) => (
              <div
                key={endpoint.endpoint}
                className={`p-4 rounded-lg border ${getStatusColor(endpoint.status)}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(endpoint.status)}
                    <div>
                      <h4 className="text-sm font-medium text-foreground">
                        {endpoint.endpoint}
                      </h4>
                      {endpoint.lastError && (
                        <p className="text-xs text-destructive mt-1">
                          {endpoint.lastError}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <div className="text-foreground">{endpoint.responseTime}ms</div>
                      <div className="text-xs text-muted-foreground">Response Time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-foreground">{endpoint.successRate}%</div>
                      <div className="text-xs text-muted-foreground">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-foreground">{endpoint.errorCount}</div>
                      <div className="text-xs text-muted-foreground">Errors (24h)</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* WebSocket Connections */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Real-time Connections
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {websocketConnections.map((connection) => (
              <div
                key={connection.id}
                className="p-4 rounded-lg border border-success/20 bg-success/5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <h4 className="text-sm font-medium text-foreground capitalize">
                    {connection.id.replace('-', ' ')}
                  </h4>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Latency</span>
                    <span className="text-foreground">{connection.latency}ms</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Reconnects</span>
                    <span className="text-foreground">{connection.reconnects}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reliability Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Reliability Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          {issues.length > 0 ? (
            <div className="space-y-4">
              {issues.map((issue) => (
                <div
                  key={issue.id}
                  className="p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        issue.severity === 'critical' ? 'bg-destructive' :
                        issue.severity === 'high' ? 'bg-warning' :
                        'bg-primary'
                      }`} />
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          {issue.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mb-2">
                          {issue.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          <strong>Impact:</strong> {issue.impact}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">Fix Time</div>
                        <div className="text-sm text-foreground">{issue.fixTime}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={issue.severity === 'critical' ? 'destructive' : 'secondary'}
                          className="text-xs"
                        >
                          {issue.severity}
                        </Badge>
                        {issue.autoFixable && (
                          <Badge variant="outline" className="text-xs">
                            Auto-Fix
                          </Badge>
                        )}
                        <Button
                          size="sm"
                          onClick={() => onFixIssue(issue.id)}
                          className="gap-2"
                        >
                          <Wrench className="h-3 w-3" />
                          Fix Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 mx-auto text-success mb-4" />
              <h3 className="text-lg text-foreground mb-2">All Systems Healthy</h3>
              <p className="text-sm text-muted-foreground">
                No reliability issues detected. All endpoints and connections are working properly.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-muted/20">
        <CardContent className="p-6">
          <h3 className="text-base font-medium text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="gap-2 justify-start">
              <RefreshCw className="h-4 w-4" />
              Restart Services
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Database className="h-4 w-4" />
              Clear Cache
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <TrendingUp className="h-4 w-4" />
              View Logs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}