import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { SimpleLoading } from '../common/SimpleLoading';
import { 
  AreaChart,
  Area,
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts';
import { 
  Download, 
  Filter, 
  Trophy, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Zap,
  Target,
  AlertTriangle,
  Activity,
  Calendar,
  BarChart3,
  PieChart as PieChartIcon,
  AlertCircle,
  CheckCircle,
  Clock,
  Users,
  Brain,
  Gauge,
  Lightbulb,
  Bug,
  Shield,
  RefreshCw,
  Share2,
  Eye
} from 'lucide-react';

// Mock data for analytics overview
const overviewMetrics = {
  totalEvaluations: 12847,
  averagePassRate: 84.7,
  totalCost: 2845.32,
  activeModels: 8,
  monthlyGrowth: 23.5,
  costEfficiency: 92.3
};

const recentActivity = [
  { id: 1, type: 'evaluation', model: 'GPT-4', benchmark: 'HumanEval', status: 'completed', timestamp: '2 mins ago', accuracy: 87.5 },
  { id: 2, type: 'evaluation', model: 'Claude-3-Sonnet', benchmark: 'MBPP', status: 'running', timestamp: '5 mins ago', accuracy: null },
  { id: 3, type: 'evaluation', model: 'Gemini Pro', benchmark: 'GSM8K', status: 'completed', timestamp: '8 mins ago', accuracy: 79.2 },
  { id: 4, type: 'evaluation', model: 'GPT-3.5-Turbo', benchmark: 'TruthfulQA', status: 'failed', timestamp: '12 mins ago', accuracy: null },
  { id: 5, type: 'evaluation', model: 'Claude-3-Haiku', benchmark: 'HellaSwag', status: 'completed', timestamp: '15 mins ago', accuracy: 82.1 }
];

const aiInsights = [
  {
    id: 1,
    type: 'performance',
    title: 'GPT-4 Performance Surge',
    description: 'GPT-4 accuracy improved by 3.2% on code generation tasks this week',
    confidence: 94,
    impact: 'high',
    timestamp: '1 hour ago'
  },
  {
    id: 2,
    type: 'cost',
    title: 'Cost Optimization Opportunity',
    description: 'Switching 30% of simple tasks to Claude-3-Haiku could save $420/month',
    confidence: 87,
    impact: 'medium',
    timestamp: '3 hours ago'
  },
  {
    id: 3,
    type: 'failure',
    title: 'Timeout Pattern Detected',
    description: '68% of failures on recursive problems are due to timeout errors',
    confidence: 91,
    impact: 'high',
    timestamp: '6 hours ago'
  }
];

// Cost analytics data
const costDistribution = [
  { name: 'GPT-4', value: 45.2, cost: 1286.42, color: '#3b82f6' },
  { name: 'Claude-3-Sonnet', value: 28.7, cost: 816.81, color: '#10b981' },
  { name: 'GPT-3.5-Turbo', value: 15.1, cost: 429.64, color: '#f59e0b' },
  { name: 'Gemini Pro', value: 8.3, cost: 236.22, color: '#ef4444' },
  { name: 'Others', value: 2.7, cost: 76.83, color: '#8b5cf6' }
];

const costComparison = [
  { model: 'GPT-4', provider: 'OpenAI', totalCost: 1286.42, costPerRun: 0.087, costPerSuccess: 0.099, successRate: 87.8 },
  { model: 'Claude-3-Sonnet', provider: 'Anthropic', totalCost: 816.81, costPerRun: 0.031, costPerSuccess: 0.035, successRate: 88.6 },
  { model: 'GPT-3.5-Turbo', provider: 'OpenAI', totalCost: 429.64, costPerRun: 0.012, costPerSuccess: 0.015, successRate: 80.2 },
  { model: 'Gemini Pro', provider: 'Google', totalCost: 236.22, costPerRun: 0.0008, costPerSuccess: 0.001, successRate: 80.0 },
  { model: 'Claude-3-Haiku', provider: 'Anthropic', totalCost: 156.33, costPerRun: 0.0025, costPerSuccess: 0.003, successRate: 83.3 }
];

const monthlyProjection = [
  { month: 'Jan', actual: 2100, projected: 0, budget: 3000 },
  { month: 'Feb', actual: 2340, projected: 0, budget: 3000 },
  { month: 'Mar', actual: 2845, projected: 0, budget: 3000 },
  { month: 'Apr', actual: 0, projected: 3200, budget: 3500 },
  { month: 'May', actual: 0, projected: 3600, budget: 4000 },
  { month: 'Jun', actual: 0, projected: 4100, budget: 4500 }
];

// Performance analytics data
const performanceHeatmapData = [
  { model: 'GPT-4', HumanEval: 87.5, MBPP: 84.2, GSM8K: 92.3, HellaSwag: 89.1, TruthfulQA: 76.8 },
  { model: 'Claude-3-Sonnet', HumanEval: 84.2, MBPP: 81.5, GSM8K: 89.7, HellaSwag: 87.6, TruthfulQA: 82.4 },
  { model: 'Gemini Pro', HumanEval: 79.8, MBPP: 78.3, GSM8K: 86.4, HellaSwag: 84.3, TruthfulQA: 73.2 },
  { model: 'GPT-3.5-Turbo', HumanEval: 76.3, MBPP: 74.8, GSM8K: 78.9, HellaSwag: 81.7, TruthfulQA: 68.9 },
  { model: 'Claude-3-Haiku', HumanEval: 72.1, MBPP: 70.5, GSM8K: 75.2, HellaSwag: 79.3, TruthfulQA: 71.6 }
];

const performanceTrends = [
  { date: 'Week 1', 'GPT-4': 85.2, 'Claude-3': 83.1, 'Gemini Pro': 78.9, 'GPT-3.5': 74.2 },
  { date: 'Week 2', 'GPT-4': 86.1, 'Claude-3': 83.8, 'Gemini Pro': 79.2, 'GPT-3.5': 75.1 },
  { date: 'Week 3', 'GPT-4': 86.8, 'Claude-3': 84.2, 'Gemini Pro': 79.5, 'GPT-3.5': 75.8 },
  { date: 'Week 4', 'GPT-4': 87.2, 'Claude-3': 84.7, 'Gemini Pro': 79.9, 'GPT-3.5': 75.8 }
];

// Failure analysis data
const errorDistribution = [
  { type: 'Syntax Errors', count: 245, percentage: 35.2, models: { 'GPT-4': 45, 'Claude-3': 52, 'Gemini Pro': 78, 'GPT-3.5': 70 } },
  { type: 'Logic Errors', count: 189, percentage: 27.1, models: { 'GPT-4': 32, 'Claude-3': 41, 'Gemini Pro': 58, 'GPT-3.5': 58 } },
  { type: 'Timeout', count: 142, percentage: 20.4, models: { 'GPT-4': 28, 'Claude-3': 31, 'Gemini Pro': 45, 'GPT-3.5': 38 } },
  { type: 'Runtime Errors', count: 98, percentage: 14.1, models: { 'GPT-4': 18, 'Claude-3': 22, 'Gemini Pro': 31, 'GPT-3.5': 27 } },
  { type: 'API Errors', count: 22, percentage: 3.2, models: { 'GPT-4': 4, 'Claude-3': 5, 'Gemini Pro': 7, 'GPT-3.5': 6 } }
];

const failureTimeline = [
  { date: '2024-01-01', failures: 18, total: 245 },
  { date: '2024-01-02', failures: 22, total: 267 },
  { date: '2024-01-03', failures: 15, total: 282 },
  { date: '2024-01-04', failures: 28, total: 310 },
  { date: '2024-01-05', failures: 19, total: 329 },
  { date: '2024-01-06', failures: 14, total: 343 },
  { date: '2024-01-07', failures: 31, total: 374 }
];

// Advanced insights data
const problemDifficulty = [
  { problem: 'Array Manipulation', difficulty: 65, 'GPT-4': 92, 'Claude-3': 89, 'Gemini Pro': 84, 'GPT-3.5': 78 },
  { problem: 'String Processing', difficulty: 45, 'GPT-4': 94, 'Claude-3': 91, 'Gemini Pro': 87, 'GPT-3.5': 82 },
  { problem: 'Recursion', difficulty: 85, 'GPT-4': 78, 'Claude-3': 76, 'Gemini Pro': 68, 'GPT-3.5': 62 },
  { problem: 'Dynamic Programming', difficulty: 95, 'GPT-4': 72, 'Claude-3': 69, 'Gemini Pro': 58, 'GPT-3.5': 51 },
  { problem: 'Graph Algorithms', difficulty: 90, 'GPT-4': 75, 'Claude-3': 73, 'Gemini Pro': 65, 'GPT-3.5': 58 }
];

const tokenEfficiency = [
  { model: 'GPT-4', avgTokens: 1247, efficiency: 78, cost: 0.087 },
  { model: 'Claude-3-Sonnet', avgTokens: 1089, efficiency: 85, cost: 0.031 },
  { model: 'Claude-3-Haiku', avgTokens: 892, efficiency: 92, cost: 0.0025 },
  { model: 'GPT-3.5-Turbo', avgTokens: 1156, efficiency: 82, cost: 0.012 },
  { model: 'Gemini Pro', avgTokens: 1334, efficiency: 74, cost: 0.0008 }
];

const codeQualityScores = [
  { model: 'GPT-4', readability: 88, security: 85, performance: 82, maintainability: 86, overall: 85.3 },
  { model: 'Claude-3-Sonnet', readability: 91, security: 89, performance: 80, maintainability: 88, overall: 87.0 },
  { model: 'Claude-3-Haiku', readability: 86, security: 84, performance: 78, maintainability: 83, overall: 82.8 },
  { model: 'GPT-3.5-Turbo', readability: 79, security: 76, performance: 75, maintainability: 78, overall: 77.0 },
  { model: 'Gemini Pro', readability: 82, security: 80, performance: 77, maintainability: 81, overall: 80.0 }
];

// Data Hooks
const useResults = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData({
        evaluations: overviewMetrics.totalEvaluations,
        passRate: overviewMetrics.averagePassRate,
        cost: overviewMetrics.totalCost,
        models: overviewMetrics.activeModels,
        results: recentActivity,
        insights: aiInsights,
        costData: costDistribution,
        performanceData: performanceHeatmapData,
        trends: performanceTrends
      });
      setLoading(false);
    }, 1000);
  }, []);

  return { data, loading, error };
};

export function ResultsAnalytics() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [selectedModels, setSelectedModels] = useState('all');
  const [selectedBenchmarks, setSelectedBenchmarks] = useState('all');
  const [viewMode, setViewMode] = useState('summary');

  // Use the results hook
  const { data: results, loading, error } = useResults();

  // Enhanced button handlers
  const handleExportResults = () => {
    if (!results) {
      console.error('No results to export');
      return;
    }
    console.log('Exporting results:', results);
    
    // Create export data
    const exportData = {
      timestamp: new Date().toISOString(),
      timeRange: selectedTimeRange,
      selectedModels,
      selectedBenchmarks,
      overview: {
        totalEvaluations: results.evaluations,
        averagePassRate: results.passRate,
        totalCost: results.cost,
        activeModels: results.models
      },
      results: results.results,
      insights: results.insights
    };
    
    // Simulate download
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytics-results-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log('Results exported successfully');
  };

  const handleShareResults = () => {
    if (!results) {
      console.error('No results to share');
      return;
    }
    console.log('Sharing results...');
    
    // Create shareable summary
    const shareData = {
      title: 'AI Model Performance Analytics',
      summary: `${results.evaluations} evaluations with ${results.passRate}% average pass rate`,
      cost: `$${results.cost} total cost`,
      period: selectedTimeRange,
      url: window.location.href
    };
    
    // Simulate share (would typically open share modal or copy link)
    if (navigator.share) {
      navigator.share({
        title: shareData.title,
        text: shareData.summary,
        url: shareData.url
      }).catch(console.error);
    } else {
      // Fallback: copy to clipboard
      const shareText = `${shareData.title}\n${shareData.summary}\nCost: ${shareData.cost}\nView results: ${shareData.url}`;
      navigator.clipboard.writeText(shareText).then(() => {
        console.log('Share link copied to clipboard');
        alert('Share link copied to clipboard!');
      }).catch(console.error);
    }
  };

  const handleCompareResults = () => {
    console.log('Opening comparison view...');
    setViewMode('comparison');
    // In real app, this would navigate to comparison view or open modal
  };

  const handleViewDetails = (resultId: string) => {
    console.log('Viewing result details:', resultId);
    // In real app, this would navigate to detailed view
    window.dispatchEvent(new CustomEvent('navigate-to', { 
      detail: 'deep-code-showcase' 
    }));
  };

  const handleRefreshData = () => {
    console.log('Refreshing analytics data...');
    window.location.reload(); // Simple refresh for demo
  };

  const handleApplyFilters = () => {
    console.log('Applying filters:', {
      timeRange: selectedTimeRange,
      models: selectedModels,
      benchmarks: selectedBenchmarks
    });
    // In real app, this would trigger data refetch with filters
  };

  // Loading state
  if (loading) {
    return <SimpleLoading size="lg" message="Loading analytics results..." fullPage />;
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
          <h2 className="text-lg font-medium">Error Loading Results</h2>
          <p className="text-sm text-muted-foreground">{error}</p>
          <Button onClick={handleRefreshData} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!results) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto" />
          <h2 className="text-lg font-medium">No Results to Display</h2>
          <p className="text-sm text-muted-foreground">Run some evaluations to see analytics data here.</p>
          <Button 
            onClick={() => window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'task-selector' }))}
            className="gap-2"
          >
            <Zap className="h-4 w-4" />
            Start Evaluation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>AI Model Performance Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into model performance, costs, and optimization opportunities
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">24 Hours</SelectItem>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={handleApplyFilters}
          >
            <Filter className="h-4 w-4" />
            Apply Filters
          </Button>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={handleCompareResults}
          >
            <BarChart3 className="h-4 w-4" />
            Compare
          </Button>
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={handleShareResults}
          >
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button 
            className="gap-2"
            onClick={handleExportResults}
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="costs">Cost Analytics</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="failures">Failure Analysis</TabsTrigger>
          <TabsTrigger value="insights">Advanced Insights</TabsTrigger>
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Evaluations</CardTitle>
                <Activity className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="font-bold">{overviewMetrics.totalEvaluations.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  +{overviewMetrics.monthlyGrowth}% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Pass Rate</CardTitle>
                <Target className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="font-bold">{overviewMetrics.averagePassRate}%</div>
                <Progress value={overviewMetrics.averagePassRate} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
                <DollarSign className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="font-bold">${overviewMetrics.totalCost.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  This month's spending
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Models</CardTitle>
                <Brain className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="font-bold">{overviewMetrics.activeModels}</div>
                <p className="text-xs text-muted-foreground">
                  Models in evaluation
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest evaluation runs and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between border-b border-muted pb-3 last:border-0">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(activity.status)}
                        <div>
                          <div className="font-medium">{activity.model}</div>
                          <div className="text-sm text-muted-foreground">{activity.benchmark}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {activity.accuracy && (
                          <div className="font-medium">{activity.accuracy}%</div>
                        )}
                        <div className="text-xs text-muted-foreground">{activity.timestamp}</div>
                        <Button 
                          onClick={() => handleViewDetails(activity.id.toString())}
                          variant="ghost"
                          size="sm"
                          className="mt-1 h-6 px-2 text-xs"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-yellow-600" />
                  AI-Powered Insights
                </CardTitle>
                <CardDescription>Intelligent analysis of your evaluation data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiInsights.map((insight) => (
                    <div key={insight.id} className="p-3 rounded-lg border bg-muted/20">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{insight.title}</h4>
                        <Badge className={`text-xs ${getConfidenceColor(insight.confidence)}`}>
                          {insight.confidence}% confidence
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant={insight.impact === 'high' ? 'destructive' : 'secondary'}>
                          {insight.impact} impact
                        </Badge>
                        <span className="text-xs text-muted-foreground">{insight.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* COST ANALYTICS TAB */}
        <TabsContent value="costs" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cost Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Cost Distribution by Model</CardTitle>
                <CardDescription>Spending breakdown across different models</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={costDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {costDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: any) => [`${value}%`, 'Percentage']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-1 gap-2 mt-4">
                  {costDistribution.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">${item.cost}</div>
                        <div className="text-xs text-muted-foreground">{item.value}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Projection */}
            <Card>
              <CardHeader>
                <CardTitle>Cost Projection</CardTitle>
                <CardDescription>Projected spending vs budget planning</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyProjection}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
                      <YAxis className="text-muted-foreground" fontSize={12} />
                      <Tooltip formatter={(value: any) => [`$${value}`, 'Cost']} />
                      <Area
                        type="monotone"
                        dataKey="actual"
                        stackId="1"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.6}
                        name="Actual"
                      />
                      <Area
                        type="monotone"
                        dataKey="projected"
                        stackId="1"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.4}
                        name="Projected"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cost Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle>Model Cost Comparison</CardTitle>
              <CardDescription>Detailed cost analysis and efficiency metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Total Cost</TableHead>
                    <TableHead>Cost per Run</TableHead>
                    <TableHead>Cost per Success</TableHead>
                    <TableHead>Success Rate</TableHead>
                    <TableHead>Efficiency Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {costComparison.map((model) => (
                    <TableRow key={model.model}>
                      <TableCell className="font-medium">{model.model}</TableCell>
                      <TableCell>{model.provider}</TableCell>
                      <TableCell>${model.totalCost}</TableCell>
                      <TableCell>${model.costPerRun}</TableCell>
                      <TableCell className="font-medium">${model.costPerSuccess}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.successRate} className="w-16" />
                          <span className="text-sm">{model.successRate}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={model.costPerSuccess < 0.05 ? 'default' : 'secondary'}>
                          {model.costPerSuccess < 0.05 ? 'Excellent' : 'Good'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* PERFORMANCE TAB */}
        <TabsContent value="performance" className="space-y-6">
          {/* Performance Heatmap */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Heatmap</CardTitle>
              <CardDescription>Model performance across different benchmarks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-6 gap-2 text-sm">
                  <div></div>
                  <div className="text-center font-medium">HumanEval</div>
                  <div className="text-center font-medium">MBPP</div>
                  <div className="text-center font-medium">GSM8K</div>
                  <div className="text-center font-medium">HellaSwag</div>
                  <div className="text-center font-medium">TruthfulQA</div>
                </div>
                {performanceHeatmapData.map((row) => (
                  <div key={row.model} className="grid grid-cols-6 gap-2 items-center">
                    <div className="font-medium text-sm">{row.model}</div>
                    <div className={`h-12 rounded flex items-center justify-center text-white text-sm font-medium ${getHeatmapColor(row.HumanEval)}`}>
                      {row.HumanEval}%
                    </div>
                    <div className={`h-12 rounded flex items-center justify-center text-white text-sm font-medium ${getHeatmapColor(row.MBPP)}`}>
                      {row.MBPP}%
                    </div>
                    <div className={`h-12 rounded flex items-center justify-center text-white text-sm font-medium ${getHeatmapColor(row.GSM8K)}`}>
                      {row.GSM8K}%
                    </div>
                    <div className={`h-12 rounded flex items-center justify-center text-white text-sm font-medium ${getHeatmapColor(row.HellaSwag)}`}>
                      {row.HellaSwag}%
                    </div>
                    <div className={`h-12 rounded flex items-center justify-center text-white text-sm font-medium ${getHeatmapColor(row.TruthfulQA)}`}>
                      {row.TruthfulQA}%
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span>&lt; 55%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span>55-70%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                  <span>70-85%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>&gt; 85%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>Model performance evolution over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceTrends}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="date" className="text-muted-foreground" fontSize={12} />
                    <YAxis className="text-muted-foreground" fontSize={12} domain={[70, 90]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="GPT-4"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Claude-3"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Gemini Pro"
                      stroke="#f59e0b"
                      strokeWidth={3}
                      dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="GPT-3.5"
                      stroke="#ef4444"
                      strokeWidth={3}
                      dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAILURE ANALYSIS TAB */}
        <TabsContent value="failures" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Error Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Error Type Distribution</CardTitle>
                <CardDescription>Breakdown of failure reasons across models</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={errorDistribution}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="type" className="text-muted-foreground" fontSize={12} angle={-45} textAnchor="end" height={80} />
                      <YAxis className="text-muted-foreground" fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#ef4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  {errorDistribution.map((error) => (
                    <div key={error.type} className="flex items-center justify-between text-sm">
                      <span>{error.type}</span>
                      <Badge variant="outline">{error.percentage}%</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Failure Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Failure Timeline</CardTitle>
                <CardDescription>Daily failure count trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={failureTimeline}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="date" className="text-muted-foreground" fontSize={12} />
                      <YAxis className="text-muted-foreground" fontSize={12} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="failures"
                        stroke="#ef4444"
                        fill="#ef4444"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Root Cause Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bug className="h-4 w-4 text-red-600" />
                Root Cause Analysis
              </CardTitle>
              <CardDescription>AI-identified failure patterns and recommended actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Timeout Issues</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">68% of recursive problems exceed timeout</p>
                      <Badge className="bg-red-50 text-red-700 dark:bg-red-900/20">High Priority</Badge>
                      <div className="text-xs text-muted-foreground mt-2">
                        Recommendation: Implement adaptive timeout handling
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Edge Cases</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">45% of failures on empty input handling</p>
                      <Badge className="bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20">Medium Priority</Badge>
                      <div className="text-xs text-muted-foreground mt-2">
                        Recommendation: Add edge case examples in prompts
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Syntax Patterns</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">32% fail on complex nested structures</p>
                      <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-900/20">Low Priority</Badge>
                      <div className="text-xs text-muted-foreground mt-2">
                        Recommendation: Provide syntax examples for complex cases
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ADVANCED INSIGHTS TAB */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Problem Difficulty Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Problem Difficulty Heatmap</CardTitle>
                <CardDescription>Model performance vs problem complexity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart data={problemDifficulty}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis 
                        type="number" 
                        dataKey="difficulty" 
                        name="Difficulty"
                        domain={[40, 100]}
                        className="text-muted-foreground"
                        fontSize={12}
                      />
                      <YAxis 
                        type="number" 
                        dataKey="GPT-4" 
                        name="GPT-4 Performance"
                        domain={[50, 100]}
                        className="text-muted-foreground"
                        fontSize={12}
                      />
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                      <Scatter dataKey="GPT-4" fill="#3b82f6" name="GPT-4" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Token Efficiency */}
            <Card>
              <CardHeader>
                <CardTitle>Token Efficiency Analysis</CardTitle>
                <CardDescription>Cost-effectiveness based on token usage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tokenEfficiency.map((model) => (
                    <div key={model.model} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{model.model}</span>
                        <div className="flex items-center gap-2">
                          <Gauge className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{model.efficiency}%</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Avg: {model.avgTokens} tokens</span>
                        <span>Cost: ${model.cost}</span>
                      </div>
                      <Progress value={model.efficiency} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Code Quality Scores */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-600" />
                Code Quality Assessment
              </CardTitle>
              <CardDescription>Generated code quality across multiple dimensions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Readability</TableHead>
                    <TableHead>Security</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Maintainability</TableHead>
                    <TableHead>Overall Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {codeQualityScores.map((model) => (
                    <TableRow key={model.model}>
                      <TableCell className="font-medium">{model.model}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.readability} className="w-12" />
                          <span className="text-sm">{model.readability}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.security} className="w-12" />
                          <span className="text-sm">{model.security}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.performance} className="w-12" />
                          <span className="text-sm">{model.performance}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.maintainability} className="w-12" />
                          <span className="text-sm">{model.maintainability}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={model.overall >= 85 ? 'default' : model.overall >= 80 ? 'secondary' : 'outline'}>
                          {model.overall}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Regression Detection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                Performance Regression Detection
              </CardTitle>
              <CardDescription>Automated alerts for significant performance changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-900/20">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium">Detected Regression</span>
                    <Badge variant="outline" className="ml-auto">2 hours ago</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    GPT-3.5-Turbo performance dropped by 12% on string manipulation tasks
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="destructive">Critical</Badge>
                    <span className="text-sm text-muted-foreground">Confidence: 94%</span>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-900/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium">Performance Improvement</span>
                    <Badge variant="outline" className="ml-auto">1 day ago</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Claude-3-Sonnet showed consistent improvement in mathematical reasoning
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20">Positive</Badge>
                    <span className="text-sm text-muted-foreground">Confidence: 87%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Helper functions for the component
const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case 'running':
      return <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />;
    case 'failed':
      return <AlertCircle className="h-4 w-4 text-red-600" />;
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />;
  }
};

const getConfidenceColor = (confidence: number) => {
  if (confidence >= 90) return 'text-green-600 bg-green-50 dark:bg-green-900/20';
  if (confidence >= 70) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20';
  return 'text-red-600 bg-red-50 dark:bg-red-900/20';
};

const getHeatmapColor = (value: number) => {
  if (value >= 85) return 'bg-green-500';
  if (value >= 70) return 'bg-yellow-500';
  if (value >= 55) return 'bg-orange-500';
  return 'bg-red-500';
};