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
import { ExportModal } from '../common/ExportModal';
import { ValidatedTextarea, useTextareaValidation } from '../common/ValidatedTextarea';
import { useFormValidation, ValidationRule } from '../common/FormValidation';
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
  RotateCcw,
  Download,
  Settings,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

// Quick template questions - most common use cases
const quickTemplates = [
  {
    text: 'Analyze my code security',
    icon: Shield,
    color: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300',
    description: 'Security vulnerabilities and best practices'
  },
  {
    text: 'Find performance bottlenecks',
    icon: Zap,
    color: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300',
    description: 'Optimization opportunities and efficiency'
  },
  {
    text: 'Check code quality',
    icon: CheckCircle,
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300',
    description: 'Maintainability and best practices'
  },
  {
    text: 'Compare model accuracy',
    icon: Brain,
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300',
    description: 'Model performance comparison'
  },
  {
    text: 'Optimize API costs',
    icon: DollarSign,
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300',
    description: 'Token efficiency and cost reduction'
  },
  {
    text: 'Discover patterns',
    icon: Lightbulb,
    color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-300',
    description: 'Code patterns and anti-patterns'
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
  const [showExportModal, setShowExportModal] = useState(false);
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  
  const [analysisOptions, setAnalysisOptions] = useState<AnalysisOptions>({
    depth: 'standard',
    scope: 'directory',
    dimensions: ['correctness', 'security', 'performance']
  });

  // Form validation
  const { validations, isDirty, updateField } = useFormValidation();
  const questionRules = useTextareaValidation(20, 500);

  // Enhanced question suggestions
  const questionSuggestions = [
    "How can I improve the security of my authentication system?",
    "What are the performance bottlenecks in my API endpoints?",
    "Which areas of my code have the highest technical debt?",
    "How does my code quality compare to industry standards?",
    "What are the potential scalability issues in my architecture?"
  ];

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

  // Enhanced handler functions
  const handleTemplateSelect = (templateQuestion: string) => {
    setQuestion(templateQuestion);
    setSelectedTemplate(templateQuestion);
    console.log('Selected template:', templateQuestion);
  };

  const handleDimensionToggle = (dimensionKey: string) => {
    setAnalysisOptions(prev => ({
      ...prev,
      dimensions: prev.dimensions.includes(dimensionKey)
        ? prev.dimensions.filter(d => d !== dimensionKey)
        : [...prev.dimensions, dimensionKey]
    }));
    console.log('Toggled dimension:', dimensionKey);
  };

  const handleStartAnalysis = async () => {
    if (!question.trim()) {
      console.error('Please enter a question');
      return;
    }
    
    console.log('Starting analysis with:', {
      question: question.trim(),
      options: analysisOptions
    });
    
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
    console.log('Analysis cancelled by user');
    setIsAnalyzing(false);
    setProgress(0);
    setCurrentPhase(0);
    setLiveInsights([]);
  };

  const handleClearQuestion = () => {
    setQuestion('');
    setSelectedTemplate(null);
    setAnalysisOptions({
      depth: 'standard',
      scope: 'directory',
      dimensions: ['correctness', 'security', 'performance']
    });
    console.log('Cleared question and reset settings');
  };

  const handleLoadExample = (exampleType: string) => {
    const examples = {
      security: 'How can I prevent SQL injection in this code?',
      performance: 'What are the performance bottlenecks in this function?',
      quality: 'How can I improve the maintainability of this class?',
      cost: 'How can I optimize API costs in my application?',
      debugging: 'What could be causing this memory leak?',
      testing: 'What edge cases should I test for this function?'
    };
    
    const exampleQuestion = examples[exampleType as keyof typeof examples] || examples.security;
    setQuestion(exampleQuestion);
    setSelectedTemplate(exampleQuestion);
    console.log('Loaded example:', exampleType, exampleQuestion);
  };

  const handleExportResults = () => {
    console.log('Opening export modal');
    setShowExportModal(true);
  };

  const handleToggleAdvancedSettings = () => {
    const newState = !showAdvancedSettings;
    setShowAdvancedSettings(newState);
    console.log('Advanced settings:', newState ? 'opened' : 'closed');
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

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium">Ask AI</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Get instant AI-powered insights about your code
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="gap-2 text-sm"
            onClick={handleExportResults}
          >
            <Download className="h-4 w-4" />
            Export Results
          </Button>
          <Badge variant="secondary" className="gap-1 text-xs">
            <Sparkles className="h-3 w-3" />
            AI-Powered
          </Badge>
        </div>
      </div>

      {/* HERO: Main Question Input */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5" />
        <CardHeader className="relative">
          <CardTitle className="text-lg flex items-center gap-3">
            <Brain className="h-7 w-7 text-primary" />
            What would you like to analyze?
          </CardTitle>
          <CardDescription className="text-sm">
            Ask any question about your code's security, performance, quality, or get model recommendations
          </CardDescription>
        </CardHeader>
        <CardContent className="relative space-y-6">
          <div className="relative">
            <ValidatedTextarea
              name="question"
              placeholder="e.g., How secure is my authentication implementation? Are there any vulnerabilities I should be concerned about?"
              value={question}
              onChange={(value) => {
                setQuestion(value);
                updateField('question', value, questionRules);
              }}
              validation={validations.question}
              isDirty={isDirty.question}
              rows={6}
              maxLength={1000}
              showCharCount={true}
              suggestions={questionSuggestions}
              className="resize-none text-sm bg-white/80 dark:bg-gray-900/80 border-2 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 shadow-sm"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost"
              onClick={handleToggleAdvancedSettings}
              className="gap-2 text-muted-foreground hover:text-foreground text-sm"
            >
              <Settings className="h-4 w-4" />
              Advanced Settings
              {showAdvancedSettings ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="outline"
                onClick={handleClearQuestion}
                disabled={!question.trim()}
                className="gap-2 text-sm"
              >
                Clear Input
              </Button>
              
              <Button 
                onClick={handleStartAnalysis}
                disabled={!question.trim() || isAnalyzing}
                size="lg"
                className="gap-3 px-8 py-6 text-sm shadow-lg hover:shadow-xl transition-all duration-200"
              >
                {isAnalyzing ? (
                  <>
                    <Activity className="h-5 w-5 animate-spin" />
                    Running Analysis...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Start Analysis
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Templates */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Lightbulb className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-base font-medium">Quick Templates</h3>
          <div className="flex-1 h-px bg-border" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickTemplates.map((template, index) => (
            <Button
              key={index}
              variant="outline"
              onClick={() => handleTemplateSelect(template.text)}
              className={`h-auto p-4 justify-start text-left space-y-2 hover:scale-[1.02] transition-all duration-200 ${
                selectedTemplate === template.text ? 'ring-2 ring-primary bg-accent' : ''
              }`}
            >
              <div className="flex items-center gap-3 w-full">
                <div className={`p-2 rounded-lg ${template.color}`}>
                  <template.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{template.text}</div>
                  <div className="text-xs text-muted-foreground mt-1 line-clamp-1">
                    {template.description}
                  </div>
                </div>
              </div>
            </Button>
          ))}
          
          {/* Additional example buttons */}
          <div className="md:col-span-2 lg:col-span-3 flex flex-wrap gap-2 pt-3 border-t border-border">
            <span className="text-xs text-muted-foreground mb-2 w-full">Quick Examples:</span>
            <Button 
              onClick={() => handleLoadExample('security')} 
              variant="ghost" 
              size="sm"
              className="text-xs h-7 px-3"
            >
              Load Security
            </Button>
            <Button 
              onClick={() => handleLoadExample('performance')} 
              variant="ghost" 
              size="sm"
              className="text-xs h-7 px-3"
            >
              Load Performance
            </Button>
            <Button 
              onClick={() => handleLoadExample('quality')} 
              variant="ghost" 
              size="sm"
              className="text-xs h-7 px-3"
            >
              Load Quality
            </Button>
            <Button 
              onClick={() => handleLoadExample('cost')} 
              variant="ghost" 
              size="sm"
              className="text-xs h-7 px-3"
            >
              Load Cost
            </Button>
            <Button 
              onClick={() => handleLoadExample('debugging')} 
              variant="ghost" 
              size="sm"
              className="text-xs h-7 px-3"
            >
              Load Debug
            </Button>
          </div>
        </div>
      </div>

      {/* Advanced Settings - Collapsible */}
      {showAdvancedSettings && (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Advanced Settings
            </CardTitle>
            <CardDescription className="text-sm">
              Customize analysis depth and focus areas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Analysis Depth */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Analysis Depth</Label>
                <RadioGroup
                  value={analysisOptions.depth}
                  onValueChange={(value: AnalysisDepth) => 
                    setAnalysisOptions(prev => ({ ...prev, depth: value }))
                  }
                  className="space-y-2"
                >
                  {(['quick', 'standard', 'deep'] as AnalysisDepth[]).map((depth) => {
                    const info = getDepthInfo(depth);
                    return (
                      <div key={depth} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                        <RadioGroupItem value={depth} id={depth} />
                        <Label htmlFor={depth} className="flex items-center gap-3 cursor-pointer flex-1">
                          <span className="text-xl">{info.icon}</span>
                          <div>
                            <div className="text-sm font-medium">{depth.charAt(0).toUpperCase() + depth.slice(1)}</div>
                            <div className="text-xs text-muted-foreground">
                              {info.time} • {info.description}
                            </div>
                          </div>
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>

              {/* Target Scope */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Target Scope</Label>
                <RadioGroup
                  value={analysisOptions.scope}
                  onValueChange={(value: TargetScope) => 
                    setAnalysisOptions(prev => ({ ...prev, scope: value }))
                  }
                  className="space-y-2"
                >
                  {(['file', 'directory', 'codebase'] as TargetScope[]).map((scope) => {
                    const info = getScopeInfo(scope);
                    return (
                      <div key={scope} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                        <RadioGroupItem value={scope} id={scope} />
                        <Label htmlFor={scope} className="flex items-center gap-3 cursor-pointer flex-1">
                          <info.icon className="h-5 w-5" />
                          <div>
                            <div className="text-sm font-medium">{scope.charAt(0).toUpperCase() + scope.slice(1)}</div>
                            <div className="text-xs text-muted-foreground">
                              {info.description}
                            </div>
                          </div>
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>
            </div>

            <Separator />

            {/* Focus Dimensions */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Focus Dimensions</Label>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {dimensions.map((dimension) => (
                  <div key={dimension.key} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                    <Checkbox
                      id={dimension.key}
                      checked={analysisOptions.dimensions.includes(dimension.key)}
                      onCheckedChange={() => handleDimensionToggle(dimension.key)}
                    />
                    <Label htmlFor={dimension.key} className="cursor-pointer flex-1">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: dimension.color }}
                        />
                        <div>
                          <div className="text-sm font-medium">{dimension.label}</div>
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
      )}

      {/* Real-time Progress Section */}
      {isAnalyzing && (
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-950/10 dark:to-purple-950/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <Activity className="h-6 w-6 animate-pulse text-primary" />
                  Analysis in Progress
                </CardTitle>
                <CardDescription className="text-sm mt-2">
                  Estimated time remaining: {Math.max(0, estimatedTime - Math.floor(progress / 100 * estimatedTime))} minutes
                </CardDescription>
              </div>
              <Button 
                variant="destructive" 
                size="lg" 
                onClick={handleCancelAnalysis}
                className="gap-2 shadow-lg hover:shadow-xl transition-all duration-200 text-sm"
              >
                <X className="h-5 w-5" />
                Cancel Analysis
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="font-mono text-sm text-primary">{Math.floor(progress)}%</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>

            {/* Phase Stepper */}
            <div className="space-y-4">
              <h4 className="text-base font-medium flex items-center gap-2">
                <Target className="h-5 w-5" />
                Analysis Phases
              </h4>
              <div className="space-y-4">
                {analysisPhases.map((phase, index) => (
                  <div key={phase.id} className="flex items-center gap-4 p-3 rounded-lg bg-white/60 dark:bg-gray-900/60">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                      index < currentPhase 
                        ? 'bg-primary border-primary text-primary-foreground' 
                        : index === currentPhase
                        ? 'border-primary text-primary animate-pulse scale-110'
                        : 'border-muted text-muted-foreground'
                    }`}>
                      {index < currentPhase ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <phase.icon className="h-5 w-5" />
                      )}
                    </div>
                    <div className={`flex-1 ${
                      index <= currentPhase ? 'text-foreground' : 'text-muted-foreground'
                    }`}>
                      <div className="text-sm font-medium">{phase.name}</div>
                      <div className="text-xs text-muted-foreground">{phase.description}</div>
                    </div>
                    {index === currentPhase && (
                      <Badge variant="default" className="animate-pulse text-xs">
                        Processing
                      </Badge>
                    )}
                    {index < currentPhase && (
                      <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300 text-xs">
                        Complete
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Live Insights */}
            {liveInsights.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-base font-medium flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Live Insights
                </h4>
                <div className="space-y-3">
                  {liveInsights.map((insight, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-4 bg-white/80 dark:bg-gray-900/80 rounded-lg border shadow-sm animate-in slide-in-from-bottom-2"
                    >
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{insight}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Just discovered • Phase {currentPhase + 1}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        exportType="analysis"
        title="Export Analysis Results"
        description="Export comprehensive AI analysis and insights"
      />
    </div>
  );
}

// Export as default for lazy loading
export default QuestionAnalyzer;