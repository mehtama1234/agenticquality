import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Shield,
  Eye,
  Target,
  BarChart3,
  Calendar,
  Wrench
} from 'lucide-react';

interface QualityIssue {
  id: string;
  category: 'reliability' | 'performance' | 'ux' | 'accessibility';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  fixTime: string;
  autoFixable: boolean;
  priority: number;
}

interface SystemHealth {
  overallScore: number;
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
  performance: {
    score: number;
    slowEndpoints: number;
    avgResponseTime: number;
  };
  uxIssues: {
    total: number;
    critical: number;
    fixable: number;
  };
}

interface QualityTrend {
  metric: string;
  current: number;
  previous: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  target: number;
}

interface QualityMetricsOverviewProps {
  systemHealth: SystemHealth;
  qualityIssues: QualityIssue[];
  onFixIssue: (issueId: string) => void;
}

export function QualityMetricsOverview({
  systemHealth,
  qualityIssues,
  onFixIssue
}: QualityMetricsOverviewProps) {
  const qualityTrends: QualityTrend[] = [
    {
      metric: 'System Health',
      current: systemHealth.overallScore,
      previous: 89,
      unit: '%',
      trend: 'up',
      target: 95
    },
    {
      metric: 'Response Time',
      current: systemHealth.performance.avgResponseTime,
      previous: 1.4,
      unit: 's',
      trend: 'down',
      target: 1.0
    },
    {
      metric: 'Error Rate',
      current: 2.1,
      previous: 3.2,
      unit: '%',
      trend: 'down',
      target: 1.0
    },
    {
      metric: 'User Satisfaction',
      current: 4.3,
      previous: 4.1,
      unit: '/5',
      trend: 'up',
      target: 4.5
    }
  ];

  const issuesByCategory = qualityIssues.reduce((acc, issue) => {
    if (!acc[issue.category]) {
      acc[issue.category] = { total: 0, critical: 0, fixable: 0 };
    }
    acc[issue.category].total++;
    if (issue.severity === 'critical') acc[issue.category].critical++;
    if (issue.autoFixable) acc[issue.category].fixable++;
    return acc;
  }, {} as Record<string, { total: number; critical: number; fixable: number }>);

  const criticalIssues = qualityIssues.filter(issue => issue.severity === 'critical');
  const highPriorityIssues = qualityIssues.filter(issue => issue.priority >= 90);
  const autoFixableIssues = qualityIssues.filter(issue => issue.autoFixable);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-success" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-destructive" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-muted-foreground" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'reliability':
        return <Shield className="h-4 w-4" />;
      case 'performance':
        return <Zap className="h-4 w-4" />;
      case 'ux':
      case 'accessibility':
        return <Eye className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'reliability':
        return 'text-destructive';
      case 'performance':
        return 'text-warning';
      case 'ux':
      case 'accessibility':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Quality Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Quality Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {qualityTrends.map((trend) => (
              <div
                key={trend.metric}
                className="p-4 rounded-lg border bg-card"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">{trend.metric}</h4>
                  {getTrendIcon(trend.trend)}
                </div>
                <div className="space-y-2">
                  <div className="text-lg text-foreground">
                    {trend.current}{trend.unit}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-muted-foreground">
                      Was: {trend.previous}{trend.unit}
                    </span>
                    <span className="text-muted-foreground">
                      Target: {trend.target}{trend.unit}
                    </span>
                  </div>
                  <Progress 
                    value={trend.unit === '%' ? trend.current : (trend.current / trend.target) * 100} 
                    className="h-2" 
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Issues by Category */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Issues by Category
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(issuesByCategory).map(([category, stats]) => (
              <div
                key={category}
                className="p-4 rounded-lg border bg-card"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={getCategoryColor(category)}>
                    {getCategoryIcon(category)}
                  </div>
                  <h4 className="text-sm font-medium text-foreground capitalize">
                    {category === 'ux' ? 'User Experience' : category}
                  </h4>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Issues</span>
                    <span className="text-foreground">{stats.total}</span>
                  </div>
                  {stats.critical > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Critical</span>
                      <Badge variant="destructive" className="text-xs">
                        {stats.critical}
                      </Badge>
                    </div>
                  )}
                  {stats.fixable > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Auto-Fix</span>
                      <Badge variant="secondary" className="text-xs">
                        {stats.fixable}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Priority Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Critical Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            {criticalIssues.length > 0 ? (
              <div className="space-y-3">
                {criticalIssues.slice(0, 3).map((issue) => (
                  <div
                    key={issue.id}
                    className="p-3 rounded-lg border border-destructive/20 bg-destructive/5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          {issue.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {issue.description}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => onFixIssue(issue.id)}
                        className="gap-2 ml-3"
                      >
                        <Wrench className="h-3 w-3" />
                        Fix
                      </Button>
                    </div>
                  </div>
                ))}
                {criticalIssues.length > 3 && (
                  <div className="text-center">
                    <Button variant="outline" size="sm">
                      View All {criticalIssues.length} Critical Issues
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <CheckCircle className="h-8 w-8 mx-auto text-success mb-2" />
                <p className="text-sm text-muted-foreground">
                  No critical issues found
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-success" />
              Quick Wins
            </CardTitle>
          </CardHeader>
          <CardContent>
            {autoFixableIssues.length > 0 ? (
              <div className="space-y-3">
                {autoFixableIssues.slice(0, 3).map((issue) => (
                  <div
                    key={issue.id}
                    className="p-3 rounded-lg border border-success/20 bg-success/5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          {issue.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          Auto-fix in {issue.fixTime}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => onFixIssue(issue.id)}
                        className="gap-2 ml-3"
                      >
                        <Zap className="h-3 w-3" />
                        Auto-Fix
                      </Button>
                    </div>
                  </div>
                ))}
                {autoFixableIssues.length > 3 && (
                  <div className="text-center">
                    <Button variant="outline" size="sm">
                      Auto-Fix All {autoFixableIssues.length} Issues
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <Activity className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  No auto-fixable issues available
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* System Health Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Quality Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  System health improved to {systemHealth.overallScore}%
                </div>
                <div className="text-xs text-muted-foreground">2 hours ago</div>
              </div>
              <Badge variant="secondary" className="text-xs">+3%</Badge>
            </div>
            
            <div className="flex items-center gap-4 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-warning" />
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  {systemHealth.performance.slowEndpoints} endpoints running slowly
                </div>
                <div className="text-xs text-muted-foreground">6 hours ago</div>
              </div>
              <Badge variant="outline" className="text-xs">Performance</Badge>
            </div>
            
            <div className="flex items-center gap-4 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  Accessibility audit completed
                </div>
                <div className="text-xs text-muted-foreground">1 day ago</div>
              </div>
              <Badge variant="outline" className="text-xs">UX</Badge>
            </div>
            
            <div className="flex items-center gap-4 p-3 rounded-lg border">
              <div className="w-2 h-2 rounded-full bg-success" />
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  All WebSocket connections stable
                </div>
                <div className="text-xs text-muted-foreground">2 days ago</div>
              </div>
              <Badge variant="outline" className="text-xs">Reliability</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Improvement Recommendations */}
      <Card className="bg-muted/20">
        <CardContent className="p-6">
          <h3 className="text-base font-medium text-foreground mb-4">
            Recommended Next Steps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-destructive text-white text-xs flex items-center justify-center">
                  1
                </div>
                <span className="text-sm text-foreground">
                  Fix {criticalIssues.length} critical accessibility issues
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-warning text-white text-xs flex items-center justify-center">
                  2
                </div>
                <span className="text-sm text-foreground">
                  Optimize {systemHealth.performance.slowEndpoints} slow endpoints
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                  3
                </div>
                <span className="text-sm text-foreground">
                  Add loading states to remaining components
                </span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-success text-white text-xs flex items-center justify-center">
                  4
                </div>
                <span className="text-sm text-foreground">
                  Enable auto-caching for API responses
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-accent text-white text-xs flex items-center justify-center">
                  5
                </div>
                <span className="text-sm text-foreground">
                  Implement error recovery patterns
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-muted text-white text-xs flex items-center justify-center">
                  6
                </div>
                <span className="text-sm text-foreground">
                  Add mobile-specific optimizations
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}