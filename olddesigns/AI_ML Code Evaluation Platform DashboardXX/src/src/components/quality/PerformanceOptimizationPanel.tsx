import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Zap,
  Clock,
  Cpu,
  HardDrive,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Target,
  Gauge,
  Database,
  Wrench,
  Settings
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
  performance: {
    score: number;
    slowEndpoints: number;
    avgResponseTime: number;
  };
}

interface PerformanceMetric {
  name: string;
  current: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  status: 'good' | 'warning' | 'critical';
}

interface ResourceUsage {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
}

interface PerformanceOptimizationPanelProps {
  issues: QualityIssue[];
  systemHealth: SystemHealth;
  onFixIssue: (issueId: string) => void;
}

export function PerformanceOptimizationPanel({
  issues,
  systemHealth,
  onFixIssue
}: PerformanceOptimizationPanelProps) {
  const [performanceMetrics] = useState<PerformanceMetric[]>([
    {
      name: 'Response Time',
      current: 1.2,
      target: 1.0,
      unit: 's',
      trend: 'up',
      status: 'warning'
    },
    {
      name: 'Throughput',
      current: 450,
      target: 500,
      unit: 'req/min',
      trend: 'stable',
      status: 'warning'
    },
    {
      name: 'Cache Hit Rate',
      current: 82,
      target: 90,
      unit: '%',
      trend: 'down',
      status: 'warning'
    },
    {
      name: 'Database Query Time',
      current: 350,
      target: 200,
      unit: 'ms',
      trend: 'up',
      status: 'critical'
    },
    {
      name: 'Bundle Size',
      current: 2.4,
      target: 2.0,
      unit: 'MB',
      trend: 'stable',
      status: 'warning'
    },
    {
      name: 'First Paint',
      current: 1.8,
      target: 1.5,
      unit: 's',
      trend: 'down',
      status: 'good'
    }
  ]);

  const [resourceUsage] = useState<ResourceUsage>({
    cpu: 65,
    memory: 78,
    disk: 45,
    network: 32
  });

  const [slowEndpoints] = useState([
    {
      endpoint: '/api/v1/analyze',
      avgTime: 4200,
      p95Time: 8500,
      optimization: 'Add caching layer',
      impact: 'High'
    },
    {
      endpoint: '/api/v1/patterns/detect',
      avgTime: 3800,
      p95Time: 7200,
      optimization: 'Optimize algorithm',
      impact: 'Medium'
    },
    {
      endpoint: '/api/v1/models/compare',
      avgTime: 2100,
      p95Time: 4200,
      optimization: 'Database indexing',
      impact: 'Low'
    }
  ]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-destructive" />;
      case 'down':
        return <TrendingDown className="h-3 w-3 text-success" />;
      default:
        return <div className="w-3 h-3 rounded-full bg-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'critical':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getResourceColor = (usage: number) => {
    if (usage >= 80) return 'bg-destructive';
    if (usage >= 60) return 'bg-warning';
    return 'bg-success';
  };

  const criticalIssues = issues.filter(issue => issue.severity === 'critical').length;
  const optimizations = issues.filter(issue => issue.autoFixable).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg text-foreground">Performance Optimization</h2>
          <p className="text-sm text-muted-foreground">
            Monitor response times, resource usage, and optimize system performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          {criticalIssues > 0 && (
            <Badge variant="destructive" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              {criticalIssues} Critical
            </Badge>
          )}
          {optimizations > 0 && (
            <Badge variant="secondary" className="gap-1">
              <Zap className="h-3 w-3" />
              {optimizations} Auto-Fix
            </Badge>
          )}
        </div>
      </div>

      {/* Performance Score */}
      <Card className="border-2 border-warning/20 bg-warning/5">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-full bg-warning text-warning-foreground">
                <Gauge className="h-8 w-8" />
              </div>
              <div>
                <div className="text-2xl text-warning">
                  {systemHealth.performance.score}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Performance Score
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Target</div>
              <div className="text-lg text-foreground">90%</div>
            </div>
          </div>
          <Progress value={systemHealth.performance.score} className="h-3 mt-4" />
        </CardContent>
      </Card>

      {/* Resource Usage */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">CPU Usage</span>
            </div>
            <div className="text-lg text-foreground mb-2">{resourceUsage.cpu}%</div>
            <Progress 
              value={resourceUsage.cpu} 
              className={`h-2 ${getResourceColor(resourceUsage.cpu)}`}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <HardDrive className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Memory</span>
            </div>
            <div className="text-lg text-foreground mb-2">{resourceUsage.memory}%</div>
            <Progress 
              value={resourceUsage.memory} 
              className={`h-2 ${getResourceColor(resourceUsage.memory)}`}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Database className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Disk I/O</span>
            </div>
            <div className="text-lg text-foreground mb-2">{resourceUsage.disk}%</div>
            <Progress 
              value={resourceUsage.disk} 
              className={`h-2 ${getResourceColor(resourceUsage.disk)}`}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Network</span>
            </div>
            <div className="text-lg text-foreground mb-2">{resourceUsage.network}%</div>
            <Progress 
              value={resourceUsage.network} 
              className={`h-2 ${getResourceColor(resourceUsage.network)}`}
            />
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {performanceMetrics.map((metric) => (
              <div
                key={metric.name}
                className="p-4 rounded-lg border bg-card"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">{metric.name}</h4>
                  {getTrendIcon(metric.trend)}
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className={`text-lg ${getStatusColor(metric.status)}`}>
                    {metric.current}{metric.unit}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Target: {metric.target}{metric.unit}
                  </span>
                </div>
                <Progress 
                  value={metric.unit === '%' ? metric.current : (metric.current / metric.target) * 100} 
                  className="h-2" 
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Slow Endpoints */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Slow Endpoints
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {slowEndpoints.map((endpoint) => (
              <div
                key={endpoint.endpoint}
                className="p-4 rounded-lg border bg-warning/5 border-warning/20"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-1">
                      {endpoint.endpoint}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2">
                      Optimization: {endpoint.optimization}
                    </p>
                  </div>
                  <Badge 
                    variant={endpoint.impact === 'High' ? 'destructive' : 
                            endpoint.impact === 'Medium' ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {endpoint.impact} Impact
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Average</div>
                    <div className="text-foreground">{endpoint.avgTime}ms</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">95th Percentile</div>
                    <div className="text-foreground">{endpoint.p95Time}ms</div>
                  </div>
                  <div className="text-right">
                    <Button size="sm" className="gap-2">
                      <Zap className="h-3 w-3" />
                      Optimize
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Performance Issues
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
                          Optimize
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
              <h3 className="text-lg text-foreground mb-2">Performance Optimized</h3>
              <p className="text-sm text-muted-foreground">
                No performance issues detected. All systems running within optimal parameters.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Optimization Recommendations */}
      <Card className="bg-muted/20">
        <CardContent className="p-6">
          <h3 className="text-base font-medium text-foreground mb-4">Quick Optimizations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="gap-2 justify-start">
              <Database className="h-4 w-4" />
              Enable Query Caching
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Zap className="h-4 w-4" />
              Compress Responses
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Settings className="h-4 w-4" />
              Optimize Bundle Size
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <TrendingUp className="h-4 w-4" />
              Add CDN Caching
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}