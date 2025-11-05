import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/components/ui/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Activity,
  AlertTriangle,
  Brain,
  CheckCircle,
  ChevronRight,
  Clock,
  Eye,
  FileCheck,
  Info,
  Pause,
  Play,
  Settings,
  TrendingUp,
  Zap,
  Users,
  Bot,
  GitBranch,
  BarChart3,
  Shield,
  ArrowRight,
  Sparkles,
  Target,
  Cpu,
  Network
} from 'lucide-react';

// Types for our Human-in-the-Loop system
interface AgentActivity {
  id: string;
  agentId: string;
  agentName: string;
  type: 'decision' | 'processing' | 'learning' | 'error' | 'completed';
  description: string;
  confidence: number;
  timestamp: Date;
  requiresAttention: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  context?: any;
}

interface DecisionPoint {
  id: string;
  agentId: string;
  type: 'gap-fill' | 'conflict-resolution' | 'choice-selection' | 'context-needed' | 'iteration';
  question: string;
  context: any;
  options?: DecisionOption[];
  aiRecommendation?: string;
  confidence: number;
  deadline?: Date;
  reversible: boolean;
}

interface DecisionOption {
  id: string;
  label: string;
  description: string;
  pros: string[];
  cons: string[];
  confidence: number;
  riskLevel: 'low' | 'medium' | 'high';
}

interface InterventionResult {
  decisionId: string;
  choice: 'approve' | 'modify' | 'override' | 'defer';
  reasoning?: string;
  modifications?: string;
  overrideAction?: string;
  timestamp: Date;
  learnedPatterns: string[];
  autonomyImprovement: number;
}

interface SystemMetrics {
  overallConfidence: number;
  automationRate: number;
  interventionRate: number;
  averageResponseTime: number;
  patternsLearned: number;
  activeAgents: number;
}

const HumanInLoopObservability: React.FC = () => {
  const { toast } = useToast();
  const [activities, setActivities] = useState<AgentActivity[]>([]);
  const [activeDecision, setActiveDecision] = useState<DecisionPoint | null>(null);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    overallConfidence: 87,
    automationRate: 73,
    interventionRate: 15,
    averageResponseTime: 245,
    patternsLearned: 42,
    activeAgents: 7
  });
  const [isPaused, setIsPaused] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
  
  // Intervention state
  const [interventionChoice, setInterventionChoice] = useState('');
  const [interventionReasoning, setInterventionReasoning] = useState('');
  const [modifications, setModifications] = useState('');
  const [overrideAction, setOverrideAction] = useState('');
  const [rememberPattern, setRememberPattern] = useState(true);

  // WebSocket connection for real-time updates
  useEffect(() => {
    // Simulate WebSocket connection
    const simulateActivities = () => {
      if (!isPaused) {
        const newActivity: AgentActivity = {
          id: `act-${Date.now()}`,
          agentId: `agent-${Math.floor(Math.random() * 7) + 1}`,
          agentName: ['Medical Expert', 'Financial Analyst', 'Legal Advisor', 'Technical Expert', 'Gap Analyzer', 'Pattern Matcher', 'Quality Controller'][Math.floor(Math.random() * 7)],
          type: ['decision', 'processing', 'learning', 'completed'][Math.floor(Math.random() * 4)] as any,
          description: generateActivityDescription(),
          confidence: Math.random() * 0.4 + 0.6,
          timestamp: new Date(),
          requiresAttention: Math.random() > 0.85,
          priority: Math.random() > 0.9 ? 'high' : Math.random() > 0.7 ? 'medium' : 'low',
        };
        
        setActivities(prev => [newActivity, ...prev].slice(0, 50));
        
        // Occasionally trigger a decision point
        if (Math.random() > 0.95 && !activeDecision) {
          triggerDecisionPoint();
        }
      }
    };
    
    const interval = setInterval(simulateActivities, 2000);
    return () => clearInterval(interval);
  }, [isPaused, activeDecision]);

  const generateActivityDescription = () => {
    const descriptions = [
      'Extracting quality thresholds from medical guideline',
      'Analyzing financial compliance requirements',
      'Identifying missing validation criteria',
      'Resolving conflicting expert opinions',
      'Learning from previous intervention pattern',
      'Processing annotation workflow step',
      'Validating extraction confidence levels',
      'Checking regulatory compliance rules',
      'Optimizing agent coordination topology',
      'Updating pattern recognition model'
    ];
    return descriptions[Math.floor(Math.random() * descriptions.length)];
  };

  const triggerDecisionPoint = () => {
    const decision: DecisionPoint = {
      id: `dec-${Date.now()}`,
      agentId: 'gap-analyzer',
      type: 'gap-fill',
      question: 'Missing accuracy threshold in guideline. What should be the minimum accuracy requirement?',
      context: {
        guideline: 'Medical Imaging Analysis',
        domain: 'Radiology',
        similarGuidelines: ['95% for X-ray', '92% for CT scan', '98% for MRI'],
        industryStandard: '94% average'
      },
      options: [
        {
          id: 'opt1',
          label: 'Use industry standard (94%)',
          description: 'Apply the average accuracy from similar medical imaging guidelines',
          pros: ['Consistent with industry', 'Well-tested threshold', 'Regulatory compliant'],
          cons: ['May not fit specific use case', 'Could be too conservative'],
          confidence: 0.85,
          riskLevel: 'low'
        },
        {
          id: 'opt2',
          label: 'Use highest precedent (98%)',
          description: 'Apply the most stringent requirement from similar guidelines',
          pros: ['Maximum safety', 'Exceeds compliance requirements'],
          cons: ['May increase false negatives', 'Higher annotation costs'],
          confidence: 0.72,
          riskLevel: 'medium'
        },
        {
          id: 'opt3',
          label: 'Request domain expert input',
          description: 'Defer to human expert for domain-specific threshold',
          pros: ['Most accurate for use case', 'Expert accountability'],
          cons: ['Delays processing', 'Requires expert availability'],
          confidence: 0.95,
          riskLevel: 'low'
        }
      ],
      aiRecommendation: 'opt1',
      confidence: 0.85,
      reversible: true
    };
    
    setActiveDecision(decision);
  };

  const handleIntervention = async () => {
    if (!activeDecision || !interventionChoice) return;
    
    const result: InterventionResult = {
      decisionId: activeDecision.id,
      choice: interventionChoice as any,
      reasoning: interventionReasoning,
      modifications: interventionChoice === 'modify' ? modifications : undefined,
      overrideAction: interventionChoice === 'override' ? overrideAction : undefined,
      timestamp: new Date(),
      learnedPatterns: [
        'User prefers industry standards for medical accuracy',
        'Threshold decisions should consider false negative impact',
        'Domain-specific guidelines override general rules'
      ],
      autonomyImprovement: 3.2
    };
    
    // Simulate learning feedback
    toast({
      title: "Decision Submitted",
      description: `System learned ${result.learnedPatterns.length} new patterns. Autonomy improved by ${result.autonomyImprovement}%`,
    });
    
    // Update metrics
    setMetrics(prev => ({
      ...prev,
      patternsLearned: prev.patternsLearned + result.learnedPatterns.length,
      overallConfidence: Math.min(prev.overallConfidence + 0.5, 100),
      automationRate: Math.min(prev.automationRate + result.autonomyImprovement, 100)
    }));
    
    // Clear intervention state
    setActiveDecision(null);
    setInterventionChoice('');
    setInterventionReasoning('');
    setModifications('');
    setOverrideAction('');
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'decision': return <Target className="h-4 w-4" />;
      case 'processing': return <Cpu className="h-4 w-4" />;
      case 'learning': return <Brain className="h-4 w-4" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive';
      case 'high': return 'warning';
      case 'medium': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="h-screen flex bg-background">
      {/* Left Panel - Activity Stream */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Activity className="h-5 w-5" />
            AI Activity Stream
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time agent operations
          </p>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-2">
            {activities.map((activity) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card 
                  className={`cursor-pointer transition-all ${
                    activity.requiresAttention ? 'border-orange-500 shadow-glow' : ''
                  } ${selectedActivity === activity.id ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => setSelectedActivity(activity.id)}
                >
                  <CardHeader className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {getActivityIcon(activity.type)}
                          <Badge variant={getPriorityColor(activity.priority)} className="text-xs">
                            {activity.agentName}
                          </Badge>
                          {activity.requiresAttention && (
                            <Badge variant="warning" className="text-xs">
                              Needs Attention
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm">{activity.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Progress value={activity.confidence * 100} className="h-1 flex-1" />
                          <span className="text-xs text-muted-foreground">
                            {(activity.confidence * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Center - Main Observation Area */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b flex items-center justify-between">
          <h1 className="text-2xl font-bold">Human-in-the-Loop Dashboard</h1>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsPaused(!isPaused)}
            >
              {isPaused ? <Play className="h-4 w-4 mr-1" /> : <Pause className="h-4 w-4 mr-1" />}
              {isPaused ? 'Resume' : 'Pause'} All
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-1" />
              More Oversight
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-1" />
              Thresholds
            </Button>
          </div>
        </div>

        <div className="flex-1 p-6">
          <Tabs defaultValue="overview" className="h-full">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="agents">Agent Network</TabsTrigger>
              <TabsTrigger value="decisions">Decision History</TabsTrigger>
              <TabsTrigger value="patterns">Learning Patterns</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-2 gap-4">
                {/* System Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      System Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Overall Confidence</span>
                        <span className="text-sm font-medium">{metrics.overallConfidence}%</span>
                      </div>
                      <Progress value={metrics.overallConfidence} />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Automation Rate</span>
                        <span className="text-sm font-medium">{metrics.automationRate}%</span>
                      </div>
                      <Progress value={metrics.automationRate} />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Intervention Rate</span>
                        <span className="text-sm font-medium">{metrics.interventionRate}%</span>
                      </div>
                      <Progress value={metrics.interventionRate} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Active Agents */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Network className="h-5 w-5" />
                      Active AI Agents
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Medical Expert</span>
                        </div>
                        <Badge variant="outline" className="text-xs">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Financial Analyst</span>
                        </div>
                        <Badge variant="outline" className="text-xs">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm">Gap Analyzer</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">Processing</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">Pattern Matcher</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">Learning</Badge>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <p className="text-sm text-muted-foreground">
                      {metrics.activeAgents} agents coordinating via MoE
                    </p>
                  </CardContent>
                </Card>

                {/* Attention Required */}
                <Card className="col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      Requires Your Attention
                    </CardTitle>
                    <CardDescription>
                      Items that need human intervention or review
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {activities.filter(a => a.requiresAttention).slice(0, 3).map(item => (
                        <Alert key={item.id} className="cursor-pointer hover:bg-accent/50">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription className="flex items-center justify-between">
                            <span>{item.description}</span>
                            <Button size="sm" variant="outline">Review</Button>
                          </AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Learning Progress */}
                <Card className="col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5" />
                      System Learning Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold">{metrics.patternsLearned}</p>
                        <p className="text-sm text-muted-foreground">Patterns Learned</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-600">+3.2%</p>
                        <p className="text-sm text-muted-foreground">Autonomy Today</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">-18%</p>
                        <p className="text-sm text-muted-foreground">Interventions Needed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="agents">
              <Card>
                <CardHeader>
                  <CardTitle>Agent Collaboration Network</CardTitle>
                  <CardDescription>
                    Real-time visualization of AI agent interactions
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-[600px] flex items-center justify-center">
                  <div className="text-muted-foreground">
                    [Agent Network Visualization - React Flow Integration]
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="decisions">
              <Card>
                <CardHeader>
                  <CardTitle>Decision History</CardTitle>
                  <CardDescription>
                    Your interventions and their impact on system learning
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex items-start gap-4 p-4 border rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                        <div className="flex-1">
                          <p className="font-medium">Approved accuracy threshold of 94%</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Medical Imaging Guideline • 10 minutes ago
                          </p>
                          <div className="mt-2 p-2 bg-green-50 dark:bg-green-950/20 rounded text-sm">
                            <p className="text-green-700 dark:text-green-400">
                              System learned: Industry standard thresholds preferred for medical domain
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="patterns">
              <Card>
                <CardHeader>
                  <CardTitle>Learned Patterns</CardTitle>
                  <CardDescription>
                    Patterns extracted from your decisions that improve automation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Accordion type="single" collapsible>
                      <AccordionItem value="medical">
                        <AccordionTrigger>Medical Domain Patterns (15)</AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2 text-sm">
                            <li>• Accuracy thresholds follow industry standards (94-98%)</li>
                            <li>• Sensitivity/specificity pairs required for all tests</li>
                            <li>• Human review mandatory for confidence &lt; 80%</li>
                            <li>• Calibration checks every 100 cases</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="financial">
                        <AccordionTrigger>Financial Domain Patterns (12)</AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2 text-sm">
                            <li>• Dual approval for amounts &gt; $10,000</li>
                            <li>• OCR confidence minimum 98% for critical fields</li>
                            <li>• Fraud detection threshold at 85% suspicious score</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="universal">
                        <AccordionTrigger>Universal Patterns (8)</AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2 text-sm">
                            <li>• Missing thresholds default to industry standards</li>
                            <li>• Conflicting requirements favor stricter option</li>
                            <li>• Domain expert input preferred for novel situations</li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Right Panel - Intervention Controls */}
      <div className="w-96 border-l flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Quick Actions</h3>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={() => setFocusMode(!focusMode)}>
              <Zap className="h-4 w-4 mr-1" />
              Focus Mode
            </Button>
            <Button variant="outline" size="sm">
              <FileCheck className="h-4 w-4 mr-1" />
              Review Queue
            </Button>
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="auto-approve">Auto-approve high confidence</Label>
            <Switch id="auto-approve" />
          </div>
        </div>

        <Separator />

        {/* Active Intervention Modal */}
        <AnimatePresence>
          {activeDecision && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex-1 p-4"
            >
              <Card className="border-orange-500 h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Intervention Required</CardTitle>
                  <CardDescription>
                    {activeDecision.agentId} needs your decision
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted p-3 rounded">
                    <p className="text-sm font-medium mb-2">{activeDecision.question}</p>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Domain: {activeDecision.context.domain}</p>
                      <p>Guideline: {activeDecision.context.guideline}</p>
                    </div>
                  </div>
                  
                  {activeDecision.options && (
                    <div className="space-y-2">
                      <Label>Options:</Label>
                      <Accordion type="single" collapsible defaultValue={activeDecision.aiRecommendation}>
                        {activeDecision.options.map(option => (
                          <AccordionItem key={option.id} value={option.id}>
                            <AccordionTrigger className="text-sm">
                              {option.label}
                              {option.id === activeDecision.aiRecommendation && (
                                <Badge variant="secondary" className="ml-2 text-xs">
                                  AI Recommended
                                </Badge>
                              )}
                            </AccordionTrigger>
                            <AccordionContent className="text-xs space-y-2">
                              <p>{option.description}</p>
                              <div>
                                <p className="font-medium text-green-600">Pros:</p>
                                <ul className="list-disc list-inside">
                                  {option.pros.map((pro, i) => (
                                    <li key={i}>{pro}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="font-medium text-red-600">Cons:</p>
                                <ul className="list-disc list-inside">
                                  {option.cons.map((con, i) => (
                                    <li key={i}>{con}</li>
                                  ))}
                                </ul>
                              </div>
                              <p>Confidence: {(option.confidence * 100).toFixed(0)}%</p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  )}

                  <Separator />
                  
                  <div className="space-y-3">
                    <Label>Your Decision:</Label>
                    <RadioGroup value={interventionChoice} onValueChange={setInterventionChoice}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="approve" id="approve" />
                        <Label htmlFor="approve" className="font-normal">
                          Approve AI recommendation
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="modify" id="modify" />
                        <Label htmlFor="modify" className="font-normal">
                          Approve with modifications
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="override" id="override" />
                        <Label htmlFor="override" className="font-normal">
                          Override with different action
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="defer" id="defer" />
                        <Label htmlFor="defer" className="font-normal">
                          Defer decision
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {interventionChoice === 'modify' && (
                    <div className="space-y-2">
                      <Label>Modifications:</Label>
                      <Textarea
                        placeholder="Describe your modifications..."
                        value={modifications}
                        onChange={(e) => setModifications(e.target.value)}
                        className="text-sm"
                      />
                    </div>
                  )}

                  {interventionChoice === 'override' && (
                    <div className="space-y-2">
                      <Label>Override Action:</Label>
                      <Textarea
                        placeholder="What should be done instead?"
                        value={overrideAction}
                        onChange={(e) => setOverrideAction(e.target.value)}
                        className="text-sm"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label>Reasoning (helps AI learn):</Label>
                    <Textarea
                      placeholder="Why did you make this decision?"
                      value={interventionReasoning}
                      onChange={(e) => setInterventionReasoning(e.target.value)}
                      className="text-sm"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="remember"
                      checked={rememberPattern}
                      onCheckedChange={setRememberPattern}
                    />
                    <Label htmlFor="remember" className="text-sm font-normal">
                      Remember this pattern for similar situations
                    </Label>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      onClick={handleIntervention}
                      disabled={!interventionChoice}
                    >
                      Submit Decision
                    </Button>
                    <Button variant="outline">
                      <Info className="h-4 w-4 mr-1" />
                      More Context
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {!activeDecision && (
          <div className="flex-1 p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">System Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Patterns learned today:</span>
                    <span className="font-medium">{metrics.patternsLearned}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Autonomy improvement:</span>
                    <span className="font-medium text-green-600">+3.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Interventions reduced by:</span>
                    <span className="font-medium text-green-600">18%</span>
                  </div>
                  <Progress value={87} className="h-2 mt-2" />
                  <p className="text-xs text-muted-foreground">
                    System confidence: 87%
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Recent Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-3 w-3 text-yellow-500 mt-0.5" />
                    <p>Medical thresholds prefer industry standards</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-3 w-3 text-yellow-500 mt-0.5" />
                    <p>Financial approvals need dual validation above $10K</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-3 w-3 text-yellow-500 mt-0.5" />
                    <p>Missing values default to strictest precedent</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default HumanInLoopObservability;