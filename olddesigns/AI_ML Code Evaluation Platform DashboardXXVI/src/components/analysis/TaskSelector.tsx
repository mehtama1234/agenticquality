import React, { useState, useCallback } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { toast } from 'sonner';
import { 
  useOptimisticUpdate, 
  useInstantFeedback
} from '../common/OptimisticUpdates';
import { useIsMobile } from '../ui/use-mobile';
import { 
  ArrowRight, 
  Clock, 
  DollarSign, 
  Zap,
  Server,
  Code,
  Database,
  Shield,
  BarChart3,
  Brain,
  FileText,
  TestTube,
  Bug,
  Sparkles,
  Target,
  ArrowLeft,
  Filter,
  GitBranch,
  Layers,
  Cpu,
  Globe,
  Package,
  HelpCircle,
  Play,
  RefreshCw,
  Download,
  Settings,
  X
} from 'lucide-react';

// Programming languages with their colors and complexity indicators
const programmingLanguages = [
  { id: 'all', name: 'All Languages', icon: Code, color: '#71717A' },
  { id: 'javascript', name: 'JavaScript', icon: Globe, color: '#F7DF1E' },
  { id: 'typescript', name: 'TypeScript', icon: Layers, color: '#3178C6' },
  { id: 'python', name: 'Python', icon: Code, color: '#3776AB' },
  { id: 'java', name: 'Java', icon: Cpu, color: '#007396' },
  { id: 'go', name: 'Go', icon: Package, color: '#00ADD8' },
  { id: 'rust', name: 'Rust', icon: Shield, color: '#000000' },
  { id: 'php', name: 'PHP', icon: Server, color: '#777BB4' },
  { id: 'csharp', name: 'C#', icon: Layers, color: '#239120' }
];

// Enhanced task definitions with code-specific context and complexity levels
const tasks = [
  {
    id: 'algorithms',
    title: 'Algorithms',
    description: 'Data structures, sorting, optimization',
    icon: Brain,
    color: 'purple',
    gradient: 'from-purple-500 to-purple-600',
    complexity: 'Advanced',
    languages: ['python', 'java', 'go', 'rust'],
    avgTimeHours: 4.2,
    commonFailures: ['Time complexity', 'Edge cases', 'Memory usage'],
    codeExample: 'Binary search, graph traversal, dynamic programming'
  },
  {
    id: 'web-apis',
    title: 'Web APIs',
    description: 'REST services, GraphQL, microservices',
    icon: Server,
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
    complexity: 'Intermediate',
    languages: ['javascript', 'typescript', 'python', 'java', 'go', 'php', 'csharp'],
    avgTimeHours: 3.5,
    commonFailures: ['Error handling', 'Authentication', 'Rate limiting'],
    codeExample: 'Express.js routes, FastAPI endpoints, Spring Boot controllers'
  },
  {
    id: 'frontend',
    title: 'Frontend UI',
    description: 'React, Vue, responsive components',
    icon: Code,
    color: 'cyan',
    gradient: 'from-cyan-500 to-cyan-600',
    complexity: 'Intermediate',
    languages: ['javascript', 'typescript'],
    avgTimeHours: 2.8,
    commonFailures: ['State management', 'Performance', 'Accessibility'],
    codeExample: 'React components, hooks, responsive design'
  },
  {
    id: 'database',
    title: 'Database',
    description: 'SQL queries, migrations, optimization',
    icon: Database,
    color: 'green',
    gradient: 'from-green-500 to-green-600',
    complexity: 'Intermediate',
    languages: ['python', 'java', 'javascript', 'php', 'csharp'],
    avgTimeHours: 3.1,
    commonFailures: ['Query optimization', 'Schema design', 'Indexing'],
    codeExample: 'Complex JOIN queries, database migrations, ORM models'
  },
  {
    id: 'debugging',
    title: 'Debug Code',
    description: 'Fix bugs, memory leaks, performance',
    icon: Bug,
    color: 'red',
    gradient: 'from-red-500 to-red-600',
    complexity: 'Advanced',
    languages: ['python', 'java', 'javascript', 'typescript', 'go', 'rust', 'csharp'],
    avgTimeHours: 5.2,
    commonFailures: ['Root cause analysis', 'Race conditions', 'Memory management'],
    codeExample: 'Stack trace analysis, profiling, memory leak detection'
  },
  {
    id: 'testing',
    title: 'Unit Tests',
    description: 'Test suites, mocking, coverage',
    icon: TestTube,
    color: 'orange',
    gradient: 'from-orange-500 to-orange-600',
    complexity: 'Beginner',
    languages: ['javascript', 'typescript', 'python', 'java', 'go', 'csharp'],
    avgTimeHours: 2.3,
    commonFailures: ['Test coverage', 'Flaky tests', 'Mock complexity'],
    codeExample: 'Jest tests, pytest, unit/integration test patterns'
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Vulnerability scans, encryption, auth',
    icon: Shield,
    color: 'yellow',
    gradient: 'from-yellow-500 to-yellow-600',
    complexity: 'Advanced',
    languages: ['python', 'java', 'go', 'rust', 'csharp'],
    avgTimeHours: 6.1,
    commonFailures: ['OWASP compliance', 'Encryption keys', 'Input validation'],
    codeExample: 'JWT authentication, HTTPS setup, SQL injection prevention'
  },
  {
    id: 'refactoring',
    title: 'Refactor',
    description: 'Code cleanup, patterns, architecture',
    icon: GitBranch,
    color: 'indigo',
    gradient: 'from-indigo-500 to-indigo-600',
    complexity: 'Intermediate',
    languages: ['javascript', 'typescript', 'python', 'java', 'go', 'rust', 'csharp'],
    avgTimeHours: 4.7,
    commonFailures: ['Breaking changes', 'Test maintenance', 'Dependency conflicts'],
    codeExample: 'Design patterns, SOLID principles, clean architecture'
  },
  {
    id: 'documentation',
    title: 'Code Docs',
    description: 'API docs, README, code comments',
    icon: FileText,
    color: 'pink',
    gradient: 'from-pink-500 to-pink-600',
    complexity: 'Beginner',
    languages: ['javascript', 'typescript', 'python', 'java', 'go', 'rust', 'php', 'csharp'],
    avgTimeHours: 1.8,
    commonFailures: ['Outdated examples', 'Missing edge cases', 'Poor formatting'],
    codeExample: 'JSDoc, Sphinx docs, OpenAPI specifications'
  }
];

// Model recommendations for each task type
const taskModels = {
  'algorithms': [
    {
      name: 'Claude-3.5-Sonnet',
      rating: 97,
      costPer1K: 3.00,
      avgResponseTime: 2.8,
      successRate: 96,
      strengths: ['Algorithm Design', 'Big O Analysis', 'Code Optimization'],
      recommendation: 'Best for complex algorithms',
      languageSupport: ['python', 'java', 'go', 'rust'],
      codeQuality: 94,
      debuggingScore: 91
    },
    {
      name: 'GPT-4',
      rating: 94,
      costPer1K: 6.00,
      avgResponseTime: 3.2,
      successRate: 93,
      strengths: ['Dynamic Programming', 'Graph Theory', 'Mathematical Proofs'],
      recommendation: 'Great for competitive programming',
      languageSupport: ['python', 'java', 'go'],
      codeQuality: 92,
      debuggingScore: 89
    },
    {
      name: 'Gemini-Pro',
      rating: 88,
      costPer1K: 1.50,
      avgResponseTime: 2.1,
      successRate: 87,
      strengths: ['Basic Algorithms', 'Sorting', 'Search'],
      recommendation: 'Good for learning algorithms',
      languageSupport: ['python', 'java'],
      codeQuality: 85,
      debuggingScore: 82
    }
  ],
  'web-apis': [
    {
      name: 'Claude-3.5-Sonnet',
      rating: 95,
      costPer1K: 3.00,
      avgResponseTime: 2.1,
      successRate: 96,
      strengths: ['REST Design', 'Error Handling', 'API Documentation'],
      recommendation: 'Best for production APIs',
      languageSupport: ['javascript', 'typescript', 'python', 'java', 'go'],
      codeQuality: 96,
      debuggingScore: 93
    },
    {
      name: 'GPT-4',
      rating: 92,
      costPer1K: 6.00,
      avgResponseTime: 2.8,
      successRate: 93,
      strengths: ['GraphQL', 'Microservices', 'Authentication'],
      recommendation: 'Great for complex architectures',
      languageSupport: ['javascript', 'typescript', 'java', 'csharp'],
      codeQuality: 94,
      debuggingScore: 90
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 87,
      costPer1K: 0.50,
      avgResponseTime: 1.2,
      successRate: 89,
      strengths: ['Simple Endpoints', 'CRUD Operations', 'Basic Auth'],
      recommendation: 'Fast for simple APIs',
      languageSupport: ['javascript', 'python', 'php'],
      codeQuality: 82,
      debuggingScore: 78
    }
  ],
  'frontend': [
    {
      name: 'Claude-3.5-Sonnet',
      rating: 96,
      costPer1K: 3.00,
      avgResponseTime: 2.3,
      successRate: 97,
      strengths: ['React Patterns', 'TypeScript', 'Performance'],
      recommendation: 'Best for modern React apps',
      languageSupport: ['javascript', 'typescript'],
      codeQuality: 97,
      debuggingScore: 94
    },
    {
      name: 'GPT-4',
      rating: 94,
      costPer1K: 6.00,
      avgResponseTime: 3.1,
      successRate: 95,
      strengths: ['Complex UIs', 'State Management', 'Accessibility'],
      recommendation: 'Excellent for complex interfaces',
      languageSupport: ['javascript', 'typescript'],
      codeQuality: 95,
      debuggingScore: 91
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 89,
      costPer1K: 0.50,
      avgResponseTime: 1.2,
      successRate: 91,
      strengths: ['Basic Components', 'CSS Styling', 'Simple Hooks'],
      recommendation: 'Fast for prototypes',
      languageSupport: ['javascript'],
      codeQuality: 84,
      debuggingScore: 80
    }
  ],
  'database': [
    {
      name: 'GPT-4',
      rating: 95,
      costPer1K: 6.00,
      avgResponseTime: 3.2,
      successRate: 96,
      strengths: ['Query Optimization', 'Schema Design', 'Performance Tuning'],
      recommendation: 'Best for complex databases',
      languageSupport: ['python', 'java', 'javascript', 'csharp'],
      codeQuality: 93,
      debuggingScore: 95
    },
    {
      name: 'Claude-3.5-Sonnet',
      rating: 91,
      costPer1K: 3.00,
      avgResponseTime: 2.4,
      successRate: 94,
      strengths: ['PostgreSQL', 'Migrations', 'ORM Integration'],
      recommendation: 'Great for PostgreSQL projects',
      languageSupport: ['python', 'javascript', 'java'],
      codeQuality: 91,
      debuggingScore: 89
    },
    {
      name: 'Gemini-Pro',
      rating: 86,
      costPer1K: 1.50,
      avgResponseTime: 2.0,
      successRate: 88,
      strengths: ['Simple Queries', 'Basic CRUD', 'MongoDB'],
      recommendation: 'Good for NoSQL projects',
      languageSupport: ['javascript', 'python'],
      codeQuality: 83,
      debuggingScore: 81
    }
  ],
  'debugging': [
    {
      name: 'GPT-4',
      rating: 96,
      costPer1K: 6.00,
      avgResponseTime: 3.0,
      successRate: 97,
      strengths: ['Root Cause Analysis', 'Memory Debugging', 'Performance Issues'],
      recommendation: 'Best for complex debugging',
      languageSupport: ['python', 'java', 'javascript', 'typescript', 'go', 'rust'],
      codeQuality: 89,
      debuggingScore: 98
    },
    {
      name: 'Claude-3.5-Sonnet',
      rating: 93,
      costPer1K: 3.00,
      avgResponseTime: 2.2,
      successRate: 95,
      strengths: ['Code Review', 'Logic Errors', 'Best Practices'],
      recommendation: 'Great for code analysis',
      languageSupport: ['python', 'javascript', 'typescript', 'java'],
      codeQuality: 95,
      debuggingScore: 92
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 88,
      costPer1K: 0.50,
      avgResponseTime: 1.5,
      successRate: 90,
      strengths: ['Syntax Errors', 'Common Bugs', 'Quick Fixes'],
      recommendation: 'Fast for simple debugging',
      languageSupport: ['javascript', 'python'],
      codeQuality: 79,
      debuggingScore: 84
    }
  ],
  'testing': [
    {
      name: 'Claude-3.5-Sonnet',
      rating: 94,
      costPer1K: 3.00,
      avgResponseTime: 2.9,
      successRate: 94,
      strengths: ['Test Strategy', 'Mocking', 'Coverage Analysis'],
      recommendation: 'Best for comprehensive testing',
      languageSupport: ['javascript', 'typescript', 'python', 'java'],
      codeQuality: 93,
      debuggingScore: 87
    },
    {
      name: 'GPT-4',
      rating: 92,
      costPer1K: 6.00,
      avgResponseTime: 3.8,
      successRate: 95,
      strengths: ['Integration Tests', 'Edge Cases', 'Test Architecture'],
      recommendation: 'Great for complex test suites',
      languageSupport: ['javascript', 'typescript', 'java', 'csharp'],
      codeQuality: 91,
      debuggingScore: 89
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 86,
      costPer1K: 0.50,
      avgResponseTime: 1.6,
      successRate: 88,
      strengths: ['Unit Tests', 'Simple Mocks', 'Basic Coverage'],
      recommendation: 'Quick for basic testing',
      languageSupport: ['javascript', 'python'],
      codeQuality: 81,
      debuggingScore: 75
    }
  ],
  'security': [
    {
      name: 'GPT-4',
      rating: 97,
      costPer1K: 6.00,
      avgResponseTime: 3.5,
      successRate: 98,
      strengths: ['Vulnerability Analysis', 'Cryptography', 'OWASP'],
      recommendation: 'Top choice for security',
      languageSupport: ['python', 'java', 'go', 'rust', 'csharp'],
      codeQuality: 95,
      debuggingScore: 96
    },
    {
      name: 'Claude-3.5-Sonnet',
      rating: 93,
      costPer1K: 3.00,
      avgResponseTime: 2.8,
      successRate: 95,
      strengths: ['Code Auditing', 'Secure Patterns', 'Compliance'],
      recommendation: 'Excellent for security audits',
      languageSupport: ['python', 'java', 'go'],
      codeQuality: 94,
      debuggingScore: 92
    },
    {
      name: 'Gemini-Pro',
      rating: 84,
      costPer1K: 1.50,
      avgResponseTime: 1.8,
      successRate: 86,
      strengths: ['Basic Security', 'Input Validation', 'HTTPS Setup'],
      recommendation: 'Good for basic security',
      languageSupport: ['python', 'javascript'],
      codeQuality: 82,
      debuggingScore: 79
    }
  ],
  'refactoring': [
    {
      name: 'Claude-3.5-Sonnet',
      rating: 95,
      costPer1K: 3.00,
      avgResponseTime: 2.6,
      successRate: 96,
      strengths: ['Design Patterns', 'Clean Code', 'Architecture'],
      recommendation: 'Best for code refactoring',
      languageSupport: ['javascript', 'typescript', 'python', 'java', 'go'],
      codeQuality: 97,
      debuggingScore: 90
    },
    {
      name: 'GPT-4',
      rating: 92,
      costPer1K: 6.00,
      avgResponseTime: 3.4,
      successRate: 94,
      strengths: ['SOLID Principles', 'Legacy Code', 'Migration'],
      recommendation: 'Great for complex refactoring',
      languageSupport: ['java', 'csharp', 'typescript', 'python'],
      codeQuality: 94,
      debuggingScore: 88
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 87,
      costPer1K: 0.50,
      avgResponseTime: 1.4,
      successRate: 89,
      strengths: ['Simple Cleanup', 'Naming', 'Basic Patterns'],
      recommendation: 'Quick for simple refactoring',
      languageSupport: ['javascript', 'python'],
      codeQuality: 83,
      debuggingScore: 78
    }
  ],
  'documentation': [
    {
      name: 'Claude-3.5-Sonnet',
      rating: 98,
      costPer1K: 3.00,
      avgResponseTime: 2.0,
      successRate: 98,
      strengths: ['Technical Writing', 'API Docs', 'Code Examples'],
      recommendation: 'Best for documentation',
      languageSupport: ['javascript', 'typescript', 'python', 'java', 'go', 'rust'],
      codeQuality: 96,
      debuggingScore: 85
    },
    {
      name: 'GPT-4',
      rating: 95,
      costPer1K: 6.00,
      avgResponseTime: 2.7,
      successRate: 96,
      strengths: ['Architecture Docs', 'Tutorials', 'Complex Examples'],
      recommendation: 'Great for comprehensive docs',
      languageSupport: ['javascript', 'typescript', 'java', 'csharp'],
      codeQuality: 93,
      debuggingScore: 82
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 90,
      costPer1K: 0.50,
      avgResponseTime: 1.4,
      successRate: 92,
      strengths: ['README Files', 'Comments', 'Simple Docs'],
      recommendation: 'Fast for basic documentation',
      languageSupport: ['javascript', 'python'],
      codeQuality: 87,
      debuggingScore: 74
    }
  ]
};

export default function TaskSelector() {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [complexityFilter, setComplexityFilter] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const isMobile = useIsMobile();
  const { addFeedback } = useInstantFeedback();

  // Optimistic state for user interactions
  const {
    state: interactionState,
    update: updateInteractionState
  } = useOptimisticUpdate({
    taskSelections: 0,
    modelComparisons: 0,
    languageFilters: 0
  });

  // Handler functions for missing onClick events
  const startSelectedTask = async () => {
    if (!selectedTask || !selectedModel) {
      toast.error('Please select both a task type and AI model');
      return;
    }

    setLoading(true);
    try {
      const task = tasks.find(t => t.id === selectedTask);
      const language = programmingLanguages.find(l => l.id === selectedLanguage);
      
      // Simulate starting the analysis
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success(`Started ${task?.title} analysis with ${selectedModel}`);
      
      // In a real app, this would navigate to the analysis interface
      console.log(`Starting task: ${selectedTask}, Model: ${selectedModel}, Language: ${selectedLanguage}`);
    } catch (error) {
      console.error('Failed to start task:', error);
      toast.error('Failed to start task analysis');
    } finally {
      setLoading(false);
    }
  };

  const openTaskHelp = () => {
    toast.info('Task selection help documentation opening...');
  };

  const setSelectedTaskHandler = (taskType: string) => {
    setSelectedTask(taskType);
    handleTaskSelect(taskType);
  };

  const refreshTaskData = async () => {
    try {
      setLoading(true);
      // Simulate API call to refresh task data
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Task data refreshed successfully');
    } catch (error) {
      console.error('Refresh failed:', error);
      toast.error('Failed to refresh task data');
    } finally {
      setLoading(false);
    }
  };

  const exportTaskReport = () => {
    try {
      const reportData = {
        selectedTask,
        selectedModel,
        selectedLanguage,
        complexityFilter,
        availableTasks: filteredTasks.length,
        timestamp: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(reportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `task-selection-report-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      
      toast.success('Task selection report exported');
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export task report');
    }
  };

  const openTaskSettings = () => {
    toast.info('Opening task configuration settings');
  };

  const clearTaskSelection = () => {
    setSelectedTask(null);
    setSelectedModel(null);
    setSelectedLanguage('all');
    setComplexityFilter('all');
    toast.success('Task selection cleared');
  };

  // Filter tasks based on selected language and complexity
  const filteredTasks = tasks.filter(task => {
    const languageMatch = selectedLanguage === 'all' || task.languages.includes(selectedLanguage);
    const complexityMatch = complexityFilter === 'all' || task.complexity === complexityFilter;
    return languageMatch && complexityMatch;
  });

  const handleLanguageChange = useCallback((language: string) => {
    setSelectedLanguage(language);
    addFeedback(`Filtered by ${language === 'all' ? 'all languages' : programmingLanguages.find(l => l.id === language)?.name}`, async () => {
      updateInteractionState({
        ...interactionState,
        languageFilters: interactionState.languageFilters + 1
      });
    });
  }, [addFeedback, updateInteractionState, interactionState]);

  const handleComplexityChange = useCallback((complexity: string) => {
    setComplexityFilter(complexity);
    addFeedback(`Filtered by ${complexity === 'all' ? 'all complexity levels' : complexity} complexity`, async () => {
      // Update interaction state if needed
    });
  }, [addFeedback]);

  const handleBackToTasks = useCallback(() => {
    console.log('Returning to task selection');
    setSelectedTask(null);
    setSelectedModel(null);
  }, []);

  const handleTaskSelect = useCallback((taskId: string) => {
    setSelectedTask(taskId);
    setSelectedModel(null);
    
    // Add optimistic feedback
    addFeedback(`Selected ${tasks.find(t => t.id === taskId)?.title} task`, async () => {
      updateInteractionState({
        taskSelections: interactionState.taskSelections + 1,
        modelComparisons: interactionState.modelComparisons,
        languageFilters: interactionState.languageFilters
      });
    });
  }, [addFeedback, updateInteractionState, interactionState]);

  const handleModelSelect = useCallback((modelName: string) => {
    setSelectedModel(modelName);
    
    addFeedback(`Selected ${modelName} model`, async () => {
      updateInteractionState({
        taskSelections: interactionState.taskSelections,
        modelComparisons: interactionState.modelComparisons + 1,
        languageFilters: interactionState.languageFilters
      });
    });
  }, [addFeedback, updateInteractionState, interactionState]);

  const handleStartBuilding = useCallback(() => {
    const task = tasks.find(t => t.id === selectedTask);
    const selectedLang = programmingLanguages.find(l => l.id === selectedLanguage);
    addFeedback(`Starting to build ${task?.title}...`, async () => {
      // In real app, this would navigate to the appropriate builder/IDE
      console.log(`Starting ${task?.title} project with ${selectedModel} in ${selectedLang?.name || 'preferred language'}`);
      alert(`Starting ${task?.title} project!\\n\\nModel: ${selectedModel}\\nLanguage: ${selectedLang?.name || 'Auto-detect'}\\n\\nThis would typically:\\n- Set up project template\\n- Configure ${selectedModel}\\n- Open in AI-powered IDE`);
    });
  }, [selectedTask, selectedModel, selectedLanguage, addFeedback]);

  const selectedTaskData = selectedTask ? tasks.find(t => t.id === selectedTask) : null;
  const recommendedModels = selectedTask ? taskModels[selectedTask as keyof typeof taskModels] : [];

  return (
    <div className={`${isMobile ? 'space-y-6 px-2' : 'space-y-8'}`}>
      {/* Header */}
      <ErrorBoundary 
        fallbackTitle="Task selector header error" 
        fallbackMessage="The task selection header couldn't load. Try refreshing the page."
      >
        <div className="text-center space-y-4">
          <div>
            <h1 className="text-xl text-foreground">
              What code do you need help with?
            </h1>
            <p className="text-sm text-muted-foreground">
              {isMobile 
                ? "Choose a coding task to see AI model recommendations" 
                : "Select your coding task type to get personalized AI model recommendations with real performance metrics"
              }
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            <Button 
              onClick={refreshTaskData}
              disabled={loading}
              variant="outline"
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh Tasks
            </Button>
            <Button 
              onClick={exportTaskReport}
              variant="outline"
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Export Report
            </Button>
            <Button 
              onClick={openTaskSettings}
              variant="outline"
              className="gap-2"
            >
              <Settings className="h-4 w-4" />
              Settings
            </Button>
            <Button 
              onClick={openTaskHelp}
              variant="outline"
              className="gap-2"
            >
              <HelpCircle className="h-4 w-4" />
              Help
            </Button>
            {(selectedTask || selectedModel) && (
              <Button 
                onClick={clearTaskSelection}
                variant="ghost"
                className="gap-2"
              >
                <X className="h-4 w-4" />
                Clear Selection
              </Button>
            )}
          </div>
        </div>
      </ErrorBoundary>

      {!selectedTask ? (
        <div className="space-y-6">
          {/* Filters */}
          <ErrorBoundary 
            fallbackTitle="Filter error" 
            fallbackMessage="Couldn't load filters. You can still select tasks below."
          >
            <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} gap-4 items-center justify-center`}>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Filter by:</span>
              </div>
              
              <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Programming Language" />
                </SelectTrigger>
                <SelectContent>
                  {programmingLanguages.map((lang) => (
                    <SelectItem key={lang.id} value={lang.id}>
                      <div className="flex items-center gap-2">
                        <lang.icon className="h-4 w-4" style={{ color: lang.color }} />
                        {lang.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={complexityFilter} onValueChange={handleComplexityChange}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Complexity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </ErrorBoundary>

          {/* Task Selection Grid */}
          <ErrorBoundary 
            fallbackTitle="Task selection error" 
            fallbackMessage="Couldn't load available tasks. Try refreshing or check your connection."
          >
            <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-3 gap-6'}`}>
              {filteredTasks.map((task) => {
                const IconComponent = task.icon;
                const isLanguageSupported = selectedLanguage === 'all' || task.languages.includes(selectedLanguage);
                
                return (
                  <ErrorBoundary 
                    key={task.id}
                    fallbackTitle={`${task.title} task error`}
                    fallbackMessage={`Couldn't load the ${task.title} task option. Try refreshing.`}
                  >
                    <Card 
                      className={`cursor-pointer border-2 transition-all duration-200 micro-card-hover interactive-button ${
                        isLanguageSupported 
                          ? 'border-transparent hover:border-primary/20' 
                          : 'border-muted opacity-60'
                      }`}
                      onClick={() => isLanguageSupported && handleTaskSelect(task.id)}
                      role="button"
                      tabIndex={isLanguageSupported ? 0 : -1}
                      onKeyDown={(e) => {
                        if (isLanguageSupported && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          handleTaskSelect(task.id);
                        }
                      }}
                      aria-label={`Select ${task.title} task - ${task.description}`}
                      aria-disabled={!isLanguageSupported}
                    >
                      <CardContent className={`${isMobile ? 'p-4' : 'p-6'} text-center`}>
                        <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-r ${task.gradient} flex items-center justify-center`}>
                          <IconComponent className="h-6 w-6 text-white" aria-hidden="true" />
                        </div>
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <h3 className="text-lg text-foreground">
                            {task.title}
                          </h3>
                          <Badge 
                            variant={task.complexity === 'Beginner' ? 'secondary' : task.complexity === 'Intermediate' ? 'default' : 'destructive'}
                            className="text-xs"
                          >
                            {task.complexity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {task.description}
                        </p>
                        <div className="space-y-2">
                          <div className="text-xs text-muted-foreground">
                            <Clock className="h-3 w-3 inline mr-1" />
                            ~{task.avgTimeHours}h avg
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {task.codeExample}
                          </div>
                          {/* Language indicators */}
                          <div className="flex flex-wrap gap-1 justify-center">
                            {task.languages.slice(0, 4).map((langId) => {
                              const lang = programmingLanguages.find(l => l.id === langId);
                              return lang ? (
                                <div
                                  key={langId}
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: lang.color }}
                                  title={lang.name}
                                />
                              ) : null;
                            })}
                            {task.languages.length > 4 && (
                              <div className="text-xs text-muted-foreground">
                                +{task.languages.length - 4}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </ErrorBoundary>
                );
              })}
            </div>
            
            {filteredTasks.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  No tasks match your current filters. Try selecting "All Languages" or "All Levels".
                </p>
              </div>
            )}
          </ErrorBoundary>
        </div>
      ) : (
        /* Model Recommendations */
        <ErrorBoundary 
          fallbackTitle="Model recommendations error" 
          fallbackMessage="Couldn't load AI model recommendations. Try going back and selecting the task again."
        >
          <div className="space-y-6">
            {/* Back Button & Task Header */}
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleBackToTasks}
                className="gap-2 micro-button-press"
                aria-label="Go back to task selection"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Tasks
              </Button>
              
              {selectedTaskData && (
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${selectedTaskData.gradient} flex items-center justify-center`}>
                    <selectedTaskData.icon className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-lg text-foreground">
                      {selectedTaskData.title} Development
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Best AI models for {selectedTaskData.title.toLowerCase()} in {selectedLanguage === 'all' ? 'any language' : programmingLanguages.find(l => l.id === selectedLanguage)?.name}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Model Recommendations */}
            <ErrorBoundary 
              fallbackTitle="Model comparison error" 
              fallbackMessage="Couldn't load the model comparison data. Try refreshing or selecting a different task."
            >
              <div className="space-y-4">
                {recommendedModels
                  .filter(model => selectedLanguage === 'all' || model.languageSupport.includes(selectedLanguage))
                  .map((model, index) => (
                  <ErrorBoundary 
                    key={model.name}
                    fallbackTitle={`${model.name} model error`}
                    fallbackMessage={`Couldn't load details for ${model.name}. Try refreshing.`}
                  >
                    <Card 
                      className={`cursor-pointer transition-all duration-200 micro-card-hover ${
                        selectedModel === model.name 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:border-primary/30'
                      }`}
                      onClick={() => handleModelSelect(model.name)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleModelSelect(model.name);
                        }
                      }}
                      aria-label={`Select ${model.name} model - ${model.recommendation}`}
                    >
                      <CardContent className={isMobile ? 'p-4' : 'p-6'}>
                        <div className={`flex ${isMobile ? 'flex-col space-y-4' : 'items-start justify-between'}`}>
                          {/* Model Info */}
                          <div className={`${isMobile ? '' : 'flex-1 pr-6'}`}>
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="text-lg text-foreground">
                                {model.name}
                              </h3>
                              <Badge variant="secondary" className="gap-1">
                                <Target className="h-3 w-3" aria-hidden="true" />
                                {model.rating}% match
                              </Badge>
                              {index === 0 && (
                                <Badge className="bg-success text-white text-xs">
                                  <Sparkles className="h-3 w-3 mr-1" aria-hidden="true" />
                                  Recommended
                                </Badge>
                              )}
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3">{model.recommendation}</p>
                            
                            {/* Code Quality Metrics */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span>Code Quality</span>
                                  <span>{model.codeQuality}%</span>
                                </div>
                                <Progress value={model.codeQuality} className="h-2" />
                              </div>
                              <div>
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span>Debug Score</span>
                                  <span>{model.debuggingScore}%</span>
                                </div>
                                <Progress value={model.debuggingScore} className="h-2" />
                              </div>
                            </div>
                            
                            {/* Strengths */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {model.strengths.map((strength) => (
                                <Badge key={strength} variant="outline" className="text-xs">
                                  {strength}
                                </Badge>
                              ))}
                            </div>

                            {/* Language Support */}
                            <div className="flex items-center gap-2 mb-3">
                              <span className="text-xs text-muted-foreground">Languages:</span>
                              <div className="flex gap-1">
                                {model.languageSupport.slice(0, 5).map((langId) => {
                                  const lang = programmingLanguages.find(l => l.id === langId);
                                  return lang ? (
                                    <Badge key={langId} variant="outline" className="text-xs px-2 py-0">
                                      {lang.name}
                                    </Badge>
                                  ) : null;
                                })}
                                {model.languageSupport.length > 5 && (
                                  <span className="text-xs text-muted-foreground">
                                    +{model.languageSupport.length - 5} more
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Performance Metrics */}
                          <div className={`${isMobile ? 'w-full' : 'w-80'} space-y-3`}>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center p-3 bg-muted/20 rounded-lg">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <DollarSign className="h-4 w-4 text-success" aria-label="Cost" />
                                  <span className="text-sm text-success">
                                    ${model.costPer1K}
                                  </span>
                                </div>
                                <div className="text-xs text-muted-foreground">per 1K ops</div>
                              </div>
                              
                              <div className="text-center p-3 bg-muted/20 rounded-lg">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                  <Clock className="h-4 w-4 text-primary" aria-label="Response time" />
                                  <span className="text-sm text-primary">
                                    {model.avgResponseTime}s
                                  </span>
                                </div>
                                <div className="text-xs text-muted-foreground">avg time</div>
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span>Success Rate</span>
                                <span className="text-sm text-foreground">
                                  {model.successRate}%
                                </span>
                              </div>
                              <Progress 
                                value={model.successRate} 
                                className="h-2"
                              />
                            </div>
                            
                            {selectedModel === model.name && (
                              <div className="pt-3 border-t border-border">
                                <Button 
                                  className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm micro-button-press interactive-button"
                                  onClick={handleStartBuilding}
                                  aria-label={`Start building with ${model.name}`}
                                >
                                  <Zap className="h-4 w-4" aria-hidden="true" />
                                  Start Coding
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </ErrorBoundary>
                ))}
              </div>
            </ErrorBoundary>

            {/* Enhanced Quick Stats */}
            <ErrorBoundary 
              fallbackTitle="Statistics error" 
              fallbackMessage="Couldn't load model statistics. The main comparison above still works."
            >
              <Card className="bg-muted/20">
                <CardContent className="p-4">
                  <div className={`grid gap-4 ${isMobile ? 'grid-cols-2' : 'grid-cols-5'}`}>
                    <div className="text-center">
                      <div className="text-lg text-primary">
                        {recommendedModels.filter(m => selectedLanguage === 'all' || m.languageSupport.includes(selectedLanguage)).length}
                      </div>
                      <div className="text-xs text-muted-foreground">Compatible Models</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg text-success">
                        ${Math.min(...recommendedModels.map(m => m.costPer1K))}
                      </div>
                      <div className="text-xs text-muted-foreground">Starting Cost</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg text-primary">
                        {Math.max(...recommendedModels.map(m => m.successRate))}%
                      </div>
                      <div className="text-xs text-muted-foreground">Best Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg text-warning">
                        {Math.min(...recommendedModels.map(m => m.avgResponseTime))}s
                      </div>
                      <div className="text-xs text-muted-foreground">Fastest Response</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg text-accent">
                        {Math.max(...recommendedModels.map(m => m.codeQuality))}%
                      </div>
                      <div className="text-xs text-muted-foreground">Best Code Quality</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ErrorBoundary>
          </div>
        </ErrorBoundary>
      )}
    </div>
  );
}