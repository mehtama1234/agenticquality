import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { ExportModal } from '../common/ExportModal';
import { 
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Clock,
  DollarSign,
  Shield,
  Zap,
  Target,
  Info,
  ExternalLink,
  Download,
  CheckCircle2,
  XCircle,
  Activity,
  BarChart3,
  Lightbulb,
  BookOpen,
  ArrowRight,
  Eye,
  AlertCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, ComposedChart, Area, AreaChart, PieChart, Pie, Cell } from 'recharts';

const realityScore = 32;

const performanceClaimsVsReality = [
  { 
    metric: 'Response Time', 
    claimed: 2.1, 
    actual: 4.8, 
    unit: 'seconds',
    gap: -56,
    category: 'performance'
  },
  { 
    metric: 'Accuracy', 
    claimed: 94, 
    actual: 87, 
    unit: '%',
    gap: -7,
    category: 'performance'
  },
  { 
    metric: 'Uptime', 
    claimed: 99.9, 
    actual: 97.2, 
    unit: '%',
    gap: -2.7,
    category: 'reliability'
  },
  { 
    metric: 'Cost per Query', 
    claimed: 0.05, 
    actual: 0.12, 
    unit: '$',
    gap: -58,
    category: 'cost'
  }
];

const industryBenchmarks = [
  { metric: 'Response Time', yourModel: 4.8, industryAvg: 3.2, topTier: 1.8 },
  { metric: 'Accuracy', yourModel: 87, industryAvg: 89, topTier: 94 },
  { metric: 'Uptime', yourModel: 97.2, industryAvg: 98.5, topTier: 99.8 },
  { metric: 'Cost Efficiency', yourModel: 72, industryAvg: 85, topTier: 95 }
];

const historicalTrends = [
  { month: 'Jan', performance: 92, cost: 85, reliability: 94 },
  { month: 'Feb', performance: 89, cost: 78, reliability: 91 },
  { month: 'Mar', performance: 87, cost: 72, reliability: 89 },
  { month: 'Apr', performance: 85, cost: 69, reliability: 87 },
  { month: 'May', performance: 84, cost: 71, reliability: 85 },
  { month: 'Jun', performance: 82, cost: 68, reliability: 83 }
];

const costBreakdown = [
  { name: 'Compute Costs', value: 45, amount: 2250 },
  { name: 'API Calls', value: 25, amount: 1250 },
  { name: 'Storage', value: 15, amount: 750 },
  { name: 'Network', value: 10, amount: 500 },
  { name: 'Hidden Fees', value: 5, amount: 250 }
];

const failurePatterns = [
  { type: 'Network Timeout', frequency: 35, impact: 'High', avgRecovery: 12 },
  { type: 'Rate Limiting', frequency: 28, impact: 'Medium', avgRecovery: 3 },
  { type: 'Model Overload', frequency: 20, impact: 'High', avgRecovery: 8 },
  { type: 'API Errors', frequency: 12, impact: 'Low', avgRecovery: 2 },
  { type: 'Data Issues', frequency: 5, impact: 'Critical', avgRecovery: 25 }
];

const recommendations = [
  {
    category: 'Performance',
    priority: 'High',
    title: 'Optimize Model Configuration',
    description: 'Reduce model complexity for faster response times while maintaining acceptable accuracy.',
    impact: 'Could improve response time by 40%',
    effort: 'Medium',
    icon: Zap
  },
  {
    category: 'Cost',
    priority: 'High',
    title: 'Implement Request Caching',
    description: 'Cache frequent queries to reduce API costs and improve response times.',
    impact: 'Could reduce costs by 30%',
    effort: 'Low',
    icon: DollarSign
  },
  {
    category: 'Reliability',
    priority: 'Medium',
    title: 'Add Circuit Breakers',
    description: 'Implement fallback mechanisms and circuit breakers to handle failures gracefully.',
    impact: 'Could improve uptime to 99%',
    effort: 'High',
    icon: Shield
  },
  {
    category: 'Monitoring',
    priority: 'Medium',
    title: 'Enhanced Alerting',
    description: 'Set up proactive monitoring and alerting for early issue detection.',
    impact: 'Faster issue resolution',
    effort: 'Medium',
    icon: Activity
  }
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export function RealityCheckDetails() {
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');

  const getRealityLevel = (score: number) => {
    if (score >= 80) return { level: 'High', color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' };
    if (score >= 60) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/20' };
    if (score >= 40) return { level: 'Concerning', color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-900/20' };
    return { level: 'Critical', color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' };
  };

  const realityLevel = getRealityLevel(realityScore);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Reality Check</h1>
          <p className="text-muted-foreground mt-1">
            Honest assessment of your AI model performance vs expectations
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => setShowExportModal(true)}
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Badge variant="outline" className="gap-1">
            <Eye className="h-3 w-3" />
            Transparency Report
          </Badge>
        </div>
      </div>

      {/* Reality Score Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-l-4 border-l-orange-500">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Overall Reality Score
                </CardTitle>
                <CardDescription>
                  How well your AI system matches real-world expectations
                </CardDescription>
              </div>
              <Badge className={`${realityLevel.bg} ${realityLevel.color} border-current`}>
                {realityLevel.level}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Large Score Display */}
              <div className="text-center py-8">
                <div className="text-6xl font-bold text-orange-600 mb-2">{realityScore}%</div>
                <div className="text-lg text-muted-foreground">Reality Alignment</div>
                <Progress value={realityScore} className="mt-4 h-3" />
              </div>

              {/* What This Means */}
              <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">What this means:</h4>
                <p className="text-sm text-orange-800 dark:text-orange-200">
                  Your AI system is performing significantly below initial expectations. There are substantial gaps 
                  between promised capabilities and real-world performance, particularly in response times and cost efficiency. 
                  This requires immediate attention to align expectations with reality.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Metrics */}
        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Performance Gap</p>
                  <p className="text-2xl font-bold text-red-600">-42%</p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Below expectations</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Cost Overrun</p>
                  <p className="text-2xl font-bold text-red-600">+140%</p>
                </div>
                <DollarSign className="h-8 w-8 text-red-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Above budget</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Reliability</p>
                  <p className="text-2xl font-bold text-yellow-600">97.2%</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Below SLA</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Detailed Analysis Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="cost">Cost Reality</TabsTrigger>
          <TabsTrigger value="reliability">Reliability</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Claims vs Reality */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Claims vs Reality
              </CardTitle>
              <CardDescription>
                Side-by-side comparison of initial promises versus actual performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={performanceClaimsVsReality.slice(0, 4)}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="metric" className="text-muted-foreground" fontSize={12} />
                    <YAxis className="text-muted-foreground" fontSize={12} />
                    <Bar dataKey="claimed" fill="#10B981" name="Claimed" />
                    <Bar dataKey="actual" fill="#EF4444" name="Actual" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm">Initial Claims</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-sm">Actual Performance</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Industry Comparison */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Industry Benchmarks
              </CardTitle>
              <CardDescription>
                How your performance compares to industry standards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={industryBenchmarks}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="metric" className="text-muted-foreground" fontSize={12} />
                    <YAxis className="text-muted-foreground" fontSize={12} />
                    <Bar dataKey="yourModel" fill="#3B82F6" name="Your Model" />
                    <Bar dataKey="industryAvg" fill="#10B981" name="Industry Average" />
                    <Bar dataKey="topTier" fill="#8B5CF6" name="Top Tier" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Performance Trends
                </CardTitle>
                <CardDescription>
                  Your model performance over the last 6 months
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={historicalTrends}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
                      <YAxis className="text-muted-foreground" fontSize={12} />
                      <Line type="monotone" dataKey="performance" stroke="#3B82F6" strokeWidth={2} />
                      <Line type="monotone" dataKey="reliability" stroke="#10B981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Environmental Factors */}
            <Card>
              <CardHeader>
                <CardTitle>Environmental Impact Factors</CardTitle>
                <CardDescription>
                  Real-world conditions affecting performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <div>
                      <div className="font-medium">Peak Traffic Hours</div>
                      <div className="text-sm text-muted-foreground">2-6 PM daily</div>
                    </div>
                    <Badge variant="destructive">-35% performance</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <div>
                      <div className="font-medium">Complex Queries</div>
                      <div className="text-sm text-muted-foreground">Multi-step reasoning</div>
                    </div>
                    <Badge variant="secondary">-28% speed</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <div>
                      <div className="font-medium">Concurrent Users</div>
                      <div className="text-sm text-muted-foreground">>100 users</div>
                    </div>
                    <Badge variant="secondary">-22% reliability</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cost" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Hidden Costs Breakdown
                </CardTitle>
                <CardDescription>
                  Where your budget is actually going
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={costBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {costBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {costBreakdown.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="text-sm font-medium">${item.amount}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cost Optimization Opportunities */}
            <Card>
              <CardHeader>
                <CardTitle>Cost Optimization Opportunities</CardTitle>
                <CardDescription>
                  Potential savings and efficiency improvements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium">Request Caching</div>
                      <Badge variant="outline" className="text-green-600 border-green-600">-30% cost</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Cache common queries to reduce API calls
                    </p>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium">Batch Processing</div>
                      <Badge variant="outline" className="text-green-600 border-green-600">-25% cost</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Process multiple requests together
                    </p>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium">Model Right-sizing</div>
                      <Badge variant="outline" className="text-green-600 border-green-600">-20% cost</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Use smaller models for simple tasks
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reliability" className="space-y-6">
          {/* Failure Patterns */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Failure Patterns Analysis
              </CardTitle>
              <CardDescription>
                Most common failure types and recovery times
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {failurePatterns.map((pattern, index) => (
                  <div key={pattern.type} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="font-medium">{pattern.type}</div>
                        <Badge 
                          variant={pattern.impact === 'Critical' ? 'destructive' : 
                                  pattern.impact === 'High' ? 'secondary' : 'outline'}
                        >
                          {pattern.impact}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {pattern.frequency}% of all failures • Avg recovery: {pattern.avgRecovery}min
                      </div>
                    </div>
                    <div className="text-right">
                      <Progress value={pattern.frequency} className="w-24 h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Actionable Recommendations
          </CardTitle>
          <CardDescription>
            Concrete steps to improve your reality score
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <rec.icon className="h-5 w-5 text-blue-600" />
                    <div className="font-medium">{rec.title}</div>
                  </div>
                  <Badge 
                    variant={rec.priority === 'High' ? 'destructive' : 'secondary'}
                    className="text-xs"
                  >
                    {rec.priority}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-green-600">{rec.impact}</span>
                  <span className="text-muted-foreground">Effort: {rec.effort}</span>
                </div>
                <Button variant="outline" size="sm" className="w-full gap-1">
                  <BookOpen className="h-3 w-3" />
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Educational Resources */}
      <Card className="border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            Setting Realistic Expectations
          </CardTitle>
          <CardDescription>
            Learn how to better align AI expectations with reality
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <Info className="h-6 w-6 text-blue-600" />
              <div className="text-center">
                <div className="font-medium">Best Practices Guide</div>
                <div className="text-xs text-muted-foreground">Setting realistic AI goals</div>
              </div>
              <ExternalLink className="h-3 w-3" />
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <BarChart3 className="h-6 w-6 text-green-600" />
              <div className="text-center">
                <div className="font-medium">Benchmarking Guide</div>
                <div className="text-xs text-muted-foreground">Industry standards</div>
              </div>
              <ExternalLink className="h-3 w-3" />
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <Target className="h-6 w-6 text-purple-600" />
              <div className="text-center">
                <div className="font-medium">Improvement Playbook</div>
                <div className="text-xs text-muted-foreground">Step-by-step optimization</div>
              </div>
              <ExternalLink className="h-3 w-3" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        exportType="report"
        title="Export Reality Check Report"
        description="Export comprehensive reality assessment and recommendations"
      />
    </div>
  );
}