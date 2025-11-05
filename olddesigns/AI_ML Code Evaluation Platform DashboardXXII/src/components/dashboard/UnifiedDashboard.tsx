/**
 * Unified Dashboard - Brings together all integrated systems
 * Features: Real-time updates, responsive layout, individual loading states
 */

import { useState, useEffect, useCallback } from 'react';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Skeleton } from '../ui/skeleton';
import { 
  DollarSign, 
  Brain, 
  Shield, 
  Activity, 
  TrendingUp, 
  Trophy,
  Loader2,
  RefreshCw,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Filter,
  Settings,
  HelpCircle,
  Maximize,
  Share2,
  FileText,
  BarChart3,
  Users,
  Zap
} from 'lucide-react';

// Simple toast implementation for browser-safe notifications
const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
  console.log(`Toast ${type}: ${message}`);
  // Fallback to simple alert for now to prevent process errors
  if (typeof window !== 'undefined') {
    // Could implement a simple notification system here if needed
  }
};

// Mock API services to prevent Node.js dependency issues
const mockApiServices = {
  getDashboard: () => Promise.resolve({
    totalCost: 2847.32,
    budgetUsage: { total: 4000, percentage: 71.2 },
    projectedMonthlyCost: 3200
  }),
  getModelProfiles: () => Promise.resolve([
    { name: 'GPT-4', performance: { accuracy: 0.94 } },
    { name: 'Claude-3', performance: { accuracy: 0.91 } },
    { name: 'GPT-3.5', performance: { accuracy: 0.87 } }
  ]),
  getQuickScore: () => Promise.resolve({
    overall: 85,
    trend: 'improving' as const,
    industryComparison: { category: 'excellent' }
  }),
  getAnalyzers: () => Promise.resolve([
    { enabled: true }, { enabled: true }, { enabled: false }
  ]),
  getStatistics: () => Promise.resolve({
    total_patterns: 1247
  }),
  getLeaderboard: () => Promise.resolve({
    total_entries: 156,
    entries: [
      { model_name: 'GPT-4', score: 87 },
      { model_name: 'Claude-3', score: 84 }
    ]
  })
};

// Types for dashboard data
interface DashboardData {
  costs: {
    totalCost: number;
    monthlyBudget: number;
    budgetUsage: number;
    trend: 'up' | 'down' | 'stable';
    loading: boolean;
    error: string | null;
  };
  models: {
    totalModels: number;
    topPerformer: string;
    avgAccuracy: number;
    loading: boolean;
    error: string | null;
  };
  reality: {
    overallScore: number;
    trend: 'improving' | 'stable' | 'declining';
    category: string;
    loading: boolean;
    error: string | null;
  };
  analyzers: {
    totalAnalyzers: number;
    activeCount: number;
    criticalIssues: number;
    loading: boolean;
    error: string | null;
  };
  patterns: {
    totalPatterns: number;
    newThisWeek: number;
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
    loading: boolean;
    error: string | null;
  };
  benchmarks: {
    recentRuns: number;
    avgScore: number;
    bestModel: string;
    loading: boolean;
    error: string | null;
  };
}

// Individual card components
const CostMetricsCard = ({ 
  data, 
  onNavigate 
}: { 
  data: DashboardData['costs'];
  onNavigate: () => void;
}) => (
  <Card className="relative overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6">
      <CardTitle className="text-sm font-medium">Cost Overview</CardTitle>
      <DollarSign className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent className="p-6 pt-0">
      {data.loading ? (
        <div className="space-y-3">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-2 w-full" />
        </div>
      ) : data.error ? (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertTriangle className="h-4 w-4" />
          <span>Failed to load</span>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-2xl font-bold">${data.totalCost.toLocaleString()}</div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <TrendingUp className={`h-3 w-3 ${
              data.trend === 'up' ? 'text-destructive' :
              data.trend === 'down' ? 'text-success' : 'text-muted-foreground'
            }`} />
            <span>
              {data.trend === 'up' ? 'Increasing' :
               data.trend === 'down' ? 'Decreasing' : 'Stable'} this month
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span>Budget Usage</span>
              <span>{data.budgetUsage}%</span>
            </div>
            <Progress 
              value={data.budgetUsage} 
              className="h-2"
              aria-label={`Budget usage: ${data.budgetUsage}%`}
            />
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onNavigate}
            className="w-full mt-4 gap-2"
          >
            View Details
            <ExternalLink className="h-3 w-3" />
          </Button>
        </div>
      )}
    </CardContent>
  </Card>
);

const ModelPerformanceCard = ({ 
  data, 
  onNavigate 
}: { 
  data: DashboardData['models'];
  onNavigate: () => void;
}) => (
  <Card className="relative overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6">
      <CardTitle className="text-sm font-medium">Model Performance</CardTitle>
      <Brain className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent className="p-6 pt-0">
      {data.loading ? (
        <div className="space-y-3">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
      ) : data.error ? (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertTriangle className="h-4 w-4" />
          <span>Failed to load</span>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-2xl font-bold">{data.totalModels}</div>
          <div className="text-xs text-muted-foreground">Available Models</div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Top Performer</span>
              <Badge variant="secondary" className="text-xs">{data.topPerformer}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Avg Accuracy</span>
              <span className="text-sm font-medium">{data.avgAccuracy}%</span>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onNavigate}
            className="w-full mt-4 gap-2"
          >
            Compare Models
            <ExternalLink className="h-3 w-3" />
          </Button>
        </div>
      )}
    </CardContent>
  </Card>
);

const RealityCheckCard = ({ 
  data, 
  onNavigate 
}: { 
  data: DashboardData['reality'];
  onNavigate: () => void;
}) => (
  <Card className="relative overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6">
      <CardTitle className="text-sm font-medium">Reality Check</CardTitle>
      <Shield className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent className="p-6 pt-0">
      {data.loading ? (
        <div className="space-y-3">
          <Skeleton className="h-16 w-16 rounded-full mx-auto" />
          <Skeleton className="h-4 w-24 mx-auto" />
          <Skeleton className="h-3 w-32 mx-auto" />
        </div>
      ) : data.error ? (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertTriangle className="h-4 w-4" />
          <span>Failed to load</span>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex justify-center">
            <div className="relative w-16 h-16">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-muted stroke-current"
                  strokeWidth="3"
                  fill="transparent"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={`stroke-current ${
                    data.overallScore >= 80 ? 'text-success' :
                    data.overallScore >= 60 ? 'text-warning' : 'text-destructive'
                  }`}
                  strokeWidth="3"
                  strokeDasharray={`${data.overallScore}, 100`}
                  strokeLinecap="round"
                  fill="transparent"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold">{data.overallScore}</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-muted-foreground">Overall Score</div>
            <Badge 
              variant={data.category === 'excellent' ? 'default' : 'secondary'}
              className="mt-1 text-xs"
            >
              {data.category}
            </Badge>
          </div>
          <div className="flex items-center justify-center gap-1 text-xs">
            <TrendingUp className={`h-3 w-3 ${
              data.trend === 'improving' ? 'text-success' :
              data.trend === 'declining' ? 'text-destructive' : 'text-muted-foreground'
            }`} />
            <span className="text-muted-foreground">
              {data.trend === 'improving' ? 'Improving' :
               data.trend === 'declining' ? 'Declining' : 'Stable'}
            </span>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onNavigate}
            className="w-full mt-4 gap-2"
          >
            View Report
            <ExternalLink className="h-3 w-3" />
          </Button>
        </div>
      )}
    </CardContent>
  </Card>
);

const AnalyzersCard = ({ 
  data, 
  onNavigate 
}: { 
  data: DashboardData['analyzers'];
  onNavigate: () => void;
}) => (
  <Card className="relative overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6">
      <CardTitle className="text-sm font-medium">Code Analyzers</CardTitle>
      <Activity className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent className="p-6 pt-0">
      {data.loading ? (
        <div className="space-y-3">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-20" />
        </div>
      ) : data.error ? (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertTriangle className="h-4 w-4" />
          <span>Failed to load</span>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-2xl font-bold">{data.activeCount}/{data.totalAnalyzers}</div>
          <div className="text-xs text-muted-foreground">Active Analyzers</div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Status</span>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-success" />
                <span className="text-xs">Running</span>
              </div>
            </div>
            {data.criticalIssues > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Critical Issues</span>
                <Badge variant="destructive" className="text-xs">
                  {data.criticalIssues}
                </Badge>
              </div>
            )}
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onNavigate}
            className="w-full mt-4 gap-2"
          >
            View Analyzers
            <ExternalLink className="h-3 w-3" />
          </Button>
        </div>
      )}
    </CardContent>
  </Card>
);

const PatternInsightsCard = ({ 
  data, 
  onNavigate 
}: { 
  data: DashboardData['patterns'];
  onNavigate: () => void;
}) => (
  <Card className="relative overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6">
      <CardTitle className="text-sm font-medium">Pattern Insights</CardTitle>
      <TrendingUp className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent className="p-6 pt-0">
      {data.loading ? (
        <div className="space-y-3">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-16" />
        </div>
      ) : data.error ? (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertTriangle className="h-4 w-4" />
          <span>Failed to load</span>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-2xl font-bold">{data.totalPatterns.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground">Total Patterns</div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">New This Week</span>
              <Badge variant="secondary" className="text-xs">
                +{data.newThisWeek}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Risk Level</span>
              <Badge 
                variant={
                  data.riskLevel === 'critical' ? 'destructive' :
                  data.riskLevel === 'high' ? 'destructive' :
                  data.riskLevel === 'medium' ? 'default' : 'secondary'
                }
                className="text-xs"
              >
                {data.riskLevel}
              </Badge>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onNavigate}
            className="w-full mt-4 gap-2"
          >
            Explore Patterns
            <ExternalLink className="h-3 w-3" />
          </Button>
        </div>
      )}
    </CardContent>
  </Card>
);

const BenchmarkResultsCard = ({ 
  data, 
  onNavigate 
}: { 
  data: DashboardData['benchmarks'];
  onNavigate: () => void;
}) => (
  <Card className="relative overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6">
      <CardTitle className="text-sm font-medium">Recent Benchmarks</CardTitle>
      <Trophy className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent className="p-6 pt-0">
      {data.loading ? (
        <div className="space-y-3">
          <Skeleton className="h-8 w-12" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-28" />
        </div>
      ) : data.error ? (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertTriangle className="h-4 w-4" />
          <span>Failed to load</span>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-2xl font-bold">{data.recentRuns}</div>
          <div className="text-xs text-muted-foreground">Recent Runs</div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Avg Score</span>
              <span className="text-sm font-medium">{data.avgScore}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Best Model</span>
              <Badge variant="secondary" className="text-xs">
                {data.bestModel}
              </Badge>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onNavigate}
            className="w-full mt-4 gap-2"
          >
            View Results
            <ExternalLink className="h-3 w-3" />
          </Button>
        </div>
      )}
    </CardContent>
  </Card>
);

// Main Unified Dashboard Component
export default function UnifiedDashboard({
  onNavigate
}: {
  onNavigate?: (view: string) => void;
}) {
  const [data, setData] = useState<DashboardData>({
    costs: { totalCost: 0, monthlyBudget: 0, budgetUsage: 0, trend: 'stable', loading: true, error: null },
    models: { totalModels: 0, topPerformer: '', avgAccuracy: 0, loading: true, error: null },
    reality: { overallScore: 0, trend: 'stable', category: '', loading: true, error: null },
    analyzers: { totalAnalyzers: 0, activeCount: 0, criticalIssues: 0, loading: true, error: null },
    patterns: { totalPatterns: 0, newThisWeek: 0, riskLevel: 'low', loading: true, error: null },
    benchmarks: { recentRuns: 0, avgScore: 0, bestModel: '', loading: true, error: null }
  });

  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeView, setActiveView] = useState('overview');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Fetch data for each section
  const fetchCostData = useCallback(async () => {
    try {
      setData(prev => ({ ...prev, costs: { ...prev.costs, loading: true, error: null } }));
      const dashboard = await mockApiServices.getDashboard();
      setData(prev => ({
        ...prev,
        costs: {
          totalCost: dashboard.totalCost,
          monthlyBudget: dashboard.budgetUsage.total,
          budgetUsage: dashboard.budgetUsage.percentage,
          trend: dashboard.totalCost > dashboard.projectedMonthlyCost ? 'down' : 'up',
          loading: false,
          error: null
        }
      }));
    } catch (error) {
      setData(prev => ({
        ...prev,
        costs: { ...prev.costs, loading: false, error: 'Failed to load cost data' }
      }));
    }
  }, []);

  const fetchModelData = useCallback(async () => {
    try {
      setData(prev => ({ ...prev, models: { ...prev.models, loading: true, error: null } }));
      const profiles = await mockApiServices.getModelProfiles();
      const avgAccuracy = profiles.reduce((sum, model) => sum + (model.performance.accuracy * 100), 0) / profiles.length;
      const topPerformer = profiles.sort((a, b) => b.performance.accuracy - a.performance.accuracy)[0];
      
      setData(prev => ({
        ...prev,
        models: {
          totalModels: profiles.length,
          topPerformer: topPerformer?.name || 'Unknown',
          avgAccuracy: Math.round(avgAccuracy),
          loading: false,
          error: null
        }
      }));
    } catch (error) {
      setData(prev => ({
        ...prev,
        models: { ...prev.models, loading: false, error: 'Failed to load model data' }
      }));
    }
  }, []);

  const fetchRealityData = useCallback(async () => {
    try {
      setData(prev => ({ ...prev, reality: { ...prev.reality, loading: true, error: null } }));
      const score = await mockApiServices.getQuickScore({
        codebase: { languages: ['javascript'], size: 'medium', complexity: 'medium', domain: 'web' },
        currentPractices: { testingApproach: ['unit'], codeReviewProcess: 'manual', deploymentFrequency: 'weekly', monitoringLevel: 'basic' }
      });
      
      setData(prev => ({
        ...prev,
        reality: {
          overallScore: score.overall,
          trend: score.trend,
          category: score.industryComparison.category,
          loading: false,
          error: null
        }
      }));
    } catch (error) {
      setData(prev => ({
        ...prev,
        reality: { ...prev.reality, loading: false, error: 'Failed to load reality data' }
      }));
    }
  }, []);

  const fetchAnalyzerData = useCallback(async () => {
    try {
      setData(prev => ({ ...prev, analyzers: { ...prev.analyzers, loading: true, error: null } }));
      const analyzers = await mockApiServices.getAnalyzers();
      const activeCount = analyzers.filter(a => a.enabled).length;
      
      setData(prev => ({
        ...prev,
        analyzers: {
          totalAnalyzers: analyzers.length,
          activeCount,
          criticalIssues: 0, // Would come from analysis results
          loading: false,
          error: null
        }
      }));
    } catch (error) {
      setData(prev => ({
        ...prev,
        analyzers: { ...prev.analyzers, loading: false, error: 'Failed to load analyzer data' }
      }));
    }
  }, []);

  const fetchPatternData = useCallback(async () => {
    try {
      setData(prev => ({ ...prev, patterns: { ...prev.patterns, loading: true, error: null } }));
      const stats = await mockApiServices.getStatistics();
      
      setData(prev => ({
        ...prev,
        patterns: {
          totalPatterns: stats.total_patterns,
          newThisWeek: 42, // Mock data - would come from API
          riskLevel: 'medium', // Would be calculated from severity breakdown
          loading: false,
          error: null
        }
      }));
    } catch (error) {
      setData(prev => ({
        ...prev,
        patterns: { ...prev.patterns, loading: false, error: 'Failed to load pattern data' }
      }));
    }
  }, []);

  const fetchBenchmarkData = useCallback(async () => {
    try {
      setData(prev => ({ ...prev, benchmarks: { ...prev.benchmarks, loading: true, error: null } }));
      const leaderboard = await mockApiServices.getLeaderboard('humaneval', 5);
      
      setData(prev => ({
        ...prev,
        benchmarks: {
          recentRuns: leaderboard.total_entries,
          avgScore: Math.round(leaderboard.entries.reduce((sum, entry) => sum + entry.score, 0) / leaderboard.entries.length),
          bestModel: leaderboard.entries[0]?.model_name || 'Unknown',
          loading: false,
          error: null
        }
      }));
    } catch (error) {
      setData(prev => ({
        ...prev,
        benchmarks: { ...prev.benchmarks, loading: false, error: 'Failed to load benchmark data' }
      }));
    }
  }, []);

  // Fetch all data
  const fetchAllData = useCallback(async () => {
    setIsRefreshing(true);
    await Promise.all([
      fetchCostData(),
      fetchModelData(),
      fetchRealityData(),
      fetchAnalyzerData(),
      fetchPatternData(),
      fetchBenchmarkData()
    ]);
    setLastUpdated(new Date());
    setIsRefreshing(false);
  }, [fetchCostData, fetchModelData, fetchRealityData, fetchAnalyzerData, fetchPatternData, fetchBenchmarkData]);

  // Initial load
  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(fetchAllData, 30000);
    return () => clearInterval(interval);
  }, [fetchAllData]);

  // Manual refresh
  const handleRefresh = () => {
    if (!isRefreshing) {
      fetchAllData();
    }
  };

  // Navigation handlers
  const handleNavigate = (view: string) => {
    if (onNavigate) {
      onNavigate(view);
    } else {
      // Dispatch custom event for navigation
      window.dispatchEvent(new CustomEvent('navigate-to', { detail: view }));
    }
  };

  // New missing button handlers for UnifiedDashboard
  const setActiveViewHandler = (viewName: string) => {
    setActiveView(viewName);
    showToast(`Switched to ${viewName} view`);
    console.log(`Active view changed to: ${viewName}`);
  };

  const exportSection = (sectionName: string) => {
    const sectionData = {
      [sectionName]: data[sectionName as keyof DashboardData],
      exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(sectionData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${sectionName}-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    showToast(`${sectionName} data exported successfully`);
  };

  const setFilter = (filterType: string, value: string) => {
    setSelectedFilter(value);
    showToast(`Filter applied: ${filterType} = ${value}`);
    console.log(`Filter set: ${filterType} = ${value}`);
    // Refresh data with new filter
    fetchAllData();
  };

  const openUnifiedSettings = () => {
    showToast('Opening unified dashboard settings');
    console.log('Unified settings requested');
  };

  const openUnifiedHelp = () => {
    showToast('Opening unified dashboard help');
    console.log('Unified help requested');
  };

  const refreshUnifiedDashboard = () => {
    handleRefresh();
    showToast('Unified dashboard refreshed');
  };

  const toggleUnifiedFullScreen = () => {
    if (typeof document !== 'undefined') {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().then(() => {
          showToast('Entered full screen mode');
        }).catch(() => {
          showToast('Could not enter full screen mode', 'error');
        });
      } else {
        document.exitFullscreen().then(() => {
          showToast('Exited full screen mode');
        });
      }
    }
  };

  const shareUnifiedDashboard = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Unified AI Dashboard',
          text: 'Check out this comprehensive AI development dashboard',
          url: window.location.href
        });
        showToast('Unified dashboard shared successfully');
      } catch (error) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href);
          showToast('Dashboard link copied to clipboard');
        }
      }
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Dashboard link copied to clipboard');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-foreground">Unified Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Real-time overview of all integrated systems
          </p>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
          </div>
          
          {/* Export Section Buttons */}
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportSection('costs')}
              className="gap-1"
            >
              <Download className="h-3 w-3" />
              Export Costs
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportSection('models')}
              className="gap-1"
            >
              <FileText className="h-3 w-3" />
              Export Models
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportSection('analyzers')}
              className="gap-1"
            >
              <BarChart3 className="h-3 w-3" />
              Export Analytics
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportSection('patterns')}
              className="gap-1"
            >
              <TrendingUp className="h-3 w-3" />
              Export Patterns
            </Button>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFilter('timeframe', selectedFilter === 'week' ? 'month' : 'week')}
              className="gap-1"
            >
              <Filter className="h-3 w-3" />
              Time ({selectedFilter === 'week' ? 'Month' : 'Week'})
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFilter('status', selectedFilter === 'active' ? 'all' : 'active')}
              className="gap-1"
            >
              <CheckCircle className="h-3 w-3" />
              Status ({selectedFilter === 'active' ? 'All' : 'Active'})
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFilter('priority', selectedFilter === 'high' ? 'all' : 'high')}
              className="gap-1"
            >
              <AlertTriangle className="h-3 w-3" />
              Priority ({selectedFilter === 'high' ? 'All' : 'High'})
            </Button>
          </div>
          
          {/* Control Buttons */}
          <Button
            variant="ghost"
            size="sm"
            onClick={openUnifiedSettings}
            className="gap-1"
          >
            <Settings className="h-3 w-3" />
            Settings
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={openUnifiedHelp}
            className="gap-1"
          >
            <HelpCircle className="h-3 w-3" />
            Help
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={refreshUnifiedDashboard}
            disabled={isRefreshing}
            className="gap-2"
          >
            {isRefreshing ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <RefreshCw className="h-3 w-3" />
            )}
            Refresh
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleUnifiedFullScreen}
            className="gap-1"
          >
            <Maximize className="h-3 w-3" />
            Full Screen
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={shareUnifiedDashboard}
            className="gap-1"
          >
            <Share2 className="h-3 w-3" />
            Share
          </Button>
        </div>
      </div>

      {/* View Switcher Buttons */}
      <div className="flex items-center gap-2 p-1 bg-muted rounded-lg w-fit">
        <Button
          variant={activeView === 'overview' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveViewHandler('overview')}
          className="gap-2"
        >
          <BarChart3 className="h-4 w-4" />
          Overview
        </Button>
        <Button
          variant={activeView === 'costs' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveViewHandler('costs')}
          className="gap-2"
        >
          <DollarSign className="h-4 w-4" />
          Costs
        </Button>
        <Button
          variant={activeView === 'models' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveViewHandler('models')}
          className="gap-2"
        >
          <Brain className="h-4 w-4" />
          Models
        </Button>
        <Button
          variant={activeView === 'security' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveViewHandler('security')}
          className="gap-2"
        >
          <Shield className="h-4 w-4" />
          Security
        </Button>
        <Button
          variant={activeView === 'analytics' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveViewHandler('analytics')}
          className="gap-2"
        >
          <Activity className="h-4 w-4" />
          Analytics
        </Button>
        <Button
          variant={activeView === 'performance' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveViewHandler('performance')}
          className="gap-2"
        >
          <Trophy className="h-4 w-4" />
          Performance
        </Button>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ErrorBoundary level="component">
          <CostMetricsCard 
            data={data.costs} 
            onNavigate={() => handleNavigate('cost-analysis')} 
          />
        </ErrorBoundary>

        <ErrorBoundary level="component">
          <ModelPerformanceCard 
            data={data.models} 
            onNavigate={() => handleNavigate('model-intelligence')} 
          />
        </ErrorBoundary>

        <ErrorBoundary level="component">
          <RealityCheckCard 
            data={data.reality} 
            onNavigate={() => handleNavigate('reality-check')} 
          />
        </ErrorBoundary>

        <ErrorBoundary level="component">
          <AnalyzersCard 
            data={data.analyzers} 
            onNavigate={() => handleNavigate('analyzer-dashboard')} 
          />
        </ErrorBoundary>

        <ErrorBoundary level="component">
          <PatternInsightsCard 
            data={data.patterns} 
            onNavigate={() => handleNavigate('pattern-intelligence')} 
          />
        </ErrorBoundary>

        <ErrorBoundary level="component">
          <BenchmarkResultsCard 
            data={data.benchmarks} 
            onNavigate={() => handleNavigate('benchmark-suite')} 
          />
        </ErrorBoundary>
      </div>

      {/* Status Indicator */}
      {isRefreshing && (
        <div className="fixed bottom-4 right-4 bg-background border rounded-lg p-4 shadow-lg">
          <div className="flex items-center gap-2 text-sm">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            <span>Updating dashboard...</span>
          </div>
        </div>
      )}
    </div>
  );
}