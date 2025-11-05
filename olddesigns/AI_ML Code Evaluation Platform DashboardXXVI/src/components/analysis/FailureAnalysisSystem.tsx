import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner';
import { 
  AlertTriangle, 
  AlertCircle, 
  TrendingDown, 
  Brain, 
  Shield, 
  Target,
  Activity,
  Code,
  FileWarning,
  Lightbulb,
  TestTube,
  Search,
  Play,
  BarChart3,
  Filter,
  Download
} from 'lucide-react';

interface FailurePattern {
  id: string;
  type: string;
  description: string;
  frequency: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  examples: string[];
  solutions: string[];
}

interface ModelBlindSpot {
  id: string;
  category: string;
  description: string;
  affectedModels: string[];
  confidenceImpact: number;
  examples: string[];
}

interface RiskCategory {
  name: string;
  severity: number;
  frequency: number;
  impact: string;
}

interface LearningInsight {
  id: string;
  title: string;
  description: string;
  impact: string;
  actionTaken: string;
  dateDiscovered: string;
}

const mockFailurePatterns: FailurePattern[] = [
  {
    id: '1',
    type: 'Context Length Overflow',
    description: 'Models fail when input exceeds context window',
    frequency: 23,
    severity: 'critical',
    examples: [
      'function analyzeLargeCodebase(files) { /* 50k+ lines */ }',
      'const documentation = `${massiveText}`;',
      'Processing entire repository at once'
    ],
    solutions: [
      'Implement chunking strategy',
      'Use sliding window approach',
      'Add context length validation'
    ]
  },
  {
    id: '2',
    type: 'Recursive Function Confusion',
    description: 'Models struggle with complex recursive patterns',
    frequency: 18,
    severity: 'high',
    examples: [
      'function fibonacci(n) { return n < 2 ? n : fib(n-1) + fib(n-2); }',
      'Nested recursive tree traversals',
      'Mutual recursion patterns'
    ],
    solutions: [
      'Provide step-by-step breakdown',
      'Show iterative alternatives',
      'Add recursive depth limits'
    ]
  },
  {
    id: '3',
    type: 'Edge Case Blind Spots',
    description: 'Missing handling of boundary conditions',
    frequency: 31,
    severity: 'medium',
    examples: [
      'Array.prototype.slice(-1, 0)',
      'null vs undefined checks',
      'Empty string validations'
    ],
    solutions: [
      'Add comprehensive test cases',
      'Implement defensive programming',
      'Use type guards'
    ]
  }
];

const mockModelBlindSpots: ModelBlindSpot[] = [
  {
    id: '1',
    category: 'Memory Management',
    description: 'Difficulty identifying memory leaks in JavaScript closures',
    affectedModels: ['GPT-4', 'Claude-3', 'Gemini'],
    confidenceImpact: 15,
    examples: [
      'Event listeners not removed',
      'Circular references in objects',
      'Large data structures in closures'
    ]
  },
  {
    id: '2',
    category: 'Async Race Conditions',
    description: 'Missing subtle timing issues in concurrent code',
    affectedModels: ['GPT-4', 'Claude-3'],
    confidenceImpact: 22,
    examples: [
      'Promise.all with shared state',
      'setTimeout vs setInterval timing',
      'Database transaction conflicts'
    ]
  },
  {
    id: '3',
    category: 'Security Vulnerabilities',
    description: 'Overlooking injection attack vectors',
    affectedModels: ['All Models'],
    confidenceImpact: 28,
    examples: [
      'SQL injection via template literals',
      'XSS through dangerouslySetInnerHTML',
      'CSRF token bypass patterns'
    ]
  }
];

const mockRiskMatrix: RiskCategory[] = [
  { name: 'Syntax Errors', severity: 2, frequency: 8, impact: 'Low' },
  { name: 'Logic Bugs', severity: 6, frequency: 7, impact: 'Medium' },
  { name: 'Performance Issues', severity: 5, frequency: 6, impact: 'Medium' },
  { name: 'Security Flaws', severity: 9, frequency: 3, impact: 'Critical' },
  { name: 'Memory Leaks', severity: 7, frequency: 4, impact: 'High' },
  { name: 'Race Conditions', severity: 8, frequency: 3, impact: 'High' },
  { name: 'API Misuse', severity: 4, frequency: 9, impact: 'Low' },
  { name: 'Data Corruption', severity: 10, frequency: 2, impact: 'Critical' }
];

const mockLearningInsights: LearningInsight[] = [
  {
    id: '1',
    title: 'Context Window Management',
    description: 'Discovered that 67% of failures occur when input exceeds 75% of context limit',
    impact: 'Reduced context overflow failures by 45%',
    actionTaken: 'Implemented automatic chunking with overlap',
    dateDiscovered: '2024-01-15'
  },
  {
    id: '2',
    title: 'Model Ensemble Benefits',
    description: 'Using multiple models for cross-validation reduces false positives by 32%',
    impact: 'Improved accuracy from 84% to 91%',
    actionTaken: 'Deployed 3-model ensemble for critical analyses',
    dateDiscovered: '2024-02-03'
  },
  {
    id: '3',
    title: 'Human-in-the-Loop Optimization',
    description: 'Expert review on edge cases improves model learning significantly',
    impact: 'Edge case detection improved by 58%',
    actionTaken: 'Added expert feedback loop for complex patterns',
    dateDiscovered: '2024-02-20'
  }
];

export default function FailureAnalysisSystem() {
  const [activeTab, setActiveTab] = useState('patterns');
  const [testCode, setTestCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  // Calculate key metrics
  const totalFailures = mockFailurePatterns.reduce((sum, pattern) => sum + pattern.frequency, 0);
  const criticalFailures = mockFailurePatterns.filter(p => p.severity === 'critical').length;
  const overallFailureRate = 12.3; // Mock percentage

  // Handler functions for missing onClick events
  const exportFailureReport = async () => {
    try {
      const reportData = {
        metrics: {
          overallFailureRate,
          criticalFailures,
          totalFailures,
          patternsDetected: mockFailurePatterns.length,
          modelsAnalyzed: 12
        },
        failurePatterns: mockFailurePatterns,
        modelBlindSpots: mockModelBlindSpots,
        riskMatrix: mockRiskMatrix,
        learningInsights: mockLearningInsights,
        timestamp: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(reportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `failure-analysis-report-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      
      toast.success('Failure analysis report exported successfully');
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export failure analysis report');
    }
  };

  const refreshFailureData = async () => {
    try {
      setIsAnalyzing(true);
      // Simulate API call to refresh failure data
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Failure analysis data refreshed');
    } catch (error) {
      console.error('Refresh failed:', error);
      toast.error('Failed to refresh failure data');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const openFailureSettings = () => {
    toast.info('Opening failure analysis settings panel');
  };

  const searchFailurePatterns = (query: string) => {
    toast.info(`Searching failure patterns for: ${query}`);
  };

  const viewFailureMetrics = () => {
    toast.info('Opening detailed failure metrics dashboard');
  };

  const handleTestCode = async () => {
    if (!testCode.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate analysis
    setTimeout(() => {
      setAnalysisResult({
        riskScore: Math.floor(Math.random() * 100),
        detectedPatterns: ['Edge Case Handling', 'Async Safety'],
        recommendations: ['Add null checks', 'Implement error boundaries']
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const filteredPatterns = filterSeverity === 'all' 
    ? mockFailurePatterns 
    : mockFailurePatterns.filter(p => p.severity === filterSeverity);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/20';
      case 'high': return 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20';
      case 'medium': return 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20';
      case 'low': return 'text-[#0066CC] bg-[#0066CC]/10 border-[#0066CC]/20';
      default: return 'text-[#71717A] bg-[#71717A]/10 border-[#71717A]/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#EF4444]/10 rounded-lg flex items-center justify-center">
            <AlertTriangle className="h-5 w-5 text-[#EF4444]" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">AI Model Failure Intelligence</h1>
            <p className="text-muted-foreground">Comprehensive analysis of model failure patterns and blind spots</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[#EF4444] border-[#EF4444]/20 bg-[#EF4444]/5">
            <TrendingDown className="h-3 w-3 mr-1" />
            {overallFailureRate}% Failure Rate
          </Badge>
          <Button variant="outline" size="sm" onClick={exportFailureReport}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-[#EF4444]/20 bg-[#EF4444]/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-[#EF4444]">Overall Failure Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-[#EF4444]">{overallFailureRate}%</div>
            <p className="text-xs text-[#71717A]">Last 30 days</p>
          </CardContent>
        </Card>

        <Card className="border-[#EF4444]/20 bg-[#EF4444]/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-[#EF4444]">Critical Failures</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-[#EF4444]">{criticalFailures}</div>
            <p className="text-xs text-[#71717A]">Requiring immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Patterns Detected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockFailurePatterns.length}</div>
            <p className="text-xs text-muted-foreground">Unique failure patterns</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Models Analyzed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Active AI models</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tabbed Interface */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="patterns" className="flex items-center gap-2">
                <FileWarning className="h-4 w-4" />
                Patterns
              </TabsTrigger>
              <TabsTrigger value="blindspots" className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                Blind Spots
              </TabsTrigger>
              <TabsTrigger value="risk" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Risk Matrix
              </TabsTrigger>
              <TabsTrigger value="insights" className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                Insights
              </TabsTrigger>
            </TabsList>

            {/* Failure Patterns Tab */}
            <TabsContent value="patterns" className="space-y-4 tab-content">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Filter by severity:</span>
                </div>
                <select 
                  value={filterSeverity} 
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="px-3 py-1 border rounded-md text-sm bg-background"
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>

              <div className="space-y-4">
                {filteredPatterns.map((pattern) => (
                  <Card key={pattern.id} className="card-interactive">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{pattern.type}</CardTitle>
                          <CardDescription>{pattern.description}</CardDescription>
                        </div>
                        <Badge className={getSeverityColor(pattern.severity)}>
                          {pattern.severity}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Frequency: {pattern.frequency} occurrences</span>
                        <Separator orientation="vertical" className="h-4" />
                        <span>Severity: {pattern.severity}</span>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Common Examples:</h4>
                        <div className="space-y-2">
                          {pattern.examples.map((example, idx) => (
                            <div key={idx} className="bg-muted p-3 rounded-md text-sm font-mono">
                              {example}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Recommended Solutions:</h4>
                        <ul className="space-y-1">
                          {pattern.solutions.map((solution, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm">
                              <Target className="h-3 w-3 text-green-600" />
                              {solution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Model Blind Spots Tab */}
            <TabsContent value="blindspots" className="space-y-4 tab-content">
              <div className="space-y-4">
                {mockModelBlindSpots.map((blindspot) => (
                  <Card key={blindspot.id} className="card-interactive">
                    <CardHeader>
                      <CardTitle className="text-lg">{blindspot.category}</CardTitle>
                      <CardDescription>{blindspot.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <label className="text-sm font-medium">Confidence Impact</label>
                          <Progress value={blindspot.confidenceImpact} className="mt-2" />
                          <span className="text-xs text-muted-foreground mt-1 block">
                            -{blindspot.confidenceImpact}% accuracy reduction
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Affected Models:</h4>
                        <div className="flex flex-wrap gap-2">
                          {blindspot.affectedModels.map((model, idx) => (
                            <Badge key={idx} variant="outline">{model}</Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Example Cases:</h4>
                        <ul className="space-y-1">
                          {blindspot.examples.map((example, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm">
                              <AlertCircle className="h-3 w-3 text-orange-500" />
                              {example}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Risk Matrix Tab */}
            <TabsContent value="risk" className="space-y-4 tab-content">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment Heatmap</CardTitle>
                  <CardDescription>
                    Risk level based on severity and frequency of failures
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-3">
                    {mockRiskMatrix.map((risk, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <div 
                            className={`w-4 h-4 rounded ${
                              risk.severity * risk.frequency > 60 ? 'bg-red-500' :
                              risk.severity * risk.frequency > 30 ? 'bg-orange-500' :
                              risk.severity * risk.frequency > 15 ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`}
                          />
                          <div>
                            <div className="font-medium">{risk.name}</div>
                            <div className="text-sm text-muted-foreground">
                              Impact: {risk.impact}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Severity:</span> {risk.severity}/10
                          </div>
                          <div>
                            <span className="text-muted-foreground">Frequency:</span> {risk.frequency}/10
                          </div>
                          <Badge variant="outline">
                            Score: {risk.severity * risk.frequency}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Learning Insights Tab */}
            <TabsContent value="insights" className="space-y-4 tab-content">
              <div className="space-y-4">
                {mockLearningInsights.map((insight) => (
                  <Card key={insight.id} className="card-interactive">
                    <CardHeader>
                      <CardTitle className="text-lg">{insight.title}</CardTitle>
                      <CardDescription>{insight.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-green-600">Impact:</span>
                          <p className="text-muted-foreground">{insight.impact}</p>
                        </div>
                        <div>
                          <span className="font-medium text-blue-600">Action Taken:</span>
                          <p className="text-muted-foreground">{insight.actionTaken}</p>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Discovered: {new Date(insight.dateDiscovered).toLocaleDateString()}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Interactive Test */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="h-5 w-5" />
                Test Your Code
              </CardTitle>
              <CardDescription>
                Analyze code for potential failure patterns
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Code to Analyze</label>
                <Textarea
                  value={testCode}
                  onChange={(e) => setTestCode(e.target.value)}
                  placeholder="Paste your code here to check for failure patterns..."
                  className="mt-2 min-h-[120px] font-mono text-sm"
                />
              </div>

              <Button 
                onClick={handleTestCode}
                disabled={!testCode.trim() || isAnalyzing}
                className="w-full"
              >
                {isAnalyzing ? (
                  <>
                    <Activity className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Check Code
                  </>
                )}
              </Button>

              {analysisResult && (
                <div className="space-y-3 border-t pt-4">
                  <div className="text-sm font-medium">Analysis Results</div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Risk Score</span>
                      <Badge variant={analysisResult.riskScore > 70 ? 'destructive' : analysisResult.riskScore > 40 ? 'default' : 'secondary'}>
                        {analysisResult.riskScore}/100
                      </Badge>
                    </div>
                    
                    <div>
                      <span className="text-sm font-medium">Detected Patterns:</span>
                      <ul className="text-sm text-muted-foreground mt-1">
                        {analysisResult.detectedPatterns.map((pattern: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-2">
                            <AlertCircle className="h-3 w-3" />
                            {pattern}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <span className="text-sm font-medium">Recommendations:</span>
                      <ul className="text-sm text-muted-foreground mt-1">
                        {analysisResult.recommendations.map((rec: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-2">
                            <Target className="h-3 w-3 text-green-600" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}