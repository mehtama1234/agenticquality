import { useState, useEffect } from 'react';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Progress } from '../ui/progress';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Bell, 
  BarChart3,
  PieChart,
  Users,
  AlertTriangle,
  CheckCircle,
  Info,
  Zap,
  Calendar,
  RefreshCw,
  Code,
  GitBranch,
  FileCode,
  Bug,
  GitPullRequest,
  Clock,
  Settings,
  HelpCircle,
  Share2,
  Filter,
  DollarSign as DollarSignIcon,
  Maximize
} from 'lucide-react';
import { CostSummaryCard } from './cost/CostSummaryCard';
import { LiveCostTicker } from './cost/LiveCostTicker';
import { CostBreakdownCharts } from './cost/CostBreakdownCharts';
import { TeamCostsTable } from './cost/TeamCostsTable';
import { OptimizationPanel } from './cost/OptimizationPanel';
import { BudgetAlertsSection } from './cost/BudgetAlertsSection';
import { QuickActionsToolbar } from './cost/QuickActionsToolbar';

// Simple toast implementation for browser-safe notifications
const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
  console.log(`Toast ${type}: ${message}`);
  // Fallback to simple alert for now to prevent process errors
  if (typeof window !== 'undefined') {
    // Could implement a simple notification system here if needed
  }
};

interface CodeCostDashboardData {
  currentMonth: {
    totalSpend: number;
    projectedCost: number;
    budgetUtilized: number;
    savingsPotential: number;
    trend: 'up' | 'down';
    trendPercentage: number;
    // Code-specific metrics
    codeCompletions: number;
    debuggingSessions: number;
    codeReviews: number;
    costPerKLOC: number;
    costPerFunction: number;
    costPerPR: number;
    timesSaved: number; // hours saved * hourly rate
  };
  breakdown: {
    byLanguage: Array<{ language: string; cost: number; percentage: number; linesOfCode: number; }>;
    byTaskType: Array<{ taskType: string; cost: number; percentage: number; count: number; }>;
    byRepository: Array<{ repo: string; cost: number; percentage: number; commits: number; }>;
    daily: Array<{ date: string; cost: number; transactions: number; }>;
  };
  teams: Array<{
    id: string;
    name: string;
    totalCost: number;
    memberCount: number;
    avgCostPerMember: number;
    trend: number[];
    // Code-specific team metrics
    repositoriesActive: number;
    primaryLanguage: string;
    avgFunctionsPerDay: number;
  }>;
  optimizations: Array<{
    id: string;
    title: string;
    description: string;
    potentialSavings: number;
    savingsPercentage: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    category: string;
  }>;
  alerts: Array<{
    id: string;
    type: 'critical' | 'warning' | 'info';
    title: string;
    message: string;
    threshold: number;
    currentSpend: number;
    budgetRemaining: number;
  }>;
  repositoryHeatMap: Array<{
    path: string;
    cost: number;
    usage: 'low' | 'medium' | 'high';
    files: Array<{
      name: string;
      extension: string;
      cost: number;
      aiUsage: number;
    }>;
  }>;
}

export function CostDashboard() {
  const [data, setData] = useState<CodeCostDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedView, setSelectedView] = useState<'overview' | 'repository' | 'language' | 'task'>('overview');
  const [costPeriod, setCostPeriod] = useState('month');
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setIsRefreshing(true);
      const response = await fetch('http://localhost:47890/api/v1/costs/code-dashboard');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch dashboard data: ${response.status}`);
      }
      
      const dashboardData = await response.json();
      setData(dashboardData);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      console.error('Error fetching code cost dashboard data:', err);
      setError('Failed to load cost data. Using mock data for demo.');
      
      // Fallback to mock code-focused data
      setData({
        currentMonth: {
          totalSpend: 2847.32,
          projectedCost: 3200.00,
          budgetUtilized: 71.2,
          savingsPotential: 420.15,
          trend: 'up',
          trendPercentage: 12.3,
          // Code-specific metrics
          codeCompletions: 3421,
          debuggingSessions: 1023,
          codeReviews: 790,
          costPerKLOC: 28.47, // Cost per 1000 lines of code
          costPerFunction: 1.42,
          costPerPR: 3.60,
          timesSaved: 2040 // hours saved
        },
        breakdown: {
          byLanguage: [
            { language: 'Python', cost: 1281.29, percentage: 45.0, linesOfCode: 45023 },
            { language: 'JavaScript', cost: 854.20, percentage: 30.0, linesOfCode: 32157 },
            { language: 'TypeScript', cost: 427.10, percentage: 15.0, linesOfCode: 18945 },
            { language: 'Go', cost: 199.64, percentage: 7.0, linesOfCode: 8234 },
            { language: 'Rust', cost: 85.09, percentage: 3.0, linesOfCode: 3892 }
          ],
          byTaskType: [
            { taskType: 'Code Completion', cost: 1247.88, percentage: 43.8, count: 3421 },
            { taskType: 'Debugging', cost: 892.44, percentage: 31.4, count: 1023 },
            { taskType: 'Code Review', cost: 445.20, percentage: 15.6, count: 790 },
            { taskType: 'Refactoring', cost: 189.67, percentage: 6.7, count: 342 },
            { taskType: 'Documentation', cost: 72.13, percentage: 2.5, count: 156 }
          ],
          byRepository: [
            { repo: 'frontend-app', cost: 892.44, percentage: 31.4, commits: 234 },
            { repo: 'backend-api', cost: 711.95, percentage: 25.0, commits: 189 },
            { repo: 'ml-pipeline', cost: 569.56, percentage: 20.0, commits: 145 },
            { repo: 'data-processing', cost: 427.17, percentage: 15.0, commits: 98 },
            { repo: 'mobile-app', cost: 246.20, percentage: 8.6, commits: 76 }
          ],
          daily: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            cost: 50 + Math.random() * 100,
            transactions: Math.floor(20 + Math.random() * 80)
          }))
        },
        teams: [
          {
            id: 'team-1',
            name: 'Frontend Team',
            totalCost: 892.44,
            memberCount: 6,
            avgCostPerMember: 148.74,
            trend: [120, 135, 142, 148, 149],
            repositoriesActive: 3,
            primaryLanguage: 'TypeScript',
            avgFunctionsPerDay: 24.5
          },
          {
            id: 'team-2', 
            name: 'Backend Team',
            totalCost: 1247.88,
            memberCount: 8,
            avgCostPerMember: 155.99,
            trend: [140, 145, 150, 155, 156],
            repositoriesActive: 5,
            primaryLanguage: 'Python',
            avgFunctionsPerDay: 31.2
          },
          {
            id: 'team-3',
            name: 'AI/ML Team', 
            totalCost: 607.00,
            memberCount: 4,
            avgCostPerMember: 151.75,
            trend: [100, 110, 130, 145, 152],
            repositoriesActive: 2,
            primaryLanguage: 'Python',
            avgFunctionsPerDay: 18.7
          }
        ],
        optimizations: [
          {
            id: 'opt-1',
            title: 'Use Smaller Models for Simple Code Tasks',
            description: 'Switch to GPT-3.5-turbo for variable naming and simple function generation',
            potentialSavings: 245.30,
            savingsPercentage: 18.5,
            difficulty: 'Easy',
            category: 'Model Selection'
          },
          {
            id: 'opt-2',
            title: 'Cache Code Context Between Sessions',
            description: 'Implement smart caching for similar code patterns and functions',
            potentialSavings: 156.80,
            savingsPercentage: 12.2,
            difficulty: 'Medium',
            category: 'Infrastructure'
          },
          {
            id: 'opt-3',
            title: 'Optimize Code Prompts Length',
            description: 'Reduce context window size for code completion tasks',
            potentialSavings: 89.45,
            savingsPercentage: 8.1,
            difficulty: 'Hard',
            category: 'Optimization'
          }
        ],
        alerts: [
          {
            id: 'alert-1',
            type: 'critical',
            title: 'Repository Budget Exceeded',
            message: 'ml-pipeline repo has exceeded 90% of monthly AI budget',
            threshold: 90,
            currentSpend: 569.56,
            budgetRemaining: 30.44
          },
          {
            id: 'alert-2',
            type: 'warning', 
            title: 'High Debug Usage Detected',
            message: 'Debugging costs increased 45% this week - consider training',
            threshold: 75,
            currentSpend: 892.44,
            budgetRemaining: 207.56
          },
          {
            id: 'alert-3',
            type: 'info',
            title: 'Code Efficiency Opportunity',
            message: 'Switch 25% of simple completions to GPT-3.5 to save $245/month',
            threshold: 0,
            currentSpend: 0,
            budgetRemaining: 245.30
          }
        ],
        repositoryHeatMap: [
          {
            path: 'src/components',
            cost: 234.56,
            usage: 'high',
            files: [
              { name: 'Dashboard.tsx', extension: '.tsx', cost: 45.23, aiUsage: 87 },
              { name: 'UserProfile.tsx', extension: '.tsx', cost: 32.11, aiUsage: 72 },
              { name: 'Navigation.tsx', extension: '.tsx', cost: 28.90, aiUsage: 65 }
            ]
          },
          {
            path: 'src/services',
            cost: 187.42,
            usage: 'medium',
            files: [
              { name: 'api.ts', extension: '.ts', cost: 67.32, aiUsage: 78 },
              { name: 'auth.ts', extension: '.ts', cost: 54.21, aiUsage: 65 },
              { name: 'utils.ts', extension: '.ts', cost: 41.89, aiUsage: 58 }
            ]
          },
          {
            path: 'src/utils',
            cost: 89.34,
            usage: 'low',
            files: [
              { name: 'helpers.ts', extension: '.ts', cost: 23.45, aiUsage: 34 },
              { name: 'constants.ts', extension: '.ts', cost: 12.67, aiUsage: 23 },
              { name: 'types.ts', extension: '.ts', cost: 8.92, aiUsage: 18 }
            ]
          }
        ]
      });
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  // Initial data load
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(fetchDashboardData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    fetchDashboardData();
  };

  // New missing button handlers for CostDashboard
  const openCostBreakdown = () => {
    showToast('Opening detailed cost breakdown');
    console.log('Cost breakdown requested');
    // Navigate to detailed breakdown view
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'cost-breakdown' }));
  };

  const openBudgetModal = () => {
    setBudgetModalOpen(true);
    showToast('Opening budget configuration');
    console.log('Budget modal opened');
  };

  const exportCostData = () => {
    const exportData = {
      costs: data?.currentMonth,
      breakdown: data?.breakdown,
      teams: data?.teams,
      exportedAt: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cost-data-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    showToast('Cost data exported successfully', 'success');
  };

  const setCostPeriodHandler = (period: string) => {
    setCostPeriod(period);
    showToast(`Cost period filter changed to ${period}`);
    // Refresh data with new period
    fetchDashboardData();
  };

  const openAlertSettings = () => {
    showToast('Opening alert settings');
    console.log('Alert settings requested');
    // Open alert configuration modal
  };

  const openCostOptimizer = () => {
    showToast('Opening cost optimizer');
    console.log('Cost optimizer requested');
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'cost-optimizer' }));
  };

  const openModelComparison = () => {
    showToast('Opening model cost comparison');
    console.log('Model comparison requested');
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'model-comparison' }));
  };

  const downloadCostReport = async () => {
    try {
      showToast('Generating cost report...');
      
      // Mock report generation
      const reportContent = `
Cost Report - ${new Date().toLocaleDateString()}
==================================

Total Spend: $${data?.currentMonth.totalSpend.toFixed(2) || '0.00'}
Budget Utilized: ${data?.currentMonth.budgetUtilized || 0}%
Code Completions: ${data?.currentMonth.codeCompletions || 0}
Cost per KLOC: $${data?.currentMonth.costPerKLOC?.toFixed(2) || '0.00'}

Top Languages by Cost:
${data?.breakdown.byLanguage?.map(lang => 
  `- ${lang.language}: $${lang.cost.toFixed(2)} (${lang.percentage}%)`
).join('\n') || 'No data available'}
      `;
      
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cost-report-${new Date().toISOString().split('T')[0]}.txt`;
      link.click();
      URL.revokeObjectURL(url);
      
      showToast('Cost report downloaded successfully', 'success');
    } catch (error) {
      showToast('Failed to download cost report', 'error');
      console.error('Download error:', error);
    }
  };

  const openCostDashboardSettings = () => {
    showToast('Opening cost dashboard settings');
    console.log('Cost dashboard settings requested');
  };

  const openCostHelp = () => {
    showToast('Opening cost dashboard help');
    console.log('Cost help requested');
  };

  const refreshCostDashboard = () => {
    handleRefresh();
    showToast('Cost dashboard refreshed', 'success');
  };

  const shareCostDashboard = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'AI Code Cost Dashboard',
          text: `Code development costs: $${data?.currentMonth.totalSpend.toFixed(2) || '0.00'} spent this month`,
          url: window.location.href
        });
        showToast('Cost dashboard shared successfully', 'success');
      } catch (error) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href);
          showToast('Dashboard link copied to clipboard', 'success');
        }
      }
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Dashboard link copied to clipboard', 'success');
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-6 bg-muted rounded w-48 mb-2"></div>
            <div className="h-4 bg-muted rounded w-32"></div>
          </div>
          <div className="h-9 bg-muted rounded w-24"></div>
        </div>
        
        {/* Loading skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="p-6">
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-24"></div>
                <div className="h-8 bg-muted rounded w-32"></div>
                <div className="h-3 bg-muted rounded w-full"></div>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="h-64 bg-muted rounded"></div>
          </Card>
          <Card className="p-6">
            <div className="h-64 bg-muted rounded"></div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary level="component">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl font-medium text-foreground">Code Cost Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Monitor AI-assisted development costs and optimize code generation spending
            </p>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={openCostBreakdown}
              className="gap-2"
            >
              <BarChart3 className="h-4 w-4" />
              View Breakdown
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={openBudgetModal}
              className="gap-2"
            >
              <DollarSignIcon className="h-4 w-4" />
              Set Budget
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={exportCostData}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Export Costs
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCostPeriodHandler(costPeriod === 'month' ? 'week' : 'month')}
              className="gap-2"
            >
              <Filter className="h-4 w-4" />
              Filter ({costPeriod})
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={openAlertSettings}
              className="gap-2"
            >
              <Bell className="h-4 w-4" />
              Alert Settings
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={openCostOptimizer}
              className="gap-2"
            >
              <Zap className="h-4 w-4" />
              Optimize Costs
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={openModelComparison}
              className="gap-2"
            >
              <PieChart className="h-4 w-4" />
              Compare Models
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={downloadCostReport}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Download Report
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={openCostDashboardSettings}
              className="gap-2"
            >
              <Settings className="h-4 w-4" />
              Settings
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={openCostHelp}
              className="gap-2"
            >
              <HelpCircle className="h-4 w-4" />
              Help
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={shareCostDashboard}
              className="gap-2"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>

            <QuickActionsToolbar />
          </div>
        </div>

        {/* View Selection Tabs */}
        <div className="flex items-center gap-2 p-1 bg-muted rounded-lg w-fit">
          <Button
            variant={selectedView === 'overview' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedView('overview')}
            className="gap-2"
          >
            <BarChart3 className="h-4 w-4" />
            Overview
          </Button>
          <Button
            variant={selectedView === 'repository' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedView('repository')}
            className="gap-2"
          >
            <GitBranch className="h-4 w-4" />
            By Repo
          </Button>
          <Button
            variant={selectedView === 'language' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedView('language')}
            className="gap-2"
          >
            <Code className="h-4 w-4" />
            By Language
          </Button>
          <Button
            variant={selectedView === 'task' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedView('task')}
            className="gap-2"
          >
            <FileCode className="h-4 w-4" />
            By Task
          </Button>
        </div>

        {/* Error Banner */}
        {error && (
          <Card className="p-4 border-warning bg-warning/5">
            <div className="flex items-center gap-2 text-sm">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <span className="text-foreground">{error}</span>
            </div>
          </Card>
        )}

        {/* Last Updated */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          Last updated: {lastUpdated.toLocaleTimeString()}
        </div>

        {data && (
          <>
            {/* Code-Specific Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Code Completions */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Code className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">Code Completions</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    This Month
                  </Badge>
                </div>
                
                <div className="space-y-1">
                  <div className="text-xl font-medium text-foreground">
                    {data.currentMonth.codeCompletions.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    AI-generated code snippets
                  </div>
                </div>
              </Card>

              {/* Cost per KLOC */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <DollarSign className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-sm text-muted-foreground">Cost per KLOC</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Avg
                  </Badge>
                </div>
                
                <div className="space-y-1">
                  <div className="text-xl font-medium text-foreground">
                    ${data.currentMonth.costPerKLOC.toFixed(2)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Per 1,000 lines of code
                  </div>
                </div>
              </Card>

              {/* Time Saved */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-success/10 rounded-lg">
                      <Clock className="h-4 w-4 text-success" />
                    </div>
                    <span className="text-sm text-muted-foreground">Time Saved</span>
                  </div>
                  <Badge variant="outline" className="text-xs text-success">
                    Estimated
                  </Badge>
                </div>
                
                <div className="space-y-1">
                  <div className="text-xl font-medium text-foreground">
                    {data.currentMonth.timesSaved.toLocaleString()}h
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Developer hours saved
                  </div>
                </div>
              </Card>

              {/* Cost per PR */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-warning/10 rounded-lg">
                      <GitPullRequest className="h-4 w-4 text-warning" />
                    </div>
                    <span className="text-sm text-muted-foreground">Cost per PR</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Avg
                  </Badge>
                </div>
                
                <div className="space-y-1">
                  <div className="text-xl font-medium text-foreground">
                    ${data.currentMonth.costPerPR.toFixed(2)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Per pull request
                  </div>
                </div>
              </Card>
            </div>

            {/* Traditional Summary Cards */}
            <CostSummaryCard data={data.currentMonth} />

            {/* Live Cost Ticker */}
            <LiveCostTicker />

            {/* Repository Heat Map - NEW */}
            {selectedView === 'repository' && (
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <GitBranch className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-foreground">Repository Heat Map</h3>
                    <p className="text-xs text-muted-foreground">AI usage intensity by repository structure</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {data.repositoryHeatMap.map((folder, index) => (
                    <div key={index} className="space-y-2">
                      <div className={`flex items-center justify-between p-3 rounded-lg border-l-4 ${
                        folder.usage === 'high' ? 'border-l-destructive bg-destructive/5' :
                        folder.usage === 'medium' ? 'border-l-warning bg-warning/5' :
                        'border-l-success bg-success/5'
                      }`}>
                        <div className="flex items-center gap-3">
                          <GitBranch className="h-4 w-4 text-primary" />
                          <div>
                            <div className="text-sm font-medium text-foreground">{folder.path}</div>
                            <div className="text-xs text-muted-foreground">
                              {folder.files.length} files • ${folder.cost.toFixed(2)} spent
                            </div>
                          </div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            folder.usage === 'high' ? 'text-destructive' :
                            folder.usage === 'medium' ? 'text-warning' :
                            'text-success'
                          }`}
                        >
                          {folder.usage} usage
                        </Badge>
                      </div>
                      
                      <div className="ml-6 space-y-1">
                        {folder.files.slice(0, 3).map((file, fileIndex) => (
                          <div key={fileIndex} className="flex items-center justify-between p-2 text-sm bg-muted/30 rounded">
                            <div className="flex items-center gap-2">
                              <FileCode className="h-3 w-3 text-muted-foreground" />
                              <span className="text-foreground">{file.name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span>${file.cost.toFixed(2)}</span>
                              <div className={`w-2 h-2 rounded-full ${
                                file.aiUsage > 70 ? 'bg-destructive' :
                                file.aiUsage > 40 ? 'bg-warning' :
                                'bg-success'
                              }`} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Charts Section - Takes 2 columns */}
              <div className="lg:col-span-2 space-y-6">
                <CostBreakdownCharts 
                  modelBreakdown={
                    selectedView === 'language' ? data.breakdown.byLanguage.map(lang => ({
                      model: lang.language,
                      cost: lang.cost,
                      percentage: lang.percentage
                    })) :
                    selectedView === 'task' ? data.breakdown.byTaskType.map(task => ({
                      model: task.taskType,
                      cost: task.cost,
                      percentage: task.percentage
                    })) :
                    selectedView === 'repository' ? data.breakdown.byRepository.map(repo => ({
                      model: repo.repo,
                      cost: repo.cost,
                      percentage: repo.percentage
                    })) :
                    data.breakdown.byLanguage.map(lang => ({
                      model: lang.language,
                      cost: lang.cost,
                      percentage: lang.percentage
                    }))
                  }
                  dailyTrend={data.breakdown.daily}
                  chartTitle={
                    selectedView === 'language' ? 'Cost by Programming Language' :
                    selectedView === 'task' ? 'Cost by Code Task Type' :
                    selectedView === 'repository' ? 'Cost by Repository' :
                    'Cost by Programming Language'
                  }
                />
              </div>

              {/* Sidebar - Takes 1 column */}
              <div className="space-y-6">
                <BudgetAlertsSection alerts={data.alerts} />
                <OptimizationPanel optimizations={data.optimizations} />
              </div>
            </div>

            {/* Enhanced Team Costs Table with Code Metrics */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-medium text-foreground">Team Development Costs</h3>
                  <p className="text-xs text-muted-foreground">AI assistance costs by development team</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-3 text-sm font-medium text-muted-foreground">Team</th>
                      <th className="text-right p-3 text-sm font-medium text-muted-foreground">Total Cost</th>
                      <th className="text-right p-3 text-sm font-medium text-muted-foreground">Cost/Dev</th>
                      <th className="text-center p-3 text-sm font-medium text-muted-foreground">Primary Lang</th>
                      <th className="text-right p-3 text-sm font-medium text-muted-foreground">Active Repos</th>
                      <th className="text-right p-3 text-sm font-medium text-muted-foreground">Funcs/Day</th>
                      <th className="text-center p-3 text-sm font-medium text-muted-foreground">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.teams.map((team) => (
                      <tr key={team.id} className="border-b border-border hover:bg-muted/30">
                        <td className="p-3">
                          <div>
                            <div className="text-sm font-medium text-foreground">{team.name}</div>
                            <div className="text-xs text-muted-foreground">{team.memberCount} developers</div>
                          </div>
                        </td>
                        <td className="p-3 text-right">
                          <div className="text-sm font-medium text-foreground">
                            ${team.totalCost.toFixed(2)}
                          </div>
                        </td>
                        <td className="p-3 text-right">
                          <div className="text-sm text-foreground">
                            ${team.avgCostPerMember.toFixed(2)}
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <Badge variant="outline" className="text-xs">
                            {team.primaryLanguage}
                          </Badge>
                        </td>
                        <td className="p-3 text-right">
                          <div className="text-sm text-foreground">
                            {team.repositoriesActive}
                          </div>
                        </td>
                        <td className="p-3 text-right">
                          <div className="text-sm text-foreground">
                            {team.avgFunctionsPerDay.toFixed(1)}
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <div className="flex items-center justify-center">
                            {team.trend[team.trend.length - 1] > team.trend[0] ? (
                              <TrendingUp className="h-4 w-4 text-destructive" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-success" />
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}