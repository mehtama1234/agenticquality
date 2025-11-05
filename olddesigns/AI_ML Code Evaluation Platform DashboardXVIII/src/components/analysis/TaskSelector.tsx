import React, { useState, useCallback } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ErrorBoundary } from '../common/ErrorBoundary';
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
  ArrowLeft
} from 'lucide-react';

// Task definitions with business context
const tasks = [
  {
    id: 'rest-api',
    title: 'REST API',
    description: 'Build scalable API endpoints',
    icon: Server,
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600'
  },
  {
    id: 'react-app',
    title: 'React App',
    description: 'Create responsive web apps',
    icon: Code,
    color: 'cyan',
    gradient: 'from-cyan-500 to-cyan-600'
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Design efficient data systems',
    icon: Database,
    color: 'green',
    gradient: 'from-green-500 to-green-600'
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Implement secure solutions',
    icon: Shield,
    color: 'red',
    gradient: 'from-red-500 to-red-600'
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description: 'Build data insights',
    icon: BarChart3,
    color: 'purple',
    gradient: 'from-purple-500 to-purple-600'
  },
  {
    id: 'ml-model',
    title: 'ML Model',
    description: 'Train intelligent systems',
    icon: Brain,
    color: 'orange',
    gradient: 'from-orange-500 to-orange-600'
  },
  {
    id: 'docs',
    title: 'Documentation',
    description: 'Generate clear docs',
    icon: FileText,
    color: 'yellow',
    gradient: 'from-yellow-500 to-yellow-600'
  },
  {
    id: 'tests',
    title: 'Tests',
    description: 'Create comprehensive tests',
    icon: TestTube,
    color: 'pink',
    gradient: 'from-pink-500 to-pink-600'
  },
  {
    id: 'debug',
    title: 'Debug',
    description: 'Fix code issues fast',
    icon: Bug,
    color: 'indigo',
    gradient: 'from-indigo-500 to-indigo-600'
  }
];

// Model recommendations for each task type
const taskModels = {
  'rest-api': [
    {
      name: 'Claude-3-Sonnet',
      rating: 94,
      costPer1K: 3.00,
      avgResponseTime: 2.1,
      successRate: 96,
      strengths: ['API Design', 'Error Handling', 'Documentation'],
      recommendation: 'Best for production APIs'
    },
    {
      name: 'GPT-4',
      rating: 92,
      costPer1K: 6.00,
      avgResponseTime: 2.8,
      successRate: 93,
      strengths: ['Complex Logic', 'Authentication', 'Testing'],
      recommendation: 'Great for complex business logic'
    },
    {
      name: 'Gemini Pro',
      rating: 88,
      costPer1K: 1.50,
      avgResponseTime: 1.9,
      successRate: 90,
      strengths: ['Fast Development', 'Basic CRUD', 'Validation'],
      recommendation: 'Budget-friendly option'
    }
  ],
  'react-app': [
    {
      name: 'Claude-3-Sonnet',
      rating: 96,
      costPer1K: 3.00,
      avgResponseTime: 2.3,
      successRate: 97,
      strengths: ['Component Design', 'State Management', 'TypeScript'],
      recommendation: 'Best for modern React apps'
    },
    {
      name: 'GPT-4',
      rating: 94,
      costPer1K: 6.00,
      avgResponseTime: 3.1,
      successRate: 95,
      strengths: ['Complex UI', 'Performance', 'Testing'],
      recommendation: 'Excellent for complex UIs'
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 87,
      costPer1K: 0.50,
      avgResponseTime: 1.2,
      successRate: 89,
      strengths: ['Quick Prototypes', 'Basic Components', 'Styling'],
      recommendation: 'Fast for simple components'
    }
  ],
  'database': [
    {
      name: 'GPT-4',
      rating: 95,
      costPer1K: 6.00,
      avgResponseTime: 3.2,
      successRate: 96,
      strengths: ['Query Optimization', 'Schema Design', 'Migrations'],
      recommendation: 'Best for complex databases'
    },
    {
      name: 'Claude-3-Sonnet',
      rating: 91,
      costPer1K: 3.00,
      avgResponseTime: 2.4,
      successRate: 94,
      strengths: ['PostgreSQL', 'Relationships', 'Performance'],
      recommendation: 'Great for PostgreSQL'
    },
    {
      name: 'Gemini Pro',
      rating: 86,
      costPer1K: 1.50,
      avgResponseTime: 2.0,
      successRate: 88,
      strengths: ['Simple Queries', 'Basic CRUD', 'MongoDB'],
      recommendation: 'Good for NoSQL databases'
    }
  ],
  'security': [
    {
      name: 'GPT-4',
      rating: 97,
      costPer1K: 6.00,
      avgResponseTime: 3.5,
      successRate: 98,
      strengths: ['Vulnerability Analysis', 'Encryption', 'Auth'],
      recommendation: 'Top choice for security'
    },
    {
      name: 'Claude-3-Sonnet',
      rating: 93,
      costPer1K: 3.00,
      avgResponseTime: 2.8,
      successRate: 95,
      strengths: ['Code Auditing', 'Best Practices', 'Compliance'],
      recommendation: 'Excellent for audits'
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 84,
      costPer1K: 0.50,
      avgResponseTime: 1.8,
      successRate: 86,
      strengths: ['Basic Security', 'Input Validation', 'HTTPS'],
      recommendation: 'Basic security checks'
    }
  ],
  'analytics': [
    {
      name: 'Claude-3-Sonnet',
      rating: 95,
      costPer1K: 3.00,
      avgResponseTime: 2.6,
      successRate: 96,
      strengths: ['Data Visualization', 'Statistical Analysis', 'Reports'],
      recommendation: 'Best for data analysis'
    },
    {
      name: 'GPT-4',
      rating: 92,
      costPer1K: 6.00,
      avgResponseTime: 3.4,
      successRate: 94,
      strengths: ['Machine Learning', 'Predictions', 'Big Data'],
      recommendation: 'Great for ML analytics'
    },
    {
      name: 'Gemini Pro',
      rating: 89,
      costPer1K: 1.50,
      avgResponseTime: 2.1,
      successRate: 91,
      strengths: ['Charts', 'Dashboards', 'Metrics'],
      recommendation: 'Good for dashboards'
    }
  ],
  'ml-model': [
    {
      name: 'GPT-4',
      rating: 96,
      costPer1K: 6.00,
      avgResponseTime: 4.2,
      successRate: 97,
      strengths: ['Model Architecture', 'Training', 'Optimization'],
      recommendation: 'Best for complex ML'
    },
    {
      name: 'Claude-3-Sonnet',
      rating: 94,
      costPer1K: 3.00,
      avgResponseTime: 3.1,
      successRate: 95,
      strengths: ['Data Processing', 'Feature Engineering', 'Evaluation'],
      recommendation: 'Excellent for data prep'
    },
    {
      name: 'Gemini Pro',
      rating: 87,
      costPer1K: 1.50,
      avgResponseTime: 2.3,
      successRate: 89,
      strengths: ['Simple Models', 'Classification', 'Regression'],
      recommendation: 'Good for basic ML'
    }
  ],
  'docs': [
    {
      name: 'Claude-3-Sonnet',
      rating: 98,
      costPer1K: 3.00,
      avgResponseTime: 2.0,
      successRate: 98,
      strengths: ['Technical Writing', 'API Docs', 'Tutorials'],
      recommendation: 'Best for documentation'
    },
    {
      name: 'GPT-4',
      rating: 95,
      costPer1K: 6.00,
      avgResponseTime: 2.7,
      successRate: 96,
      strengths: ['Complex Docs', 'Architecture', 'Examples'],
      recommendation: 'Great for complex docs'
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 90,
      costPer1K: 0.50,
      avgResponseTime: 1.4,
      successRate: 92,
      strengths: ['Quick Docs', 'Comments', 'READMEs'],
      recommendation: 'Fast for simple docs'
    }
  ],
  'tests': [
    {
      name: 'GPT-4',
      rating: 94,
      costPer1K: 6.00,
      avgResponseTime: 3.8,
      successRate: 95,
      strengths: ['Unit Tests', 'Integration', 'Edge Cases'],
      recommendation: 'Best for comprehensive testing'
    },
    {
      name: 'Claude-3-Sonnet',
      rating: 92,
      costPer1K: 3.00,
      avgResponseTime: 2.9,
      successRate: 94,
      strengths: ['Test Strategy', 'Mocking', 'Coverage'],
      recommendation: 'Great for test strategy'
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 86,
      costPer1K: 0.50,
      avgResponseTime: 1.6,
      successRate: 88,
      strengths: ['Basic Tests', 'Simple Cases', 'Quick Setup'],
      recommendation: 'Good for basic testing'
    }
  ],
  'debug': [
    {
      name: 'GPT-4',
      rating: 96,
      costPer1K: 6.00,
      avgResponseTime: 3.0,
      successRate: 97,
      strengths: ['Complex Bugs', 'Performance', 'Memory Leaks'],
      recommendation: 'Best for complex debugging'
    },
    {
      name: 'Claude-3-Sonnet',
      rating: 93,
      costPer1K: 3.00,
      avgResponseTime: 2.2,
      successRate: 95,
      strengths: ['Code Analysis', 'Logic Errors', 'Best Practices'],
      recommendation: 'Great for code review'
    },
    {
      name: 'GPT-3.5-Turbo',
      rating: 88,
      costPer1K: 0.50,
      avgResponseTime: 1.5,
      successRate: 90,
      strengths: ['Syntax Errors', 'Quick Fixes', 'Common Issues'],
      recommendation: 'Fast for simple bugs'
    }
  ]
};

export default function TaskSelector() {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const { addFeedback } = useInstantFeedback();

  // Optimistic state for user interactions
  const {
    state: interactionState,
    update: updateInteractionState
  } = useOptimisticUpdate({
    taskSelections: 0,
    modelComparisons: 0
  });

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
        modelComparisons: interactionState.modelComparisons
      });
    });
  }, [addFeedback, updateInteractionState, interactionState]);

  const handleModelSelect = useCallback((modelName: string) => {
    setSelectedModel(modelName);
    
    addFeedback(`Selected ${modelName} model`, async () => {
      updateInteractionState({
        taskSelections: interactionState.taskSelections,
        modelComparisons: interactionState.modelComparisons + 1
      });
    });
  }, [addFeedback, updateInteractionState, interactionState]);

  const handleStartBuilding = useCallback(() => {
    const task = tasks.find(t => t.id === selectedTask);
    addFeedback(`Starting to build ${task?.title}...`, async () => {
      // In real app, this would navigate to the appropriate builder/IDE
      console.log(`Starting ${task?.title} project with ${selectedModel}`);
      alert(`Starting ${task?.title} project with ${selectedModel}!\n\nThis would typically:\n- Set up project template\n- Configure ${selectedModel}\n- Open in AI-powered IDE`);
    });
  }, [selectedTask, selectedModel, addFeedback]);

  const selectedTaskData = selectedTask ? tasks.find(t => t.id === selectedTask) : null;
  const recommendedModels = selectedTask ? taskModels[selectedTask as keyof typeof taskModels] : [];

  return (
    <div className={`${isMobile ? 'space-y-6 px-2' : 'space-y-8'}`}>
      {/* Header */}
      <ErrorBoundary 
        fallbackTitle="Task selector header error" 
        fallbackMessage="The task selection header couldn't load. Try refreshing the page."
      >
        <div className="text-center">
          <h1 className="text-xl text-foreground">
            What do you need to build?
          </h1>
          <p className="text-sm text-muted-foreground">
            {isMobile 
              ? "Choose a task to see AI model recommendations" 
              : "Select your task type to get personalized AI model recommendations with real performance metrics"
            }
          </p>
        </div>
      </ErrorBoundary>

      {!selectedTask ? (
        /* Task Selection Grid */
        <ErrorBoundary 
          fallbackTitle="Task selection error" 
          fallbackMessage="Couldn't load available tasks. Try refreshing or check your connection."
        >
          <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-3 gap-6'}`}>
            {tasks.map((task) => {
              const IconComponent = task.icon;
              return (
                <ErrorBoundary 
                  key={task.id}
                  fallbackTitle={`${task.title} task error`}
                  fallbackMessage={`Couldn't load the ${task.title} task option. Try refreshing.`}
                >
                  <Card 
                    className="cursor-pointer border-2 border-transparent hover:border-primary/20 transition-all duration-200 micro-card-hover interactive-button"
                    onClick={() => handleTaskSelect(task.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleTaskSelect(task.id);
                      }
                    }}
                    aria-label={`Select ${task.title} task - ${task.description}`}
                  >
                    <CardContent className={`${isMobile ? 'p-4' : 'p-6'} text-center`}>
                      <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-r ${task.gradient} flex items-center justify-center`}>
                        <IconComponent className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg text-foreground">
                        {task.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {task.description}
                      </p>
                    </CardContent>
                  </Card>
                </ErrorBoundary>
              );
            })}
          </div>
        </ErrorBoundary>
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
                      Recommended AI models for {selectedTaskData.title.toLowerCase()} projects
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
                {recommendedModels.map((model, index) => (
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
                            
                            {/* Strengths */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {model.strengths.map((strength) => (
                                <Badge key={strength} variant="outline" className="text-xs">
                                  {strength}
                                </Badge>
                              ))}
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
                                  Start Building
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

            {/* Quick Stats */}
            <ErrorBoundary 
              fallbackTitle="Statistics error" 
              fallbackMessage="Couldn't load model statistics. The main comparison above still works."
            >
              <Card className="bg-muted/20">
                <CardContent className="p-4">
                  <div className={`grid gap-4 ${isMobile ? 'grid-cols-2' : 'grid-cols-4'}`}>
                    <div className="text-center">
                      <div className="text-lg text-primary">
                        {recommendedModels.length}
                      </div>
                      <div className="text-xs text-muted-foreground">Models Available</div>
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