import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  Tooltip,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Target,
  AlertTriangle,
  CheckCircle,
  Brain,
  Zap,
  Shield,
  Activity,
  Clock,
  Info,
  ExternalLink,
  Download,
  RefreshCw,
  Lightbulb,
  AlertCircle,
  Star
} from 'lucide-react';

// 6D Intelligence Data
const dimensions = [
  { key: 'correctness', label: 'Correctness', color: '#3B82F6' },
  { key: 'security', label: 'Security', color: '#EF4444' },
  { key: 'performance', label: 'Performance', color: '#10B981' },
  { key: 'maintainability', label: 'Maintainability', color: '#8B5CF6' },
  { key: 'cost', label: 'Cost', color: '#F59E0B' },
  { key: 'scalability', label: 'Scalability', color: '#06B6D4' },
];

const intelligenceData = [
  { dimension: 'Correctness', value: 87, maxValue: 100, details: 'Syntax accuracy: 94%, Logic accuracy: 82%' },
  { dimension: 'Security', value: 73, maxValue: 100, details: 'Input validation: 89%, SQL injection prevention: 67%' },
  { dimension: 'Performance', value: 82, maxValue: 100, details: 'Time complexity: 85%, Space optimization: 79%' },
  { dimension: 'Maintainability', value: 76, maxValue: 100, details: 'Code clarity: 81%, Documentation: 71%' },
  { dimension: 'Cost', value: 68, maxValue: 100, details: 'Token efficiency: 72%, API cost optimization: 64%' },
  { dimension: 'Scalability', value: 84, maxValue: 100, details: 'Concurrent handling: 89%, Resource utilization: 79%' },
];

// Reality Check Data
const realityChecks = [
  {
    title: 'Actual vs Claimed Performance',
    reality: '68%',
    claimed: '94%',
    gap: '26%',
    status: 'concerning',
    description: 'Real-world performance significantly below marketing claims',
    details: 'Testing on production-like datasets reveals accuracy drops by 26% compared to benchmark results'
  },
  {
    title: 'Cost Overruns',
    reality: '$3,247',
    claimed: '$2,100',
    gap: '+55%',
    status: 'critical', 
    description: 'Monthly costs exceeding budget projections',
    details: 'Hidden costs from retry attempts and extended context windows not accounted for'
  },
  {
    title: 'Production Reliability',
    reality: '89.2%',
    claimed: '99.9%',
    gap: '10.7%',
    status: 'warning',
    description: 'Uptime issues affecting user experience',
    details: 'API timeouts and rate limiting causing service interruptions'
  }
];

// Discovered Patterns
const discoveredPatterns = [
  {
    id: 1,
    type: 'Performance Anti-Pattern',
    title: 'Recursive Timeout Loop',
    description: 'Models consistently fail on recursive problems due to infinite loops',
    frequency: 23,
    severity: 'high',
    impact: 'Cost increase of $450/month',
    recommendation: 'Implement depth limiting in prompt templates'
  },
  {
    id: 2,
    type: 'Security Vulnerability',
    title: 'SQL Injection Blind Spot',
    description: 'All models struggle with parameterized query generation',
    frequency: 18,
    severity: 'critical',
    impact: '67% of database code vulnerable',
    recommendation: 'Add security-focused training examples'
  },
  {
    id: 3,
    type: 'Cost Optimization',
    title: 'Token Waste Pattern',
    description: 'Models generate unnecessarily verbose explanations',
    frequency: 41,
    severity: 'medium',
    impact: '32% token overhead',
    recommendation: 'Use concise output formatting instructions'
  },
  {
    id: 4,
    type: 'Logic Error',
    title: 'Edge Case Blindness',
    description: 'Consistent failures on empty array/null handling',
    frequency: 15,
    severity: 'high',
    impact: '78% of edge case tests fail',
    recommendation: 'Expand test case coverage in prompts'
  }
];

// Cost Analysis Data
const costBreakdown = [
  { model: 'GPT-4', actual: 1247, projected: 980, efficiency: 68, trend: 'increasing' },
  { model: 'Claude-3-Sonnet', actual: 823, projected: 750, efficiency: 84, trend: 'stable' },
  { model: 'Gemini Pro', actual: 456, projected: 400, efficiency: 92, trend: 'decreasing' },
  { model: 'GPT-3.5-Turbo', actual: 234, projected: 300, efficiency: 89, trend: 'decreasing' }
];

const costTrends = [
  { month: 'Jan', actual: 2100, projected: 2000, budget: 2500 },
  { month: 'Feb', actual: 2340, projected: 2200, budget: 2500 },
  { month: 'Mar', actual: 2847, projected: 2400, budget: 2500 },
  { month: 'Apr', actual: 3247, projected: 2600, budget: 2800 }
];

// Model Recommendations
const modelRecommendations = [
  {
    dimension: 'Correctness',
    recommended: 'GPT-4',
    score: 87,
    reasoning: 'Highest accuracy on syntax and logic validation',
    alternatives: [
      { model: 'Claude-3-Sonnet', score: 84, reason: 'Better for complex reasoning' },
      { model: 'Gemini Pro', score: 79, reason: 'Cost-effective alternative' }
    ]
  },
  {
    dimension: 'Security',
    recommended: 'Claude-3-Sonnet',
    score: 89,
    reasoning: 'Superior security vulnerability detection',
    alternatives: [
      { model: 'GPT-4', score: 85, reason: 'Good overall security awareness' },
      { model: 'Gemini Pro', score: 73, reason: 'Basic security checks only' }
    ]
  },
  {
    dimension: 'Performance',
    recommended: 'Gemini Pro',
    score: 92,
    reasoning: 'Excellent optimization suggestions and efficiency',
    alternatives: [
      { model: 'Claude-3-Haiku', score: 88, reason: 'Fast execution, good optimization' },
      { model: 'GPT-4', score: 82, reason: 'Solid performance analysis' }
    ]
  },
  {
    dimension: 'Cost',
    recommended: 'Claude-3-Haiku',
    score: 95,
    reasoning: 'Best price-to-performance ratio',
    alternatives: [
      { model: 'Gemini Pro', score: 91, reason: 'Very low cost per token' },
      { model: 'GPT-3.5-Turbo', score: 87, reason: 'Good balance of cost and quality' }
    ]
  }
];

export function UnifiedResults() {
  const [selectedPattern, setSelectedPattern] = useState<number | null>(null);
  
  const overall6DScore = Math.round(
    intelligenceData.reduce((sum, item) => sum + item.value, 0) / intelligenceData.length
  );

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#EF4444';
      case 'high': return '#F59E0B';
      case 'medium': return '#8B5CF6';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return '#EF4444';
      case 'concerning': return '#F59E0B';
      case 'warning': return '#8B5CF6';
      default: return '#10B981';
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Code Analysis Results</h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive 6D intelligence assessment and actionable insights
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Re-analyze
          </Button>
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* 6D Score Breakdown */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>6D Intelligence Breakdown</CardTitle>
                  <CardDescription>
                    Overall Score: {overall6DScore}% - Comprehensive analysis across six dimensions
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{overall6DScore}%</div>
                  <div className="text-sm text-muted-foreground">Overall</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={intelligenceData}>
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
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              
              {/* Detailed Scores */}
              <div className="mt-4 space-y-3">
                {intelligenceData.map((item, index) => (
                  <div key={item.dimension} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: dimensions[index]?.color }}
                      />
                      <div>
                        <div className="font-medium text-sm">{item.dimension}</div>
                        <div className="text-xs text-muted-foreground">{item.details}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{item.value}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Discovered Patterns */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Discovered Patterns ({discoveredPatterns.length})
              </CardTitle>
              <CardDescription>
                Critical patterns affecting code quality and performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {discoveredPatterns.map((pattern) => (
                  <div 
                    key={pattern.id}
                    className="border rounded-lg p-4 hover:bg-accent/50 cursor-pointer transition-colors"
                    onClick={() => setSelectedPattern(
                      selectedPattern === pattern.id ? null : pattern.id
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge 
                            variant="outline"
                            style={{ 
                              borderColor: getSeverityColor(pattern.severity),
                              color: getSeverityColor(pattern.severity)
                            }}
                          >
                            {pattern.severity.toUpperCase()}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            Found {pattern.frequency} times
                          </span>
                        </div>
                        <h4 className="font-medium">{pattern.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {pattern.description}
                        </p>
                        {selectedPattern === pattern.id && (
                          <div className="mt-3 pt-3 border-t space-y-2">
                            <div className="text-sm">
                              <span className="font-medium">Impact:</span> {pattern.impact}
                            </div>
                            <div className="text-sm">
                              <span className="font-medium">Recommendation:</span> {pattern.recommendation}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {pattern.type}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Reality Check */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />
                Reality Check
              </CardTitle>
              <CardDescription>
                Honest assessment of actual vs claimed performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {realityChecks.map((check, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{check.title}</h4>
                      <Badge 
                        variant="outline"
                        style={{ 
                          borderColor: getStatusColor(check.status),
                          color: getStatusColor(check.status)
                        }}
                      >
                        {check.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-[#EF4444]">{check.reality}</div>
                        <div className="text-xs text-muted-foreground">Reality</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-muted-foreground">{check.claimed}</div>
                        <div className="text-xs text-muted-foreground">Claimed</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold" style={{ color: getStatusColor(check.status) }}>
                          {check.gap}
                        </div>
                        <div className="text-xs text-muted-foreground">Gap</div>
                      </div>
                    </div>
                    
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium">{check.description}</p>
                      <p className="mt-1">{check.details}</p>
                    </div>
                    
                    {index < realityChecks.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cost Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-[#10B981]" />
                Cost Analysis
              </CardTitle>
              <CardDescription>
                Actual vs projected costs with efficiency metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Cost Trend Chart */}
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={costTrends}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-muted-foreground text-xs" />
                      <YAxis className="text-muted-foreground text-xs" />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="actual" 
                        stroke="#EF4444" 
                        strokeWidth={2}
                        name="Actual Cost"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="projected" 
                        stroke="#3B82F6" 
                        strokeWidth={2}
                        name="Projected Cost"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="budget" 
                        stroke="#10B981" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Budget"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Model Cost Breakdown */}
                <div className="space-y-3">
                  <h4 className="font-medium">Model Cost Efficiency</h4>
                  {costBreakdown.map((model) => (
                    <div key={model.model} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm">{model.model}</div>
                        <div className="text-xs text-muted-foreground">
                          ${model.actual} / ${model.projected} projected
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <div className="font-semibold">{model.efficiency}%</div>
                          {model.trend === 'increasing' && (
                            <TrendingUp className="h-4 w-4 text-[#EF4444]" />
                          )}
                          {model.trend === 'stable' && (
                            <Activity className="h-4 w-4 text-[#F59E0B]" />
                          )}
                          {model.trend === 'decreasing' && (
                            <TrendingDown className="h-4 w-4 text-[#10B981]" />
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">efficiency</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Model Recommendations - Full Width */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-[#F59E0B]" />
            Model Recommendations by Dimension
          </CardTitle>
          <CardDescription>
            Optimal model selection for each intelligence dimension
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modelRecommendations.map((rec) => (
              <div key={rec.dimension} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{rec.dimension}</h4>
                  <Badge variant="secondary">{rec.score}% score</Badge>
                </div>
                
                <div className="space-y-3">
                  <div className="border-l-4 border-[#10B981] pl-3">
                    <div className="font-medium text-[#10B981]">
                      Recommended: {rec.recommended}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {rec.reasoning}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Alternatives:</div>
                    {rec.alternatives.map((alt) => (
                      <div key={alt.model} className="flex items-center justify-between text-sm">
                        <div>
                          <span className="font-medium">{alt.model}</span>
                          <span className="text-muted-foreground ml-2">({alt.score}%)</span>
                        </div>
                        <div className="text-xs text-muted-foreground max-w-[200px] text-right">
                          {alt.reason}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-accent/50 rounded-lg">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-[#3B82F6] mt-0.5" />
              <div>
                <div className="font-medium">Optimization Tip</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Consider using a multi-model approach: GPT-4 for correctness-critical tasks, 
                  Claude-3-Sonnet for security reviews, and Claude-3-Haiku for cost-sensitive operations. 
                  This could reduce overall costs by 34% while maintaining quality.
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}