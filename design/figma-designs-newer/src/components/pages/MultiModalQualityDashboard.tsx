import { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Target,
  Zap,
  Image,
  FileText,
  Volume2,
  Video,
  Network,
  Brain,
  Shield,
  Award,
  Activity,
  Filter,
  Download,
  RefreshCw,
  Settings,
  Eye
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';

interface QualityMetrics {
  overallScore: number;
  interAnnotatorAgreement: number;
  completenessRate: number;
  rlhfReward: number;
  consistencyScore: number;
  responseLatency: number;
}

interface ModalityMetrics {
  type: 'text' | 'image' | 'audio' | 'video';
  qualityScore: number;
  taskCount: number;
  avgProcessingTime: number;
  errorRate: number;
  commonIssues: Array<{
    type: string;
    count: number;
    severity: 'low' | 'medium' | 'high';
  }>;
}

interface QualityTrend {
  timestamp: Date;
  overall: number;
  iaa: number;
  completeness: number;
  rlhf: number;
}

interface MultiModalQualityDashboardProps {
  projectId: string;
  timeRange: string;
}

export const MultiModalQualityDashboard: React.FC<MultiModalQualityDashboardProps> = ({ 
  projectId, 
  timeRange: initialTimeRange 
}) => {
  const [timeRange, setTimeRange] = useState(initialTimeRange);
  const [qualityMetrics, setQualityMetrics] = useState<QualityMetrics | null>(null);
  const [modalityBreakdown, setModalityBreakdown] = useState<ModalityMetrics[]>([]);
  const [trends, setTrends] = useState<QualityTrend[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<string>('overall');
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  useEffect(() => {
    const mockMetrics: QualityMetrics = {
      overallScore: 0.87,
      interAnnotatorAgreement: 0.82,
      completenessRate: 0.94,
      rlhfReward: 0.79,
      consistencyScore: 0.91,
      responseLatency: 1247
    };

    const mockModalityBreakdown: ModalityMetrics[] = [
      {
        type: 'text',
        qualityScore: 0.89,
        taskCount: 1245,
        avgProcessingTime: 850,
        errorRate: 0.05,
        commonIssues: [
          { type: 'Inconsistent labeling', count: 23, severity: 'medium' },
          { type: 'Missing annotations', count: 12, severity: 'low' }
        ]
      },
      {
        type: 'image',
        qualityScore: 0.85,
        taskCount: 892,
        avgProcessingTime: 1420,
        errorRate: 0.08,
        commonIssues: [
          { type: 'Bounding box accuracy', count: 34, severity: 'high' },
          { type: 'Class confusion', count: 18, severity: 'medium' }
        ]
      },
      {
        type: 'audio',
        qualityScore: 0.78,
        taskCount: 456,
        avgProcessingTime: 2100,
        errorRate: 0.12,
        commonIssues: [
          { type: 'Transcription errors', count: 45, severity: 'high' },
          { type: 'Emotional labeling', count: 28, severity: 'medium' }
        ]
      },
      {
        type: 'video',
        qualityScore: 0.82,
        taskCount: 234,
        avgProcessingTime: 3200,
        errorRate: 0.09,
        commonIssues: [
          { type: 'Temporal alignment', count: 15, severity: 'high' },
          { type: 'Action recognition', count: 22, severity: 'medium' }
        ]
      }
    ];

    const mockTrends: QualityTrend[] = Array.from({ length: 24 }, (_, i) => ({
      timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000),
      overall: 0.85 + Math.random() * 0.1,
      iaa: 0.80 + Math.random() * 0.08,
      completeness: 0.90 + Math.random() * 0.08,
      rlhf: 0.75 + Math.random() * 0.10
    }));

    setQualityMetrics(mockMetrics);
    setModalityBreakdown(mockModalityBreakdown);
    setTrends(mockTrends);
  }, [projectId, timeRange]);

  const getTrendDirection = (trends: QualityTrend[], metric: string): 'up' | 'down' | 'stable' => {
    if (trends.length < 2) return 'stable';
    
    const latest = trends[trends.length - 1];
    const previous = trends[trends.length - 2];
    
    const currentValue = (latest as any)[metric];
    const previousValue = (previous as any)[metric];
    
    if (currentValue > previousValue * 1.02) return 'up';
    if (currentValue < previousValue * 0.98) return 'down';
    return 'stable';
  };

  const getMetricColor = (value: number, threshold: number, inverted = false) => {
    const isGood = inverted ? value < threshold : value >= threshold;
    return isGood 
      ? 'bg-green-500/10 text-green-700 dark:text-green-300'
      : value >= threshold * 0.8 
        ? 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300'
        : 'bg-red-500/10 text-red-700 dark:text-red-300';
  };

  const getModalityIcon = (type: string) => {
    switch (type) {
      case 'text': return FileText;
      case 'image': return Image;
      case 'audio': return Volume2;
      case 'video': return Video;
      default: return FileText;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500/10 text-red-700 dark:text-red-300';
      case 'medium': return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'low': return 'bg-blue-500/10 text-blue-700 dark:text-blue-300';
      default: return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  if (!qualityMetrics) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading quality metrics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3">
              <BarChart3 className="h-6 w-6" />
              Multi-Modal Quality Dashboard
            </h1>
            <p className="text-muted-foreground">
              Monitor and analyze quality across all annotation modalities
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">Last Hour</SelectItem>
                <SelectItem value="6h">Last 6 Hours</SelectItem>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
          <div className="border-b border-border bg-card/30 backdrop-blur-sm">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="modalities">By Modality</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
              <TabsTrigger value="knowledge-graph">Knowledge Graph</TabsTrigger>
              <TabsTrigger value="interventions">Interventions</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <TabsContent value="overview" className="mt-0 space-y-6 p-6">
                {/* Quality Overview Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Overall Quality</p>
                          <p className="text-3xl font-bold">{(qualityMetrics.overallScore * 100).toFixed(1)}%</p>
                        </div>
                        <div className={`p-2 rounded-full ${getMetricColor(qualityMetrics.overallScore, 0.8)}`}>
                          <Target className="h-6 w-6" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {getTrendDirection(trends, 'overall') === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : getTrendDirection(trends, 'overall') === 'down' ? (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        ) : (
                          <Activity className="h-4 w-4 text-gray-500" />
                        )}
                        <span className="text-sm text-muted-foreground">vs last period</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Inter-Annotator Agreement</p>
                          <p className="text-3xl font-bold">{(qualityMetrics.interAnnotatorAgreement * 100).toFixed(1)}%</p>
                        </div>
                        <div className={`p-2 rounded-full ${getMetricColor(qualityMetrics.interAnnotatorAgreement, 0.7)}`}>
                          <Users className="h-6 w-6" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {getTrendDirection(trends, 'iaa') === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : getTrendDirection(trends, 'iaa') === 'down' ? (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        ) : (
                          <Activity className="h-4 w-4 text-gray-500" />
                        )}
                        <span className="text-sm text-muted-foreground">Agreement level</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Completeness Rate</p>
                          <p className="text-3xl font-bold">{(qualityMetrics.completenessRate * 100).toFixed(1)}%</p>
                        </div>
                        <div className={`p-2 rounded-full ${getMetricColor(qualityMetrics.completenessRate, 0.95)}`}>
                          <CheckCircle className="h-6 w-6" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {getTrendDirection(trends, 'completeness') === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : getTrendDirection(trends, 'completeness') === 'down' ? (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        ) : (
                          <Activity className="h-4 w-4 text-gray-500" />
                        )}
                        <span className="text-sm text-muted-foreground">Task completion</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">RLHF Reward</p>
                          <p className="text-3xl font-bold">{(qualityMetrics.rlhfReward * 100).toFixed(1)}%</p>
                        </div>
                        <div className={`p-2 rounded-full ${getMetricColor(qualityMetrics.rlhfReward, 0.75)}`}>
                          <Award className="h-6 w-6" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {getTrendDirection(trends, 'rlhf') === 'up' ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : getTrendDirection(trends, 'rlhf') === 'down' ? (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        ) : (
                          <Activity className="h-4 w-4 text-gray-500" />
                        )}
                        <span className="text-sm text-muted-foreground">Human feedback</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Additional Metrics */}
                <div className="grid lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        Performance Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Avg Response Time</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{qualityMetrics.responseLatency}ms</Badge>
                          <Clock className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Consistency Score</span>
                        <div className="flex items-center gap-2">
                          <Badge className={getMetricColor(qualityMetrics.consistencyScore, 0.85)}>
                            {(qualityMetrics.consistencyScore * 100).toFixed(1)}%
                          </Badge>
                          <Shield className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Total Tasks</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">
                            {modalityBreakdown.reduce((sum, m) => sum + m.taskCount, 0).toLocaleString()}
                          </Badge>
                          <Target className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5" />
                        Quality Alerts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-red-500/10 rounded-lg">
                          <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">Audio Processing Issues</p>
                            <p className="text-xs text-muted-foreground">
                              Transcription accuracy below threshold (78%)
                            </p>
                          </div>
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-yellow-500/10 rounded-lg">
                          <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">Inter-Annotator Agreement</p>
                            <p className="text-xs text-muted-foreground">
                              Agreement on image tasks dropping (82%)
                            </p>
                          </div>
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="modalities" className="mt-0 p-6">
                <div className="grid gap-6">
                  {modalityBreakdown.map(modality => {
                    const IconComponent = getModalityIcon(modality.type);
                    return (
                      <Card key={modality.type}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-3">
                              <div className={`p-2 rounded-full ${getMetricColor(modality.qualityScore, 0.8)}`}>
                                <IconComponent className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="capitalize">{modality.type} Modality</h3>
                                <p className="text-sm text-muted-foreground font-normal">
                                  {modality.taskCount.toLocaleString()} tasks processed
                                </p>
                              </div>
                            </CardTitle>
                            <div className="text-right">
                              <div className="text-2xl font-bold">
                                {(modality.qualityScore * 100).toFixed(1)}%
                              </div>
                              <div className="text-sm text-muted-foreground">Quality Score</div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid lg:grid-cols-4 gap-4 mb-4">
                            <div className="text-center">
                              <div className="text-lg font-semibold">{modality.taskCount.toLocaleString()}</div>
                              <div className="text-sm text-muted-foreground">Tasks</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold">{modality.avgProcessingTime}ms</div>
                              <div className="text-sm text-muted-foreground">Avg Time</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold">{(modality.errorRate * 100).toFixed(1)}%</div>
                              <div className="text-sm text-muted-foreground">Error Rate</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-semibold">{modality.commonIssues.length}</div>
                              <div className="text-sm text-muted-foreground">Issue Types</div>
                            </div>
                          </div>

                          <Separator className="mb-4" />

                          <div>
                            <h4 className="font-medium mb-3">Common Issues</h4>
                            <div className="space-y-2">
                              {modality.commonIssues.map(issue => (
                                <div key={issue.type} className="flex items-center justify-between p-2 bg-accent rounded-md">
                                  <div className="flex items-center gap-2">
                                    <Badge className={getSeverityColor(issue.severity)}>
                                      {issue.severity}
                                    </Badge>
                                    <span className="text-sm">{issue.type}</span>
                                  </div>
                                  <Badge variant="outline">{issue.count} occurrences</Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="trends" className="mt-0 p-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Quality Trends Over Time
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center text-muted-foreground">
                      <div className="text-center">
                        <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Quality trend visualization would appear here</p>
                        <p className="text-sm">Interactive charts showing quality metrics over time</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="knowledge-graph" className="mt-0 p-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Network className="h-5 w-5" />
                      Knowledge Graph Quality Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center text-muted-foreground">
                      <div className="text-center">
                        <Network className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Knowledge graph quality analysis would appear here</p>
                        <p className="text-sm">How knowledge graphs improve annotation quality</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="interventions" className="mt-0 p-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Quality Interventions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">Improve Audio Transcription</h4>
                          <Badge variant="outline">Recommended</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Current accuracy: 78%. Implement advanced noise reduction.
                        </p>
                        <Button size="sm">Apply Intervention</Button>
                      </div>

                      <div className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">Enhance Annotator Training</h4>
                          <Badge variant="outline">Available</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          Boost inter-annotator agreement through focused training modules.
                        </p>
                        <Button size="sm" variant="outline">Schedule Training</Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Brain className="h-5 w-5" />
                        Chain-of-Thought Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-48 flex items-center justify-center text-muted-foreground">
                        <div className="text-center">
                          <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>Reasoning quality analysis would appear here</p>
                          <p className="text-sm">How reasoning steps impact annotation quality</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </ScrollArea>
          </div>
        </Tabs>
      </div>
    </div>
  );
};