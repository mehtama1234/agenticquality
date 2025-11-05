import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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

// Current spend analysis data
const spendByTeamData = [
  { team: 'Backend', spend: 4850, budget: 4000, percentage: 38, trend: 'up', overBudget: true },
  { team: 'Frontend', spend: 3200, budget: 3500, percentage: 25, trend: 'stable', overBudget: false },
  { team: 'DevOps', spend: 2850, budget: 2000, percentage: 22, trend: 'up', overBudget: true },
  { team: 'Data Science', spend: 1947, budget: 2500, percentage: 15, trend: 'down', overBudget: false }
];

const spendByModelData = [
  { model: 'GPT-4', spend: 6234, percentage: 48, calls: 15420, avgCost: 0.404 },
  { model: 'Claude-3', spend: 2850, percentage: 22, calls: 9240, avgCost: 0.308 },
  { model: 'Gemini Pro', spend: 1963, percentage: 15, calls: 8150, avgCost: 0.241 },
  { model: 'GPT-3.5', spend: 1800, percentage: 14, calls: 12000, avgCost: 0.150 }
];

const spendByTaskTypeData = [
  { taskType: 'Code Generation', spend: 4200, percentage: 32, avgQuality: 94, efficiency: 'high' },
  { taskType: 'Code Review', spend: 3100, percentage: 24, avgQuality: 89, efficiency: 'medium' },
  { taskType: 'Documentation', spend: 2500, percentage: 19, avgQuality: 87, efficiency: 'high' },
  { taskType: 'Testing', spend: 1850, percentage: 14, avgQuality: 92, efficiency: 'high' },
  { taskType: 'Debugging', spend: 1197, percentage: 9, avgQuality: 96, efficiency: 'medium' }
];

// Optimization opportunities
const optimizationOpportunities = [
  {
    id: 1,
    type: 'Model Switch',
    title: 'Switch to Claude-3 for Documentation Tasks',
    description: 'Claude-3 performs 95% as well as GPT-4 for documentation generation at 24% lower cost',
    currentSpend: 2500,
    potentialSavings: 600,
    monthlyRecurrence: true,
    effort: 'Low',
    riskLevel: 'Low',
    qualityImpact: -2,
    implementation: 'Update model configuration for documentation tasks',
    confidence: 92,
    timeToImplement: '2 hours',
    category: 'Quick Win'
  },
  {
    id: 2,
    type: 'Caching',
    title: 'Enable Response Caching for Repeated Queries',
    description: 'Implement caching for common code patterns and frequently asked questions',
    currentSpend: 2100,
    potentialSavings: 1800,
    monthlyRecurrence: true,
    effort: 'Medium',
    riskLevel: 'Low',
    qualityImpact: 0,
    implementation: 'Deploy Redis cache layer with 24-hour TTL',
    confidence: 88,
    timeToImplement: '1 week',
    category: 'High Impact'
  },
  {
    id: 3,
    type: 'Model Switch',
    title: 'Use GPT-3.5 for Simple Code Reviews',
    description: 'GPT-3.5 handles simple syntax and style checks effectively',
    currentSpend: 1200,
    potentialSavings: 800,
    monthlyRecurrence: true,
    effort: 'Low',
    riskLevel: 'Medium',
    qualityImpact: -5,
    implementation: 'Route simple reviews to GPT-3.5 based on complexity scoring',
    confidence: 75,
    timeToImplement: '3 days',
    category: 'Quick Win'
  },
  {
    id: 4,
    type: 'Retry Logic',
    title: 'Reduce Failed Request Costs',
    description: 'Implement smart retry logic with exponential backoff',
    currentSpend: 890,
    potentialSavings: 890,
    monthlyRecurrence: true,
    effort: 'Medium',
    riskLevel: 'Low',
    qualityImpact: 3,
    implementation: 'Add retry middleware with circuit breaker pattern',
    confidence: 95,
    timeToImplement: '4 days',
    category: 'Reliability'
  }
];

// Budget alerts
const budgetAlerts = [
  {
    id: 1,
    severity: 'critical',
    team: 'Backend Team',
    message: 'Backend team 21% over monthly allocation',
    currentSpend: 4850,
    budget: 4000,
    projectedOverage: 1247,
    daysRemaining: 8,
    action: 'Immediate review required'
  },
  {
    id: 2,
    severity: 'warning',
    team: 'DevOps Team',
    message: 'DevOps team approaching 85% of budget',
    currentSpend: 2850,
    budget: 2000,
    projectedOverage: 420,
    daysRemaining: 8,
    action: 'Monitor closely'
  },
  {
    id: 3,
    severity: 'info',
    team: 'Data Science Team',
    message: 'Data Science team under budget with high efficiency',
    currentSpend: 1947,
    budget: 2500,
    projectedOverage: -553,
    daysRemaining: 8,
    action: 'Consider budget reallocation'
  }
];

// ROI tracking data
const roiTrendData = [
  { month: 'Jan', costPerTask: 4.20, successfulTasks: 1952, efficiency: 85 },
  { month: 'Feb', costPerTask: 4.05, successfulTasks: 2240, efficiency: 87 },
  { month: 'Mar', costPerTask: 3.95, successfulTasks: 2736, efficiency: 89 },
  { month: 'Apr', costPerTask: 3.82, successfulTasks: 2934, efficiency: 91 },
  { month: 'May', costPerTask: 3.76, successfulTasks: 3168, efficiency: 92 },
  { month: 'Jun', costPerTask: 3.65, successfulTasks: 3520, efficiency: 94 }
];

const taskROIData = [
  { task: 'Code Generation', roi: 8.5, costPerTask: 2.10, valueGenerated: 17.85, volume: 2000 },
  { task: 'Bug Detection', roi: 12.2, costPerTask: 1.85, valueGenerated: 22.57, volume: 1050 },
  { task: 'Code Review', roi: 5.8, costPerTask: 2.95, valueGenerated: 17.11, volume: 1050 },
  { task: 'Documentation', roi: 4.2, costPerTask: 2.38, valueGenerated: 9.996, volume: 1050 },
  { task: 'Testing', roi: 6.9, costPerTask: 1.76, valueGenerated: 12.14, volume: 1050 }
];

// Colors for charts
const COLORS = {
  primary: '#0066CC',
  accent: '#00D9FF',
  success: '#16A34A',
  warning: '#F59E0B',
  danger: '#DC2626',
  purple: '#8B5CF6',
  orange: '#EA580C'
};

const CostOptimizationHub = () => {
  const [activeTab, setActiveTab] = useState('spend-analysis');
  const [selectedOptimizations, setSelectedOptimizations] = useState<number[]>([]);
  const [budgetSliders, setBudgetSliders] = useState<Record<string, number>>({});
  const [scenarioMode, setScenarioMode] = useState(false);
  const isMobile = useIsMobile();

  // Calculate potential monthly savings
  const totalPotentialSavings = useMemo(() => {
    return optimizationOpportunities.reduce((total, opp) => {
      return total + (selectedOptimizations.includes(opp.id) ? opp.potentialSavings : 0);
    }, 0);
  }, [selectedOptimizations]);

  const currentMonthlySpend = 12847;
  const maxPotentialSavings = optimizationOpportunities.reduce((total, opp) => total + opp.potentialSavings, 0);

  // Handle optimization selection
  const toggleOptimization = (id: number) => {
    setSelectedOptimizations(prev => 
      prev.includes(id) 
        ? prev.filter(optimizationId => optimizationId !== id)
        : [...prev, id]
    );
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500 bg-red-50 dark:bg-red-950/20';
      case 'warning': return 'border-orange-500 bg-orange-50 dark:bg-orange-950/20';
      case 'info': return 'border-blue-500 bg-blue-50 dark:bg-blue-950/20';
      default: return 'border-gray-300';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-red-500" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-green-500" />;
      case 'stable': return <Target className="h-4 w-4 text-blue-500" />;
      default: return null;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Quick Win': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'High Impact': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Reliability': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <div className={`space-y-8 ${isMobile ? 'px-2' : ''}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Optimize AI Costs Without Sacrificing Quality</h1>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
          Intelligent cost management with real-time ROI tracking, automated optimization suggestions, 
          and budget scenario planning to maximize your AI investment returns.
        </p>
      </div>

      {/* Hero Metric - Potential Monthly Savings */}
      <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50/50 to-blue-50/50 dark:from-green-950/30 dark:to-blue-950/30">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-green-600 to-blue-600 text-white">
              <DollarSign className="h-8 w-8" />
            </div>
            <div>
              <CardTitle className="text-2xl">Potential Monthly Savings</CardTitle>
              <CardDescription>Based on current usage patterns and optimization opportunities</CardDescription>
            </div>
          </div>
          <div className="space-y-4">
            <motion.div 
              className="text-6xl font-bold text-green-600"
              key={totalPotentialSavings}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              ${totalPotentialSavings.toLocaleString()}
            </motion.div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <TrendingDown className="h-4 w-4 text-green-500" />
              <span>
                {selectedOptimizations.length > 0 
                  ? `${Math.round((totalPotentialSavings / currentMonthlySpend) * 100)}% reduction from current spend`
                  : `Up to ${Math.round((maxPotentialSavings / currentMonthlySpend) * 100)}% reduction possible`
                }
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-red-600">${currentMonthlySpend.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Current Monthly Spend</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  ${(currentMonthlySpend - totalPotentialSavings).toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Optimized Spend</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {optimizationOpportunities.length}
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
                  <Users className="h-5 w-5 text-blue-600" />
                  <CardTitle>Current Spend Analysis by Team</CardTitle>
                  <Badge variant="secondary">Live Data</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Share className="h-4 w-4" />
                    Share
                  </Button>
                </div>
              </div>
              <CardDescription>
                Team-based spending breakdown with budget comparisons and trend analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {spendByTeamData.map((team, index) => (
                  <motion.div
                    key={team.team}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 border rounded-lg ${team.overBudget ? 'border-red-200 bg-red-50 dark:bg-red-950/20' : 'hover:bg-muted/50'} transition-colors`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-md ${team.overBudget ? 'bg-red-100 dark:bg-red-900/20' : 'bg-blue-100 dark:bg-blue-900/20'}`}>
                          <Users className={`h-5 w-5 ${team.overBudget ? 'text-red-600' : 'text-blue-600'}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{team.team}</h3>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            {getTrendIcon(team.trend)}
                            <span>{team.percentage}% of total spend</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          ${team.spend.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Budget: ${team.budget.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Budget Usage</span>
                        <span className={team.overBudget ? 'text-red-600 font-medium' : ''}>
                          {Math.round((team.spend / team.budget) * 100)}%
                        </span>
                      </div>
                      <Progress 
                        value={Math.min((team.spend / team.budget) * 100, 100)} 
                        className="h-2"
                      />
                      {team.overBudget && (
                        <div className="text-xs text-red-600 mt-1">
                          ${(team.spend - team.budget).toLocaleString()} over budget
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 h-80">
                <h4 className="font-semibold mb-4">Spend vs Budget Comparison</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendByTeamData}>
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
                    <Bar dataKey="budget" fill="#E5E7EB" name="Budget" />
                    <Bar dataKey="spend" fill="#0066CC" name="Actual Spend" />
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
                  <Settings className="h-5 w-5 text-purple-600" />
                  <CardTitle>Spend by Model</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-6">
                  {spendByModelData.map((model) => (
                    <div key={model.model} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <div className="font-medium">{model.model}</div>
                        <div className="text-sm text-muted-foreground">
                          {model.calls.toLocaleString()} calls • ${model.avgCost} avg
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">${model.spend.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">{model.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={spendByModelData}
                        dataKey="spend"
                        nameKey="model"
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        label={({ percentage }) => `${percentage}%`}
                      >
                        {spendByModelData.map((entry, index) => (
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
                  <Activity className="h-5 w-5 text-orange-600" />
                  <CardTitle>Spend by Task Type</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-6">
                  {spendByTaskTypeData.map((task) => (
                    <div key={task.taskType} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <div className="font-medium">{task.taskType}</div>
                        <div className="text-sm text-muted-foreground">
                          Quality: {task.avgQuality}% • {task.efficiency} efficiency
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">${task.spend.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">{task.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={spendByTaskTypeData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="taskType" type="category" width={80} />
                      <Tooltip />
                      <Bar dataKey="spend" fill={COLORS.orange} />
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
                  <Lightbulb className="h-5 w-5 text-yellow-600" />
                  <CardTitle>Optimization Opportunities</CardTitle>
                  <Badge variant="secondary">
                    {selectedOptimizations.length} Selected
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    ${totalPotentialSavings.toLocaleString()}/month potential savings
                  </Badge>
                  <Button 
                    disabled={selectedOptimizations.length === 0}
                    className="gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Implement Selected
                  </Button>
                </div>
              </div>
              <CardDescription>
                AI-powered suggestions to reduce costs while maintaining or improving quality
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {optimizationOpportunities.map((opportunity, index) => (
                  <motion.div
                    key={opportunity.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-6 border rounded-lg cursor-pointer transition-all ${
                      selectedOptimizations.includes(opportunity.id)
                        ? 'border-green-500 bg-green-50 dark:bg-green-950/20'
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => toggleOptimization(opportunity.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-md mt-1 ${
                          selectedOptimizations.includes(opportunity.id)
                            ? 'bg-green-100 dark:bg-green-900/20'
                            : 'bg-yellow-100 dark:bg-yellow-900/20'
                        }`}>
                          {selectedOptimizations.includes(opportunity.id) ? (
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                          ) : (
                            <Lightbulb className="h-5 w-5 text-yellow-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{opportunity.title}</h3>
                            <Badge className={getCategoryColor(opportunity.category)}>
                              {opportunity.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {opportunity.description}
                          </p>
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="font-medium text-green-600">Savings:</span>
                              <div>${opportunity.potentialSavings.toLocaleString()}/month</div>
                            </div>
                            <div>
                              <span className="font-medium">Effort:</span>
                              <div>{opportunity.effort}</div>
                            </div>
                            <div>
                              <span className="font-medium">Risk:</span>
                              <div className={
                                opportunity.riskLevel === 'Low' ? 'text-green-600' :
                                opportunity.riskLevel === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                              }>
                                {opportunity.riskLevel}
                              </div>
                            </div>
                            <div>
                              <span className="font-medium">Quality Impact:</span>
                              <div className={opportunity.qualityImpact >= 0 ? 'text-green-600' : 'text-red-600'}>
                                {opportunity.qualityImpact >= 0 ? '+' : ''}{opportunity.qualityImpact}%
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-2xl font-bold text-green-600">
                          ${opportunity.potentialSavings.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">per month</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {opportunity.confidence}% confidence
                        </div>
                      </div>
                    </div>
                    
                    <AnimatePresence>
                      {selectedOptimizations.includes(opportunity.id) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-green-200"
                        >
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold mb-2 text-green-600">Implementation Details</h4>
                              <p className="text-sm">{opportunity.implementation}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2 text-blue-600">Timeline & ROI</h4>
                              <div className="text-sm space-y-1">
                                <div>Time to implement: {opportunity.timeToImplement}</div>
                                <div>
                                  Annual savings: ${(opportunity.potentialSavings * 12).toLocaleString()}
                                </div>
                                <div>
                                  ROI: {Math.round((opportunity.potentialSavings * 12) / 1000)}:1
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <div className="space-y-4">
            {budgetAlerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Alert className={getAlertColor(alert.severity)}>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {alert.severity === 'critical' && <XCircle className="h-5 w-5 text-red-600" />}
                      {alert.severity === 'warning' && <AlertTriangle className="h-5 w-5 text-orange-600" />}
                      {alert.severity === 'info' && <AlertCircle className="h-5 w-5 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{alert.team}</h3>
                        <Badge 
                          className={
                            alert.severity === 'critical' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                            alert.severity === 'warning' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400' :
                            'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                          }
                        >
                          {alert.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <AlertDescription className="text-sm mb-3">
                        {alert.message}
                      </AlertDescription>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Current Spend:</span>
                          <div>${alert.currentSpend.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="font-medium">Budget:</span>
                          <div>${alert.budget.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="font-medium">Projected Overage:</span>
                          <div className={alert.projectedOverage > 0 ? 'text-red-600' : 'text-green-600'}>
                            {alert.projectedOverage > 0 ? '+' : ''}${Math.abs(alert.projectedOverage).toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className="font-medium">Days Remaining:</span>
                          <div>{alert.daysRemaining} days</div>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Recommended Action:</span>
                          <span className="text-sm">{alert.action}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Alert>
              </motion.div>
            ))}
          </div>

          {/* Budget Scenario Planning */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-purple-600" />
                  <CardTitle>Budget Scenario Planning</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Scenario Mode</span>
                  <Switch 
                    checked={scenarioMode}
                    onCheckedChange={setScenarioMode}
                  />
                </div>
              </div>
              <CardDescription>
                Adjust team budgets to model different allocation scenarios
              </CardDescription>
            </CardHeader>
            <CardContent>
              {scenarioMode ? (
                <div className="space-y-6">
                  {spendByTeamData.map((team) => (
                    <div key={team.team} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{team.team}</h4>
                          <p className="text-sm text-muted-foreground">
                            Current: ${team.budget.toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">
                            ${(budgetSliders[team.team] || team.budget).toLocaleString()}
                          </div>
                          <div className="text-sm text-muted-foreground">New Budget</div>
                        </div>
                      </div>
                      <Slider
                        value={[budgetSliders[team.team] || team.budget]}
                        onValueChange={(value) => 
                          setBudgetSliders(prev => ({ ...prev, [team.team]: value[0] }))
                        }
                        max={team.budget * 2}
                        min={team.budget * 0.5}
                        step={100}
                        className="w-full"
                      />
                    </div>
                  ))}
                  <div className="pt-4 border-t">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold">
                          ${Object.values(budgetSliders).reduce((sum, val) => sum + val, 0).toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">Total New Budget</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">
                          ${(spendByTeamData.reduce((sum, team) => sum + team.budget, 0) - 
                            Object.values(budgetSliders).reduce((sum, val) => sum + val, 0)).toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">Budget Change</div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calculator className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Enable Scenario Mode to start budget planning</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roi-tracking" className="space-y-6">
          {/* ROI Trends */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <CardTitle>Cost Per Successful Task & Efficiency Trends</CardTitle>
                <Badge variant="secondary">6 Month Trend</Badge>
              </div>
              <CardDescription>
                Track cost efficiency and task success rates over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={roiTrendData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="cost" orientation="left" label={{ value: 'Cost ($)', angle: -90, position: 'insideLeft' }} />
                    <YAxis yAxisId="efficiency" orientation="right" label={{ value: 'Efficiency (%)', angle: 90, position: 'insideRight' }} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--background)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Line 
                      yAxisId="cost"
                      type="monotone" 
                      dataKey="costPerTask" 
                      stroke={COLORS.danger} 
                      name="Cost per Task"
                      strokeWidth={3}
                      dot={{ fill: COLORS.danger, strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      yAxisId="efficiency"
                      type="monotone" 
                      dataKey="efficiency" 
                      stroke={COLORS.success} 
                      name="Efficiency %"
                      strokeWidth={3}
                      dot={{ fill: COLORS.success, strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Task ROI Analysis */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                <CardTitle>ROI by Task Type</CardTitle>
                <Badge variant="secondary">Business Justification</Badge>
              </div>
              <CardDescription>
                Return on investment analysis for different AI task categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                {taskROIData.map((task, index) => (
                  <motion.div
                    key={task.task}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{task.task}</h3>
                        <div className="text-sm text-muted-foreground">
                          {task.volume.toLocaleString()} tasks completed
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {task.roi}:1
                        </div>
                        <div className="text-sm text-muted-foreground">ROI Ratio</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Cost per Task:</span>
                        <div>${task.costPerTask}</div>
                      </div>
                      <div>
                        <span className="font-medium">Value Generated:</span>
                        <div>${task.valueGenerated}</div>
                      </div>
                      <div>
                        <span className="font-medium">Net Value:</span>
                        <div className="text-green-600">
                          ${(task.valueGenerated - task.costPerTask).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="h-80">
                <h4 className="font-semibold mb-4">ROI Comparison</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={taskROIData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="task" angle={-45} textAnchor="end" height={80} />
                    <YAxis label={{ value: 'ROI Ratio', angle: -90, position: 'insideLeft' }} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--background)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="roi" fill={COLORS.primary} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Business Impact Summary */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Gauge className="h-5 w-5 text-purple-600" />
                <CardTitle>Business Impact Summary</CardTitle>
              </div>
              <CardDescription>
                Key metrics demonstrating AI investment returns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">8.2:1</div>
                  <div className="text-sm text-muted-foreground">Average ROI</div>
                  <div className="text-xs text-muted-foreground mt-1">Across all tasks</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">$3.65</div>
                  <div className="text-sm text-muted-foreground">Cost per Task</div>
                  <div className="text-xs text-green-600 mt-1">↓ 13% vs last month</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">94%</div>
                  <div className="text-sm text-muted-foreground">Efficiency Rate</div>
                  <div className="text-xs text-green-600 mt-1">↑ 3% vs last month</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">3,520</div>
                  <div className="text-sm text-muted-foreground">Tasks/Month</div>
                  <div className="text-xs text-green-600 mt-1">↑ 11% vs last month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CostOptimizationHub;