import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Target,
  Calendar,
  Settings,
  LineChart,
  PieChart,
  Activity,
  Clock,
  Users,
  Zap
} from 'lucide-react';

interface MetricData {
  name: string;
  current: number;
  previous: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
}

interface ChartDataPoint {
  date: string;
  value: number;
  comparison?: number;
}

interface QualityMetricsVisualizationProps {
  onExportReport?: () => void;
  onSetGoals?: () => void;
  onConfigureMetrics?: () => void;
}

export function QualityMetricsVisualization({
  onExportReport,
  onSetGoals,
  onConfigureMetrics
}: QualityMetricsVisualizationProps) {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');
  const [compareWith, setCompareWith] = useState<'previous' | 'target' | 'none'>('previous');

  const metrics: MetricData[] = [
    {
      name: 'Error Rate',
      current: 2.1,
      previous: 3.2,
      target: 1.5,
      unit: '%',
      trend: 'down',
      changePercent: -34
    },
    {
      name: 'Response Time',
      current: 1.2,
      previous: 1.4,
      target: 1.0,
      unit: 's',
      trend: 'down',
      changePercent: -14
    },
    {
      name: 'User Satisfaction',
      current: 4.3,
      previous: 4.1,
      target: 4.5,
      unit: '/5',
      trend: 'up',
      changePercent: +5
    },
    {
      name: 'System Uptime',
      current: 99.7,
      previous: 99.2,
      target: 99.9,
      unit: '%',
      trend: 'up',
      changePercent: +0.5
    },
    {
      name: 'Performance Score',
      current: 85,
      previous: 78,
      target: 90,
      unit: '/100',
      trend: 'up',
      changePercent: +9
    },
    {
      name: 'Security Issues',
      current: 3,
      previous: 8,
      target: 0,
      unit: '',
      trend: 'down',
      changePercent: -63
    }
  ];

  // Mock chart data
  const generateChartData = (metric: string): ChartDataPoint[] => {
    const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 90;
    return Array.from({ length: days }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (days - 1 - i));
      return {
        date: date.toISOString().split('T')[0],
        value: Math.random() * 100 + 50,
        comparison: compareWith === 'previous' ? Math.random() * 100 + 45 : undefined
      };
    });
  };

  const getTrendIcon = (trend: string, changePercent: number) => {
    if (trend === 'up') {
      return <TrendingUp className={`h-4 w-4 ${changePercent > 0 ? 'text-success' : 'text-destructive'}`} />;
    } else if (trend === 'down') {
      return <TrendingDown className={`h-4 w-4 ${changePercent < 0 ? 'text-success' : 'text-destructive'}`} />;
    } else {
      return <div className="w-4 h-4 rounded-full bg-muted-foreground" />;
    }
  };

  const getTrendColor = (trend: string, changePercent: number, metricName: string) => {
    // For some metrics, "up" is good (satisfaction, uptime), for others "down" is good (errors, response time)
    const upIsGood = ['User Satisfaction', 'System Uptime', 'Performance Score'].includes(metricName);
    const downIsGood = ['Error Rate', 'Response Time', 'Security Issues'].includes(metricName);
    
    if (upIsGood && trend === 'up' && changePercent > 0) return 'text-success';
    if (downIsGood && trend === 'down' && changePercent < 0) return 'text-success';
    if (upIsGood && trend === 'down' && changePercent < 0) return 'text-destructive';
    if (downIsGood && trend === 'up' && changePercent > 0) return 'text-destructive';
    
    return 'text-muted-foreground';
  };

  const getProgressValue = (current: number, target: number, max: number = 100) => {
    return Math.min((current / max) * 100, 100);
  };

  const weekComparison = {
    errorsReduced: 15,
    speedImproved: 23,
    satisfactionUp: 8
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Quality Trends</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <select 
              className="text-sm border rounded-md px-2 py-1"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as any)}
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <select 
              className="text-sm border rounded-md px-2 py-1"
              value={compareWith}
              onChange={(e) => setCompareWith(e.target.value as any)}
            >
              <option value="previous">vs Previous Period</option>
              <option value="target">vs Target</option>
              <option value="none">No Comparison</option>
            </select>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((metric) => (
            <div
              key={metric.name}
              className="p-4 rounded-lg border bg-card"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-foreground">{metric.name}</h4>
                {getTrendIcon(metric.trend, metric.changePercent)}
              </div>
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-medium text-foreground">
                    {metric.current}{metric.unit}
                  </span>
                  <span className={`text-xs ${getTrendColor(metric.trend, metric.changePercent, metric.name)}`}>
                    {metric.changePercent > 0 ? '+' : ''}{metric.changePercent}%
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Previous: {metric.previous}{metric.unit} | Target: {metric.target}{metric.unit}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Visualizations */}
        <Tabs defaultValue="trends" className="space-y-4">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="trends" className="gap-2">
              <LineChart className="h-4 w-4" />
              Trends
            </TabsTrigger>
            <TabsTrigger value="comparison" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Comparison
            </TabsTrigger>
            <TabsTrigger value="distribution" className="gap-2">
              <PieChart className="h-4 w-4" />
              Distribution
            </TabsTrigger>
            <TabsTrigger value="goals" className="gap-2">
              <Target className="h-4 w-4" />
              Goals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-4">
            {/* Mock Line Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-foreground">Error Rate Trend</h4>
                <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-xs text-muted-foreground">📈 Line chart showing error rate decline</div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-foreground">Response Time Trend</h4>
                <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-xs text-muted-foreground">📈 Line chart showing response time improvement</div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-foreground">User Satisfaction Trend</h4>
                <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-xs text-muted-foreground">📈 Line chart showing satisfaction increase</div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-foreground">Performance Score Trend</h4>
                <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-xs text-muted-foreground">📈 Line chart showing performance gains</div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-4">
            <div className="space-y-4">
              <h4 className="text-base font-medium text-foreground">This Week vs Last Week</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border bg-success/5 border-success/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown className="h-4 w-4 text-success" />
                    <span className="text-sm font-medium text-success">Errors: -{weekComparison.errorsReduced}%</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Significant reduction in error rates across all endpoints
                  </div>
                </div>
                
                <div className="p-4 rounded-lg border bg-success/5 border-success/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <span className="text-sm font-medium text-success">Speed: +{weekComparison.speedImproved}%</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Notable improvement in average response times
                  </div>
                </div>
                
                <div className="p-4 rounded-lg border bg-success/5 border-success/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <span className="text-sm font-medium text-success">Satisfaction: +{weekComparison.satisfactionUp}%</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Higher user satisfaction scores reported
                  </div>
                </div>
              </div>

              {/* Comparison Chart */}
              <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                <div className="text-sm text-muted-foreground">📊 Bar chart comparing metrics week over week</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="distribution" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-base font-medium text-foreground">Issue Types Distribution</h4>
                <div className="h-48 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-sm text-muted-foreground">🥧 Pie chart showing issue type breakdown</div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-base font-medium text-foreground">Performance by Category</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>Reliability</span>
                      <span>92%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-success w-[92%]" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>Performance</span>
                      <span>85%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-warning w-[85%]" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>User Experience</span>
                      <span>78%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[78%]" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>Security</span>
                      <span>96%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-success w-[96%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="goals" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-medium text-foreground">Quality Goals Progress</h4>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onSetGoals}
                  className="gap-2"
                >
                  <Target className="h-4 w-4" />
                  Set Goals
                </Button>
              </div>

              <div className="space-y-4">
                {metrics.map((metric) => {
                  const progress = (metric.current / metric.target) * 100;
                  const isOnTrack = progress >= 90;
                  
                  return (
                    <div key={metric.name} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">{metric.name}</span>
                        <Badge 
                          variant={isOnTrack ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {isOnTrack ? 'On Track' : 'Needs Attention'}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress: {metric.current}{metric.unit} / {metric.target}{metric.unit}</span>
                          <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${isOnTrack ? 'bg-success' : 'bg-warning'}`}
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={onExportReport}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Export Report
            </Button>
            <Button
              variant="outline"
              onClick={onConfigureMetrics}
              className="gap-2"
            >
              <Settings className="h-4 w-4" />
              Configure
            </Button>
          </div>
          <div className="text-xs text-muted-foreground">
            Data refreshed every 15 minutes
          </div>
        </div>
      </CardContent>
    </Card>
  );
}