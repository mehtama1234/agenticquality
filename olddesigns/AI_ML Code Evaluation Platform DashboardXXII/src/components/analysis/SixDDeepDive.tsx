import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { ExportModal } from '../common/ExportModal';
import { 
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown,
  Minus,
  Download,
  Calendar,
  Target,
  AlertTriangle,
  CheckCircle,
  Brain,
  Shield,
  Zap,
  DollarSign,
  Activity,
  Wrench,
  ArrowRight,
  ExternalLink,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
  Code,
  FileText,
  BarChart3
} from 'lucide-react';

// 6D Dimensions with comprehensive data
const dimensions = [
  {
    key: 'correctness',
    name: 'Correctness',
    icon: Target,
    color: '#3B82F6',
    score: 87,
    trend: 'up',
    trendValue: '+3.2%',
    description: 'Syntax accuracy and logical correctness',
    subMetrics: [
      { name: 'Syntax Accuracy', score: 94, trend: 'up' },
      { name: 'Logic Validation', score: 82, trend: 'stable' },
      { name: 'Edge Case Handling', score: 85, trend: 'up' }
    ]
  },
  {
    key: 'security',
    name: 'Security',
    icon: Shield,
    color: '#EF4444',
    score: 73,
    trend: 'down',
    trendValue: '-1.8%',
    description: 'Vulnerability detection and secure coding practices',
    subMetrics: [
      { name: 'Input Validation', score: 89, trend: 'up' },
      { name: 'SQL Injection Prevention', score: 67, trend: 'down' },
      { name: 'Authentication Security', score: 63, trend: 'down' }
    ]
  },
  {
    key: 'performance',
    name: 'Performance',
    icon: Zap,
    color: '#10B981',
    score: 82,
    trend: 'up',
    trendValue: '+5.1%',
    description: 'Optimization and efficiency analysis',
    subMetrics: [
      { name: 'Time Complexity', score: 85, trend: 'up' },
      { name: 'Space Optimization', score: 79, trend: 'stable' },
      { name: 'Algorithm Efficiency', score: 82, trend: 'up' }
    ]
  },
  {
    key: 'maintainability',
    name: 'Maintainability',
    icon: Wrench,
    color: '#8B5CF6',
    score: 76,
    trend: 'stable',
    trendValue: '+0.3%',
    description: 'Code clarity and long-term sustainability',
    subMetrics: [
      { name: 'Code Clarity', score: 81, trend: 'up' },
      { name: 'Documentation Quality', score: 71, trend: 'stable' },
      { name: 'Modularity', score: 76, trend: 'stable' }
    ]
  },
  {
    key: 'cost',
    name: 'Cost Efficiency',
    icon: DollarSign,
    color: '#F59E0B',
    score: 68,
    trend: 'down',
    trendValue: '-2.4%',
    description: 'Token efficiency and API cost optimization',
    subMetrics: [
      { name: 'Token Efficiency', score: 72, trend: 'down' },
      { name: 'API Cost Optimization', score: 64, trend: 'down' },
      { name: 'Resource Usage', score: 68, trend: 'stable' }
    ]
  },
  {
    key: 'scalability',
    name: 'Scalability',
    icon: Activity,
    color: '#06B6D4',
    score: 84,
    trend: 'up',
    trendValue: '+4.7%',
    description: 'Concurrent handling and system growth capacity',
    subMetrics: [
      { name: 'Concurrent Handling', score: 89, trend: 'up' },
      { name: 'Resource Utilization', score: 79, trend: 'stable' },
      { name: 'Load Distribution', score: 84, trend: 'up' }
    ]
  }
];

// Radar chart data
const radarData = dimensions.map(dim => ({
  dimension: dim.name,
  value: dim.score,
  fullMark: 100
}));

// Sparkline data for each dimension (last 30 days)
const generateSparklineData = (baseScore: number) => {
  return Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    value: baseScore + Math.random() * 10 - 5
  }));
};

// Detailed historical data for charts
const generateHistoricalData = (baseScore: number) => {
  return Array.from({ length: 7 }, (_, i) => ({
    date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    }),
    score: baseScore + Math.random() * 8 - 4,
    target: 85
  }));
};

// Code examples for each dimension
const codeExamples = {
  correctness: {
    good: `// Good: Proper null checking and edge case handling
function processArray(arr: number[]): number {
  if (!arr || arr.length === 0) {
    return 0;
  }
  
  return arr.reduce((sum, num) => {
    return typeof num === 'number' ? sum + num : sum;
  }, 0);
}`,
    bad: `// Bad: No null checking or validation
function processArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}`
  },
  security: {
    good: `// Good: Parameterized query with input validation
const getUserById = async (id: string) => {
  if (!/^[0-9]+$/.test(id)) {
    throw new Error('Invalid user ID format');
  }
  
  return await db.query(
    'SELECT * FROM users WHERE id = $1',
    [parseInt(id)]
  );
};`,
    bad: `// Bad: SQL injection vulnerability
const getUserById = async (id: string) => {
  return await db.query(
    \`SELECT * FROM users WHERE id = \${id}\`
  );
};`
  },
  performance: {
    good: `// Good: Efficient algorithm with memoization
const fibonacciMemo = (() => {
  const cache = new Map();
  
  return function fib(n: number): number {
    if (cache.has(n)) return cache.get(n);
    if (n <= 1) return n;
    
    const result = fib(n - 1) + fib(n - 2);
    cache.set(n, result);
    return result;
  };
})();`,
    bad: `// Bad: Inefficient recursive approach
function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`
  }
};

// Pattern discoveries for each dimension
const patternDiscoveries = {
  correctness: [
    { title: 'Null Reference Pattern', frequency: 23, impact: 'High' },
    { title: 'Array Boundary Issues', frequency: 15, impact: 'Medium' },
    { title: 'Type Coercion Problems', frequency: 8, impact: 'Low' }
  ],
  security: [
    { title: 'SQL Injection Vulnerabilities', frequency: 18, impact: 'Critical' },
    { title: 'Unvalidated Input Acceptance', frequency: 31, impact: 'High' },
    { title: 'Weak Authentication Patterns', frequency: 12, impact: 'High' }
  ],
  performance: [
    { title: 'Inefficient Loop Structures', frequency: 27, impact: 'Medium' },
    { title: 'Memory Leak Potential', frequency: 9, impact: 'High' },
    { title: 'Blocking Operations', frequency: 14, impact: 'Medium' }
  ]
};

// Recommendations for each dimension
const recommendations = {
  correctness: [
    'Implement comprehensive input validation for all public methods',
    'Add unit tests for edge cases, especially null and empty inputs',
    'Use TypeScript strict mode to catch type-related errors'
  ],
  security: [
    'Replace all string concatenation in SQL queries with parameterized queries',
    'Implement input sanitization middleware for all API endpoints',
    'Add rate limiting and authentication checks to sensitive operations'
  ],
  performance: [
    'Replace recursive algorithms with iterative solutions where appropriate',
    'Implement caching strategies for frequently accessed data',
    'Use asynchronous operations for I/O bound tasks'
  ]
};

export function SixDDeepDive() {
  const [timePeriod, setTimePeriod] = useState('7d');
  const [selectedDimension, setSelectedDimension] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  
  const overallScore = Math.round(
    dimensions.reduce((sum, dim) => sum + dim.score, 0) / dimensions.length
  );

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-500" />;
      default: return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-500';
      case 'down': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'critical': return '#EF4444';
      case 'high': return '#F59E0B';
      case 'medium': return '#8B5CF6';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">6D Intelligence Deep Dive</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive analysis across all six intelligence dimensions
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => setShowExportModal(true)}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Select value={timePeriod} onValueChange={setTimePeriod}>
            <SelectTrigger className="w-32">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
            </SelectContent>
          </Select>
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Hero Section - Large Radar Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>6D Intelligence Overview</CardTitle>
              <CardDescription>
                Comprehensive assessment across all intelligence dimensions
              </CardDescription>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">{overallScore}%</div>
              <div className="text-sm text-muted-foreground">Overall Score</div>
              <Badge variant="secondary" className="mt-1">
                +2.1% vs last period
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid className="stroke-muted" />
                <PolarAngleAxis 
                  dataKey="dimension" 
                  className="text-muted-foreground text-xs"
                />
                <PolarRadiusAxis 
                  className="text-muted-foreground text-xs"
                  domain={[0, 100]}
                />
                <Radar
                  name="Intelligence Score"
                  dataKey="value"
                  stroke="#0066CC"
                  fill="#0066CC"
                  fillOpacity={0.1}
                  strokeWidth={3}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Six Dimension Cards - 2x3 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dimensions.map((dimension) => (
          <Card key={dimension.key} className="relative overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <dimension.icon 
                    className="h-5 w-5" 
                    style={{ color: dimension.color }}
                  />
                  <CardTitle className="text-lg">{dimension.name}</CardTitle>
                </div>
                {getTrendIcon(dimension.trend)}
              </div>
              <CardDescription>{dimension.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Current Score */}
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold" style={{ color: dimension.color }}>
                  {dimension.score}%
                </div>
                <div className={`text-sm font-medium ${getTrendColor(dimension.trend)}`}>
                  {dimension.trendValue}
                </div>
              </div>

              {/* Mini Sparkline */}
              <div className="h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={generateSparklineData(dimension.score)}>
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={dimension.color}
                      fill={dimension.color}
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Top 3 Sub-metrics */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Top Sub-metrics</h4>
                {dimension.subMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{metric.name}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-medium">{metric.score}%</span>
                      {getTrendIcon(metric.trend)}
                    </div>
                  </div>
                ))}
              </div>

              {/* View Details Button */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={() => setSelectedDimension(dimension.key)}
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <dimension.icon 
                        className="h-5 w-5" 
                        style={{ color: dimension.color }}
                      />
                      {dimension.name} - Detailed Analysis
                    </DialogTitle>
                    <DialogDescription>
                      Comprehensive breakdown of {dimension.name.toLowerCase()} metrics and insights
                    </DialogDescription>
                  </DialogHeader>
                  
                  <Tabs defaultValue="metrics" className="mt-4">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="metrics">Metrics</TabsTrigger>
                      <TabsTrigger value="trends">Trends</TabsTrigger>
                      <TabsTrigger value="examples">Examples</TabsTrigger>
                      <TabsTrigger value="patterns">Patterns</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="metrics" className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {dimension.subMetrics.map((metric, index) => (
                          <Card key={index}>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-sm">{metric.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-2xl font-bold">{metric.score}%</span>
                                {getTrendIcon(metric.trend)}
                              </div>
                              <Progress value={metric.score} className="h-2" />
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      
                      <Card>
                        <CardHeader>
                          <CardTitle>Recommendations</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {(recommendations[dimension.key as keyof typeof recommendations] || []).map((rec, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5" />
                                <span className="text-sm">{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="trends" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Historical Trend</CardTitle>
                          <CardDescription>
                            {dimension.name} performance over the last 7 days
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={generateHistoricalData(dimension.score)}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                <XAxis dataKey="date" className="text-muted-foreground text-xs" />
                                <YAxis className="text-muted-foreground text-xs" />
                                <Tooltip />
                                <Line 
                                  type="monotone" 
                                  dataKey="score" 
                                  stroke={dimension.color} 
                                  strokeWidth={3}
                                  name="Actual Score"
                                />
                                <Line 
                                  type="monotone" 
                                  dataKey="target" 
                                  stroke="#94A3B8" 
                                  strokeWidth={2}
                                  strokeDasharray="5 5"
                                  name="Target"
                                />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    
                    <TabsContent value="examples" className="space-y-4">
                      {codeExamples[dimension.key as keyof typeof codeExamples] && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <Card>
                            <CardHeader>
                              <CardTitle className="flex items-center gap-2 text-green-600">
                                <ThumbsUp className="h-4 w-4" />
                                Good Example
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <pre className="text-xs bg-muted p-3 rounded overflow-x-auto">
                                <code>{codeExamples[dimension.key as keyof typeof codeExamples].good}</code>
                              </pre>
                            </CardContent>
                          </Card>
                          
                          <Card>
                            <CardHeader>
                              <CardTitle className="flex items-center gap-2 text-red-600">
                                <ThumbsDown className="h-4 w-4" />
                                Poor Example
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <pre className="text-xs bg-muted p-3 rounded overflow-x-auto">
                                <code>{codeExamples[dimension.key as keyof typeof codeExamples].bad}</code>
                              </pre>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="patterns" className="space-y-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Discovered Patterns</CardTitle>
                          <CardDescription>
                            Common patterns affecting {dimension.name.toLowerCase()}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {(patternDiscoveries[dimension.key as keyof typeof patternDiscoveries] || []).map((pattern, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded">
                                <div>
                                  <div className="font-medium">{pattern.title}</div>
                                  <div className="text-sm text-muted-foreground">
                                    Found {pattern.frequency} times
                                  </div>
                                </div>
                                <Badge 
                                  variant="outline"
                                  style={{ 
                                    borderColor: getImpactColor(pattern.impact),
                                    color: getImpactColor(pattern.impact)
                                  }}
                                >
                                  {pattern.impact}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Performance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Dimensions Above Target (85%)</span>
                <span className="font-medium">3/6</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Average Improvement</span>
                <span className="font-medium text-green-500">+2.1%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Critical Issues</span>
                <span className="font-medium text-red-500">2</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Focus Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <span className="text-sm">Security vulnerabilities</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <span className="text-sm">Cost optimization needed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm">Performance trending up</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Next Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Shield className="h-4 w-4 mr-2" />
                Review Security Issues
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <DollarSign className="h-4 w-4 mr-2" />
                Optimize Cost Efficiency
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Generate Full Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        exportType="report"
        title="Export 6D Intelligence Report"
        description="Export comprehensive 6D intelligence analysis"
      />
    </div>
  );
}

// Export as default for lazy loading
export default SixDDeepDive;