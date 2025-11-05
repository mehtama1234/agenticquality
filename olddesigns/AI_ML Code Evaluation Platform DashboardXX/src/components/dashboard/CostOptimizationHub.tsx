import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { Slider } from '../ui/slider';
import { Switch } from '../ui/switch';
import { 
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts';
import { 
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Target,
  Zap,
  ShieldCheck,
  Users,
  Settings,
  ArrowRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  PieChart as PieChartIcon,
  BarChart3,
  Activity,
  Gauge,
  Clock,
  RefreshCw,
  Download,
  Share,
  Calculator,
  Lightbulb,
  ThumbsUp,
  ThumbsDown,
  Shuffle,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Plus,
  Minus,
  Edit,
  Save,
  X
} from 'lucide-react';
import { Tooltip as UITooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { useIsMobile } from '../ui/use-mobile';
import { costService, type CostDashboardData, type OptimizationRecommendation, type CostAlert } from '../../src/lib/api/services/costs';
import { toast } from 'sonner';

const CostOptimizationHub = () => {
  const [activeTab, setActiveTab] = useState('spend-analysis');
  const [selectedOptimizations, setSelectedOptimizations] = useState<number[]>([]);
  const [budgetSliders, setBudgetSliders] = useState<Record<string, number>>({});
  const [scenarioMode, setScenarioMode] = useState(false);
  const isMobile = useIsMobile();
  
  // API State
  const [dashboardData, setDashboardData] = useState<CostDashboardData | null>(null);
  const [optimizations, setOptimizations] = useState<OptimizationRecommendation[]>([]);
  const [alerts, setAlerts] = useState<CostAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Colors for charts - using approved hex values
  const COLORS = {
    primary: '#0066CC',
    accent: '#0052A3', 
    success: '#059669',
    warning: '#D97706',
    danger: '#DC2626',
    secondary: '#6B7280',
    border: '#E5E7EB'
  };

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [dashboardResponse, optimizationsResponse, alertsResponse] = await Promise.all([
          costService.getDashboard(),
          costService.getOptimizationRecommendations({
            targetReduction: 20,
            preservePerformance: true,
            timeframe: 'short_term'
          }),
          costService.getCostAlerts({ limit: 10 })
        ]);

        setDashboardData(dashboardResponse);
        setOptimizations(optimizationsResponse);
        setAlerts(alertsResponse);
        
        toast.success('Cost data loaded successfully');
      } catch (err) {
        console.error('Error loading cost data:', err);
        setError('Failed to load cost data');
        toast.error('Failed to load cost data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Calculate potential monthly savings
  const totalPotentialSavings = useMemo(() => {
    return optimizations.reduce((total, opp) => {
      return total + (selectedOptimizations.includes(parseInt(opp.id)) ? opp.estimatedSavings : 0);
    }, 0);
  }, [selectedOptimizations, optimizations]);

  const currentMonthlySpend = dashboardData?.totalCost || 0;
  const maxPotentialSavings = optimizations.reduce((total, opp) => total + opp.estimatedSavings, 0);

  // Handle optimization selection
  const toggleOptimization = (id: string) => {
    const numId = parseInt(id);
    setSelectedOptimizations(prev => 
      prev.includes(numId) 
        ? prev.filter(optimizationId => optimizationId !== numId)
        : [...prev, numId]
    );
  };

  // Handle alert acknowledgment
  const handleAcknowledgeAlert = async (alertId: string) => {
    try {
      const success = await costService.acknowledgeAlert(alertId);
      if (success) {
        setAlerts(prev => prev.map(alert => 
          alert.id === alertId ? { ...alert, acknowledged: true } : alert
        ));
        toast.success('Alert acknowledged');
      } else {
        toast.error('Failed to acknowledge alert');
      }
    } catch (error) {
      console.error('Error acknowledging alert:', error);
      toast.error('Failed to acknowledge alert');
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-[#DC2626] bg-[#DC2626]/5';
      case 'warning': return 'border-[#D97706] bg-[#D97706]/5';
      case 'info': return 'border-[#0066CC] bg-[#0066CC]/5';
      default: return 'border-[#E5E7EB]';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-[#DC2626]" aria-label="Trending up" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-[#059669]" aria-label="Trending down" />;
      case 'stable': return <Target className="h-4 w-4 text-[#0066CC]" aria-label="Stable" />;
      default: return null;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Quick Win': return 'bg-[#059669]/10 text-[#059669] border-[#059669]/20';
      case 'High Impact': return 'bg-[#0066CC]/10 text-[#0066CC] border-[#0066CC]/20';
      case 'Reliability': return 'bg-[#0066CC]/10 text-[#0066CC] border-[#0066CC]/20';
      default: return 'bg-[#6B7280]/10 text-[#6B7280] border-[#6B7280]/20';
    }
  };

  return (
    <div className={`space-y-8 ${isMobile ? 'px-2' : ''}`}>
      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-[#0066CC]" />
          <p className="text-sm text-[#6B7280]">Loading cost optimization data...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <Alert className="border-[#DC2626] bg-[#DC2626]/5">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {error}
            <Button 
              variant="outline" 
              size="sm" 
              className="ml-4"
              onClick={() => window.location.reload()}
            >
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Content - only show when data is loaded */}
      {!loading && !error && dashboardData && (
        <>
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-xl">Optimize AI Costs Without Sacrificing Quality</h1>
            <p className="text-base text-muted-foreground max-w-4xl mx-auto">
              Intelligent cost management with real-time ROI tracking, automated optimization suggestions, 
              and budget scenario planning to maximize your AI investment returns.
            </p>
          </div>

          {/* Hero Metric - Potential Monthly Savings */}
          <Card className="border-2 border-[#059669]/20 bg-gradient-to-br from-[#059669]/5 to-[#0066CC]/5">
            <CardHeader className="text-center p-6">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="p-3 rounded-full bg-gradient-to-r from-[#059669] to-[#0066CC] text-[#FFFFFF]">
                  <DollarSign className="h-8 w-8" aria-label="Dollar sign" />
                </div>
                <div>
                  <CardTitle className="text-lg">Potential Monthly Savings</CardTitle>
                  <CardDescription className="text-muted-foreground">Based on current usage patterns and optimization opportunities</CardDescription>
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-xl text-[#059669]">
                  ${totalPotentialSavings.toLocaleString()}
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <TrendingDown className="h-4 w-4 text-[#059669]" aria-label="Savings trending down" />
                  <span>
                    {selectedOptimizations.length > 0 
                      ? `${Math.round((totalPotentialSavings / currentMonthlySpend) * 100)}% reduction from current spend`
                      : `Up to ${Math.round((maxPotentialSavings / currentMonthlySpend) * 100)}% reduction possible`
                    }
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg text-[#DC2626]">${currentMonthlySpend.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Current Monthly Spend</div>
                  </div>
                  <div>
                    <div className="text-lg text-[#0066CC]">
                      ${(currentMonthlySpend - totalPotentialSavings).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Optimized Spend</div>
                  </div>
                  <div>
                    <div className="text-lg text-[#0066CC]">
                      {optimizations.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Optimization Opportunities</div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="spend-analysis">Current Spend</TabsTrigger>
              <TabsTrigger value="optimization">Opportunities</TabsTrigger>
              <TabsTrigger value="alerts">Budget Alerts</TabsTrigger>
              <TabsTrigger value="roi-tracking">ROI Tracking</TabsTrigger>
            </TabsList>

            <TabsContent value="spend-analysis" className="space-y-6">
              {/* Spend by Team */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-[#0066CC]" aria-label="Users" />
                      <CardTitle className="text-lg font-medium text-[#1A1A1A]">Current Spend Analysis by Team</CardTitle>
                      <Badge variant="secondary">Live Data</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="gap-2"
                        onClick={() => console.log('Export clicked')}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            console.log('Export clicked');
                          }
                        }}
                        aria-label="Export spending data"
                      >
                        <Download className="h-4 w-4" aria-label="Download" />
                        Export
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="gap-2"
                        onClick={() => console.log('Share clicked')}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            console.log('Share clicked');
                          }
                        }}
                        aria-label="Share spending data"
                      >
                        <Share className="h-4 w-4" aria-label="Share" />
                        Share
                      </Button>
                    </div>
                  </div>
                  <CardDescription className="text-[#6B7280]">
                    Team-based spending breakdown with budget comparisons and trend analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dashboardData?.spendByTeamData.map((team, index) => (
                      <div
                        key={team.team}
                        className={`p-4 border rounded-lg ${team.overBudget ? 'border-[#DC2626]/20 bg-[#DC2626]/5' : 'hover:bg-[#E5E7EB]/50'} transition-colors`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-md ${team.overBudget ? 'bg-[#DC2626]/10' : 'bg-[#0066CC]/10'}`}>
                              <Users className={`h-5 w-5 ${team.overBudget ? 'text-[#DC2626]' : 'text-[#0066CC]'}`} aria-label="Team" />
                            </div>
                            <div>
                              <h3 className="font-medium text-[#1A1A1A]">{team.team}</h3>
                              <div className="flex items-center gap-1 text-sm text-[#6B7280]">
                                {getTrendIcon(team.trend)}
                                <span>{team.percentage}% of total spend</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-medium text-[#1A1A1A]">
                              ${team.spend.toLocaleString()}
                            </div>
                            <div className="text-sm text-[#6B7280]">
                              Budget: ${team.budget.toLocaleString()}
                            </div>
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-[#6B7280]">Budget Usage</span>
                            <span className={team.overBudget ? 'text-[#DC2626] font-medium' : 'text-[#1A1A1A]'}>
                              {Math.round((team.spend / team.budget) * 100)}%
                            </span>
                          </div>
                          <Progress 
                            value={Math.min((team.spend / team.budget) * 100, 100)} 
                            className="h-2"
                            aria-label={`Budget usage: ${Math.round((team.spend / team.budget) * 100)}%`}
                          />
                          {team.overBudget && (
                            <div className="text-xs text-[#DC2626] mt-1">
                              ${(team.spend - team.budget).toLocaleString()} over budget
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 h-80">
                    <h4 className="font-medium mb-4 text-[#1A1A1A]">Spend vs Budget Comparison</h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dashboardData?.spendByTeamData}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="team" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'var(--background)',
                            border: '1px solid var(--border)',
                            borderRadius: '8px'
                          }}
                        />
                        <Legend />
                        <Bar dataKey="budget" fill={COLORS.border} name="Budget" />
                        <Bar dataKey="spend" fill={COLORS.primary} name="Actual Spend" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Spend by Model and Task Type */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-[#0066CC]" aria-label="Settings" />
                      <CardTitle className="text-lg font-medium text-[#1A1A1A]">Spend by Model</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {dashboardData?.spendByModelData.map((model) => (
                        <div key={model.model} className="flex items-center justify-between p-3 bg-[#E5E7EB]/30 rounded-lg">
                          <div>
                            <div className="font-medium text-[#1A1A1A]">{model.model}</div>
                            <div className="text-sm text-[#6B7280]">
                              {model.calls.toLocaleString()} calls • ${model.avgCost} avg
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-[#1A1A1A]">${model.spend.toLocaleString()}</div>
                            <div className="text-sm text-[#6B7280]">{model.percentage}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={dashboardData?.spendByModelData}
                            dataKey="spend"
                            nameKey="model"
                            cx="50%"
                            cy="50%"
                            outerRadius={60}
                            label={({ percentage }) => `${percentage}%`}
                          >
                            {dashboardData?.spendByModelData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={Object.values(COLORS)[index]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-[#D97706]" aria-label="Activity" />
                      <CardTitle className="text-lg font-medium text-[#1A1A1A]">Spend by Task Type</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {dashboardData?.spendByTaskTypeData.map((task) => (
                        <div key={task.taskType} className="flex items-center justify-between p-3 bg-[#E5E7EB]/30 rounded-lg">
                          <div>
                            <div className="font-medium text-[#1A1A1A]">{task.taskType}</div>
                            <div className="text-sm text-[#6B7280]">
                              Quality: {task.avgQuality}% • {task.efficiency} efficiency
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-[#1A1A1A]">${task.spend.toLocaleString()}</div>
                            <div className="text-sm text-[#6B7280]">{task.percentage}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dashboardData?.spendByTaskTypeData} layout="horizontal">
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis type="number" />
                          <YAxis dataKey="taskType" type="category" width={80} />
                          <Tooltip />
                          <Bar dataKey="spend" fill={COLORS.warning} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="optimization" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-[#D97706]" aria-label="Optimization idea" />
                      <CardTitle className="text-lg font-medium text-[#1A1A1A]">Optimization Opportunities</CardTitle>
                      <Badge variant="secondary">
                        {selectedOptimizations.length} Selected
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#059669]/10 text-[#059669] border-[#059669]/20">
                        ${totalPotentialSavings.toLocaleString()}/month potential savings
                      </Badge>
                      <Button 
                        disabled={selectedOptimizations.length === 0}
                        className="gap-2 bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
                        onClick={() => console.log('Implement selected optimizations')}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            console.log('Implement selected optimizations');
                          }
                        }}
                        aria-label="Implement selected optimization opportunities"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-label="Success" />
                        Implement Selected
                      </Button>
                    </div>
                  </div>
                  <CardDescription className="text-[#6B7280]">
                    AI-powered suggestions to reduce costs while maintaining or improving quality
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {optimizations.map((opportunity, index) => (
                      <div
                        key={opportunity.id}
                        className={`p-6 border rounded-lg cursor-pointer transition-all ${
                          selectedOptimizations.includes(parseInt(opportunity.id))
                            ? 'border-[#059669] bg-[#059669]/5'
                            : 'hover:bg-[#E5E7EB]/50'
                        }`}
                        onClick={() => toggleOptimization(opportunity.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleOptimization(opportunity.id);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`Toggle optimization: ${opportunity.title}`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-md mt-1 ${
                              selectedOptimizations.includes(parseInt(opportunity.id))
                                ? 'bg-[#059669]/10'
                                : 'bg-[#D97706]/10'
                            }`}>
                              {selectedOptimizations.includes(parseInt(opportunity.id)) ? (
                                <CheckCircle2 className="h-5 w-5 text-[#059669]" aria-label="Selected" />
                              ) : (
                                <Lightbulb className="h-5 w-5 text-[#D97706]" aria-label="Optimization idea" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-medium text-[#1A1A1A]">{opportunity.title}</h3>
                                <Badge className={getCategoryColor(opportunity.category)}>
                                  {opportunity.category}
                                </Badge>
                              </div>
                              <p className="text-sm text-[#6B7280] mb-3">
                                {opportunity.description}
                              </p>
                              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <span className="font-medium text-[#059669]">Savings:</span>
                                  <div className="text-[#1A1A1A]">${opportunity.estimatedSavings.toLocaleString()}/month</div>
                                </div>
                                <div>
                                  <span className="font-medium text-[#1A1A1A]">Effort:</span>
                                  <div className="text-[#6B7280]">{opportunity.effort}</div>
                                </div>
                                <div>
                                  <span className="font-medium text-[#1A1A1A]">Risk:</span>
                                  <div className={
                                    opportunity.riskLevel === 'Low' ? 'text-[#059669]' :
                                    opportunity.riskLevel === 'Medium' ? 'text-[#D97706]' : 'text-[#DC2626]'
                                  }>
                                    {opportunity.riskLevel}
                                  </div>
                                </div>
                                <div>
                                  <span className="font-medium text-[#1A1A1A]">Quality Impact:</span>
                                  <div className={opportunity.qualityImpact >= 0 ? 'text-[#059669]' : 'text-[#DC2626]'}>
                                    {opportunity.qualityImpact >= 0 ? '+' : ''}{opportunity.qualityImpact}%
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <div className="text-lg font-medium text-[#059669]">
                              ${opportunity.estimatedSavings.toLocaleString()}
                            </div>
                            <div className="text-sm text-[#6B7280]">per month</div>
                            <div className="text-xs text-[#6B7280] mt-1">
                              {opportunity.confidence}% confidence
                            </div>
                          </div>
                        </div>
                        
                        {selectedOptimizations.includes(parseInt(opportunity.id)) && (
                          <div className="mt-4 pt-4 border-t border-[#059669]/20">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-medium mb-2 text-[#059669]">Implementation Details</h4>
                                <p className="text-sm text-[#6B7280]">{opportunity.implementation}</p>
                              </div>
                              <div>
                                <h4 className="font-medium mb-2 text-[#0066CC]">Timeline & ROI</h4>
                                <div className="text-sm space-y-1">
                                  <div className="text-[#6B7280]">
                                    <strong className="text-[#1A1A1A]">Implementation time:</strong> {opportunity.timeToImplement}
                                  </div>
                                  <div className="text-[#6B7280]">
                                    <strong className="text-[#1A1A1A]">Annual savings:</strong> ${(opportunity.estimatedSavings * 12).toLocaleString()}
                                  </div>
                                  <div className="text-[#6B7280]">
                                    <strong className="text-[#1A1A1A]">Confidence level:</strong> {opportunity.confidence}%
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-[#D97706]" aria-label="Warning" />
                    <CardTitle className="text-lg font-medium text-[#1A1A1A]">Budget Alerts</CardTitle>
                    <Badge variant="secondary">{alerts.length} Active</Badge>
                  </div>
                  <CardDescription className="text-[#6B7280]">
                    Real-time budget monitoring and overspend alerts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {alerts.map((alert) => (
                      <Alert key={alert.id} className={getAlertColor(alert.severity)}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {alert.severity === 'critical' && <XCircle className="h-4 w-4 text-[#DC2626]" aria-label="Critical error" />}
                              {alert.severity === 'warning' && <AlertTriangle className="h-4 w-4 text-[#D97706]" aria-label="Warning" />}
                              {alert.severity === 'info' && <CheckCircle2 className="h-4 w-4 text-[#0066CC]" aria-label="Information" />}
                              <h3 className="font-medium text-[#1A1A1A]">{alert.team}</h3>
                            </div>
                            <AlertDescription className="text-[#6B7280] mb-3">
                              {alert.message}
                            </AlertDescription>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="font-medium text-[#1A1A1A]">Current Spend:</span>
                                <div className="text-[#6B7280]">${alert.currentSpend.toLocaleString()}</div>
                              </div>
                              <div>
                                <span className="font-medium text-[#1A1A1A]">Budget:</span>
                                <div className="text-[#6B7280]">${alert.budget.toLocaleString()}</div>
                              </div>
                              <div>
                                <span className="font-medium text-[#1A1A1A]">Projected Overage:</span>
                                <div className={alert.projectedOverage > 0 ? 'text-[#DC2626]' : 'text-[#059669]'}>
                                  {alert.projectedOverage > 0 ? '+' : ''}${alert.projectedOverage.toLocaleString()}
                                </div>
                              </div>
                              <div>
                                <span className="font-medium text-[#1A1A1A]">Days Remaining:</span>
                                <div className="text-[#6B7280]">{alert.daysRemaining} days</div>
                              </div>
                            </div>
                          </div>
                          <div className="ml-4">
                            <Button 
                              size="sm" 
                              variant={alert.severity === 'critical' ? 'default' : 'outline'}
                              className={alert.severity === 'critical' ? 'bg-[#DC2626] hover:bg-[#DC2626]/90 text-[#FFFFFF]' : ''}
                              onClick={() => handleAcknowledgeAlert(alert.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleAcknowledgeAlert(alert.id);
                                }
                              }}
                              aria-label={`Handle alert for ${alert.team}`}
                            >
                              {alert.action}
                            </Button>
                          </div>
                        </div>
                      </Alert>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="roi-tracking" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-[#0066CC]" aria-label="Bar chart" />
                      <CardTitle className="text-lg font-medium text-[#1A1A1A]">ROI Trend</CardTitle>
                    </div>
                    <CardDescription className="text-[#6B7280]">
                      Cost per task and efficiency trends over time
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={dashboardData?.roiTrendData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="costPerTask" stroke={COLORS.primary} name="Cost per Task" />
                          <Line type="monotone" dataKey="efficiency" stroke={COLORS.success} name="Efficiency %" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-[#059669]" aria-label="Target" />
                      <CardTitle className="text-lg font-medium text-[#1A1A1A]">Task ROI Analysis</CardTitle>
                    </div>
                    <CardDescription className="text-[#6B7280]">
                      Return on investment by task type
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {dashboardData?.taskROIData.map((task) => (
                        <div key={task.task} className="flex items-center justify-between p-3 bg-[#E5E7EB]/30 rounded-lg">
                          <div>
                            <div className="font-medium text-[#1A1A1A]">{task.task}</div>
                            <div className="text-sm text-[#6B7280]">
                              ${task.costPerTask} per task • {task.volume} tasks/month
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-medium text-[#059669]">{task.roi}x</div>
                            <div className="text-sm text-[#6B7280]">ROI</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};

export default CostOptimizationHub;