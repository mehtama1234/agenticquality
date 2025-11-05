import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Shield, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  DollarSign,
  Clock,
  Target,
  Gauge,
  Zap,
  Database,
  Code,
  Server,
  Play,
  FileText,
  Eye,
  Star,
  Users,
  Award,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { useIsMobile } from '../ui/use-mobile';

// Mock data for tech stack compatibility
const techStackCompatibility = [
  {
    stack: 'Django + React',
    score: 94,
    status: 'excellent',
    details: 'Perfect match for web applications',
    integrations: ['REST APIs', 'Authentication', 'Database ORM'],
    failureRate: 2.3
  },
  {
    stack: 'Kubernetes + Docker',
    score: 87,
    status: 'good',
    details: 'Strong containerization support',
    integrations: ['Auto-scaling', 'Load balancing', 'Health checks'],
    failureRate: 4.1
  },
  {
    stack: 'Node.js + TypeScript',
    score: 91,
    status: 'excellent',
    details: 'Excellent async performance',
    integrations: ['Microservices', 'Real-time APIs', 'Event streaming'],
    failureRate: 3.2
  },
  {
    stack: 'Python ML Pipeline',
    score: 96,
    status: 'excellent',
    details: 'Native ML ecosystem integration',
    integrations: ['Jupyter', 'Pandas', 'Scikit-learn', 'TensorFlow'],
    failureRate: 1.8
  }
];

// Mock data for failure risk patterns
const failurePatterns = [
  {
    category: 'Authentication Errors',
    frequency: 324,
    severity: 'high',
    impact: 'Service downtime',
    mitigation: 'Token refresh + retry logic',
    modelsAffected: ['GPT-4', 'Claude-3']
  },
  {
    category: 'Rate Limiting',
    frequency: 189,
    severity: 'medium',
    impact: 'Request delays',
    mitigation: 'Exponential backoff',
    modelsAffected: ['GPT-4', 'Gemini-Pro']
  },
  {
    category: 'Context Length Exceeded',
    frequency: 97,
    severity: 'medium',
    impact: 'Truncated responses',
    mitigation: 'Smart chunking strategy',
    modelsAffected: ['GPT-3.5', 'Claude-3-Haiku']
  },
  {
    category: 'Model Availability',
    frequency: 156,
    severity: 'high',
    impact: 'Complete service failure',
    mitigation: 'Fallback model routing',
    modelsAffected: ['Claude-3', 'Gemini-Pro']
  }
];

// Mock data for model comparison
const modelComparison = [
  {
    name: 'GPT-4 Turbo',
    reliabilityScore: 92,
    successRate: 94.2,
    realWorldPerformance: 'Excellent',
    costPer1k: 0.03,
    avgLatency: 2.8,
    techStackScore: 94,
    failureRisk: 'Low',
    uptime: 99.7,
    supportQuality: 'Excellent',
    communitySize: 'Large',
    documentation: 'Comprehensive',
    strengths: ['Complex reasoning', 'Code generation', 'Multi-modal'],
    weaknesses: ['Higher cost', 'Rate limits'],
    recommendedFor: ['Production apps', 'Complex tasks', 'Enterprise'],
    trialAvailable: true,
    popularity: 95
  },
  {
    name: 'Claude-3 Sonnet',
    reliabilityScore: 89,
    successRate: 91.8,
    realWorldPerformance: 'Very Good',
    costPer1k: 0.015,
    avgLatency: 2.1,
    techStackScore: 87,
    failureRisk: 'Low',
    uptime: 99.5,
    supportQuality: 'Good',
    communitySize: 'Growing',
    documentation: 'Good',
    strengths: ['Helpful responses', 'Safety', 'Long context'],
    weaknesses: ['Newer ecosystem', 'Limited tools'],
    recommendedFor: ['Content generation', 'Analysis', 'Research'],
    trialAvailable: true,
    popularity: 78
  },
  {
    name: 'Gemini Pro',
    reliabilityScore: 84,
    successRate: 88.6,
    realWorldPerformance: 'Good',
    costPer1k: 0.0005,
    avgLatency: 1.4,
    techStackScore: 91,
    failureRisk: 'Medium',
    uptime: 99.2,
    supportQuality: 'Good',
    communitySize: 'Medium',
    documentation: 'Improving',
    strengths: ['Very fast', 'Cost effective', 'Google integration'],
    weaknesses: ['Inconsistent quality', 'Limited features'],
    recommendedFor: ['High-volume tasks', 'Speed critical', 'Budget conscious'],
    trialAvailable: true,
    popularity: 65
  }
];

// Cost vs Performance matrix data
const performanceMatrix = [
  { cost: 0.0005, performance: 84, model: 'Gemini Pro', reliability: 84, size: 'small' },
  { cost: 0.002, performance: 87, model: 'GPT-3.5 Turbo', reliability: 81, size: 'small' },
  { cost: 0.015, performance: 89, model: 'Claude-3 Sonnet', reliability: 89, size: 'medium' },
  { cost: 0.03, performance: 92, model: 'GPT-4 Turbo', reliability: 92, size: 'large' },
  { cost: 0.06, performance: 94, model: 'GPT-4 Vision', reliability: 90, size: 'large' }
];

const getRiskColor = (risk: string) => {
  switch (risk.toLowerCase()) {
    case 'low': return 'text-[#059669] bg-[#059669]/10 border-[#059669]/20';
    case 'medium': return 'text-[#D97706] bg-[#D97706]/10 border-[#D97706]/20';
    case 'high': return 'text-[#DC2626] bg-[#DC2626]/10 border-[#DC2626]/20';
    default: return 'text-[#6B7280] bg-[#6B7280]/10 border-[#6B7280]/20';
  }
};

const getScoreColor = (score: number) => {
  if (score >= 90) return 'text-[#059669]';
  if (score >= 75) return 'text-[#D97706]';
  return 'text-[#DC2626]';
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'excellent': return <CheckCircle2 className="h-4 w-4 text-[#059669]" aria-label="Excellent status" />;
    case 'good': return <CheckCircle2 className="h-4 w-4 text-[#0066CC]" aria-label="Good status" />;
    case 'warning': return <AlertTriangle className="h-4 w-4 text-[#D97706]" aria-label="Warning" />;
    case 'error': return <XCircle className="h-4 w-4 text-[#DC2626]" aria-label="Error" />;
    default: return <Minus className="h-4 w-4 text-[#6B7280]" aria-label="Unknown status" />;
  }
};

export function ModelSelectionHub() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const isMobile = useIsMobile();

  // Calculate overall reliability score (weighted average)
  const overallReliabilityScore = Math.round(
    modelComparison.reduce((acc, model) => acc + model.reliabilityScore, 0) / modelComparison.length
  );

  const handleModelSelect = (modelName: string) => {
    setSelectedModel(modelName);
    console.log(`Selected model: ${modelName}`);
  };

  const handleStartTrial = (modelName: string) => {
    console.log(`Starting trial for: ${modelName}`);
  };

  const handleSeeFullAnalysis = (modelName: string) => {
    console.log(`Viewing full analysis for: ${modelName}`);
  };

  return (
    <div className={`space-y-8 ${isMobile ? 'px-2' : ''}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-medium text-[#1A1A1A]">Choose AI Models That Actually Work</h1>
        <p className="text-lg text-[#6B7280] max-w-3xl mx-auto">
          Make confident model decisions based on real failure patterns from 2,500+ production deployments. 
          Get reliability scores tailored to your tech stack.
        </p>
      </div>

      {/* Main Reliability Score */}
      <Card className="border-2 border-[#0066CC]/20 bg-gradient-to-br from-[#0066CC]/5 to-[#0066CC]/10">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-[#0066CC] to-[#0066CC] text-[#FFFFFF]">
              <Shield className="h-8 w-8" aria-label="Security shield" />
            </div>
            <div>
              <CardTitle className="text-lg font-medium text-[#1A1A1A]">Overall Reliability Score</CardTitle>
              <CardDescription className="text-[#6B7280]">Based on production success rates across all models</CardDescription>
            </div>
          </div>
          <div className="space-y-4">
            <div className={`text-2xl font-medium ${getScoreColor(overallReliabilityScore)}`}>
              {overallReliabilityScore}
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-[#6B7280]">
              <TrendingUp className="h-4 w-4 text-[#059669]" aria-label="Trending up" />
              <span>+3.2% from last month</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-medium text-[#059669]">99.4%</div>
                <div className="text-sm text-[#6B7280]">Average Uptime</div>
              </div>
              <div>
                <div className="text-lg font-medium text-[#0066CC]">2.1s</div>
                <div className="text-sm text-[#6B7280]">Avg Response Time</div>
              </div>
              <div>
                <div className="text-lg font-medium text-[#0066CC]">156</div>
                <div className="text-sm text-[#6B7280]">Patterns Analyzed</div>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="compatibility">Tech Stack</TabsTrigger>
          <TabsTrigger value="risks">Failure Risks</TabsTrigger>
          <TabsTrigger value="comparison">Compare Models</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Cost vs Performance Matrix */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-[#0066CC]" aria-label="Bar chart" />
                <CardTitle className="text-lg font-medium text-[#1A1A1A]">Cost vs Performance Matrix</CardTitle>
                <Tooltip>
                  <TooltipTrigger>
                    <Eye className="h-4 w-4 text-[#6B7280]" aria-label="View details" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Budget-aware recommendations based on your requirements</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <CardDescription className="text-[#6B7280]">
                Find the sweet spot between cost efficiency and performance for your use case
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative h-80 p-4">
                <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 opacity-10">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <div key={i} className="border border-[#E5E7EB]" />
                  ))}
                </div>
                
                {performanceMatrix.map((point) => (
                  <Tooltip key={point.model}>
                    <TooltipTrigger>
                      <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition-transform"
                        style={{
                          left: `${(Math.log(point.cost + 0.0001) + 10) * 8}%`,
                          bottom: `${point.performance - 5}%`
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`${point.model} performance data point`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleModelSelect(point.model);
                          }
                        }}
                        onClick={() => handleModelSelect(point.model)}
                      >
                        <div 
                          className={`w-4 h-4 rounded-full border-2 border-[#FFFFFF] shadow-lg ${
                            point.reliability >= 90 ? 'bg-[#059669]' : 
                            point.reliability >= 85 ? 'bg-[#D97706]' : 'bg-[#DC2626]'
                          }`}
                        />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="space-y-1">
                        <p className="font-medium text-[#1A1A1A]">{point.model}</p>
                        <p>Performance: {point.performance}%</p>
                        <p>Cost: ${point.cost}/1K tokens</p>
                        <p>Reliability: {point.reliability}%</p>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ))}
                
                <div className="absolute bottom-0 left-0 text-xs text-[#6B7280]">
                  Low Cost
                </div>
                <div className="absolute bottom-0 right-0 text-xs text-[#6B7280]">
                  High Cost
                </div>
                <div className="absolute top-0 left-0 rotate-90 origin-left text-xs text-[#6B7280]">
                  High Performance
                </div>
                <div className="absolute bottom-0 left-0 rotate-90 origin-left text-xs text-[#6B7280]">
                  Low Performance
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Model Comparison */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-[#0066CC]" aria-label="Target" />
                <CardTitle className="text-lg font-medium text-[#1A1A1A]">Quick Model Comparison</CardTitle>
                <Badge variant="secondary">Top 3 Recommended</Badge>
              </div>
              <CardDescription className="text-[#6B7280]">
                Side-by-side comparison of the most reliable models for your stack
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
                {modelComparison.slice(0, 3).map((model, index) => (
                  <div
                    key={model.name}
                    className={`p-4 rounded-lg border-2 ${
                      selectedModel === model.name 
                        ? 'border-[#0066CC] bg-[#0066CC]/5' 
                        : 'border-[#E5E7EB] hover:border-[#E5E7EB]'
                    } transition-all cursor-pointer`}
                    onClick={() => handleModelSelect(model.name)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleModelSelect(model.name);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${model.name} model`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-[#1A1A1A]">{model.name}</h3>
                        <Badge className={getRiskColor(model.failureRisk)}>
                          {model.failureRisk} Risk
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-[#6B7280]">Reliability Score</span>
                            <span className={`font-medium ${getScoreColor(model.reliabilityScore)}`}>
                              {model.reliabilityScore}%
                            </span>
                          </div>
                          <Progress 
                            value={model.reliabilityScore} 
                            className="h-2" 
                            aria-label={`Reliability score: ${model.reliabilityScore}%`}
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-[#6B7280]">Success Rate:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">{model.successRate}%</span>
                          </div>
                          <div>
                            <span className="text-[#6B7280]">Latency:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">{model.avgLatency}s</span>
                          </div>
                          <div>
                            <span className="text-[#6B7280]">Cost/1K:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">${model.costPer1k}</span>
                          </div>
                          <div>
                            <span className="text-[#6B7280]">Uptime:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">{model.uptime}%</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="text-xs">
                            <span className="text-[#6B7280]">Best for:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {model.recommendedFor.slice(0, 2).map((use) => (
                                <Badge key={use} variant="outline" className="text-xs">
                                  {use}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleModelSelect(model.name);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleModelSelect(model.name);
                            }
                          }}
                          aria-label={`Choose ${model.name} model`}
                        >
                          Choose Model
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStartTrial(model.name);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleStartTrial(model.name);
                            }
                          }}
                          aria-label={`Start trial for ${model.name}`}
                        >
                          <Play className="h-3 w-3" aria-label="Play" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compatibility" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-[#0066CC]" aria-label="Code" />
                <CardTitle className="text-lg font-medium text-[#1A1A1A]">Tech Stack Compatibility</CardTitle>
                <Badge variant="secondary">Match Scores</Badge>
              </div>
              <CardDescription className="text-[#6B7280]">
                How well AI models integrate with your existing technology stack
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {techStackCompatibility.map((stack) => (
                  <div key={stack.stack} className="p-4 border rounded-lg hover:bg-[#E5E7EB]/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md bg-[#0066CC]/10">
                          {stack.stack.includes('Django') && <Server className="h-4 w-4 text-[#0066CC]" aria-label="Server" />}
                          {stack.stack.includes('Kubernetes') && <Database className="h-4 w-4 text-[#0066CC]" aria-label="Database" />}
                          {stack.stack.includes('Node.js') && <Zap className="h-4 w-4 text-[#0066CC]" aria-label="Fast performance" />}
                          {stack.stack.includes('Python') && <Activity className="h-4 w-4 text-[#0066CC]" aria-label="Activity" />}
                        </div>
                        <div>
                          <h3 className="font-medium text-[#1A1A1A]">{stack.stack}</h3>
                          <p className="text-sm text-[#6B7280]">{stack.details}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-medium ${getScoreColor(stack.score)}`}>
                          {stack.score}
                        </div>
                        <div className="text-xs text-[#6B7280]">
                          {stack.failureRate}% failure rate
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <Progress 
                        value={stack.score} 
                        className="h-2" 
                        aria-label={`Compatibility score: ${stack.score}%`}
                      />
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {stack.integrations.map((integration) => (
                        <Badge key={integration} variant="outline" className="text-xs">
                          {integration}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#D97706]" aria-label="Warning" />
                <CardTitle className="text-lg font-medium text-[#1A1A1A]">Failure Risk Assessment</CardTitle>
                <Badge variant="secondary">2,500+ Patterns</Badge>
              </div>
              <CardDescription className="text-[#6B7280]">
                Common failure patterns and their mitigation strategies based on real production data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {failurePatterns.map((pattern) => (
                  <div key={pattern.category} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-[#1A1A1A]">{pattern.category}</h3>
                          <Badge className={getRiskColor(pattern.severity)}>
                            {pattern.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-[#6B7280] mb-2">{pattern.impact}</p>
                        <p className="text-sm text-[#1A1A1A]"><strong>Solution:</strong> {pattern.mitigation}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-medium text-[#DC2626]">{pattern.frequency}</div>
                        <div className="text-xs text-[#6B7280]">occurrences</div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      <span className="text-xs text-[#6B7280] mr-2">Affects:</span>
                      {pattern.modelsAffected.map((model) => (
                        <Badge key={model} variant="outline" className="text-xs">
                          {model}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <div className="grid gap-6">
            {modelComparison.map((model, index) => (
              <Card key={model.name} className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-medium mb-2 text-[#1A1A1A]">{model.name}</h2>
                    <div className="flex items-center gap-4">
                      <div className={`text-2xl font-medium ${getScoreColor(model.reliabilityScore)}`}>
                        {model.reliabilityScore}
                      </div>
                      <div className="text-sm text-[#6B7280]">
                        Reliability Score
                      </div>
                      <Badge className={getRiskColor(model.failureRisk)}>
                        {model.failureRisk} Risk
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => handleSeeFullAnalysis(model.name)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSeeFullAnalysis(model.name);
                        }
                      }}
                      variant="outline"
                      className="gap-2"
                      aria-label={`See full analysis for ${model.name}`}
                    >
                      <FileText className="h-4 w-4" aria-label="Document" />
                      See Full Analysis
                    </Button>
                    <Button 
                      onClick={() => handleStartTrial(model.name)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleStartTrial(model.name);
                        }
                      }}
                      className="gap-2 bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
                      aria-label={`Start trial for ${model.name}`}
                    >
                      <Play className="h-4 w-4" aria-label="Play" />
                      Start Trial
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  <div>
                    <div className="text-sm text-[#6B7280] mb-1">Success Rate on Your Stack</div>
                    <div className="text-lg font-medium text-[#059669]">{model.successRate}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-[#6B7280] mb-1">Real-World Performance</div>
                    <div className="text-base font-medium text-[#1A1A1A]">{model.realWorldPerformance}</div>
                  </div>
                  <div>
                    <div className="text-sm text-[#6B7280] mb-1">Cost per 1K tokens</div>
                    <div className="text-lg font-medium text-[#0066CC]">${model.costPer1k}</div>
                  </div>
                  <div>
                    <div className="text-sm text-[#6B7280] mb-1">Average Latency</div>
                    <div className="text-lg font-medium text-[#0066CC]">{model.avgLatency}s</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-medium mb-2 text-[#059669]">Strengths</h4>
                    <ul className="space-y-1">
                      {model.strengths.map((strength) => (
                        <li key={strength} className="text-sm flex items-center gap-2">
                          <CheckCircle2 className="h-3 w-3 text-[#059669]" aria-label="Success" />
                          <span className="text-[#1A1A1A]">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-[#D97706]">Considerations</h4>
                    <ul className="space-y-1">
                      {model.weaknesses.map((weakness) => (
                        <li key={weakness} className="text-sm flex items-center gap-2">
                          <AlertTriangle className="h-3 w-3 text-[#D97706]" aria-label="Warning" />
                          <span className="text-[#1A1A1A]">{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-[#0066CC]">Recommended For</h4>
                    <div className="flex flex-wrap gap-1">
                      {model.recommendedFor.map((use) => (
                        <Badge key={use} variant="secondary" className="text-xs">
                          {use}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}