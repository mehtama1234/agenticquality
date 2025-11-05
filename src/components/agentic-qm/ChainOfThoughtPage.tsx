import { useState, useEffect } from 'react';
import {
  Brain,
  List,
  GitBranch,
  Network,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Eye,
  Edit3,
  Target,
  Zap,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Settings,
  Download,
  Filter,
  Search,
  Plus,
  Layers,
  Award
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { Slider } from '../ui/slider';

interface ReasoningStep {
  id: string;
  stepNumber: number;
  description: string;
  reasoning: string;
  confidence: number;
  evidenceSources: string[];
  dependencies: string[];
  type: 'observation' | 'inference' | 'conclusion' | 'action';
  timestamp: Date;
}

interface ReasoningTrace {
  id: string;
  prompt: string;
  steps: ReasoningStep[];
  finalAnswer: string;
  overallConfidence: number;
  processingTime: number;
  qualityScore: number;
  category: string;
}

export const ChainOfThoughtPage: React.FC = () => {
  const [reasoningTraces, setReasoningTraces] = useState<ReasoningTrace[]>([]);
  const [selectedTrace, setSelectedTrace] = useState<string | null>(null);
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'linear' | 'tree' | 'graph'>('linear');
  const [playbackMode, setPlaybackMode] = useState<'manual' | 'auto'>('manual');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [createTraceOpen, setCreateTraceOpen] = useState(false);

  // Mock data
  useEffect(() => {
    const mockTraces: ReasoningTrace[] = [
      {
        id: '1',
        prompt: 'Analyze customer complaint about delayed delivery and recommend resolution strategy',
        steps: [
          {
            id: 's1',
            stepNumber: 1,
            description: 'Identify complaint type and severity',
            reasoning: 'Customer mentions "urgent delivery" and "important meeting" - indicates high priority business impact',
            confidence: 0.92,
            evidenceSources: ['email_content', 'urgency_keywords'],
            dependencies: [],
            type: 'observation',
            timestamp: new Date('2024-01-20T10:00:00Z')
          },
          {
            id: 's2',
            stepNumber: 2,
            description: 'Assess delivery timeline and logistics',
            reasoning: 'Original delivery date was 2 days ago. Package tracking shows delay at distribution center due to weather.',
            confidence: 0.95,
            evidenceSources: ['tracking_system', 'weather_data', 'logistics_api'],
            dependencies: ['s1'],
            type: 'inference',
            timestamp: new Date('2024-01-20T10:01:30Z')
          },
          {
            id: 's3',
            stepNumber: 3,
            description: 'Evaluate compensation options',
            reasoning: 'Customer is premium tier, delay exceeded SLA by 48 hours. Policy allows full refund or expedited replacement.',
            confidence: 0.88,
            evidenceSources: ['customer_tier_data', 'sla_policy', 'compensation_rules'],
            dependencies: ['s1', 's2'],
            type: 'inference',
            timestamp: new Date('2024-01-20T10:03:15Z')
          },
          {
            id: 's4',
            stepNumber: 4,
            description: 'Recommend resolution strategy',
            reasoning: 'Offer expedited replacement + partial refund to maintain customer relationship and meet urgent need.',
            confidence: 0.91,
            evidenceSources: ['best_practices', 'customer_history'],
            dependencies: ['s1', 's2', 's3'],
            type: 'conclusion',
            timestamp: new Date('2024-01-20T10:05:00Z')
          }
        ],
        finalAnswer: 'Recommended resolution: Expedited overnight replacement with 25% refund for inconvenience. Estimated customer satisfaction: 92%.',
        overallConfidence: 0.91,
        processingTime: 4200,
        qualityScore: 0.94,
        category: 'Customer Support'
      },
      {
        id: '2',
        prompt: 'Determine optimal pricing strategy for new product launch in competitive market',
        steps: [
          {
            id: 's5',
            stepNumber: 1,
            description: 'Analyze competitor pricing landscape',
            reasoning: 'Direct competitors price between $299-$449. Premium segment at $500+. Market shows price sensitivity below $300.',
            confidence: 0.87,
            evidenceSources: ['competitor_analysis', 'market_research', 'price_elasticity_data'],
            dependencies: [],
            type: 'observation',
            timestamp: new Date('2024-01-20T11:00:00Z')
          },
          {
            id: 's6',
            stepNumber: 2,
            description: 'Assess product value proposition',
            reasoning: 'Our product offers 40% better performance than closest competitor but at 30% higher cost to manufacture.',
            confidence: 0.93,
            evidenceSources: ['product_specs', 'cost_analysis', 'performance_benchmarks'],
            dependencies: ['s5'],
            type: 'inference',
            timestamp: new Date('2024-01-20T11:02:30Z')
          },
          {
            id: 's7',
            stepNumber: 3,
            description: 'Calculate optimal price point',
            reasoning: 'Target 35% margin with penetration pricing. Recommend $349 for market entry, $399 after 6 months.',
            confidence: 0.89,
            evidenceSources: ['financial_model', 'market_penetration_strategy'],
            dependencies: ['s5', 's6'],
            type: 'conclusion',
            timestamp: new Date('2024-01-20T11:05:15Z')
          }
        ],
        finalAnswer: 'Recommended pricing: Launch at $349 (penetration), increase to $399 after market establishment. Expected ROI: 28%.',
        overallConfidence: 0.89,
        processingTime: 3800,
        qualityScore: 0.91,
        category: 'Business Strategy'
      }
    ];
    setReasoningTraces(mockTraces);
    
    if (mockTraces.length > 0) {
      setSelectedTrace(mockTraces[0].id);
    }
  }, []);

  const selectedTraceData = reasoningTraces.find(t => t.id === selectedTrace);
  const selectedStepData = selectedTraceData?.steps.find(s => s.id === selectedStep);
  
  const filteredTraces = reasoningTraces.filter(trace => {
    const matchesSearch = trace.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trace.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || trace.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getStepTypeColor = (type: string) => {
    switch (type) {
      case 'observation':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300';
      case 'inference':
        return 'bg-purple-500/10 text-purple-700 dark:text-purple-300';
      case 'conclusion':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'action':
        return 'bg-orange-500/10 text-orange-700 dark:text-orange-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-600';
    if (confidence >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleStepSelect = (stepId: string) => {
    setSelectedStep(stepId);
  };

  const handlePlayback = () => {
    if (!selectedTraceData) return;
    
    setIsPlaying(!isPlaying);
    
    if (!isPlaying && playbackMode === 'auto') {
      // Auto-play through steps
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < selectedTraceData.steps.length) {
          setSelectedStep(selectedTraceData.steps[currentIndex].id);
          currentIndex++;
        } else {
          setIsPlaying(false);
          clearInterval(interval);
        }
      }, 2000 / playbackSpeed);
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3">
              <Brain className="h-6 w-6" />
              Chain-of-Thought Reasoning
            </h1>
            <p className="text-muted-foreground">
              Analyze and visualize AI reasoning processes step by step
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Label htmlFor="playback-mode">Playback:</Label>
              <Select value={playbackMode} onValueChange={(value: any) => setPlaybackMode(value)}>
                <SelectTrigger id="playback-mode" className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="auto">Auto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Traces Sidebar */}
        <div className="w-80 border-r border-border bg-card/30 backdrop-blur-sm">
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search traces..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button size="sm" variant="outline">
                <Filter className="h-4 w-4" />
              </Button>
            </div>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by category..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Customer Support">Customer Support</SelectItem>
                <SelectItem value="Business Strategy">Business Strategy</SelectItem>
                <SelectItem value="Technical Analysis">Technical Analysis</SelectItem>
              </SelectContent>
            </Select>

            <Separator />

            <ScrollArea className="h-96">
              <div className="space-y-2">
                {filteredTraces.map(trace => (
                  <Card
                    key={trace.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedTrace === trace.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedTrace(trace.id)}
                  >
                    <CardContent className="p-3">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h4 className="font-medium text-sm leading-tight">
                            {trace.prompt.substring(0, 60)}...
                          </h4>
                          <Badge variant="outline" className="text-xs">
                            {trace.category}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <GitBranch className="h-3 w-3" />
                            <span>{trace.steps.length} steps</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            <span>{(trace.overallConfidence * 100).toFixed(0)}%</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Award className="h-3 w-3 text-green-500" />
                          <span className="text-xs text-green-600">
                            Quality: {(trace.qualityScore * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Main Visualization Area */}
        <div className="flex-1 flex flex-col">
          {/* View Controls */}
          <div className="p-4 border-b border-border bg-card/30 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                <TabsList>
                  <TabsTrigger value="linear" className="flex items-center gap-2">
                    <List className="h-4 w-4" />
                    Linear
                  </TabsTrigger>
                  <TabsTrigger value="tree" className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4" />
                    Tree
                  </TabsTrigger>
                  <TabsTrigger value="graph" className="flex items-center gap-2">
                    <Network className="h-4 w-4" />
                    Graph
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              
              {selectedTraceData && (
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button size="sm" onClick={handlePlayback}>
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button size="sm" variant="outline">
                    <SkipForward className="h-4 w-4" />
                  </Button>
                  
                  {playbackMode === 'auto' && (
                    <div className="flex items-center gap-2 ml-4">
                      <span className="text-sm text-muted-foreground">Speed:</span>
                      <Slider
                        value={[playbackSpeed]}
                        onValueChange={(value) => setPlaybackSpeed(value[0])}
                        min={0.5}
                        max={3}
                        step={0.5}
                        className="w-20"
                      />
                      <span className="text-xs text-muted-foreground">{playbackSpeed}x</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Visualization Content */}
          <div className="flex-1 overflow-hidden">
            {selectedTraceData ? (
              <div className="h-full p-6">
                {/* Trace Header */}
                <Card className="mb-6">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold">{selectedTraceData.prompt}</h3>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span>Processing time: {selectedTraceData.processingTime}ms</span>
                            <span>•</span>
                            <span>Overall confidence: {(selectedTraceData.overallConfidence * 100).toFixed(1)}%</span>
                            <span>•</span>
                            <span>Quality score: {(selectedTraceData.qualityScore * 100).toFixed(1)}%</span>
                          </div>
                        </div>
                        <Badge variant="outline">{selectedTraceData.category}</Badge>
                      </div>
                      
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="text-sm font-medium mb-1">Final Answer:</div>
                        <div className="text-sm">{selectedTraceData.finalAnswer}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Reasoning Steps */}
                {viewMode === 'linear' && (
                  <div className="space-y-4">
                    {selectedTraceData.steps.map((step, index) => (
                      <Card
                        key={step.id}
                        className={`transition-all cursor-pointer hover:shadow-md ${
                          selectedStep === step.id ? 'ring-2 ring-primary' : ''
                        }`}
                        onClick={() => handleStepSelect(step.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                                {step.stepNumber}
                              </div>
                              {index < selectedTraceData.steps.length - 1 && (
                                <div className="w-0.5 h-8 bg-border mt-2"></div>
                              )}
                            </div>
                            
                            <div className="flex-1 space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium">{step.description}</h4>
                                <div className="flex items-center gap-2">
                                  <Badge className={getStepTypeColor(step.type)}>
                                    {step.type}
                                  </Badge>
                                  <div className={`text-sm font-medium ${getConfidenceColor(step.confidence)}`}>
                                    {(step.confidence * 100).toFixed(1)}%
                                  </div>
                                </div>
                              </div>
                              
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {step.reasoning}
                              </p>
                              
                              {step.evidenceSources.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                  {step.evidenceSources.map(source => (
                                    <Badge key={source} variant="outline" className="text-xs">
                                      {source}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {(viewMode === 'tree' || viewMode === 'graph') && (
                  <Card className="h-full">
                    <CardContent className="p-6 h-full flex items-center justify-center">
                      <div className="text-center">
                        {viewMode === 'tree' ? (
                          <GitBranch className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                        ) : (
                          <Network className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                        )}
                        <h3 className="font-semibold mb-2">
                          {viewMode === 'tree' ? 'Tree View' : 'Graph View'}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {viewMode === 'tree' 
                            ? 'Hierarchical visualization of reasoning dependencies'
                            : 'Network graph showing step relationships and evidence flow'
                          }
                        </p>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>• Interactive step navigation</p>
                          <p>• Evidence source tracing</p>
                          <p>• Confidence level visualization</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <Brain className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="font-semibold mb-2">Select a Reasoning Trace</h3>
                  <p className="text-muted-foreground">
                    Choose a trace from the sidebar to visualize the reasoning process
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Step Details Panel */}
        {selectedStepData && (
          <div className="w-80 border-l border-border bg-card/30 backdrop-blur-sm">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Step Details</h3>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium">Step Number</Label>
                      <div className="text-lg font-bold">{selectedStepData.stepNumber}</div>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Type</Label>
                      <Badge className={getStepTypeColor(selectedStepData.type)}>
                        {selectedStepData.type}
                      </Badge>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium">Confidence</Label>
                      <div className="flex items-center gap-2">
                        <Progress value={selectedStepData.confidence * 100} className="flex-1" />
                        <span className={`text-sm font-medium ${getConfidenceColor(selectedStepData.confidence)}`}>
                          {(selectedStepData.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-sm font-medium mb-2">Description</Label>
                  <p className="text-sm leading-relaxed">{selectedStepData.description}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2">Reasoning</Label>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selectedStepData.reasoning}
                  </p>
                </div>

                {selectedStepData.evidenceSources.length > 0 && (
                  <div>
                    <Label className="text-sm font-medium mb-2">Evidence Sources</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedStepData.evidenceSources.map(source => (
                        <Badge key={source} variant="outline" className="text-xs">
                          {source}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedStepData.dependencies.length > 0 && (
                  <div>
                    <Label className="text-sm font-medium mb-2">Dependencies</Label>
                    <div className="space-y-1">
                      {selectedStepData.dependencies.map(depId => {
                        const depStep = selectedTraceData?.steps.find(s => s.id === depId);
                        return (
                          <div key={depId} className="text-xs p-2 bg-accent rounded-md">
                            Step {depStep?.stepNumber}: {depStep?.description}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <Label className="text-sm font-medium mb-1">Timestamp</Label>
                  <div className="text-xs text-muted-foreground">
                    {selectedStepData.timestamp.toLocaleString()}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    </div>
  );
};