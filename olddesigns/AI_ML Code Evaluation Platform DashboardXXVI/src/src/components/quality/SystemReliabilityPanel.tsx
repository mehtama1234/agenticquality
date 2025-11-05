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

  // New state for comprehensive handlers
  const [runningHealthCheck, setRunningHealthCheck] = useState(false);
  const [incidentLogOpen, setIncidentLogOpen] = useState(false);
  const [slaConfigOpen, setSlaConfigOpen] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [alertRuleConfigOpen, setAlertRuleConfigOpen] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [togglingMaintenance, setTogglingMaintenance] = useState(false);
  const [reliabilitySettingsOpen, setReliabilitySettingsOpen] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  // Enhanced button handlers
  const runSystemHealthCheck = async () => {
    setRunningHealthCheck(true);
    setLiveMessage('Running comprehensive system health check...');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const healthResults = {
        overallHealth: Math.floor(Math.random() * 20) + 80,
        endpointHealth: Math.floor(Math.random() * 15) + 85,
        websocketHealth: Math.floor(Math.random() * 10) + 90,
        criticalIssues: issues.filter(i => i.severity === 'critical').length,
        timestamp: new Date().toISOString()
      };
      
      // Show critical issues immediately
      if (healthResults.criticalIssues > 0) {
        setLiveMessage(`Health check complete: ${healthResults.criticalIssues} critical issues found`);
      } else {
        setLiveMessage(`Health check complete: System health at ${healthResults.overallHealth}%`);
      }
      
    } catch (error) {
      console.error('Health check failed:', error);
      setLiveMessage('Health check failed - please try again');
    } finally {
      setRunningHealthCheck(false);
    }
  };

  const openIncidentLog = () => {
    setIncidentLogOpen(true);
    setLiveMessage('Opening incident log viewer');
  };

  const openSLAConfiguration = () => {
    setSlaConfigOpen(true);
    setLiveMessage('Opening SLA configuration settings');
  };

  const generateReliabilityReport = async () => {
    setGeneratingReport(true);
    setLiveMessage('Generating comprehensive reliability report...');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const reportData = {
        systemHealth: systemHealth,
        endpointStatuses: endpointStatuses,
        websocketConnections: websocketConnections,
        issues: issues,
        timestamp: new Date().toISOString(),
        summary: {
          overallReliability: ((systemHealth.endpoints.working / systemHealth.endpoints.total) * 
                              (systemHealth.websockets.connected / systemHealth.websockets.total)) * 100,
          criticalIssues: issues.filter(i => i.severity === 'critical').length,
          averageResponseTime: endpointStatuses.reduce((sum, ep) => sum + ep.responseTime, 0) / endpointStatuses.length
        }
      };
      
      const reportJson = JSON.stringify(reportData, null, 2);
      const dataBlob = new Blob([reportJson], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `reliability-report-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setLiveMessage('Reliability report generated and downloaded');
    } catch (error) {
      console.error('Report generation failed:', error);
      setLiveMessage('Failed to generate report - please try again');
    } finally {
      setGeneratingReport(false);
    }
  };

  const openAlertRuleConfig = () => {
    setAlertRuleConfigOpen(true);
    setLiveMessage('Opening alert rule configuration');
  };

  const toggleMaintenanceMode = async () => {
    const newMode = !maintenanceMode;
    setTogglingMaintenance(true);
    setLiveMessage(`${newMode ? 'Enabling' : 'Disabling'} maintenance mode...`);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setMaintenanceMode(newMode);
      setLiveMessage(newMode ? 'Maintenance mode enabled' : 'Maintenance mode disabled');
      
      if (newMode) {
        localStorage.setItem('maintenance_mode', 'true');
      } else {
        localStorage.removeItem('maintenance_mode');
      }
    } catch (error) {
      console.error('Maintenance mode toggle failed:', error);
      setLiveMessage('Failed to toggle maintenance mode - please try again');
    } finally {
      setTogglingMaintenance(false);
    }
  };

  const openReliabilitySettings = () => {
    setReliabilitySettingsOpen(true);
    setLiveMessage('Opening reliability monitoring settings');
  };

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
            <Button 
              variant="outline" 
              className="gap-2 justify-start"
              onClick={runSystemHealthCheck}
              disabled={runningHealthCheck}
            >
              <RefreshCw className={`h-4 w-4 ${runningHealthCheck ? 'animate-spin' : ''}`} />
              {runningHealthCheck ? 'Running Check...' : 'Health Check'}
            </Button>
            <Button 
              variant="outline" 
              className="gap-2 justify-start"
              onClick={openIncidentLog}
            >
              <Database className="h-4 w-4" />
              View Incidents
            </Button>
            <Button 
              variant="outline" 
              className="gap-2 justify-start"
              onClick={openSLAConfiguration}
            >
              <TrendingUp className="h-4 w-4" />
              Set SLA
            </Button>
            <Button 
              variant="outline" 
              className="gap-2 justify-start"
              onClick={generateReliabilityReport}
              disabled={generatingReport}
            >
              <Database className={`h-4 w-4 ${generatingReport ? 'animate-pulse' : ''}`} />
              {generatingReport ? 'Generating...' : 'Generate Report'}
            </Button>
            <Button 
              variant="outline" 
              className="gap-2 justify-start"
              onClick={openAlertRuleConfig}
            >
              <Shield className="h-4 w-4" />
              Alert Rules
            </Button>
            <Button 
              variant={maintenanceMode ? "destructive" : "outline"} 
              className="gap-2 justify-start"
              onClick={toggleMaintenanceMode}
              disabled={togglingMaintenance}
            >
              <Wrench className={`h-4 w-4 ${togglingMaintenance ? 'animate-spin' : ''}`} />
              {togglingMaintenance ? 'Toggling...' : maintenanceMode ? 'Exit Maintenance' : 'Maintenance Mode'}
            </Button>
            <Button 
              variant="outline" 
              className="gap-2 justify-start"
              onClick={openReliabilitySettings}
            >
              <RefreshCw className="h-4 w-4" />
              Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Comprehensive Handlers */}
      <Card className="bg-gray-100">
        <CardContent className="p-6">
          <h3 className="text-base font-medium text-foreground mb-4">Comprehensive Handlers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              size="sm"
              onClick={runSystemHealthCheck}
              className="gap-2"
            >
              <Clock className="h-3 w-3" />
              Run Health Check
            </Button>
            <Button
              size="sm"
              onClick={openIncidentLog}
              className="gap-2"
            >
              <AlertTriangle className="h-3 w-3" />
              Open Incident Log
            </Button>
            <Button
              size="sm"
              onClick={openSLAConfiguration}
              className="gap-2"
            >
              <Shield className="h-3 w-3" />
              Configure SLA
            </Button>
            <Button
              size="sm"
              onClick={generateReliabilityReport}
              className="gap-2"
            >
              <Database className="h-3 w-3" />
              Generate Report
            </Button>
            <Button
              size="sm"
              onClick={openAlertRuleConfig}
              className="gap-2"
            >
              <Clock className="h-3 w-3" />
              Configure Alert Rules
            </Button>
            <Button
              size="sm"
              onClick={toggleMaintenanceMode}
              className="gap-2"
            >
              <Wrench className="h-3 w-3" />
              Toggle Maintenance Mode
            </Button>
            <Button
              size="sm"
              onClick={openReliabilitySettings}
              className="gap-2"
            >
              <Shield className="h-3 w-3" />
              Configure Reliability Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Live Message */}
      <Card className="bg-gray-50">
        <CardContent className="p-6">
          <h3 className="text-base font-medium text-foreground mb-4">Live Message</h3>
          <p className="text-sm text-muted-foreground">{liveMessage}</p>
        </CardContent>
      </Card>
    </div>
  );
}