import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  Send,
  Sparkles,
  Clock,
  Target,
  CheckCircle,
  AlertCircle,
  Brain,
  Shield,
  Zap,
  DollarSign,
  Activity,
  X,
  Lightbulb,
  FileText,
  Folder,
  Database,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

// Question templates
const questionTemplates = [
  {
    category: 'Security Analysis',
    icon: Shield,
    color: '#EF4444',
    questions: [
      'How secure is my authentication implementation?',
      'Are there any SQL injection vulnerabilities in my code?',
      'Review my input validation and sanitization patterns',
      'What security best practices am I missing?'
    ]
  },
  {
    category: 'Performance Optimization',
    icon: Zap,
    color: '#10B981',
    questions: [
      'Identify performance bottlenecks in my algorithms',
      'How can I optimize this recursive function?',
      'Review my database query efficiency',
      'Suggest caching strategies for my API endpoints'
    ]
  },
  {
    category: 'Model Comparison',
    icon: Brain,
    color: '#8B5CF6',
    questions: [
      'Compare models for parsing JSON data efficiently',
      'Which model handles error scenarios best?',
      'Best model for generating TypeScript interfaces?',
      'Evaluate models for code refactoring tasks'
    ]
  },
  {
    category: 'Cost Analysis',
    icon: DollarSign,
    color: '#F59E0B',
    questions: [
      'Optimize this function for cost efficiency',
      'Which model provides best value for my use case?',
      'How can I reduce token usage in my prompts?',
      'Calculate cost impact of switching models'
    ]
  },
  {
    category: 'Pattern Discovery',
    icon: Lightbulb,
    color: '#06B6D4',
    questions: [
      'What patterns exist in my error handling?',
      'Discover code duplication across my project',
      'Identify inconsistent naming conventions',
      'Find opportunities for abstraction and reuse'
    ]
  }
];

// 6D dimensions for analysis focus
const dimensions = [
  { key: 'correctness', label: 'Correctness', color: '#3B82F6', description: 'Syntax accuracy and logical correctness' },
  { key: 'security', label: 'Security', color: '#EF4444', description: 'Vulnerability detection and secure coding' },
  { key: 'performance', label: 'Performance', color: '#10B981', description: 'Optimization and efficiency analysis' },
  { key: 'maintainability', label: 'Maintainability', color: '#8B5CF6', description: 'Code clarity and documentation' },
  { key: 'cost', label: 'Cost', color: '#F59E0B', description: 'Token efficiency and API cost optimization' },
  { key: 'scalability', label: 'Scalability', color: '#06B6D4', description: 'Concurrent handling and resource utilization' },
];

// Analysis phases for progress tracking
const analysisPhases = [
  { id: 1, name: 'Code Scanning', description: 'Analyzing codebase structure', icon: FileText },
  { id: 2, name: 'Pattern Detection', description: 'Identifying code patterns and anti-patterns', icon: Target },
  { id: 3, name: '6D Assessment', description: 'Evaluating across intelligence dimensions', icon: Brain },
  { id: 4, name: 'Model Comparison', description: 'Comparing model performance', icon: Activity },
  { id: 5, name: 'Insights Generation', description: 'Generating actionable recommendations', icon: Lightbulb },
];

type AnalysisDepth = 'quick' | 'standard' | 'deep';
type TargetScope = 'file' | 'directory' | 'codebase';

interface AnalysisOptions {
  depth: AnalysisDepth;
  scope: TargetScope;
  dimensions: string[];
}

export function QuestionAnalyzer() {
  const [question, setQuestion] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(0);
  const [liveInsights, setLiveInsights] = useState<string[]>([]);
  
  const [analysisOptions, setAnalysisOptions] = useState<AnalysisOptions>({
    depth: 'standard',
    scope: 'directory',
    dimensions: ['correctness', 'security', 'performance']
  });

  // Simulate analysis progress
  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + Math.random() * 5;
          if (newProgress >= 100) {
            setIsAnalyzing(false);
            return 100;
          }
          return newProgress;
        });

        // Update current phase based on progress
        const newPhase = Math.floor((progress / 100) * analysisPhases.length);
        if (newPhase !== currentPhase && newPhase < analysisPhases.length) {
          setCurrentPhase(newPhase);
          
          // Add live insights
          const insights = [
            'Found 3 potential security vulnerabilities',
            'Detected recursive pattern in file processing',
            'Identified 12 optimization opportunities',
            'GPT-4 showing 87% accuracy on current task',
            'Claude-3-Sonnet excelling at security analysis',
            'Cost optimization potential: $847/month savings'
          ];
          
          setLiveInsights(prev => [...prev, insights[Math.floor(Math.random() * insights.length)]]);
        }
      }, 500);

      return () => clearInterval(interval);
    }
  }, [isAnalyzing, progress, currentPhase]);

  const handleTemplateSelect = (templateQuestion: string) => {
    setQuestion(templateQuestion);
    setSelectedTemplate(templateQuestion);
  };

  const handleDimensionToggle = (dimensionKey: string) => {
    setAnalysisOptions(prev => ({
      ...prev,
      dimensions: prev.dimensions.includes(dimensionKey)
        ? prev.dimensions.filter(d => d !== dimensionKey)
        : [...prev.dimensions, dimensionKey]
    }));
  };

  const getDepthInfo = (depth: AnalysisDepth) => {
    switch (depth) {
      case 'quick':
        return { time: '5 min', description: 'Surface-level analysis', icon: '⚡' };
      case 'standard':
        return { time: '15 min', description: 'Comprehensive analysis', icon: '🔍' };
      case 'deep':
        return { time: '30+ min', description: 'In-depth investigation', icon: '🧠' };
    }
  };

  const getScopeInfo = (scope: TargetScope) => {
    switch (scope) {
      case 'file':
        return { description: 'Single file analysis', icon: FileText };
      case 'directory':
        return { description: 'Directory-level scan', icon: Folder };
      case 'codebase':
        return { description: 'Entire project analysis', icon: Database };
    }
  };

  const handleStartAnalysis = async () => {
    if (!question.trim()) return;
    
    setIsAnalyzing(true);
    setProgress(0);
    setCurrentPhase(0);
    setLiveInsights([]);
    
    // Calculate estimated time based on options
    const baseTime = getDepthInfo(analysisOptions.depth).time;
    const multiplier = analysisOptions.scope === 'codebase' ? 2 : analysisOptions.scope === 'directory' ? 1.5 : 1;
    setEstimatedTime(parseInt(baseTime) * multiplier);
  };

  const handleCancelAnalysis = () => {
    setIsAnalyzing(false);
    setProgress(0);
    setCurrentPhase(0);
    setLiveInsights([]);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">AI Question Analyzer</h1>
          <p className="text-muted-foreground mt-1">
            Ask intelligent questions about your code and get comprehensive AI-powered analysis
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="h-3 w-3" />
          AI-Powered
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Question Templates Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Question Templates
              </CardTitle>
              <CardDescription>
                Click any example to get started
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {questionTemplates.map((category) => (
                <div key={category.category} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <category.icon 
                      className="h-4 w-4" 
                      style={{ color: category.color }}
                    />
                    <span className="font-medium text-sm">{category.category}</span>
                  </div>
                  <div className="space-y-1 ml-6">
                    {category.questions.map((q, index) => (
                      <button
                        key={index}
                        onClick={() => handleTemplateSelect(q)}
                        className={`text-left text-xs p-2 rounded border transition-colors w-full ${
                          selectedTemplate === q 
                            ? 'bg-accent border-primary' 
                            : 'hover:bg-accent/50 border-transparent'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Question Input and Analysis */}
        <div className="lg:col-span-3 space-y-6">
          {/* Question Input */}
          <Card>
            <CardHeader>
              <CardTitle>Your Question</CardTitle>
              <CardDescription>
                Describe what you want to analyze or ask about your code
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="e.g., How secure is my authentication implementation? Are there any vulnerabilities I should be concerned about?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={5}
                className="resize-none"
              />
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-muted-foreground">
                  {question.length}/1000 characters
                </div>
                <Button 
                  onClick={handleStartAnalysis}
                  disabled={!question.trim() || isAnalyzing}
                  className="gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Pause className="h-4 w-4" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Start Analysis
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Options */}
          <Card>
            <CardHeader>
              <CardTitle>Analysis Options</CardTitle>
              <CardDescription>
                Configure the depth and scope of your analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Analysis Depth */}
              <div className="space-y-3">
                <Label className="font-medium">Analysis Depth</Label>
                <RadioGroup
                  value={analysisOptions.depth}
                  onValueChange={(value: AnalysisDepth) => 
                    setAnalysisOptions(prev => ({ ...prev, depth: value }))
                  }
                >
                  {(['quick', 'standard', 'deep'] as AnalysisDepth[]).map((depth) => {
                    const info = getDepthInfo(depth);
                    return (
                      <div key={depth} className="flex items-center space-x-2">
                        <RadioGroupItem value={depth} id={depth} />
                        <Label htmlFor={depth} className="flex items-center gap-2 cursor-pointer">
                          <span>{info.icon}</span>
                          <div>
                            <div className="font-medium">{depth.charAt(0).toUpperCase() + depth.slice(1)}</div>
                            <div className="text-sm text-muted-foreground">
                              {info.time} • {info.description}
                            </div>
                          </div>
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>

              <Separator />

              {/* Target Scope */}
              <div className="space-y-3">
                <Label className="font-medium">Target Scope</Label>
                <RadioGroup
                  value={analysisOptions.scope}
                  onValueChange={(value: TargetScope) => 
                    setAnalysisOptions(prev => ({ ...prev, scope: value }))
                  }
                >
                  {(['file', 'directory', 'codebase'] as TargetScope[]).map((scope) => {
                    const info = getScopeInfo(scope);
                    return (
                      <div key={scope} className="flex items-center space-x-2">
                        <RadioGroupItem value={scope} id={scope} />
                        <Label htmlFor={scope} className="flex items-center gap-2 cursor-pointer">
                          <info.icon className="h-4 w-4" />
                          <div>
                            <div className="font-medium">{scope.charAt(0).toUpperCase() + scope.slice(1)}</div>
                            <div className="text-sm text-muted-foreground">
                              {info.description}
                            </div>
                          </div>
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>

              <Separator />

              {/* Focus Dimensions */}
              <div className="space-y-3">
                <Label className="font-medium">Focus Dimensions</Label>
                <div className="grid grid-cols-2 gap-3">
                  {dimensions.map((dimension) => (
                    <div key={dimension.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={dimension.key}
                        checked={analysisOptions.dimensions.includes(dimension.key)}
                        onCheckedChange={() => handleDimensionToggle(dimension.key)}
                      />
                      <Label htmlFor={dimension.key} className="cursor-pointer">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: dimension.color }}
                          />
                          <div>
                            <div className="font-medium text-sm">{dimension.label}</div>
                            <div className="text-xs text-muted-foreground">
                              {dimension.description}
                            </div>
                          </div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Real-time Progress Section */}
          {isAnalyzing && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 animate-pulse text-primary" />
                      Analysis in Progress
                    </CardTitle>
                    <CardDescription>
                      Estimated time remaining: {Math.max(0, estimatedTime - Math.floor(progress / 100 * estimatedTime))} minutes
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleCancelAnalysis}>
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall Progress</span>
                    <span>{Math.floor(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>

                {/* Phase Stepper */}
                <div className="space-y-4">
                  <h4 className="font-medium">Analysis Phases</h4>
                  <div className="space-y-3">
                    {analysisPhases.map((phase, index) => (
                      <div key={phase.id} className="flex items-center gap-3">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                          index < currentPhase 
                            ? 'bg-primary border-primary text-primary-foreground' 
                            : index === currentPhase
                            ? 'border-primary text-primary animate-pulse'
                            : 'border-muted text-muted-foreground'
                        }`}>
                          {index < currentPhase ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <phase.icon className="h-4 w-4" />
                          )}
                        </div>
                        <div className={`flex-1 ${
                          index <= currentPhase ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          <div className="font-medium text-sm">{phase.name}</div>
                          <div className="text-xs">{phase.description}</div>
                        </div>
                        {index === currentPhase && (
                          <Badge variant="secondary" className="animate-pulse">
                            Active
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Insights */}
                {liveInsights.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Lightbulb className="h-4 w-4" />
                      Live Insights
                    </h4>
                    <div className="space-y-2">
                      {liveInsights.map((insight, index) => (
                        <div 
                          key={index}
                          className="flex items-center gap-2 p-2 bg-accent/50 rounded text-sm animate-in slide-in-from-bottom-2"
                        >
                          <CheckCircle className="h-4 w-4 text-primary" />
                          {insight}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}