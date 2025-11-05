import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { ExportModal } from '../common/ExportModal';
import { NoRealityCheckData } from '../common/EmptyStates';
import { realityService, type RealityCheckResult, type RealityCheckRequest } from '../../src/lib/api/services/reality';
import { toast } from 'sonner';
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
  AlertCircle,
  RefreshCw,
  Code,
  Bug,
  FileCode,
  Terminal,
  Layers,
  GitBranch
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, ComposedChart, Area, AreaChart, PieChart, Pie, Cell } from 'recharts';

const realityScore = 32;

// Code-focused performance claims vs reality
const codePerformanceClaimsVsReality = [
  { 
    metric: 'Code Generation Speed', 
    claimed: 100, 
    actual: 45, 
    unit: 'lines/min',
    gap: -55,
    category: 'performance',
    complexity: 'High (500+ LOC)'
  },
  { 
    metric: 'Debugging Accuracy', 
    claimed: 92, 
    actual: 67, 
    unit: '%',
    gap: -25,
    category: 'performance',
    complexity: 'Medium (100-500 LOC)'
  },
  { 
    metric: 'Code Review Quality', 
    claimed: 95, 
    actual: 78, 
    unit: '%',
    gap: -17,
    category: 'reliability',
    complexity: 'Low (<100 LOC)'
  },
  { 
    metric: 'Refactoring Success', 
    claimed: 88, 
    actual: 52, 
    unit: '%',
    gap: -36,
    category: 'cost',
    complexity: 'High (500+ LOC)'
  }
];

// Code complexity indicators 
const getComplexityIndicator = (complexity: string) => {
  switch (complexity) {
    case 'High (500+ LOC)':
      return { color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-950/20', impact: 'Success drops to 12% at this complexity' };
    case 'Medium (100-500 LOC)':
      return { color: 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-950/20', impact: 'Success drops to 45% at this complexity' };
    default:
      return { color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950/20', impact: 'Success rate: 78% at this complexity' };
  }
};

// Code-focused industry benchmarks
const codeIndustryBenchmarks = [
  { metric: 'Algorithm Implementation', yourModel: 67, industryAvg: 78, topTier: 92 },
  { metric: 'Debugging Effectiveness', yourModel: 52, industryAvg: 69, topTier: 87 },
  { metric: 'Code Review Quality', yourModel: 78, industryAvg: 81, topTier: 94 },
  { metric: 'Refactoring Success', yourModel: 45, industryAvg: 72, topTier: 89 }
];

// Code complexity historical trends
const codeHistoricalTrends = [
  { month: 'Jan', algorithms: 92, debugging: 85, codeReview: 94, realityScore: 78 },
  { month: 'Feb', algorithms: 89, debugging: 78, codeReview: 91, realityScore: 71 },
  { month: 'Mar', algorithms: 87, debugging: 72, codeReview: 89, realityScore: 65 },
  { month: 'Apr', algorithms: 85, debugging: 69, codeReview: 87, realityScore: 58 },
  { month: 'May', algorithms: 84, debugging: 71, codeReview: 85, realityScore: 45 },
  { month: 'Jun', algorithms: 82, debugging: 68, codeReview: 83, realityScore: 32 }
];

// Code-focused historical reality checks
const codeHistoricalRealityChecks = [
  {
    date: '2024-01-15',
    score: 78,
    level: 'Medium',
    mainIssues: ['Simple algorithm gaps', 'Basic function debugging issues'],
    improvements: ['Optimized tree traversal patterns', 'Enhanced error handling'],
    status: 'completed'
  },
  {
    date: '2024-02-15', 
    score: 71,
    level: 'Medium',
    mainIssues: ['Complex data structure failures', 'Async code debugging'],
    improvements: ['Added graph algorithm support', 'Improved async debugging'],
    status: 'completed'
  },
  {
    date: '2024-03-15',
    score: 65,
    level: 'Concerning',
    mainIssues: ['Memory leak detection failing', 'Concurrency bugs missed'],
    improvements: ['Memory profiling integration', 'Race condition detection'],
    status: 'completed'
  },
  {
    date: '2024-04-15',
    score: 58,
    level: 'Concerning', 
    mainIssues: ['Large codebase performance issues', 'Framework-specific bugs'],
    improvements: ['Modular code analysis', 'Framework-aware debugging'],
    status: 'completed'
  },
  {
    date: '2024-05-15',
    score: 45,
    level: 'Critical',
    mainIssues: ['Complex refactoring failures', 'Cross-language issues'],
    improvements: ['Advanced refactoring engine', 'Multi-language support'],
    status: 'in-progress'
  },
  {
    date: '2024-06-15',
    score: 32,
    level: 'Critical',
    mainIssues: ['Enterprise-scale code gaps', 'Architecture-level issues'],
    improvements: ['Enterprise patterns training', 'Architecture analysis'],
    status: 'planned'
  }
];

// Code-focused cost breakdown
const codeCostBreakdown = [
  { name: 'Algorithm Generation', value: 45, amount: 2250 },
  { name: 'Code Reviews', value: 25, amount: 1250 },
  { name: 'Debugging Sessions', value: 15, amount: 750 },
  { name: 'Refactoring Tasks', value: 10, amount: 500 },
  { name: 'Documentation', value: 5, amount: 250 }
];

// Code failure patterns
const codeFailurePatterns = [
  { type: 'Algorithm Complexity', frequency: 35, impact: 'High', avgRecovery: 12 },
  { type: 'Memory Management', frequency: 28, impact: 'Medium', avgRecovery: 3 },
  { type: 'Concurrency Issues', frequency: 20, impact: 'High', avgRecovery: 8 },
  { type: 'API Integration', frequency: 12, impact: 'Low', avgRecovery: 2 },
  { type: 'Architecture Flaws', frequency: 5, impact: 'Critical', avgRecovery: 25 }
];

// Code-focused recommendations
const codeRecommendations = [
  {
    category: 'Algorithms & Data Structures',
    priority: 'High',
    title: 'Enhance Algorithm Pattern Recognition',
    description: 'Improve AI understanding of common algorithmic patterns and data structure implementations.',
    impact: 'Could improve algorithm generation by 40%',
    effort: 'Medium',
    icon: Code
  },
  {
    category: 'Debugging & Testing',
    priority: 'High',
    title: 'Advanced Bug Pattern Detection',
    description: 'Implement sophisticated debugging capabilities for complex race conditions and memory leaks.',
    impact: 'Could reduce debugging time by 60%',
    effort: 'High',
    icon: Bug
  },
  {
    category: 'Code Review & Refactoring',
    priority: 'Medium',
    title: 'Contextual Code Analysis',
    description: 'Add deeper understanding of code context and business logic for better reviews.',
    impact: 'Could improve review quality by 35%',
    effort: 'Medium',
    icon: FileCode
  },
  {
    category: 'Performance Optimization',
    priority: 'Medium',
    title: 'Runtime Complexity Analysis',
    description: 'Implement Big O analysis and performance bottleneck detection capabilities.',
    impact: 'Could identify 80% more performance issues',
    effort: 'High',
    icon: Zap
  }
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export function RealityCheckDetails() {
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');
  
  // API State
  const [realityResult, setRealityResult] = useState<RealityCheckResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Check if user has reality check data
  const [hasData, setHasData] = useState(() => {
    return localStorage.getItem('hasRealityCheckData') !== 'false';
  });

  // Load reality check data
  useEffect(() => {
    const loadRealityCheck = async () => {
      if (!hasData) return;
      
      try {
        setLoading(true);
        setError(null);

        const request: RealityCheckRequest = {
          codebase: {
            languages: ['TypeScript', 'Python', 'JavaScript'],
            size: 'medium',
            complexity: 'medium',
            domain: 'AI/ML Platform'
          },
          currentPractices: {
            testingApproach: ['Unit tests', 'Integration tests'],
            codeReviewProcess: 'Pull request based',
            deploymentFrequency: 'Daily',
            monitoringLevel: 'Basic'
          },
          goals: {
            qualityTargets: ['High reliability', 'Fast response times'],
            performanceTargets: ['Sub-second response', '99% uptime'],
            timelineExpectations: '3 months'
          },
          context: {
            teamSize: 8,
            experienceLevel: 'mixed',
            budget: 'moderate'
          }
        };

        const result = await realityService.performRealityCheck(request);
        setRealityResult(result);
        
        toast.success('Reality check analysis completed');
      } catch (err) {
        console.error('Error performing reality check:', err);
        setError('Failed to load reality check data');
        toast.error('Failed to load reality check data');
      } finally {
        setLoading(false);
      }
    };

    loadRealityCheck();
  }, [hasData]);

  // Use API data when available, fallback to mock data
  const currentRealityScore = realityResult?.score.overall || realityScore;

  const getRealityLevel = (score: number) => {
    if (score >= 80) return { level: 'High', color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' };
    if (score >= 60) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/20' };
    if (score >= 40) return { level: 'Concerning', color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-900/20' };
    return { level: 'Critical', color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' };
  };

  const realityLevel = getRealityLevel(currentRealityScore);

  // Show empty state if no data exists
  if (!hasData) {
    return (
      <NoRealityCheckData
        onStartAnalysis={() => {
          console.log('Navigate to Ask AI for analysis');
          window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'ask-ai' }));
        }}
        onLoadExamples={() => {
          localStorage.setItem('hasRealityCheckData', 'true');
          setHasData(true);
          console.log('Loading example reality check data...');
        }}
      />
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="text-center space-y-4">
          <h1 className="text-xl">Code Reality Check</h1>
          <p className="text-sm text-muted-foreground">Analyzing your AI coding capabilities...</p>
        </div>
        <div className="flex justify-center">
          <RefreshCw className="h-8 w-8 animate-spin text-[#0066CC]" />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="text-center space-y-4">
          <h1 className="text-xl">Code Reality Check</h1>
          <p className="text-sm text-destructive">{error}</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl">Code Reality Check</h1>
          <p className="text-sm text-muted-foreground">
            Honest assessment of your AI coding capabilities vs development expectations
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
            Code Transparency Report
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
                  Overall Code Reality Score
                </CardTitle>
                <CardDescription>
                  How well your AI coding assistant matches development expectations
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
                <div className="text-6xl font-bold text-orange-600 mb-2">{currentRealityScore}%</div>
                <div className="text-lg text-muted-foreground">Reality Alignment</div>
                <Progress value={currentRealityScore} className="mt-4 h-3" />
              </div>

              {/* What This Means */}
              <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                <h4 className="text-sm text-orange-900 dark:text-orange-100 mb-2">What this means:</h4>
                <p className="text-xs text-orange-800 dark:text-orange-200">
                  Your AI coding assistant is performing significantly below development expectations. There are substantial gaps 
                  between promised coding capabilities and real-world performance, particularly in complex algorithm generation 
                  and debugging tasks. This requires immediate attention to align expectations with coding reality.
                </p>
                
                {/* Code Complexity Indicator */}
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-red-900 dark:text-red-100">Code Complexity Impact:</span>
                    <Badge variant="destructive" className="text-xs">High (500+ LOC)</Badge>
                  </div>
                  <p className="text-xs text-red-800 dark:text-red-200">
                    Success drops to 12% at this complexity level. Large codebases and complex algorithms significantly impact AI performance.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Code Metrics */}
        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Algorithm Generation Gap</p>
                  <p className="text-lg text-red-600">-55%</p>
                </div>
                <Code className="h-8 w-8 text-red-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Below coding expectations</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Debugging Accuracy</p>
                  <p className="text-lg text-red-600">67%</p>
                </div>
                <Bug className="h-8 w-8 text-red-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Missing 25% of bugs</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Code Review Quality</p>
                  <p className="text-lg text-yellow-600">78%</p>
                </div>
                <FileCode className="h-8 w-8 text-yellow-600" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Below review standards</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Detailed Analysis Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Code Overview</TabsTrigger>
          <TabsTrigger value="performance">Algorithm Performance</TabsTrigger>
          <TabsTrigger value="cost">Development Costs</TabsTrigger>
          <TabsTrigger value="reliability">Code Quality</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Code Claims vs Reality */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Coding Claims vs Reality
              </CardTitle>
              <CardDescription>
                Side-by-side comparison of promised coding capabilities versus actual performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={codePerformanceClaimsVsReality.slice(0, 4)}>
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
                  <span className="text-sm">Promised Capabilities</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-sm">Actual Code Performance</span>
                </div>
              </div>
              
              {/* Add complexity indicators for each metric */}
              <div className="mt-6 space-y-3">
                <h4 className="text-sm">Code Complexity Impact:</h4>
                {codePerformanceClaimsVsReality.map((metric, index) => {
                  const complexityInfo = getComplexityIndicator(metric.complexity);
                  return (
                    <div key={index} className={`p-3 rounded-lg ${complexityInfo.bg}`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm">{metric.metric}</span>
                        <Badge className={`${complexityInfo.color} bg-transparent border-current text-xs`}>
                          {metric.complexity}
                        </Badge>
                      </div>
                      <p className={`text-xs ${complexityInfo.color}`}>
                        {complexityInfo.impact}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Code Industry Comparison */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Industry Code Benchmarks
              </CardTitle>
              <CardDescription>
                How your coding performance compares to industry development standards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={codeIndustryBenchmarks}>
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

          {/* Historical Code Reality Checks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Historical Code Reality Checks
              </CardTitle>
              <CardDescription>
                Track how your coding reality score has evolved over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={codeHistoricalTrends}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
                    <YAxis className="text-muted-foreground" fontSize={12} />
                    <Line 
                      type="monotone" 
                      dataKey="realityScore" 
                      stroke="#DC2626" 
                      strokeWidth={3}
                      name="Reality Score"
                    />
                    <Line type="monotone" dataKey="algorithms" stroke="#3B82F6" strokeWidth={2} name="Algorithms" />
                    <Line type="monotone" dataKey="codeReview" stroke="#10B981" strokeWidth={2} name="Code Review" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              {/* Historical Reports Timeline */}
              <div className="space-y-4">
                <h4 className="font-medium">Previous Reality Check Reports</h4>
                <div className="grid gap-3">
                  {codeHistoricalRealityChecks.slice(0, 4).map((check, index) => {
                    const statusColor = check.status === 'completed' ? 'text-green-600' :
                                       check.status === 'in-progress' ? 'text-yellow-600' : 'text-blue-600';
                    const levelColor = check.level === 'Critical' ? 'text-red-600' :
                                      check.level === 'Concerning' ? 'text-orange-600' : 'text-yellow-600';
                    
                    return (
                      <div key={index} className="flex items-start justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-medium text-sm">{new Date(check.date).toLocaleDateString()}</span>
                            <Badge className={`${levelColor} bg-transparent border-current`}>
                              {check.score}% - {check.level}
                            </Badge>
                            <span className={`text-xs ${statusColor}`}>
                              {check.status === 'completed' ? '✓ Completed' :
                               check.status === 'in-progress' ? '🔄 In Progress' : '📅 Planned'}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div>
                              <span className="text-muted-foreground">Issues:</span>
                              <ul className="list-disc list-inside text-xs text-muted-foreground mt-1">
                                {check.mainIssues.map((issue, i) => (
                                  <li key={i}>{issue}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Improvements:</span>
                              <ul className="list-disc list-inside text-xs text-muted-foreground mt-1">
                                {check.improvements.map((improvement, i) => (
                                  <li key={i}>{improvement}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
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
                    <LineChart data={codeHistoricalTrends}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
                      <YAxis className="text-muted-foreground" fontSize={12} />
                      <Line type="monotone" dataKey="algorithms" stroke="#3B82F6" strokeWidth={2} />
                      <Line type="monotone" dataKey="codeReview" stroke="#10B981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Code Environmental Factors */}
            <Card>
              <CardHeader>
                <CardTitle>Code Complexity Impact Factors</CardTitle>
                <CardDescription>
                  Real-world coding conditions affecting AI performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <div>
                      <div className="text-sm">Large Codebases</div>
                      <div className="text-xs text-muted-foreground">500+ lines of code</div>
                    </div>
                    <Badge variant="destructive">-65% accuracy</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <div>
                      <div className="text-sm">Complex Algorithms</div>
                      <div className="text-xs text-muted-foreground">Graph traversals, dynamic programming</div>
                    </div>
                    <Badge variant="secondary">-48% success rate</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <div>
                      <div className="text-sm">Multi-threading</div>
                      <div className="text-xs text-muted-foreground">Concurrent & parallel code</div>
                    </div>
                    <Badge variant="secondary">-42% reliability</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <div>
                      <div className="text-sm">Framework Integration</div>
                      <div className="text-xs text-muted-foreground">React, Django, Spring</div>
                    </div>
                    <Badge variant="secondary">-35% understanding</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cost" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Development Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Development Cost Breakdown
                </CardTitle>
                <CardDescription>
                  Where your development budget is actually going
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={codeCostBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {codeCostBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {codeCostBreakdown.map((item, index) => (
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
          {/* Code Failure Patterns */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Common Code Failure Patterns
              </CardTitle>
              <CardDescription>
                Most frequent coding issues and typical recovery times
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {codeFailurePatterns.map((pattern, index) => (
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

      {/* Code Improvement Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Code Improvement Recommendations
          </CardTitle>
          <CardDescription>
            Actionable steps to improve your AI coding assistant's performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {codeRecommendations.map((rec, index) => (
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

// Export as default for lazy loading
export default RealityCheckDetails;