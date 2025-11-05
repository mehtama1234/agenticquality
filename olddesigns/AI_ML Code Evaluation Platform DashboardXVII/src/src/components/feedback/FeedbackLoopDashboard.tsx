import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  RefreshCw,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Clock,
  CheckCircle2,
  AlertCircle,
  Brain,
  Database,
  Target,
  Zap,
  Activity,
  Eye,
  Play,
  Pause,
  RotateCcw,
  Download
} from 'lucide-react';

interface FeedbackStage {
  id: number;
  name: string;
  status: 'pending' | 'active' | 'processing' | 'complete' | 'error';
  metrics: Record<string, number>;
  duration?: string;
  progress?: number;
}

interface ImpactMetric {
  title: string;
  value: string;
  timeframe: string;
  trend: 'up' | 'down' | 'stable';
  chartData: number[];
}

interface FeedbackIteration {
  id: string;
  startDate: string;
  endDate: string;
  samplesProcessed: number;
  issuesFound: number;
  patternsExtracted: number;
  qualityImprovement: number;
  status: 'completed' | 'running' | 'failed';
  insights: string[];
}

function FeedbackLoopDiagram({ stages, onStageAction }: { 
  stages: FeedbackStage[]; 
  onStageAction: (stageId: number, action: string) => void;
}) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete': return 'text-[#22C55E] bg-green-50 border-green-200';
      case 'active': return 'text-[#0066CC] bg-blue-50 border-blue-200';
      case 'processing': return 'text-[#F59E0B] bg-yellow-50 border-yellow-200';
      case 'error': return 'text-[#DC2626] bg-red-50 border-red-200';
      default: return 'text-[#71717A] bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete': return <CheckCircle2 className="h-4 w-4" />;
      case 'active': return <Activity className="h-4 w-4 animate-pulse" />;
      case 'processing': return <RefreshCw className="h-4 w-4 animate-spin" />;
      case 'error': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStageIcon = (name: string) => {
    if (name.includes('Generation')) return <Brain className="h-5 w-5" />;
    if (name.includes('Assessment')) return <Target className="h-5 w-5" />;
    if (name.includes('Identification')) return <Eye className="h-5 w-5" />;
    if (name.includes('Extraction')) return <BarChart3 className="h-5 w-5" />;
    if (name.includes('Update')) return <Database className="h-5 w-5" />;
    if (name.includes('Retraining')) return <Zap className="h-5 w-5" />;
    return <Activity className="h-5 w-5" />;
  };

  return (
    <div className="space-y-6">
      {/* Feedback Loop Progress */}
      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <div>
          <h3 className="text-base font-medium text-[#1A1A1A]">Current Feedback Loop</h3>
          <p className="text-sm text-[#71717A]">Iteration #47 - Processing 10,000 samples</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-lg font-medium text-[#1A1A1A]">67%</div>
            <div className="text-xs text-[#71717A]">Complete</div>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Pause className="h-3 w-3" />
            Pause
          </Button>
        </div>
      </div>

      {/* Feedback Loop Stages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stages.map((stage, index) => (
          <div key={stage.id} className="relative">
            {/* Connector Arrow */}
            {index < stages.length - 1 && (
              <div className="hidden lg:block absolute -right-6 top-1/2 transform -translate-y-1/2 z-10">
                <ArrowRight className="h-5 w-5 text-[#71717A]" />
              </div>
            )}
            
            <Card className={`border-2 ${getStatusColor(stage.status)}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${
                      stage.status === 'complete' ? 'bg-[#22C55E] text-white' :
                      stage.status === 'active' || stage.status === 'processing' ? 'bg-[#0066CC] text-white' :
                      stage.status === 'error' ? 'bg-[#DC2626] text-white' :
                      'bg-[#71717A] text-white'
                    }`}>
                      {getStageIcon(stage.name)}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-[#1A1A1A]">{stage.name}</h4>
                      {stage.duration && (
                        <div className="text-xs text-[#71717A]">{stage.duration}</div>
                      )}
                    </div>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(stage.status)}`}>
                    {getStatusIcon(stage.status)}
                    <span className="ml-1 capitalize">{stage.status}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {/* Progress for active/processing stages */}
                {(stage.status === 'processing' || stage.status === 'active') && stage.progress && (
                  <div className="mb-3">
                    <Progress value={stage.progress} className="h-2" />
                    <div className="flex justify-between text-xs text-[#71717A] mt-1">
                      <span>{stage.progress}% complete</span>
                      <span>ETA: {Math.round((100 - stage.progress) * 0.2)}m</span>
                    </div>
                  </div>
                )}

                {/* Stage Metrics */}
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(stage.metrics).map(([key, value]) => (
                    <div key={key} className="text-center p-2 bg-white rounded border">
                      <div className="text-sm font-medium text-[#1A1A1A]">
                        {typeof value === 'number' ? value.toLocaleString() : value}
                      </div>
                      <div className="text-xs text-[#71717A] capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stage Actions */}
                {stage.status === 'error' && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-3 gap-1"
                    onClick={() => onStageAction(stage.id, 'retry')}
                  >
                    <RotateCcw className="h-3 w-3" />
                    Retry Stage
                  </Button>
                )}
                
                {stage.status === 'pending' && index > 0 && stages[index - 1].status === 'complete' && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-3 gap-1"
                    onClick={() => onStageAction(stage.id, 'start')}
                  >
                    <Play className="h-3 w-3" />
                    Start Stage
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Loop Completion Indicator */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-2 p-3 bg-[#F9FAFB] rounded-full border-2 border-dashed border-[#E5E7EB]">
          <RefreshCw className="h-4 w-4 text-[#71717A]" />
          <span className="text-sm text-[#71717A]">Loop cycles back to AI Generation</span>
          <ArrowRight className="h-4 w-4 text-[#71717A]" />
        </div>
      </div>
    </div>
  );
}

function ImpactCard({ title, value, timeframe, trend, chartData }: ImpactMetric) {
  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-[#22C55E]';
      case 'down': return 'text-[#DC2626]';
      default: return 'text-[#71717A]';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4" />;
      case 'down': return <TrendingDown className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  // Simple sparkline representation
  const maxValue = Math.max(...chartData);
  const minValue = Math.min(...chartData);
  const range = maxValue - minValue || 1;

  return (
    <Card className="border-[#E5E7EB]">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-base font-medium text-[#1A1A1A]">{title}</h3>
            <p className="text-xs text-[#71717A] mt-1">{timeframe}</p>
          </div>
          <div className={`flex items-center gap-1 ${getTrendColor()}`}>
            {getTrendIcon()}
          </div>
        </div>
        
        <div className="mb-4">
          <div className={`text-2xl font-medium ${getTrendColor()}`}>
            {value}
          </div>
        </div>

        {/* Mini Chart */}
        <div className="h-12 flex items-end gap-1">
          {chartData.map((dataPoint, index) => {
            const height = ((dataPoint - minValue) / range) * 100;
            return (
              <div
                key={index}
                className={`flex-1 rounded-t ${
                  trend === 'up' ? 'bg-[#22C55E]' :
                  trend === 'down' ? 'bg-[#DC2626]' :
                  'bg-[#71717A]'
                }`}
                style={{ height: `${Math.max(height, 5)}%` }}
              />
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function IterationHistoryTable({ iterations }: { iterations: FeedbackIteration[] }) {
  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Feedback Loop History
        </CardTitle>
        <CardDescription>
          Previous iterations and their impact on AI model improvement
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {iterations.map((iteration) => (
            <div key={iteration.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#0066CC] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium">
                      {iteration.id.replace('iter-', '#')}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A]">
                      {iteration.startDate} - {iteration.endDate}
                    </div>
                    <div className="text-xs text-[#71717A]">
                      Duration: {Math.round(Math.random() * 5 + 2)} hours
                    </div>
                  </div>
                </div>
                <Badge 
                  className={`text-xs ${
                    iteration.status === 'completed' ? 'text-[#22C55E] bg-green-50' :
                    iteration.status === 'running' ? 'text-[#0066CC] bg-blue-50' :
                    'text-[#DC2626] bg-red-50'
                  }`}
                >
                  {iteration.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                <div className="text-center p-2 bg-[#F9FAFB] rounded">
                  <div className="text-sm font-medium text-[#1A1A1A]">
                    {iteration.samplesProcessed.toLocaleString()}
                  </div>
                  <div className="text-xs text-[#71717A]">Samples</div>
                </div>
                <div className="text-center p-2 bg-[#F9FAFB] rounded">
                  <div className="text-sm font-medium text-[#DC2626]">
                    {iteration.issuesFound.toLocaleString()}
                  </div>
                  <div className="text-xs text-[#71717A]">Issues</div>
                </div>
                <div className="text-center p-2 bg-[#F9FAFB] rounded">
                  <div className="text-sm font-medium text-[#0066CC]">
                    {iteration.patternsExtracted}
                  </div>
                  <div className="text-xs text-[#71717A]">Patterns</div>
                </div>
                <div className="text-center p-2 bg-[#F9FAFB] rounded">
                  <div className="text-sm font-medium text-[#22C55E]">
                    +{iteration.qualityImprovement}%
                  </div>
                  <div className="text-xs text-[#71717A]">Quality</div>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-[#1A1A1A] mb-2">Key Insights</div>
                <div className="space-y-1">
                  {iteration.insights.map((insight, index) => (
                    <div key={index} className="text-sm text-[#71717A] flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-[#71717A] mt-2 flex-shrink-0" />
                      {insight}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function FeedbackLoopDashboard() {
  const [selectedTab, setSelectedTab] = useState('loop');
  const [isLoopRunning, setIsLoopRunning] = useState(true);

  // Mock data
  const feedbackStages: FeedbackStage[] = [
    {
      id: 1,
      name: 'AI Generation',
      status: 'complete',
      metrics: { samples: 10000, models: 4 },
      duration: '2h 15m'
    },
    {
      id: 2,
      name: 'Quality Assessment',
      status: 'processing',
      metrics: { analyzed: 7500, remaining: 2500 },
      progress: 75
    },
    {
      id: 3,
      name: 'Issue Identification',
      status: 'pending',
      metrics: { issues: 0, severity: 0 }
    },
    {
      id: 4,
      name: 'Pattern Extraction',
      status: 'pending',
      metrics: { patterns: 0, insights: 0 }
    },
    {
      id: 5,
      name: 'Training Data Update',
      status: 'pending',
      metrics: { updated: 0, added: 0 }
    },
    {
      id: 6,
      name: 'Model Retraining',
      status: 'pending',
      metrics: { improvement: 0, epochs: 0 }
    }
  ];

  const impactMetrics: ImpactMetric[] = [
    {
      title: 'Quality Improvement',
      value: '+15%',
      timeframe: 'Per iteration',
      trend: 'up',
      chartData: [12, 15, 13, 18, 21, 19, 24, 22, 26, 28, 25, 30]
    },
    {
      title: 'Error Reduction',
      value: '-32%',
      timeframe: 'Last 3 months',
      trend: 'down',
      chartData: [45, 42, 38, 35, 32, 29, 27, 24, 21, 19, 16, 14]
    },
    {
      title: 'Training Efficiency',
      value: '2.5x',
      timeframe: 'Faster convergence',
      trend: 'up',
      chartData: [1.2, 1.4, 1.6, 1.8, 2.0, 2.1, 2.3, 2.4, 2.5, 2.6, 2.5, 2.5]
    }
  ];

  const feedbackIterations: FeedbackIteration[] = [
    {
      id: 'iter-47',
      startDate: '2024-06-10',
      endDate: '2024-06-11',
      samplesProcessed: 12500,
      issuesFound: 234,
      patternsExtracted: 45,
      qualityImprovement: 12,
      status: 'running',
      insights: [
        'Error handling patterns significantly improved',
        'New async/await best practices identified',
        'Security vulnerabilities reduced by 18%'
      ]
    },
    {
      id: 'iter-46',
      startDate: '2024-06-08',
      endDate: '2024-06-09',
      samplesProcessed: 11800,
      issuesFound: 189,
      patternsExtracted: 38,
      qualityImprovement: 15,
      status: 'completed',
      insights: [
        'Memory leak patterns successfully addressed',
        'TypeScript adoption improving code quality',
        'Performance optimization patterns emerging'
      ]
    },
    {
      id: 'iter-45',
      startDate: '2024-06-06',
      endDate: '2024-06-07',
      samplesProcessed: 10200,
      issuesFound: 267,
      patternsExtracted: 42,
      qualityImprovement: 9,
      status: 'completed',
      insights: [
        'Component composition patterns refined',
        'Error boundary usage increasing',
        'State management anti-patterns identified'
      ]
    }
  ];

  const handleStageAction = (stageId: number, action: string) => {
    console.log(`${action} stage ${stageId}`);
    // Here you would handle the actual stage actions
  };

  const toggleFeedbackLoop = () => {
    setIsLoopRunning(!isLoopRunning);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-[#1A1A1A]">
            AI Improvement Feedback Loop
          </h1>
          <p className="text-sm text-[#71717A] mt-1">
            Continuous improvement cycle from code assessment to model retraining
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={toggleFeedbackLoop}
            className="gap-2"
          >
            {isLoopRunning ? (
              <>
                <Pause className="h-4 w-4" />
                Pause Loop
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Resume Loop
              </>
            )}
          </Button>
          <Button className="gap-2 bg-[#0066CC] text-white">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Loop Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#1A1A1A]">47</div>
            <div className="text-xs text-[#71717A]">Iterations Complete</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#22C55E]">+18%</div>
            <div className="text-xs text-[#71717A]">Total Improvement</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#0066CC]">2.4h</div>
            <div className="text-xs text-[#71717A]">Avg Loop Time</div>
          </CardContent>
        </Card>
        
        <Card className="border-[#E5E7EB]">
          <CardContent className="p-4 text-center">
            <div className="text-lg font-medium text-[#F59E0B]">95%</div>
            <div className="text-xs text-[#71717A]">Success Rate</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="loop">Feedback Loop</TabsTrigger>
          <TabsTrigger value="impact">Impact Metrics</TabsTrigger>
          <TabsTrigger value="history">Iteration History</TabsTrigger>
        </TabsList>

        <TabsContent value="loop" className="space-y-6">
          {/* Loop Visualization */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Feedback Loop Visualization
              </CardTitle>
              <CardDescription>
                Real-time view of the continuous improvement cycle
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FeedbackLoopDiagram 
                stages={feedbackStages} 
                onStageAction={handleStageAction}
              />
            </CardContent>
          </Card>

          {/* Loop Configuration */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Loop Configuration
              </CardTitle>
              <CardDescription>
                Adjust feedback loop parameters and thresholds
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-[#1A1A1A]">Sample Size</h4>
                  <div className="p-3 border rounded-lg">
                    <div className="text-lg font-medium text-[#1A1A1A]">10,000</div>
                    <div className="text-xs text-[#71717A]">Samples per iteration</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-[#1A1A1A]">Quality Threshold</h4>
                  <div className="p-3 border rounded-lg">
                    <div className="text-lg font-medium text-[#1A1A1A]">85%</div>
                    <div className="text-xs text-[#71717A]">Minimum quality score</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-[#1A1A1A]">Iteration Frequency</h4>
                  <div className="p-3 border rounded-lg">
                    <div className="text-lg font-medium text-[#1A1A1A]">Daily</div>
                    <div className="text-xs text-[#71717A]">Automatic iterations</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="impact" className="space-y-6">
          {/* Impact Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {impactMetrics.map((metric, index) => (
              <ImpactCard key={index} {...metric} />
            ))}
          </div>

          {/* Detailed Impact Analysis */}
          <Card className="border-[#E5E7EB]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Detailed Impact Analysis
              </CardTitle>
              <CardDescription>
                Comprehensive view of feedback loop effectiveness
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-base font-medium text-[#1A1A1A]">Positive Impacts</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-[#22C55E] mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-[#1A1A1A]">
                          Code Quality Improvement
                        </div>
                        <div className="text-xs text-[#71717A]">
                          +24% average quality score across all AI models
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle2 className="h-5 w-5 text-[#22C55E] mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-[#1A1A1A]">
                          Faster Learning Convergence
                        </div>
                        <div className="text-xs text-[#71717A]">
                          2.5x faster model improvement with pattern-based training
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <Target className="h-5 w-5 text-[#22C55E] mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-[#1A1A1A]">
                          Reduced Manual Review
                        </div>
                        <div className="text-xs text-[#71717A]">
                          65% less human intervention required
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-base font-medium text-[#1A1A1A]">Areas for Improvement</h4>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="text-sm font-medium text-[#1A1A1A] mb-1">
                        Loop Latency
                      </div>
                      <div className="text-xs text-[#71717A]">
                        Average 2.4 hours per iteration - could be optimized
                      </div>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="text-sm font-medium text-[#1A1A1A] mb-1">
                        Pattern Coverage
                      </div>
                      <div className="text-xs text-[#71717A]">
                        Some edge cases still require manual intervention
                      </div>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="text-sm font-medium text-[#1A1A1A] mb-1">
                        Resource Usage
                      </div>
                      <div className="text-xs text-[#71717A]">
                        High compute requirements during retraining phase
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <IterationHistoryTable iterations={feedbackIterations} />
        </TabsContent>
      </Tabs>

      {/* Next Iteration Preview */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Next Iteration Preview
          </CardTitle>
          <CardDescription>
            Planned improvements for the next feedback loop cycle
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-[#1A1A1A]">Focus Areas</h4>
              <div className="space-y-2">
                <div className="text-sm text-[#71717A] p-2 bg-blue-50 rounded">
                  Performance optimization patterns
                </div>
                <div className="text-sm text-[#71717A] p-2 bg-blue-50 rounded">
                  Security vulnerability detection
                </div>
                <div className="text-sm text-[#71717A] p-2 bg-blue-50 rounded">
                  Modern React patterns
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-[#1A1A1A]">Expected Outcomes</h4>
              <div className="space-y-2">
                <div className="text-sm text-[#71717A]">+8% quality improvement</div>
                <div className="text-sm text-[#71717A]">-15% security issues</div>
                <div className="text-sm text-[#71717A]">+12% pattern coverage</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-[#1A1A1A]">Timeline</h4>
              <div className="space-y-2">
                <div className="text-sm text-[#71717A]">Start: Tomorrow 9:00 AM</div>
                <div className="text-sm text-[#71717A]">Duration: ~2.5 hours</div>
                <div className="text-sm text-[#71717A]">Samples: 12,000</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Export as default for lazy loading
export default FeedbackLoopDashboard;