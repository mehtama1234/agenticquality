import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Navigation, 
  MapPin, 
  Route, 
  Clock, 
  DollarSign, 
  AlertTriangle,
  Target,
  Zap,
  Brain,
  Cpu,
  Shield,
  TrendingUp,
  CheckCircle,
  Play,
  RotateCcw,
  Info,
  Star,
  Timer,
  Activity,
  ChevronRight,
  Compass,
  Map
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TaskStep {
  id: string;
  name: string;
  description: string;
  complexity: 'low' | 'medium' | 'high';
  estimatedTime: number;
  dependencies: string[];
}

interface ModelDestination {
  id: string;
  name: string;
  type: 'llm' | 'vision' | 'audio' | 'specialized';
  coordinates: { x: number; y: number };
  capabilities: string[];
  cost: number;
  speed: number;
  reliability: number;
  status: 'available' | 'busy' | 'maintenance';
}

interface Route {
  id: string;
  name: string;
  models: string[];
  steps: TaskStep[];
  totalCost: number;
  totalTime: number;
  riskLevel: 'low' | 'medium' | 'high';
  efficiency: number;
  description: string;
}

const mockModels: ModelDestination[] = [
  {
    id: 'gpt4',
    name: 'GPT-4 Turbo',
    type: 'llm',
    coordinates: { x: 150, y: 100 },
    capabilities: ['text-generation', 'reasoning', 'coding'],
    cost: 8,
    speed: 7,
    reliability: 9,
    status: 'available'
  },
  {
    id: 'claude3',
    name: 'Claude 3 Opus',
    type: 'llm',
    coordinates: { x: 350, y: 80 },
    capabilities: ['text-generation', 'analysis', 'coding'],
    cost: 7,
    speed: 8,
    reliability: 9,
    status: 'available'
  },
  {
    id: 'gemini',
    name: 'Gemini Pro',
    type: 'llm',
    coordinates: { x: 250, y: 200 },
    capabilities: ['text-generation', 'multimodal', 'reasoning'],
    cost: 6,
    speed: 9,
    reliability: 8,
    status: 'available'
  },
  {
    id: 'codellama',
    name: 'Code Llama',
    type: 'specialized',
    coordinates: { x: 450, y: 150 },
    capabilities: ['code-generation', 'debugging', 'optimization'],
    cost: 4,
    speed: 8,
    reliability: 8,
    status: 'available'
  },
  {
    id: 'dall-e',
    name: 'DALL-E 3',
    type: 'vision',
    coordinates: { x: 100, y: 250 },
    capabilities: ['image-generation', 'visual-design'],
    cost: 5,
    speed: 6,
    reliability: 8,
    status: 'busy'
  },
  {
    id: 'whisper',
    name: 'Whisper',
    type: 'audio',
    coordinates: { x: 400, y: 250 },
    capabilities: ['speech-recognition', 'transcription'],
    cost: 3,
    speed: 9,
    reliability: 9,
    status: 'available'
  }
];

const mockRoutes: Route[] = [
  {
    id: 'route1',
    name: 'Speed Route',
    models: ['gemini', 'codellama'],
    steps: [
      { id: '1', name: 'Initial Analysis', description: 'Parse and understand task requirements', complexity: 'low', estimatedTime: 2, dependencies: [] },
      { id: '2', name: 'Code Generation', description: 'Generate optimized code solution', complexity: 'medium', estimatedTime: 5, dependencies: ['1'] },
      { id: '3', name: 'Testing & Validation', description: 'Run tests and validate output', complexity: 'low', estimatedTime: 3, dependencies: ['2'] }
    ],
    totalCost: 45,
    totalTime: 10,
    riskLevel: 'low',
    efficiency: 9,
    description: 'Fastest route with good reliability'
  },
  {
    id: 'route2',
    name: 'Quality Route',
    models: ['gpt4', 'claude3'],
    steps: [
      { id: '1', name: 'Deep Analysis', description: 'Comprehensive task breakdown and planning', complexity: 'high', estimatedTime: 5, dependencies: [] },
      { id: '2', name: 'Collaborative Generation', description: 'Multi-model code generation with cross-validation', complexity: 'high', estimatedTime: 8, dependencies: ['1'] },
      { id: '3', name: 'Quality Assurance', description: 'Thorough testing and optimization', complexity: 'medium', estimatedTime: 4, dependencies: ['2'] }
    ],
    totalCost: 85,
    totalTime: 17,
    riskLevel: 'low',
    efficiency: 7,
    description: 'Highest quality with premium models'
  },
  {
    id: 'route3',
    name: 'Budget Route',
    models: ['codellama'],
    steps: [
      { id: '1', name: 'Quick Analysis', description: 'Basic task understanding', complexity: 'low', estimatedTime: 1, dependencies: [] },
      { id: '2', name: 'Direct Generation', description: 'Straightforward code generation', complexity: 'medium', estimatedTime: 4, dependencies: ['1'] },
      { id: '3', name: 'Basic Testing', description: 'Essential validation checks', complexity: 'low', estimatedTime: 2, dependencies: ['2'] }
    ],
    totalCost: 25,
    totalTime: 7,
    riskLevel: 'medium',
    efficiency: 6,
    description: 'Most cost-effective option'
  }
];

export default function ModelGPSNavigation() {
  const [task, setTask] = useState('');
  const [taskSteps, setTaskSteps] = useState<TaskStep[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showRoutes, setShowRoutes] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentStep, setCurrentStep] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Auto-decompose task when input changes
  useEffect(() => {
    if (task.trim()) {
      const timer = setTimeout(() => {
        // Mock task decomposition
        const steps: TaskStep[] = [
          {
            id: '1',
            name: 'Requirement Analysis',
            description: 'Parse and understand the task requirements',
            complexity: 'medium',
            estimatedTime: 3,
            dependencies: []
          },
          {
            id: '2',
            name: 'Solution Design',
            description: 'Design the optimal approach and architecture',
            complexity: 'high',
            estimatedTime: 5,
            dependencies: ['1']
          },
          {
            id: '3',
            name: 'Implementation',
            description: 'Generate code and implement the solution',
            complexity: 'high',
            estimatedTime: 8,
            dependencies: ['2']
          },
          {
            id: '4',
            name: 'Validation',
            description: 'Test and validate the implementation',
            complexity: 'medium',
            estimatedTime: 4,
            dependencies: ['3']
          }
        ];
        setTaskSteps(steps);
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      setTaskSteps([]);
    }
  }, [task]);

  // Draw map visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 500;
    canvas.height = 300;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid background
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= canvas.width; x += 25) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 25) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw models as destinations
    mockModels.forEach((model) => {
      const { x, y } = model.coordinates;
      
      // Model marker
      ctx.fillStyle = model.status === 'available' ? '#10b981' : 
                      model.status === 'busy' ? '#f59e0b' : '#ef4444';
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, 2 * Math.PI);
      ctx.fill();

      // Model border
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Model name
      ctx.fillStyle = '#374151';
      ctx.font = '10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(model.name.split(' ')[0], x, y - 12);
    });

    // Draw routes if calculated
    if (showRoutes && selectedRoute) {
      const route = mockRoutes.find(r => r.id === selectedRoute);
      if (route) {
        const routeModels = route.models.map(id => mockModels.find(m => m.id === id)).filter(Boolean);
        
        // Draw route path
        ctx.strokeStyle = selectedRoute === 'route1' ? '#3b82f6' : 
                          selectedRoute === 'route2' ? '#8b5cf6' : '#10b981';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        
        if (routeModels.length > 1) {
          ctx.beginPath();
          ctx.moveTo(routeModels[0]!.coordinates.x, routeModels[0]!.coordinates.y);
          for (let i = 1; i < routeModels.length; i++) {
            ctx.lineTo(routeModels[i]!.coordinates.x, routeModels[i]!.coordinates.y);
          }
          ctx.stroke();
        }
        
        ctx.setLineDash([]);
      }
    }
  }, [showRoutes, selectedRoute]);

  const handleCalculateRoute = async () => {
    if (!task.trim()) return;

    setIsCalculating(true);
    setShowRoutes(false);
    
    // Simulate calculation time
    setTimeout(() => {
      setIsCalculating(false);
      setShowRoutes(true);
      setSelectedRoute('route1'); // Default to speed route
    }, 2500);
  };

  const handleStartNavigation = () => {
    setIsNavigating(true);
    setCurrentStep(0);
    
    // Simulate navigation progress
    const route = mockRoutes.find(r => r.id === selectedRoute);
    if (route) {
      let step = 0;
      const interval = setInterval(() => {
        step++;
        setCurrentStep(step);
        if (step >= route.steps.length) {
          clearInterval(interval);
          setIsNavigating(false);
        }
      }, 3000);
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-950 dark:border-green-800';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:text-yellow-400 dark:bg-yellow-950 dark:border-yellow-800';
      case 'high': return 'text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-950 dark:border-red-800';
      default: return 'text-gray-600 bg-gray-50 border-gray-200 dark:text-gray-400 dark:bg-gray-950 dark:border-gray-800';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-950 rounded-lg flex items-center justify-center">
            <Navigation className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">AI Model GPS - Find Your Optimal Route</h1>
            <p className="text-muted-foreground">Navigate through AI models and task execution paths</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50 dark:text-blue-400 dark:border-blue-800 dark:bg-blue-950">
            <Compass className="h-3 w-3 mr-1" />
            GPS Mode
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Panel - Task Input and Decomposition */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Destination Input
              </CardTitle>
              <CardDescription>
                Describe your task to calculate the optimal route
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Task Description</label>
                <Textarea
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  placeholder="e.g., Build a React component for data visualization with charts and interactive filters..."
                  className="mt-2 min-h-[100px]"
                />
              </div>

              <Button 
                onClick={handleCalculateRoute}
                disabled={!task.trim() || isCalculating}
                className="w-full"
              >
                {isCalculating ? (
                  <>
                    <Activity className="h-4 w-4 mr-2 animate-spin" />
                    Calculating Route...
                  </>
                ) : (
                  <>
                    <Route className="h-4 w-4 mr-2" />
                    Calculate Route
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Task Decomposition */}
          {taskSteps.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5" />
                  Route Planning
                </CardTitle>
                <CardDescription>
                  Automatic task breakdown
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {taskSteps.map((step, index) => (
                    <div key={step.id} className="flex items-start gap-3 p-3 rounded-lg border">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{step.name}</div>
                        <div className="text-xs text-muted-foreground mt-1">{step.description}</div>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge size="sm" className={getComplexityColor(step.complexity)}>
                            {step.complexity}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {step.estimatedTime}min
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Center - Map Visualization */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Model Navigation Map
              </CardTitle>
              <CardDescription>
                Interactive map showing available AI models and calculated routes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20 rounded-lg p-4">
                <canvas
                  ref={canvasRef}
                  className="w-full h-full max-w-[500px] max-h-[300px] mx-auto border rounded"
                />
                
                {/* Legend */}
                <div className="mt-4 flex flex-wrap gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span>Busy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span>Maintenance</span>
                  </div>
                  {showRoutes && (
                    <div className="flex items-center gap-2 ml-4">
                      <div className="w-4 h-0.5 bg-blue-500" style={{ background: 'repeating-linear-gradient(to right, #3b82f6 0, #3b82f6 5px, transparent 5px, transparent 10px)' }}></div>
                      <span>Active Route</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Model Status Grid */}
              <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                {mockModels.map((model) => (
                  <div key={model.id} className="flex items-center gap-2 p-2 rounded border">
                    <div className={`w-2 h-2 rounded-full ${
                      model.status === 'available' ? 'bg-green-500' :
                      model.status === 'busy' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <div className="font-medium">{model.name}</div>
                      <div className="text-muted-foreground">{model.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Route Details */}
        <div className="lg:col-span-1 space-y-4">
          {showRoutes ? (
            <>
              {/* Route Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Route className="h-5 w-5" />
                    Route Options
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockRoutes.map((route) => (
                    <div 
                      key={route.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedRoute === route.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20' : 'hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedRoute(route.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{route.name}</span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500" />
                          <span className="text-xs">{route.efficiency}/10</span>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">{route.description}</div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{route.totalTime}min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          <span>${route.totalCost}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          <span className={getRiskColor(route.riskLevel)}>{route.riskLevel}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Cpu className="h-3 w-3" />
                          <span>{route.models.length} models</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Route Details */}
              {selectedRoute && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="h-5 w-5" />
                      Route Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
                        <TabsTrigger value="steps" className="text-xs">Steps</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="overview" className="space-y-3 mt-3">
                        {(() => {
                          const route = mockRoutes.find(r => r.id === selectedRoute);
                          if (!route) return null;
                          
                          return (
                            <>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>Total Cost:</span>
                                  <span className="font-medium">${route.totalCost}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Total Time:</span>
                                  <span className="font-medium">{route.totalTime} min</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Risk Level:</span>
                                  <span className={`font-medium ${getRiskColor(route.riskLevel)}`}>
                                    {route.riskLevel}
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Efficiency:</span>
                                  <span className="font-medium">{route.efficiency}/10</span>
                                </div>
                              </div>
                              
                              <Separator />
                              
                              <div>
                                <span className="text-sm font-medium">Models Used:</span>
                                <div className="mt-2 space-y-1">
                                  {route.models.map((modelId) => {
                                    const model = mockModels.find(m => m.id === modelId);
                                    return model ? (
                                      <div key={modelId} className="flex items-center gap-2 text-xs">
                                        <div className={`w-2 h-2 rounded-full ${
                                          model.status === 'available' ? 'bg-green-500' : 'bg-yellow-500'
                                        }`}></div>
                                        <span>{model.name}</span>
                                      </div>
                                    ) : null;
                                  })}
                                </div>
                              </div>
                            </>
                          );
                        })()}
                      </TabsContent>
                      
                      <TabsContent value="steps" className="space-y-2 mt-3">
                        {(() => {
                          const route = mockRoutes.find(r => r.id === selectedRoute);
                          if (!route) return null;
                          
                          return route.steps.map((step, index) => (
                            <div 
                              key={step.id} 
                              className={`p-2 rounded border text-xs ${
                                isNavigating && index < currentStep ? 'bg-green-50 border-green-200 dark:bg-green-950/20' :
                                isNavigating && index === currentStep ? 'bg-blue-50 border-blue-200 dark:bg-blue-950/20' :
                                ''
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                                  {isNavigating && index < currentStep ? (
                                    <CheckCircle className="h-3 w-3" />
                                  ) : (
                                    index + 1
                                  )}
                                </div>
                                <span className="font-medium">{step.name}</span>
                                <span className="text-muted-foreground">({step.estimatedTime}min)</span>
                              </div>
                              <div className="text-muted-foreground ml-7">{step.description}</div>
                            </div>
                          ));
                        })()}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              )}

              {/* Navigation Controls */}
              {selectedRoute && !isNavigating && (
                <Card>
                  <CardContent className="pt-6">
                    <Button 
                      onClick={handleStartNavigation}
                      className="w-full"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start Navigation
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Navigation Progress */}
              {isNavigating && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-600" />
                      Navigation Active
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const route = mockRoutes.find(r => r.id === selectedRoute);
                      if (!route) return null;
                      
                      const progress = (currentStep / route.steps.length) * 100;
                      
                      return (
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Progress</span>
                              <span>{Math.round(progress)}%</span>
                            </div>
                            <Progress value={progress} className="h-2" />
                          </div>
                          
                          <div className="text-sm">
                            <span className="font-medium">Current Step:</span>
                            <div className="mt-1 text-muted-foreground">
                              {currentStep < route.steps.length ? route.steps[currentStep].name : 'Complete!'}
                            </div>
                          </div>
                          
                          <div className="text-xs text-muted-foreground">
                            Step {Math.min(currentStep + 1, route.steps.length)} of {route.steps.length}
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-muted-foreground mb-4">
                  <Compass className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Enter a task description and calculate route to see available options</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}