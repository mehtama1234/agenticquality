import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Search, 
  GitBranch, 
  Zap, 
  FileCode, 
  Brain, 
  Target,
  CheckCircle,
  Clock,
  AlertCircle,
  ChevronDown,
  ChevronRight,
  Github,
  Database,
  Cpu,
  BarChart3,
  Terminal,
  Eye,
  Settings,
  Sparkles
} from 'lucide-react';

interface PipelineStep {
  id: string;
  title: string;
  description: string;
  icon: any;
  status: 'pending' | 'processing' | 'completed' | 'error';
  duration: number;
  progress: number;
  details: {
    input?: string;
    output?: string;
    metadata?: any;
  };
  subSteps?: string[];
}

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'success' | 'warning' | 'error';
  message: string;
  stepId?: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: 'analysis',
    title: 'Question Analysis',
    description: 'Parse and understand the coding question structure',
    icon: Search,
    status: 'pending',
    duration: 2000,
    progress: 0,
    details: {
      input: 'How do I implement a binary search tree in Python?',
      metadata: {
        language: 'Python',
        complexity: 'Intermediate',
        category: 'Data Structures',
        keywords: ['binary search tree', 'BST', 'Python', 'implementation']
      }
    },
    subSteps: [
      'Tokenize question text',
      'Extract programming language',
      'Identify question type',
      'Determine complexity level',
      'Extract key concepts'
    ]
  },
  {
    id: 'discovery',
    title: 'Repository Discovery',
    description: 'Find relevant GitHub repositories and code examples',
    icon: Github,
    status: 'pending',
    duration: 3000,
    progress: 0,
    details: {
      metadata: {
        repositories: [
          { name: 'algorithms-python', stars: '15.2k', relevance: 98 },
          { name: 'data-structures-guide', stars: '8.7k', relevance: 95 },
          { name: 'python-interview-prep', stars: '12.1k', relevance: 92 }
        ],
        searchQueries: ['binary search tree python', 'BST implementation', 'tree data structure python']
      }
    },
    subSteps: [
      'Generate search queries',
      'Query GitHub API',
      'Filter by relevance',
      'Analyze code quality',
      'Rank repositories'
    ]
  },
  {
    id: 'mining',
    title: 'Pattern Mining',
    description: 'Extract coding patterns and best practices',
    icon: Zap,
    status: 'pending',
    duration: 2500,
    progress: 0,
    details: {
      metadata: {
        patterns: [
          { name: 'Class-based BST', frequency: 87, confidence: 0.94 },
          { name: 'Recursive insertion', frequency: 92, confidence: 0.98 },
          { name: 'Iterative traversal', frequency: 76, confidence: 0.89 }
        ],
        codeStructures: ['__init__', 'insert', 'search', 'delete', 'traversal']
      }
    },
    subSteps: [
      'Analyze code structure',
      'Extract common patterns',
      'Identify best practices',
      'Calculate pattern confidence',
      'Generate pattern library'
    ]
  },
  {
    id: 'generation',
    title: 'Synthetic Data Generation',
    description: 'Create test scenarios and edge cases',
    icon: Database,
    status: 'pending',
    duration: 1800,
    progress: 0,
    details: {
      metadata: {
        testCases: [
          { type: 'Basic insertion', count: 15 },
          { type: 'Edge cases', count: 8 },
          { type: 'Performance tests', count: 12 },
          { type: 'Error handling', count: 6 }
        ],
        scenarios: ['Empty tree', 'Single node', 'Balanced tree', 'Skewed tree', 'Large dataset']
      }
    },
    subSteps: [
      'Generate basic test cases',
      'Create edge case scenarios',
      'Design performance benchmarks',
      'Validate test coverage',
      'Export test suite'
    ]
  },
  {
    id: 'evaluation',
    title: 'Model Evaluation',
    description: 'Test AI models against generated scenarios',
    icon: Cpu,
    status: 'pending',
    duration: 4000,
    progress: 0,
    details: {
      metadata: {
        models: [
          { name: 'GPT-4', accuracy: 94.2, cost: '$0.23', speed: '2.1s' },
          { name: 'Claude-3', accuracy: 91.8, cost: '$0.18', speed: '1.8s' },
          { name: 'Codex', accuracy: 89.5, cost: '$0.15', speed: '1.4s' }
        ],
        metrics: ['Correctness', 'Efficiency', 'Readability', 'Best Practices']
      }
    },
    subSteps: [
      'Initialize model instances',
      'Run evaluation suite',
      'Measure performance',
      'Calculate accuracy scores',
      'Generate comparison matrix'
    ]
  },
  {
    id: 'synthesis',
    title: 'Results Synthesis',
    description: 'Generate insights and recommendations',
    icon: BarChart3,
    status: 'pending',
    duration: 1500,
    progress: 0,
    details: {
      output: 'Comprehensive analysis complete with model recommendations and cost optimization suggestions',
      metadata: {
        recommendations: [
          'Use GPT-4 for complex algorithmic questions',
          'Claude-3 offers best cost-performance ratio',
          'Implement caching for repeated patterns'
        ],
        insights: {
          'Cost Savings': '23% reduction possible',
          'Performance Gain': '31% faster responses',
          'Quality Score': '94.2% accuracy'
        }
      }
    },
    subSteps: [
      'Aggregate evaluation results',
      'Generate recommendations',
      'Calculate cost savings',
      'Create summary report',
      'Export final insights'
    ]
  }
];

export default function IntelligentPipelineShowcase() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [steps, setSteps] = useState<PipelineStep[]>(PIPELINE_STEPS);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());
  const [overallProgress, setOverallProgress] = useState(0);

  const addLog = (level: LogEntry['level'], message: string, stepId?: string) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message,
      stepId
    };
    setLogs(prev => [...prev, newLog]);
  };

  const startPipeline = () => {
    setIsRunning(true);
    setCurrentStepIndex(0);
    setOverallProgress(0);
    
    // Reset all steps
    setSteps(prev => prev.map(step => ({
      ...step,
      status: 'pending',
      progress: 0
    })));
    
    setLogs([]);
    addLog('info', 'Pipeline execution started', 'system');
  };

  const pausePipeline = () => {
    setIsRunning(false);
    addLog('warning', 'Pipeline execution paused', 'system');
  };

  const resetPipeline = () => {
    setIsRunning(false);
    setCurrentStepIndex(0);
    setOverallProgress(0);
    setSteps(PIPELINE_STEPS);
    setLogs([]);
    addLog('info', 'Pipeline reset to initial state', 'system');
  };

  const toggleStepExpansion = (stepId: string) => {
    setExpandedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      return newSet;
    });
  };

  // Pipeline execution logic
  useEffect(() => {
    if (!isRunning || currentStepIndex >= steps.length) return;

    const currentStep = steps[currentStepIndex];
    
    // Start the current step
    setSteps(prev => prev.map((step, index) => 
      index === currentStepIndex 
        ? { ...step, status: 'processing', progress: 0 }
        : step
    ));
    
    addLog('info', `Started: ${currentStep.title}`, currentStep.id);

    const progressInterval = setInterval(() => {
      setSteps(prev => prev.map((step, index) => {
        if (index === currentStepIndex) {
          const newProgress = Math.min(step.progress + 2, 100);
          return { ...step, progress: newProgress };
        }
        return step;
      }));
    }, currentStep.duration / 50);

    const stepTimeout = setTimeout(() => {
      clearInterval(progressInterval);
      
      // Complete the current step
      setSteps(prev => prev.map((step, index) => 
        index === currentStepIndex 
          ? { ...step, status: 'completed', progress: 100 }
          : step
      ));
      
      addLog('success', `Completed: ${currentStep.title}`, currentStep.id);
      
      // Log substep details
      if (currentStep.subSteps) {
        currentStep.subSteps.forEach((subStep, index) => {
          setTimeout(() => {
            addLog('info', `✓ ${subStep}`, currentStep.id);
          }, index * 200);
        });
      }
      
      // Update overall progress
      const newOverallProgress = ((currentStepIndex + 1) / steps.length) * 100;
      setOverallProgress(newOverallProgress);
      
      // Move to next step
      if (currentStepIndex < steps.length - 1) {
        setCurrentStepIndex(prev => prev + 1);
      } else {
        setIsRunning(false);
        addLog('success', 'Pipeline execution completed successfully!', 'system');
      }
    }, currentStep.duration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(stepTimeout);
    };
  }, [isRunning, currentStepIndex, steps]);

  const getStatusIcon = (status: PipelineStep['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-muted-foreground" />;
      case 'processing':
        return <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Settings className="h-4 w-4 text-[#0066CC]" />
        </motion.div>;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getLogIcon = (level: LogEntry['level']) => {
    switch (level) {
      case 'info':
        return '→';
      case 'success':
        return '✓';
      case 'warning':
        return '⚠';
      case 'error':
        return '✗';
      default:
        return '•';
    }
  };

  const getLogColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'info':
        return 'text-muted-foreground';
      case 'success':
        return 'text-green-400';
      case 'warning':
        return 'text-yellow-400';
      case 'error':
        return 'text-red-400';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2 mb-2">
            <Sparkles className="h-6 w-6 text-[#0066CC]" />
            Intelligent Evaluation Pipeline
          </h1>
          <p className="text-muted-foreground">
            Watch how our AI analyzes questions and generates optimized solutions in real-time
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            onClick={startPipeline}
            disabled={isRunning}
            className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
          >
            <Play className="h-4 w-4 mr-2" />
            Start Pipeline
          </Button>
          <Button
            onClick={pausePipeline}
            disabled={!isRunning}
            variant="outline"
          >
            <Pause className="h-4 w-4 mr-2" />
            Pause
          </Button>
          <Button
            onClick={resetPipeline}
            variant="outline"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Overall Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Analysis</span>
              <span>Discovery</span>
              <span>Mining</span>
              <span>Generation</span>
              <span>Evaluation</span>
              <span>Synthesis</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline Steps */}
        <div className="lg:col-span-2 space-y-4">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isExpanded = expandedSteps.has(step.id);
            
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`relative ${step.status === 'processing' ? 'ring-2 ring-[#0066CC] shadow-lg' : ''}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          step.status === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                          step.status === 'processing' ? 'bg-blue-100 dark:bg-blue-900/20' :
                          'bg-muted'
                        }`}>
                          <StepIcon className={`h-5 w-5 ${
                            step.status === 'completed' ? 'text-green-600 dark:text-green-400' :
                            step.status === 'processing' ? 'text-[#0066CC]' :
                            'text-muted-foreground'
                          }`} />
                        </div>
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {step.title}
                            {getStatusIcon(step.status)}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {step.status === 'processing' && (
                          <Badge variant="secondary" className="animate-pulse">
                            Processing...
                          </Badge>
                        )}
                        {step.status === 'completed' && (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                            Complete
                          </Badge>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleStepExpansion(step.id)}
                        >
                          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                    
                    {step.status === 'processing' && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{Math.round(step.progress)}%</span>
                        </div>
                        <Progress value={step.progress} className="h-1" />
                      </div>
                    )}
                  </CardHeader>
                  
                  <Collapsible open={isExpanded}>
                    <CollapsibleContent>
                      <CardContent className="pt-0">
                        <Separator className="mb-4" />
                        
                        {/* Step Details */}
                        <div className="space-y-4">
                          {step.details.input && (
                            <div>
                              <h4 className="font-medium text-sm mb-2">Input</h4>
                              <div className="bg-muted p-3 rounded-lg text-sm font-mono">
                                {step.details.input}
                              </div>
                            </div>
                          )}
                          
                          {step.details.output && (
                            <div>
                              <h4 className="font-medium text-sm mb-2">Output</h4>
                              <div className="bg-muted p-3 rounded-lg text-sm">
                                {step.details.output}
                              </div>
                            </div>
                          )}
                          
                          {step.details.metadata && (
                            <div>
                              <h4 className="font-medium text-sm mb-2">Metadata</h4>
                              <div className="bg-muted p-3 rounded-lg text-sm">
                                <pre className="text-xs overflow-x-auto">
                                  {JSON.stringify(step.details.metadata, null, 2)}
                                </pre>
                              </div>
                            </div>
                          )}
                          
                          {step.subSteps && (
                            <div>
                              <h4 className="font-medium text-sm mb-2">Sub-processes</h4>
                              <div className="space-y-1">
                                {step.subSteps.map((subStep, subIndex) => (
                                  <div key={subIndex} className="flex items-center gap-2 text-sm">
                                    <div className={`w-2 h-2 rounded-full ${
                                      step.status === 'completed' ? 'bg-green-500' :
                                      step.status === 'processing' && subIndex <= (step.progress / 20) ? 'bg-[#0066CC]' :
                                      'bg-muted-foreground/30'
                                    }`} />
                                    <span className={
                                      step.status === 'completed' ? 'text-foreground' :
                                      step.status === 'processing' && subIndex <= (step.progress / 20) ? 'text-foreground' :
                                      'text-muted-foreground'
                                    }>
                                      {subStep}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
                
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className={`w-0.5 h-8 ${
                      step.status === 'completed' ? 'bg-green-500' : 'bg-border'
                    }`} />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Live Execution Log */}
        <div className="lg:col-span-1">
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="h-5 w-5" />
                Live Execution Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-1 font-mono text-xs">
                  <AnimatePresence>
                    {logs.map((log) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-start gap-2"
                      >
                        <span className="text-muted-foreground flex-shrink-0">
                          {log.timestamp}
                        </span>
                        <span className={`flex-shrink-0 ${getLogColor(log.level)}`}>
                          {getLogIcon(log.level)}
                        </span>
                        <span className="text-foreground break-words">
                          {log.message}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {logs.length === 0 && (
                    <div className="text-muted-foreground text-center py-8">
                      <Eye className="h-6 w-6 mx-auto mb-2 opacity-50" />
                      <p>Execution log will appear here</p>
                      <p className="text-xs mt-1">Click "Start Pipeline" to begin</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}