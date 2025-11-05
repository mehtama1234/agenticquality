import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Progress } from '../../components/ui/progress';
import { 
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Target,
  Zap,
  Shield,
  Code,
  FileText,
  Award,
  Activity,
  BarChart3,
  Eye,
  Filter,
  Clock,
  Star,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

interface PatternCategory {
  title: string;
  count: number;
  examples: string[];
  impact: string;
  color: string;
  icon: React.ElementType;
  trend: 'up' | 'down' | 'stable';
  confidence: number;
}

interface PatternEvolution {
  date: string;
  patterns: {
    name: string;
    frequency: number;
    category: 'best-practice' | 'anti-pattern' | 'emerging';
    confidence: number;
  }[];
}

interface AIModelPatternData {
  model: string;
  totalPatterns: number;
  bestPractices: number;
  antiPatterns: number;
  emergingPatterns: number;
  qualityScore: number;
  improvedPatterns: string[];
  problematicPatterns: string[];
}

function PatternCategoryCard({ 
  title, 
  count, 
  examples, 
  impact, 
  color, 
  icon: Icon,
  trend,
  confidence 
}: PatternCategory) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <ArrowUp className="h-3 w-3 text-[#22C55E]" />;
      case 'down': return <ArrowDown className="h-3 w-3 text-[#DC2626]" />;
      default: return <Minus className="h-3 w-3 text-[#71717A]" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-[#22C55E] bg-green-50';
      case 'down': return 'text-[#DC2626] bg-red-50';
      default: return 'text-[#71717A] bg-gray-50';
    }
  };

  return (
    <Card className="border-[#E5E7EB] hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div style={{ backgroundColor: `${color}15`, color }} className="p-2 rounded-lg">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base">{title}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg font-medium text-[#1A1A1A]">{count}</span>
                <Badge className={`text-xs ${getTrendColor()}`}>
                  {getTrendIcon()}
                  <span className="ml-1">{trend}</span>
                </Badge>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-[#1A1A1A]">{confidence}%</div>
            <div className="text-xs text-[#71717A]">Confidence</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Examples */}
          <div>
            <div className="text-sm font-medium text-[#1A1A1A] mb-2">Common Examples</div>
            <div className="space-y-1">
              {examples.map((example, index) => (
                <div key={index} className="text-sm text-[#71717A] flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#71717A]" />
                  {example}
                </div>
              ))}
            </div>
          </div>

          {/* Impact */}
          <div className="pt-3 border-t border-[#E5E7EB]">
            <div className="text-sm font-medium text-[#1A1A1A] mb-1">Impact</div>
            <div className="text-sm text-[#71717A]">{impact}</div>
          </div>

          {/* Confidence Bar */}
          <div>
            <div className="flex justify-between text-xs text-[#71717A] mb-1">
              <span>Pattern Confidence</span>
              <span>{confidence}%</span>
            </div>
            <Progress value={confidence} className="h-2" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PatternEvolutionTimeline({ patterns }: { patterns: PatternEvolution[] }) {
  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Pattern Evolution Timeline
        </CardTitle>
        <CardDescription>
          How code patterns have changed over time across AI models
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {patterns.map((period, index) => (
            <div key={period.date} className="relative">
              {/* Timeline connector */}
              {index < patterns.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-16 bg-[#E5E7EB]" />
              )}
              
              <div className="flex gap-4">
                {/* Timeline dot */}
                <div className="flex-shrink-0 w-12 h-12 bg-[#0066CC] rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">{index + 1}</span>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-base font-medium text-[#1A1A1A]">{period.date}</h3>
                    <Badge variant="outline" className="text-xs">
                      {period.patterns.length} patterns detected
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {period.patterns.slice(0, 3).map((pattern, patternIndex) => (
                      <div key={patternIndex} className="p-3 border rounded-lg bg-[#F9FAFB]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[#1A1A1A]">
                            {pattern.name}
                          </span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              pattern.category === 'best-practice' ? 'text-[#22C55E] bg-green-50' :
                              pattern.category === 'anti-pattern' ? 'text-[#DC2626] bg-red-50' :
                              'text-[#0066CC] bg-blue-50'
                            }`}
                          >
                            {pattern.category.replace('-', ' ')}
                          </Badge>
                        </div>
                        <div className="text-xs text-[#71717A]">
                          Frequency: {pattern.frequency}% | Confidence: {pattern.confidence}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AIModelPatternAnalysis({ 
  models 
}: { 
  models: AIModelPatternData[] 
}) {
  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          AI Model Pattern Analysis
        </CardTitle>
        <CardDescription>
          Comparative pattern recognition across different AI models
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {models.map((model, index) => (
            <div key={model.model} className="space-y-4">
              {/* Model Header */}
              <div className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#0066CC] rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {model.model.split(' ')[0].charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-[#1A1A1A]">{model.model}</h3>
                    <div className="text-sm text-[#71717A]">
                      Quality Score: {model.qualityScore}%
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-medium text-[#1A1A1A]">
                    {model.totalPatterns}
                  </div>
                  <div className="text-xs text-[#71717A]">Total Patterns</div>
                </div>
              </div>

              {/* Pattern Breakdown */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 border rounded-lg">
                  <div className="text-lg font-medium text-[#22C55E]">
                    {model.bestPractices}
                  </div>
                  <div className="text-xs text-[#71717A]">Best Practices</div>
                </div>
                <div className="text-center p-3 border rounded-lg">
                  <div className="text-lg font-medium text-[#DC2626]">
                    {model.antiPatterns}
                  </div>
                  <div className="text-xs text-[#71717A]">Anti-patterns</div>
                </div>
                <div className="text-center p-3 border rounded-lg">
                  <div className="text-lg font-medium text-[#0066CC]">
                    {model.emergingPatterns}
                  </div>
                  <div className="text-xs text-[#71717A]">Emerging</div>
                </div>
              </div>

              {/* Improved vs Problematic */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-[#22C55E] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Improved Patterns
                  </h4>
                  <div className="space-y-1">
                    {model.improvedPatterns.map((pattern, idx) => (
                      <div key={idx} className="text-sm text-[#71717A] p-2 bg-green-50 rounded">
                        {pattern}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-[#DC2626] flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Problematic Patterns
                  </h4>
                  <div className="space-y-1">
                    {model.problematicPatterns.map((pattern, idx) => (
                      <div key={idx} className="text-sm text-[#71717A] p-2 bg-red-50 rounded">
                        {pattern}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function PatternLearningDashboard() {
  const [selectedTab, setSelectedTab] = useState('categories');

  // Mock data
  const patternCategories: PatternCategory[] = [
    {
      title: 'Best Practices',
      count: 234,
      examples: [
        'Proper error handling',
        'Efficient algorithms', 
        'Clean architecture'
      ],
      impact: '15% quality improvement',
      color: '#22C55E',
      icon: CheckCircle2,
      trend: 'up',
      confidence: 94
    },
    {
      title: 'Common Mistakes',
      count: 156,
      examples: [
        'Memory leaks',
        'SQL injection risks',
        'Poor naming conventions'
      ],
      impact: '60% of AI errors',
      color: '#DC2626',
      icon: AlertTriangle,
      trend: 'down',
      confidence: 87
    },
    {
      title: 'Emerging Patterns',
      count: 45,
      examples: [
        'New async patterns',
        'Modern React hooks',
        'TypeScript patterns'
      ],
      impact: 'Future focused',
      color: '#0066CC',
      icon: Star,
      trend: 'up',
      confidence: 76
    }
  ];

  const patternHistory: PatternEvolution[] = [
    {
      date: 'Last 30 Days',
      patterns: [
        { name: 'Async/Await Usage', frequency: 85, category: 'best-practice', confidence: 92 },
        { name: 'Error Boundaries', frequency: 67, category: 'best-practice', confidence: 88 },
        { name: 'Memory Leaks', frequency: 23, category: 'anti-pattern', confidence: 95 }
      ]
    },
    {
      date: 'Last 90 Days',
      patterns: [
        { name: 'TypeScript Adoption', frequency: 78, category: 'emerging', confidence: 89 },
        { name: 'Component Composition', frequency: 71, category: 'best-practice', confidence: 91 },
        { name: 'Prop Drilling', frequency: 34, category: 'anti-pattern', confidence: 87 }
      ]
    },
    {
      date: 'Last 6 Months',
      patterns: [
        { name: 'Custom Hooks', frequency: 56, category: 'emerging', confidence: 84 },
        { name: 'Performance Optimization', frequency: 62, category: 'best-practice', confidence: 90 },
        { name: 'Callback Hell', frequency: 41, category: 'anti-pattern', confidence: 93 }
      ]
    }
  ];

  const aiModelData: AIModelPatternData[] = [
    {
      model: 'GPT-4',
      totalPatterns: 345,
      bestPractices: 234,
      antiPatterns: 67,
      emergingPatterns: 44,
      qualityScore: 87,
      improvedPatterns: ['Error handling', 'Type safety', 'Performance optimization'],
      problematicPatterns: ['Over-engineering', 'Complex abstractions']
    },
    {
      model: 'Claude 3',
      totalPatterns: 298,
      bestPractices: 203,
      antiPatterns: 52,
      emergingPatterns: 43,
      qualityScore: 91,
      improvedPatterns: ['Clean code', 'Documentation', 'Testing patterns'],
      problematicPatterns: ['Verbose naming', 'Over-commenting']
    },
    {
      model: 'Gemini Pro',
      totalPatterns: 267,
      bestPractices: 176,
      antiPatterns: 61,
      emergingPatterns: 30,
      qualityScore: 83,
      improvedPatterns: ['Algorithm efficiency', 'Code structure'],
      problematicPatterns: ['Security oversights', 'Memory management']
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-[#1A1A1A]">
            Pattern Intelligence System
          </h1>
          <p className="text-sm text-[#71717A] mt-1">
            ML-driven pattern recognition and learning from code analysis
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter Patterns
          </Button>
          <Button className="gap-2 bg-[#0066CC] text-white">
            <Eye className="h-4 w-4" />
            View Report
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">435</div>
            <div className="text-xs text-[#71717A]">Total Patterns</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#22C55E]">89%</div>
            <div className="text-xs text-[#71717A]">Learning Accuracy</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#0066CC]">12</div>
            <div className="text-xs text-[#71717A]">New This Week</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#F59E0B]">45</div>
            <div className="text-xs text-[#71717A]">Need Review</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="categories">Pattern Categories</TabsTrigger>
          <TabsTrigger value="evolution">Pattern Evolution</TabsTrigger>
          <TabsTrigger value="models">Model Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-6">
          {/* Pattern Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {patternCategories.map((category, index) => (
              <PatternCategoryCard key={index} {...category} />
            ))}
          </div>

          {/* Pattern Learning Insights */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Pattern Learning Insights
              </CardTitle>
              <CardDescription>
                Key insights from ML-driven pattern analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-base font-medium text-[#1A1A1A]">Key Findings</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-[#0066CC] mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-[#1A1A1A]">
                          Error Handling Patterns Improving
                        </div>
                        <div className="text-xs text-[#71717A]">
                          15% increase in proper try-catch usage across AI models
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <Shield className="h-5 w-5 text-[#22C55E] mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-[#1A1A1A]">
                          Security Patterns Adopted
                        </div>
                        <div className="text-xs text-[#71717A]">
                          New input validation patterns detected in latest models
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-[#F59E0B] mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-[#1A1A1A]">
                          Performance Anti-patterns Persist
                        </div>
                        <div className="text-xs text-[#71717A]">
                          Memory leaks still common in AI-generated async code
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-base font-medium text-[#1A1A1A]">Recommendations</h4>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="text-sm font-medium text-[#1A1A1A] mb-1">
                        Enhance Training Data
                      </div>
                      <div className="text-xs text-[#71717A]">
                        Include more examples of proper async/await patterns
                      </div>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="text-sm font-medium text-[#1A1A1A] mb-1">
                        Focus on Security
                      </div>
                      <div className="text-xs text-[#71717A]">
                        Add security-focused code examples to training set
                      </div>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="text-sm font-medium text-[#1A1A1A] mb-1">
                        Performance Optimization
                      </div>
                      <div className="text-xs text-[#71717A]">
                        Include memory management best practices
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="evolution" className="space-y-6">
          <PatternEvolutionTimeline patterns={patternHistory} />
        </TabsContent>

        <TabsContent value="models" className="space-y-6">
          <AIModelPatternAnalysis models={aiModelData} />
        </TabsContent>
      </Tabs>

      {/* Pattern Training Impact */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Pattern Training Impact
          </CardTitle>
          <CardDescription>
            How pattern learning improves AI model performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
              <div className="text-2xl font-medium text-[#22C55E] mb-2">+24%</div>
              <div className="text-sm font-medium text-[#1A1A1A] mb-1">Code Quality</div>
              <div className="text-xs text-[#71717A]">After pattern-based training</div>
            </div>
            
            <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
              <div className="text-2xl font-medium text-[#0066CC] mb-2">-18%</div>
              <div className="text-sm font-medium text-[#1A1A1A] mb-1">Anti-patterns</div>
              <div className="text-xs text-[#71717A]">Reduction in problematic code</div>
            </div>
            
            <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
              <div className="text-2xl font-medium text-[#F59E0B] mb-2">3.2x</div>
              <div className="text-sm font-medium text-[#1A1A1A] mb-1">Learning Speed</div>
              <div className="text-xs text-[#71717A]">Faster pattern recognition</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Export as default for lazy loading
export default PatternLearningDashboard;