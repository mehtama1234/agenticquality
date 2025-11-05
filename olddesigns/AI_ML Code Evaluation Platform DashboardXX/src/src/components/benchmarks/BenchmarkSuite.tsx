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
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Cell
} from 'recharts';
import { 
  Play,
  Pause,
  Settings,
  Trophy,
  Target,
  Clock,
  Activity,
  BarChart3,
  Users,
  RefreshCw,
  Download,
  Eye,
  Zap,
  CheckCircle2,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';

// Import the new components and services
import BenchmarkRunner from './BenchmarkRunner';
import BenchmarkResults from './BenchmarkResults';
import BenchmarkLeaderboard from './BenchmarkLeaderboard';
import { 
  benchmarkService, 
  BenchmarkDataset,
  BenchmarkRun,
  BenchmarkResults as BenchmarkResultsType,
  AvailableBenchmarksResponse 
} from '../../lib/api/services/benchmarks';

interface BenchmarkSuiteProps {
  defaultView?: 'overview' | 'runner' | 'results' | 'leaderboard';
  onNavigate?: (view: string) => void;
}

export function BenchmarkSuite({ 
  defaultView = 'overview',
  onNavigate 
}: BenchmarkSuiteProps) {
  const [activeTab, setActiveTab] = useState(defaultView);
  const [datasets, setDatasets] = useState<BenchmarkDataset[]>([]);
  const [runs, setRuns] = useState<BenchmarkRun[]>([]);
  const [selectedRun, setSelectedRun] = useState<BenchmarkRun | null>(null);
  const [selectedResults, setSelectedResults] = useState<BenchmarkResultsType | null>(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalRuns: 0,
    activeRuns: 0,
    completedRuns: 0,
    avgAccuracy: 0
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (onNavigate) {
      onNavigate(activeTab);
    }
  }, [activeTab, onNavigate]);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [datasetsResponse, runsResponse] = await Promise.all([
        benchmarkService.getAvailableDatasets(),
        benchmarkService.getBenchmarkRuns(1, 10)
      ]);

      setDatasets(datasetsResponse.datasets);
      setRuns(runsResponse.runs);
      
      // Calculate stats
      const completed = runsResponse.runs.filter(r => r.status === 'completed');
      const active = runsResponse.runs.filter(r => r.status === 'running' || r.status === 'queued');
      const avgAcc = completed.reduce((sum, run) => {
        const accuracy = run.results?.summary.avg_accuracy || 0;
        return sum + accuracy;
      }, 0) / (completed.length || 1);

      setStats({
        totalRuns: runsResponse.runs.length,
        activeRuns: active.length,
        completedRuns: completed.length,
        avgAccuracy: avgAcc
      });

      toast.success('Benchmark data loaded successfully');
    } catch (error) {
      console.error('Failed to load benchmark data:', error);
      toast.error('Failed to load benchmark data');
    } finally {
      setLoading(false);
    }
  };

  const handleRunStarted = (runId: string) => {
    toast.success(`Benchmark run ${runId} started successfully`);
    loadInitialData(); // Refresh data
    setActiveTab('overview'); // Switch to overview to show progress
  };

  const handleRunCompleted = (results: BenchmarkResultsType) => {
    setSelectedResults(results);
    setActiveTab('results');
    toast.success('Benchmark run completed!');
  };

  const handleViewResults = (run: BenchmarkRun) => {
    if (run.results) {
      setSelectedResults(run.results);
      setActiveTab('results');
    }
  };

  const handleModelSelect = (modelId: string) => {
    toast.info(`Selected model: ${modelId}`);
    // In a real app, this could navigate to model details or comparison
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10';
      case 'running': return 'text-primary bg-primary/10';
      case 'queued': return 'text-warning bg-warning/10';
      case 'failed': return 'text-destructive bg-destructive/10';
      case 'cancelled': return 'text-muted-foreground bg-muted/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4" />;
      case 'running': return <RefreshCw className="h-4 w-4 animate-spin" />;
      case 'queued': return <Clock className="h-4 w-4" />;
      case 'failed': return <AlertTriangle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-sm text-muted-foreground">Loading benchmark system...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-lg text-foreground">Unified Benchmarking System</h1>
        <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
          Comprehensive evaluation platform for AI models across HumanEval, MBPP, and other industry-standard benchmarks
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Activity className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-lg text-foreground">{stats.totalRuns}</div>
            <div className="text-sm text-muted-foreground">Total Runs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Zap className="h-8 w-8 text-warning mx-auto mb-2" />
            <div className="text-lg text-foreground">{stats.activeRuns}</div>
            <div className="text-sm text-muted-foreground">Active Runs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <CheckCircle2 className="h-8 w-8 text-success mx-auto mb-2" />
            <div className="text-lg text-foreground">{stats.completedRuns}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 text-accent mx-auto mb-2" />
            <div className="text-lg text-foreground">{stats.avgAccuracy.toFixed(1)}%</div>
            <div className="text-sm text-muted-foreground">Avg Accuracy</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="runner">Run Benchmarks</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Available Datasets */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Available Benchmark Datasets
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Industry-standard benchmarks for comprehensive model evaluation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {datasets.map((dataset) => (
                  <Card key={dataset.id} className="p-4 hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base text-foreground">{dataset.name}</h3>
                        <Badge className={
                          dataset.difficulty === 'easy' ? 'text-success bg-success/10' :
                          dataset.difficulty === 'medium' ? 'text-warning bg-warning/10' :
                          dataset.difficulty === 'hard' ? 'text-destructive bg-destructive/10' :
                          'text-purple-600 bg-purple-100'
                        }>
                          {dataset.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{dataset.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{dataset.total_problems} problems</span>
                        <span className="text-muted-foreground">~{dataset.estimated_time_minutes} min</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {dataset.language.map((lang) => (
                          <Badge key={lang} variant="outline" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Runs */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg text-foreground">Recent Benchmark Runs</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Latest benchmark executions and their status
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={loadInitialData} className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {runs.length > 0 ? (
                <div className="space-y-3">
                  {runs.slice(0, 5).map((run) => (
                    <div key={run.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${getStatusColor(run.status)}`}>
                          {getStatusIcon(run.status)}
                        </div>
                        <div>
                          <h4 className="text-base text-foreground">{run.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {run.dataset_name} • {run.model_ids.length} models
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(run.status)}>
                          {run.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-1">
                          {formatDate(run.created_at)}
                        </div>
                        {run.status === 'running' && (
                          <div className="mt-2">
                            <Progress value={run.progress.percentage} className="w-20 h-2" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {run.status === 'completed' && run.results && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewResults(run)}
                            className="gap-2"
                          >
                            <Eye className="h-4 w-4" />
                            View Results
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Activity className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No benchmark runs yet</p>
                  <Button
                    onClick={() => setActiveTab('runner')}
                    className="mt-4 gap-2"
                  >
                    <Play className="h-4 w-4" />
                    Start Your First Run
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  onClick={() => setActiveTab('runner')}
                  className="h-20 gap-3 flex-col"
                  variant="outline"
                >
                  <Play className="h-6 w-6" />
                  <span>Run New Benchmark</span>
                </Button>
                <Button
                  onClick={() => setActiveTab('leaderboard')}
                  className="h-20 gap-3 flex-col"
                  variant="outline"
                >
                  <Trophy className="h-6 w-6" />
                  <span>View Leaderboard</span>
                </Button>
                <Button
                  onClick={() => setActiveTab('results')}
                  className="h-20 gap-3 flex-col"
                  variant="outline"
                  disabled={!selectedResults}
                >
                  <BarChart3 className="h-6 w-6" />
                  <span>Analyze Results</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="runner">
          <BenchmarkRunner
            onRunStarted={handleRunStarted}
            onRunCompleted={handleRunCompleted}
          />
        </TabsContent>

        <TabsContent value="results">
          {selectedResults ? (
            <BenchmarkResults
              results={selectedResults}
              onExport={() => toast.success('Results exported successfully')}
              onShare={() => toast.success('Results shared successfully')}
            />
          ) : (
            <div className="text-center py-12">
              <BarChart3 className="h-8 w-8 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg text-foreground mb-2">No Results Selected</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Run a benchmark or select a completed run to view detailed results
              </p>
              <div className="flex justify-center gap-4">
                <Button onClick={() => setActiveTab('runner')} className="gap-2">
                  <Play className="h-4 w-4" />
                  Run New Benchmark
                </Button>
                <Button onClick={() => setActiveTab('overview')} variant="outline" className="gap-2">
                  <Eye className="h-4 w-4" />
                  View Recent Runs
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="leaderboard">
          <BenchmarkLeaderboard
            onModelSelect={handleModelSelect}
            showFilters={true}
            limit={50}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default BenchmarkSuite;