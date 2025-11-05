/**
 * BenchmarkResults - Display and analyze benchmark run results
 * Shows detailed metrics, comparisons, and insights from completed benchmarks
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Progress } from '../../../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Separator } from '../../../components/ui/separator';
import { toast } from 'sonner@2.0.3';
import { 
  BarChart,
  Bar,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  TrendingUp,
  TrendingDown,
  Award,
  Clock,
  Target,
  Code,
  Shield,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Download,
  Share2,
  Eye,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Trophy,
  ThumbsUp,
  ThumbsDown,
  Info
} from 'lucide-react';

import { 
  BenchmarkResults as BenchmarkResultsType,
  ModelResult,
  ProblemResult 
} from '../../lib/api/services/benchmarks';

interface BenchmarkResultsProps {
  results: BenchmarkResultsType;
  onExport?: () => void;
  onShare?: () => void;
  showComparison?: boolean;
}

const BenchmarkResults: React.FC<BenchmarkResultsProps> = ({
  results,
  onExport,
  onShare,
  showComparison = true
}) => {
  const [selectedMetric, setSelectedMetric] = useState<string>('accuracy');
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [showDetailedProblems, setShowDetailedProblems] = useState(false);

  const metrics = [
    { key: 'accuracy', name: 'Accuracy', icon: Target, color: '#0066CC' },
    { key: 'avg_completion_time_ms', name: 'Completion Time', icon: Clock, color: '#F59E0B' },
    { key: 'code_quality_score', name: 'Code Quality', icon: Code, color: '#22C55E' },
    { key: 'security_score', name: 'Security', icon: Shield, color: '#EF4444' },
    { key: 'test_pass_rate', name: 'Test Pass Rate', icon: CheckCircle2, color: '#8B5CF6' }
  ];

  // Prepare chart data
  const modelComparisonData = results.model_results.map(model => ({
    name: model.model_name,
    accuracy: model.metrics.accuracy,
    completion_time: model.metrics.avg_completion_time_ms / 1000, // Convert to seconds
    code_quality: model.metrics.code_quality_score,
    security_score: model.metrics.security_score || 0,
    test_pass_rate: model.metrics.test_pass_rate,
    problems_solved: model.problems_solved
  }));

  const radarData = results.model_results.map(model => ({
    model: model.model_name,
    accuracy: model.metrics.accuracy,
    quality: model.metrics.code_quality_score,
    security: model.metrics.security_score || 50,
    speed: Math.max(0, 100 - (model.metrics.avg_completion_time_ms / 100)), // Inverse for radar
    pass_rate: model.metrics.test_pass_rate
  }));

  const difficultyDistribution = React.useMemo(() => {
    if (!selectedModel) return [];
    
    const model = results.model_results.find(m => m.model_id === selectedModel);
    if (!model) return [];

    const distribution = model.detailed_results.reduce((acc, problem) => {
      const difficulty = problem.difficulty;
      if (!acc[difficulty]) {
        acc[difficulty] = { difficulty, solved: 0, total: 0 };
      }
      acc[difficulty].total++;
      if (problem.success) {
        acc[difficulty].solved++;
      }
      return acc;
    }, {} as Record<string, { difficulty: string; solved: number; total: number }>);

    return Object.values(distribution).map(item => ({
      ...item,
      success_rate: (item.solved / item.total) * 100
    }));
  }, [selectedModel, results]);

  const getMetricValue = (model: ModelResult, metric: string): number => {
    switch (metric) {
      case 'accuracy': return model.metrics.accuracy;
      case 'avg_completion_time_ms': return model.metrics.avg_completion_time_ms;
      case 'code_quality_score': return model.metrics.code_quality_score;
      case 'security_score': return model.metrics.security_score || 0;
      case 'test_pass_rate': return model.metrics.test_pass_rate;
      default: return 0;
    }
  };

  const formatMetricValue = (value: number, metric: string): string => {
    switch (metric) {
      case 'avg_completion_time_ms': return `${(value / 1000).toFixed(1)}s`;
      case 'accuracy':
      case 'code_quality_score':
      case 'security_score':
      case 'test_pass_rate':
        return `${value.toFixed(1)}%`;
      default: return value.toFixed(1);
    }
  };

  const getBestModel = (metric: string): ModelResult => {
    const isLowerBetter = metric === 'avg_completion_time_ms';
    return results.model_results.reduce((best, current) => {
      const bestValue = getMetricValue(best, metric);
      const currentValue = getMetricValue(current, metric);
      
      if (isLowerBetter) {
        return currentValue < bestValue ? current : best;
      } else {
        return currentValue > bestValue ? current : best;
      }
    });
  };

  const getPerformanceTrend = (model: ModelResult, metric: string): 'up' | 'down' | 'stable' => {
    // In a real implementation, this would compare against historical data
    const value = getMetricValue(model, metric);
    const average = results.model_results.reduce((sum, m) => sum + getMetricValue(m, metric), 0) / results.model_results.length;
    
    if (value > average * 1.05) return 'up';
    if (value < average * 0.95) return 'down';
    return 'stable';
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-success" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-destructive" />;
      case 'stable': return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getScoreColor = (score: number): string => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-primary';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg text-foreground">Benchmark Results</h1>
          <p className="text-sm text-muted-foreground">
            {results.dataset_name} • {results.total_problems} problems • {results.completion_time_minutes} minutes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onShare} className="gap-2">
            <Share2 className="h-4 w-4" />
            Share Results
          </Button>
          <Button variant="outline" size="sm" onClick={onExport} className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-lg text-primary">{results.summary.best_model}</div>
            <div className="text-sm text-muted-foreground">Best Overall</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 text-success mx-auto mb-2" />
            <div className="text-lg text-foreground">{results.summary.avg_accuracy.toFixed(1)}%</div>
            <div className="text-sm text-muted-foreground">Avg Accuracy</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-8 w-8 text-warning mx-auto mb-2" />
            <div className="text-lg text-foreground">{(results.summary.avg_completion_time / 1000).toFixed(1)}s</div>
            <div className="text-sm text-muted-foreground">Avg Time</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Zap className="h-8 w-8 text-accent mx-auto mb-2" />
            <div className="text-lg text-foreground">${results.summary.total_cost.toFixed(2)}</div>
            <div className="text-sm text-muted-foreground">Total Cost</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Results */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="comparison">Model Comparison</TabsTrigger>
          <TabsTrigger value="detailed">Detailed Analysis</TabsTrigger>
          <TabsTrigger value="problems">Problem Results</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Model Performance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {results.model_results.map((model) => (
              <Card key={model.model_id} className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base text-foreground">{model.model_name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {model.problems_solved}/{model.total_problems} problems solved
                    </p>
                  </div>
                  <Badge variant="outline">
                    {((model.problems_solved / model.total_problems) * 100).toFixed(1)}%
                  </Badge>
                </div>

                <div className="space-y-3">
                  {metrics.slice(0, 3).map((metric) => {
                    const value = getMetricValue(model, metric.key);
                    const trend = getPerformanceTrend(model, metric.key);
                    return (
                      <div key={metric.key} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <metric.icon className="h-4 w-4" style={{ color: metric.color }} />
                          <span className="text-sm text-muted-foreground">{metric.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm ${getScoreColor(value)}`}>
                            {formatMetricValue(value, metric.key)}
                          </span>
                          {getTrendIcon(trend)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Overall Progress</span>
                    <span>{((model.problems_solved / model.total_problems) * 100).toFixed(1)}%</span>
                  </div>
                  <Progress 
                    value={(model.problems_solved / model.total_problems) * 100} 
                    className="h-2"
                  />
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          {/* Metric Selector */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Performance Comparison</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Compare models across different metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-6">
                {metrics.map((metric) => (
                  <Button
                    key={metric.key}
                    variant={selectedMetric === metric.key ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedMetric(metric.key)}
                    className="gap-2"
                  >
                    <metric.icon className="h-4 w-4" />
                    {metric.name}
                  </Button>
                ))}
              </div>

              {/* Bar Chart */}
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modelComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar 
                      dataKey={selectedMetric} 
                      fill={metrics.find(m => m.key === selectedMetric)?.color || '#0066CC'} 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <Separator className="my-6" />

              {/* Best Performance Highlight */}
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="h-5 w-5 text-primary" />
                  <h4 className="text-base text-foreground">Best Performance</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="text-primary font-medium">
                    {getBestModel(selectedMetric).model_name}
                  </span>
                  {' '}achieved the best {metrics.find(m => m.key === selectedMetric)?.name.toLowerCase()} with{' '}
                  <span className="text-foreground font-medium">
                    {formatMetricValue(getMetricValue(getBestModel(selectedMetric), selectedMetric), selectedMetric)}
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Radar Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Multi-Metric Comparison</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Overall performance across all key metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="model" />
                    <PolarRadiusAxis angle={0} domain={[0, 100]} />
                    {results.model_results.map((model, index) => (
                      <Radar
                        key={model.model_id}
                        name={model.model_name}
                        dataKey="accuracy"
                        stroke={['#0066CC', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6'][index % 5]}
                        fill={['#0066CC', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6'][index % 5]}
                        fillOpacity={0.1}
                      />
                    ))}
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detailed" className="space-y-6">
          {/* Model Selector */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Detailed Model Analysis</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Select a model to see detailed performance breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {results.model_results.map((model) => (
                  <Card 
                    key={model.model_id}
                    className={`cursor-pointer transition-colors ${
                      selectedModel === model.model_id 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:bg-muted/5'
                    }`}
                    onClick={() => setSelectedModel(model.model_id)}
                  >
                    <CardContent className="p-4">
                      <h4 className="text-base text-foreground mb-2">{model.model_name}</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Accuracy:</span>
                          <span className="text-foreground">{model.metrics.accuracy.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Solved:</span>
                          <span className="text-foreground">{model.problems_solved}/{model.total_problems}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analysis */}
          {selectedModel && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Difficulty Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Performance by Difficulty</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={difficultyDistribution}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="difficulty" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="success_rate" fill="#0066CC" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Quality Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Quality Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedModel && (() => {
                      const model = results.model_results.find(m => m.model_id === selectedModel)!;
                      const avgQuality = model.detailed_results.reduce((sum, p) => {
                        return sum + Object.values(p.quality_metrics).reduce((a, b) => a + b, 0) / 4;
                      }, 0) / model.detailed_results.length;

                      return (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Code Quality</span>
                            <span className="text-sm text-foreground">{model.metrics.code_quality_score.toFixed(1)}%</span>
                          </div>
                          <Progress value={model.metrics.code_quality_score} className="h-2" />
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Security Score</span>
                            <span className="text-sm text-foreground">{(model.metrics.security_score || 0).toFixed(1)}%</span>
                          </div>
                          <Progress value={model.metrics.security_score || 0} className="h-2" />
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Test Pass Rate</span>
                            <span className="text-sm text-foreground">{model.metrics.test_pass_rate.toFixed(1)}%</span>
                          </div>
                          <Progress value={model.metrics.test_pass_rate} className="h-2" />
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Avg Quality</span>
                            <span className="text-sm text-foreground">{avgQuality.toFixed(1)}%</span>
                          </div>
                          <Progress value={avgQuality} className="h-2" />
                        </>
                      );
                    })()}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="problems" className="space-y-6">
          {/* Problem Results Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg text-foreground">Problem-Level Results</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Detailed results for each problem in the benchmark
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDetailedProblems(!showDetailedProblems)}
                  className="gap-2"
                >
                  <Eye className="h-4 w-4" />
                  {showDetailedProblems ? 'Hide' : 'Show'} Details
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {selectedModel ? (
                <div className="space-y-3">
                  {results.model_results
                    .find(m => m.model_id === selectedModel)
                    ?.detailed_results.slice(0, showDetailedProblems ? undefined : 10)
                    .map((problem, index) => (
                      <div key={problem.problem_id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            {problem.success ? (
                              <CheckCircle2 className="h-5 w-5 text-success" />
                            ) : (
                              <XCircle className="h-5 w-5 text-destructive" />
                            )}
                            <div>
                              <h4 className="text-base text-foreground">{problem.problem_title}</h4>
                              <p className="text-sm text-muted-foreground">
                                {problem.category} • {problem.difficulty}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-foreground">{problem.execution_time_ms}ms</div>
                            <div className="text-xs text-muted-foreground">
                              {problem.test_results.passed}/{problem.test_results.passed + problem.test_results.failed} tests
                            </div>
                          </div>
                        </div>

                        {showDetailedProblems && (
                          <>
                            <Separator className="my-3" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Readability:</span>
                                <div className="text-foreground">{problem.quality_metrics.readability_score}%</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Maintainability:</span>
                                <div className="text-foreground">{problem.quality_metrics.maintainability_score}%</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Efficiency:</span>
                                <div className="text-foreground">{problem.quality_metrics.efficiency_score}%</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Security:</span>
                                <div className="text-foreground">{problem.quality_metrics.security_score}%</div>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    ))
                  }
                  {!showDetailedProblems && results.model_results.find(m => m.model_id === selectedModel)?.detailed_results.length! > 10 && (
                    <div className="text-center p-4">
                      <Button
                        variant="outline"
                        onClick={() => setShowDetailedProblems(true)}
                        className="gap-2"
                      >
                        <Eye className="h-4 w-4" />
                        Show All {results.model_results.find(m => m.model_id === selectedModel)?.detailed_results.length} Problems
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Info className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Select a model from the Detailed Analysis tab to view problem results
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          {/* Key Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-foreground flex items-center gap-2">
                  <ThumbsUp className="h-5 w-5 text-success" />
                  Key Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {results.insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{insight}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-foreground flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {results.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default BenchmarkResults;