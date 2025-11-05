import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Activity,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  Settings,
  BarChart3,
  Wifi,
  Database,
  Globe,
  RefreshCw,
  Bell,
  Play,
  Pause,
  FileDown,
  Sliders
} from 'lucide-react';

interface LiveIssue {
  id: string;
  type: 'timeout' | 'validation' | 'connection' | 'performance' | 'error';
  source: string;
  count: number;
  lastOccurred: Date;
  trend: 'increasing' | 'decreasing' | 'stable';
  severity: 'critical' | 'warning' | 'info';
  description: string;
}

interface TrendingIssue {
  id: string;
  title: string;
  trend: 'up' | 'down';
  changePercent: number;
  description: string;
  category: string;
}

interface RealTimeIssueMonitorProps {
  onConfigureAlerts?: () => void;
  onViewTrends?: () => void;
  onViewDetails?: (issueId: string) => void;
}

export function RealTimeIssueMonitor({
  onConfigureAlerts,
  onViewTrends,
  onViewDetails
}: RealTimeIssueMonitorProps) {
  const [timeRange, setTimeRange] = useState<'1h' | '6h' | '24h'>('1h');
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // New state for comprehensive handlers
  const [monitoringPaused, setMonitoringPaused] = useState(false);
  const [alertSettingsOpen, setAlertSettingsOpen] = useState(false);
  const [trendsModalOpen, setTrendsModalOpen] = useState(false);
  const [monitoringSettingsOpen, setMonitoringSettingsOpen] = useState(false);
  const [exportingLogs, setExportingLogs] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  const [liveIssues, setLiveIssues] = useState<LiveIssue[]>([
    {
      id: 'timeout-endpoint-a',
      type: 'timeout',
      source: 'endpoint A (/api/v1/analyze)',
      count: 3,
      lastOccurred: new Date(Date.now() - 5 * 60 * 1000),
      trend: 'increasing',
      severity: 'critical',
      description: 'Analysis requests timing out after 30 seconds'
    },
    {
      id: 'validation-form-b',
      type: 'validation',
      source: 'form B (model selection)',
      count: 12,
      lastOccurred: new Date(Date.now() - 2 * 60 * 1000),
      trend: 'stable',
      severity: 'warning',
      description: 'Invalid model parameters causing form rejections'
    },
    {
      id: 'websocket-disconnect',
      type: 'connection',
      source: 'WebSocket (real-time updates)',
      count: 1,
      lastOccurred: new Date(Date.now() - 15 * 60 * 1000),
      trend: 'decreasing',
      severity: 'info',
      description: 'Temporary connection drop during server restart'
    },
    {
      id: 'slow-dashboard',
      type: 'performance',
      source: 'dashboard load times',
      count: 8,
      lastOccurred: new Date(Date.now() - 1 * 60 * 1000),
      trend: 'increasing',
      severity: 'warning',
      description: 'Dashboard components loading slowly (>3s)'
    },
    {
      id: 'memory-usage',
      type: 'performance',
      source: 'memory allocation',
      count: 5,
      lastOccurred: new Date(Date.now() - 8 * 60 * 1000),
      trend: 'stable',
      severity: 'info',
      description: 'Memory usage spikes during large file analysis'
    }
  ]);

  const trendingIssues: TrendingIssue[] = [
    {
      id: 'response-time-degradation',
      title: 'Response time degradation',
      trend: 'up',
      changePercent: 23,
      description: 'API response times increased across all endpoints',
      category: 'performance'
    },
    {
      id: 'connection-stability',
      title: 'Connection stability improved',
      trend: 'down',
      changePercent: 15,
      description: 'WebSocket reconnection issues reduced',
      category: 'reliability'
    },
    {
      id: 'error-rate-spike',
      title: 'Error rate increase',
      trend: 'up',
      changePercent: 8,
      description: 'Validation errors up in model selection flow',
      category: 'validation'
    }
  ];

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setLastUpdate(new Date());
      
      // Randomly update issue counts
      setLiveIssues(prev => prev.map(issue => ({
        ...issue,
        count: Math.max(0, issue.count + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0)),
        lastOccurred: Math.random() > 0.9 ? new Date() : issue.lastOccurred
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'timeout': return <Clock className="h-4 w-4" />;
      case 'validation': return <AlertTriangle className="h-4 w-4" />;
      case 'connection': return <Wifi className="h-4 w-4" />;
      case 'performance': return <BarChart3 className="h-4 w-4" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-destructive';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
      case 'up':
        return <TrendingUp className="h-4 w-4 text-destructive" />;
      case 'decreasing':
      case 'down':
        return <TrendingDown className="h-4 w-4 text-success" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-muted-foreground" />;
    }
  };

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const totalIssues = liveIssues.reduce((sum, issue) => sum + issue.count, 0);
  const criticalIssues = liveIssues.filter(issue => issue.severity === 'critical');
  const activeTypes = new Set(liveIssues.map(issue => issue.type)).size;

  // Enhanced button handlers
  const pauseMonitoring = () => {
    const newState = !monitoringPaused;
    setMonitoringPaused(newState);
    setIsLive(!newState);
    
    if (newState) {
      setLiveMessage('Monitoring paused - real-time updates stopped');
    } else {
      setLiveMessage('Monitoring resumed - real-time updates active');
    }
  };

  const openAlertSettings = () => {
    setAlertSettingsOpen(true);
    setLiveMessage('Opening alert configuration settings');
  };

  const openTrendsModal = () => {
    setTrendsModalOpen(true);
    setLiveMessage('Opening detailed trend analysis');
    onViewTrends?.();
  };

  const exportMonitoringLogs = async () => {
    setExportingLogs(true);
    setLiveMessage('Exporting monitoring logs...');
    
    try {
      // Mock API call to prepare log export
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const logData = {
        timeRange: timeRange,
        liveIssues: liveIssues,
        trendingIssues: trendingIssues,
        exportTimestamp: new Date().toISOString(),
        metadata: {
          totalIssues: liveIssues.reduce((sum, issue) => sum + issue.count, 0),
          criticalIssues: liveIssues.filter(issue => issue.severity === 'critical').length,
          monitoringDuration: timeRange
        }
      };
      
      // Convert to CSV format for better analysis
      const csvContent = [
        'Timestamp,Issue Type,Source,Count,Severity,Trend,Description',
        ...liveIssues.map(issue => 
          `${issue.lastOccurred.toISOString()},${issue.type},${issue.source},${issue.count},${issue.severity},${issue.trend},"${issue.description}"`
        )
      ].join('\n');
      
      const dataBlob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `monitoring-logs-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setLiveMessage('Monitoring logs exported successfully');
    } catch (error) {
      console.error('Log export failed:', error);
      setLiveMessage('Failed to export logs - please try again');
    } finally {
      setExportingLogs(false);
    }
  };

  const openMonitoringSettings = () => {
    setMonitoringSettingsOpen(true);
    setLiveMessage('Opening monitoring configuration settings');
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Live Issue Tracking</CardTitle>
            {isLive && !monitoringPaused && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-xs text-success">Live</span>
              </div>
            )}
            {monitoringPaused && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-warning rounded-full" />
                <span className="text-xs text-warning">Paused</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <select 
              className="text-sm border rounded-md px-2 py-1"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
            >
              <option value="1h">Last 1 hour</option>
              <option value="6h">Last 6 hours</option>
              <option value="24h">Last 24 hours</option>
            </select>
            <Button
              variant="ghost"
              size="sm"
              onClick={pauseMonitoring}
              className={`gap-2 ${monitoringPaused ? 'text-warning' : 'text-success'}`}
            >
              {monitoringPaused ? (
                <Play className="h-4 w-4" />
              ) : (
                <Pause className="h-4 w-4" />
              )}
              {monitoringPaused ? 'Resume' : 'Pause'}
            </Button>
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-destructive">{totalIssues}</div>
            <div className="text-xs text-muted-foreground">Total Issues</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-warning">{criticalIssues.length}</div>
            <div className="text-xs text-muted-foreground">Critical</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-primary">{activeTypes}</div>
            <div className="text-xs text-muted-foreground">Issue Types</div>
          </div>
        </div>

        {/* Live Issues */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">
            Last {timeRange}:
          </h4>
          <div className="space-y-2">
            {liveIssues.map((issue) => (
              <div
                key={issue.id}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => onViewDetails?.(issue.id)}
              >
                <div className="flex items-center gap-3">
                  <div className={getSeverityColor(issue.severity)}>
                    {getIssueIcon(issue.type)}
                  </div>
                  <div>
                    <div className="text-sm text-foreground">
                      {issue.count} {issue.type} error{issue.count !== 1 ? 's' : ''} ({issue.source})
                    </div>
                    <div className="text-xs text-muted-foreground">{issue.description}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-muted-foreground">{formatTimeAgo(issue.lastOccurred)}</span>
                  {getTrendIcon(issue.trend)}
                  <Badge 
                    variant={issue.severity === 'critical' ? 'destructive' : 'secondary'}
                    className="text-xs"
                  >
                    {issue.severity}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Issues */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">
            Trending Issues:
          </h4>
          <div className="space-y-2">
            {trendingIssues.map((trend) => (
              <div
                key={trend.id}
                className="flex items-center justify-between p-3 rounded-lg border"
              >
                <div className="flex items-center gap-3">
                  {getTrendIcon(trend.trend)}
                  <div>
                    <div className="text-sm text-foreground">{trend.title}</div>
                    <div className="text-xs text-muted-foreground">{trend.description}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {trend.category}
                  </Badge>
                  <div className={`text-sm font-medium ${
                    trend.trend === 'up' ? 'text-destructive' : 'text-success'
                  }`}>
                    {trend.trend === 'up' ? '+' : '-'}{trend.changePercent}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Issue Distribution */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">
            Issue Distribution:
          </h4>
          <div className="space-y-2">
            {Object.entries(liveIssues.reduce((acc, issue) => {
              acc[issue.type] = (acc[issue.type] || 0) + issue.count;
              return acc;
            }, {} as Record<string, number>)).map(([type, count]) => {
              const percentage = (count / totalIssues) * 100;
              return (
                <div key={type} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      {getIssueIcon(type)}
                      <span className="capitalize">{type}</span>
                    </div>
                    <span>{count} ({Math.round(percentage)}%)</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={openAlertSettings}
            className="gap-2"
            size="sm"
          >
            <Bell className="h-4 w-4" />
            Alert Settings
          </Button>
          <Button
            variant="outline"
            onClick={openTrendsModal}
            className="gap-2"
            size="sm"
          >
            <BarChart3 className="h-4 w-4" />
            View Trends
          </Button>
          <Button
            variant="outline"
            onClick={exportMonitoringLogs}
            disabled={exportingLogs}
            className="gap-2"
            size="sm"
          >
            <FileDown className={`h-4 w-4 ${exportingLogs ? 'animate-pulse' : ''}`} />
            {exportingLogs ? 'Exporting...' : 'Export Logs'}
          </Button>
          <Button
            variant="outline"
            onClick={openMonitoringSettings}
            className="gap-2"
            size="sm"
          >
            <Sliders className="h-4 w-4" />
            Settings
          </Button>
          <Button
            variant="ghost"
            onClick={() => window.location.reload()}
            className="gap-2"
            size="sm"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}