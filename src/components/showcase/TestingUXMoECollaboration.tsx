import React, { useState, useEffect } from 'react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/components/ui/use-toast';
import {
  Users,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Zap,
  MessageSquare,
  GitBranch,
  TestTube,
  Palette,
  Bug,
  Shield,
  Accessibility,
  TrendingUp,
  Clock,
  Activity,
  Play,
  Pause,
  ChevronRight,
  Info,
  Lightbulb,
  Target,
  Eye,
  Brain,
  Sparkles
} from 'lucide-react';

// Import team definitions
import { UX_DESIGN_TEAM } from './UXMoEDesignReview';

// Testing Team Definition (matching backend structure)
const TESTING_TEAM = [
  {
    id: 'emma-orchestrator',
    name: 'Emma Thompson',
    role: 'Testing Orchestrator',
    avatar: '👩‍💼',
    status: 'active',
    specialty: 'Test Strategy'
  },
  {
    id: 'david-functional',
    name: 'Dr. David Chen',
    role: 'Functional Testing',
    avatar: '👨‍🔬',
    status: 'testing',
    specialty: 'Feature Validation'
  },
  {
    id: 'maya-usability',
    name: 'Maya Patel',
    role: 'Usability Testing',
    avatar: '👩‍🎨',
    status: 'testing',
    specialty: 'User Experience'
  },
  {
    id: 'raj-performance',
    name: 'Raj Kumar',
    role: 'Performance Testing',
    avatar: '⚡',
    status: 'testing',
    specialty: 'Speed & Scale'
  },
  {
    id: 'sofia-security',
    name: 'Sofia Rodriguez',
    role: 'Security Testing',
    avatar: '🔒',
    status: 'testing',
    specialty: 'Vulnerabilities'
  },
  {
    id: 'lucas-accessibility',
    name: 'Lucas Williams',
    role: 'Accessibility Testing',
    avatar: '♿',
    status: 'testing',
    specialty: 'WCAG Compliance'
  },
  {
    id: 'alex-chaos',
    name: 'Alex Kim',
    role: 'Chaos Engineering',
    avatar: '🐒',
    status: 'testing',
    specialty: 'Edge Cases'
  }
];

// UX Team for this demo
const UX_TEAM = [
  {
    id: 'sarah',
    name: 'Sarah Chen',
    role: 'UX Orchestrator',
    avatar: '👩‍💼',
    status: 'designing'
  },
  {
    id: 'marcus',
    name: 'Dr. Marcus Webb',
    role: 'User Researcher',
    avatar: '👨‍🔬',
    status: 'researching'
  },
  {
    id: 'alex',
    name: 'Alex Rivera',
    role: 'UI Designer',
    avatar: '👨‍🎨',
    status: 'designing'
  },
  {
    id: 'isabella',
    name: 'Isabella Romano',
    role: 'Theme Designer',
    avatar: '👩‍🎨',
    status: 'designing'
  }
];

interface CollaborationPhase {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'active' | 'completed';
  team: 'ux' | 'testing' | 'both';
  duration: string;
}

const collaborationPhases: CollaborationPhase[] = [
  {
    id: 'design',
    title: 'Initial Design',
    description: 'UX MoE creates guideline upload interface',
    status: 'completed',
    team: 'ux',
    duration: '45 min'
  },
  {
    id: 'test',
    title: 'Comprehensive Testing',
    description: 'Testing MoE evaluates the design',
    status: 'active',
    team: 'testing',
    duration: '30 min'
  },
  {
    id: 'feedback',
    title: 'Feedback Loop',
    description: 'Testing results sent to UX team',
    status: 'pending',
    team: 'both',
    duration: '10 min'
  },
  {
    id: 'iterate',
    title: 'Design Iteration',
    description: 'UX MoE improves based on feedback',
    status: 'pending',
    team: 'ux',
    duration: '20 min'
  },
  {
    id: 'retest',
    title: 'Validation Testing',
    description: 'Testing MoE validates fixes',
    status: 'pending',
    team: 'testing',
    duration: '15 min'
  }
];

interface TestFinding {
  id: string;
  tester: string;
  type: 'bug' | 'usability' | 'performance' | 'security' | 'accessibility' | 'edge-case';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  impact: string;
  suggestedFix?: string;
  status: 'found' | 'communicated' | 'fixing' | 'fixed' | 'validated';
}

export function TestingUXMoECollaboration() {
  const { toast } = useToast();
  const [currentPhase, setCurrentPhase] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [findings, setFindings] = useState<TestFinding[]>([]);
  const [messages, setMessages] = useState<Array<{
    from: string;
    to: string;
    message: string;
    timestamp: Date;
  }>>([]);
  const [showResults, setShowResults] = useState(false);
  const [iterationCount, setIterationCount] = useState(0);

  // Simulate the collaboration process
  const startCollaboration = () => {
    setIsRunning(true);
    setCurrentPhase(0);
    setProgress(0);
    setFindings([]);
    setMessages([]);
    runPhase(0);
  };

  const runPhase = (phaseIndex: number) => {
    if (phaseIndex >= collaborationPhases.length) {
      completeCollaboration();
      return;
    }

    const phase = collaborationPhases[phaseIndex];
    
    // Update phase status
    collaborationPhases[phaseIndex].status = 'active';
    if (phaseIndex > 0) {
      collaborationPhases[phaseIndex - 1].status = 'completed';
    }
    
    setCurrentPhase(phaseIndex);

    // Simulate phase execution
    switch (phase.id) {
      case 'design':
        simulateDesignPhase();
        break;
      case 'test':
        simulateTestingPhase();
        break;
      case 'feedback':
        simulateFeedbackPhase();
        break;
      case 'iterate':
        simulateIterationPhase();
        break;
      case 'retest':
        simulateRetestPhase();
        break;
    }

    // Progress to next phase
    setTimeout(() => {
      setProgress((phaseIndex + 1) / collaborationPhases.length * 100);
      runPhase(phaseIndex + 1);
    }, 5000); // 5 seconds per phase for demo
  };

  const simulateDesignPhase = () => {
    addMessage('Sarah Chen', 'Team', 'Starting design for guideline upload interface');
    setTimeout(() => {
      addMessage('Alex Rivera', 'Sarah Chen', 'Created drag-and-drop upload component');
    }, 1000);
    setTimeout(() => {
      addMessage('Isabella Romano', 'Team', 'Applied OKLCH color system and shadows');
    }, 2000);
  };

  const simulateTestingPhase = () => {
    addMessage('Emma Thompson', 'Testing Team', 'Initiating comprehensive testing suite');
    
    // Generate findings from each tester
    const testFindings: TestFinding[] = [
      {
        id: 'f1',
        tester: 'David Chen',
        type: 'bug',
        severity: 'high',
        description: 'File upload fails for files > 10MB',
        impact: 'Users cannot upload large guidelines',
        suggestedFix: 'Implement chunked upload',
        status: 'found'
      },
      {
        id: 'f2',
        tester: 'Sofia Rodriguez',
        type: 'security',
        severity: 'critical',
        description: 'Client-side validation only',
        impact: 'Security vulnerability',
        suggestedFix: 'Add server-side validation',
        status: 'found'
      },
      {
        id: 'f3',
        tester: 'Lucas Williams',
        type: 'accessibility',
        severity: 'high',
        description: 'No keyboard navigation for drag-drop',
        impact: 'Inaccessible to keyboard users',
        suggestedFix: 'Add file input button alternative',
        status: 'found'
      },
      {
        id: 'f4',
        tester: 'Maya Patel',
        type: 'usability',
        severity: 'medium',
        description: 'Upload progress unclear',
        impact: 'User confusion during upload',
        suggestedFix: 'Add percentage and time remaining',
        status: 'found'
      }
    ];

    // Add findings progressively
    testFindings.forEach((finding, index) => {
      setTimeout(() => {
        setFindings(prev => [...prev, finding]);
        addMessage(finding.tester, 'Emma Thompson', `Found: ${finding.description}`);
      }, 1000 * (index + 1));
    });
  };

  const simulateFeedbackPhase = () => {
    addMessage('Emma Thompson', 'Sarah Chen', 'Sending test results with 4 findings');
    
    setTimeout(() => {
      // Update finding statuses
      setFindings(prev => prev.map(f => ({ ...f, status: 'communicated' })));
      addMessage('Sarah Chen', 'UX Team', 'Received testing feedback - planning iterations');
    }, 1500);
  };

  const simulateIterationPhase = () => {
    addMessage('Sarah Chen', 'Team', 'Prioritizing critical fixes from testing');
    
    // Simulate fixes being implemented
    findings.forEach((finding, index) => {
      if (finding.severity === 'critical' || finding.severity === 'high') {
        setTimeout(() => {
          setFindings(prev => prev.map(f => 
            f.id === finding.id ? { ...f, status: 'fixing' } : f
          ));
          
          const fixer = finding.type === 'security' ? 'Alex Rivera' : 
                       finding.type === 'accessibility' ? 'Isabella Romano' : 'Team';
          addMessage(fixer, 'Emma Thompson', `Implementing fix for: ${finding.description}`);
        }, 1000 * (index + 1));
      }
    });
    
    setIterationCount(prev => prev + 1);
  };

  const simulateRetestPhase = () => {
    addMessage('Emma Thompson', 'Testing Team', 'Validating implemented fixes');
    
    // Validate critical fixes
    findings
      .filter(f => f.severity === 'critical' || f.severity === 'high')
      .forEach((finding, index) => {
        setTimeout(() => {
          setFindings(prev => prev.map(f => 
            f.id === finding.id ? { ...f, status: 'validated' } : f
          ));
          addMessage(finding.tester, 'Team', `✅ Validated fix for: ${finding.description}`);
        }, 1000 * (index + 1));
      });
  };

  const completeCollaboration = () => {
    collaborationPhases[collaborationPhases.length - 1].status = 'completed';
    setIsRunning(false);
    setShowResults(true);
    
    toast({
      title: "Collaboration Complete!",
      description: "Testing and UX teams successfully collaborated on the design",
    });
  };

  const addMessage = (from: string, to: string, message: string) => {
    setMessages(prev => [...prev, {
      from,
      to,
      message,
      timestamp: new Date()
    }]);
  };

  // Calculate statistics
  const getStatistics = () => {
    const total = findings.length;
    const critical = findings.filter(f => f.severity === 'critical').length;
    const fixed = findings.filter(f => f.status === 'validated').length;
    const fixRate = total > 0 ? (fixed / total * 100).toFixed(0) : 0;
    
    return { total, critical, fixed, fixRate };
  };

  const stats = getStatistics();
  const phase = collaborationPhases[currentPhase];

  return (
    <div className="h-screen flex bg-background">
      {/* Left Panel - Teams */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5" />
            Collaborative Teams
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            UX MoE + Testing MoE working together
          </p>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {/* UX Team */}
            <div>
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <Palette className="h-4 w-4" />
                UX Design Team
              </h3>
              <div className="space-y-2">
                {UX_TEAM.map(member => (
                  <Card key={member.id} className={`${
                    phase?.team === 'ux' || phase?.team === 'both' ? 'border-primary' : ''
                  }`}>
                    <CardHeader className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{member.avatar}</div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.role}</p>
                        </div>
                        {(phase?.team === 'ux' || phase?.team === 'both') && (
                          <Badge variant="default" className="text-xs">Active</Badge>
                        )}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
            
            <Separator />
            
            {/* Testing Team */}
            <div>
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <TestTube className="h-4 w-4" />
                Testing Team
              </h3>
              <div className="space-y-2">
                {TESTING_TEAM.slice(0, 4).map(member => (
                  <Card key={member.id} className={`${
                    phase?.team === 'testing' || phase?.team === 'both' ? 'border-primary' : ''
                  }`}>
                    <CardHeader className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{member.avatar}</div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.specialty}</p>
                        </div>
                        {(phase?.team === 'testing' || phase?.team === 'both') && (
                          <Badge variant="default" className="text-xs">Active</Badge>
                        )}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
                <p className="text-xs text-muted-foreground text-center">
                  +{TESTING_TEAM.length - 4} more specialists
                </p>
              </div>
            </div>
          </div>
        </ScrollArea>
        
        {/* Controls */}
        <div className="p-4 border-t">
          <Button 
            className="w-full" 
            size="lg"
            onClick={startCollaboration}
            disabled={isRunning}
          >
            {isRunning ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Collaboration in Progress
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start Collaboration
              </>
            )}
          </Button>
          
          {iterationCount > 0 && (
            <p className="text-xs text-muted-foreground text-center mt-2">
              Iteration cycle: {iterationCount}
            </p>
          )}
        </div>
      </div>

      {/* Center - Collaboration Flow */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Testing + UX MoE Collaboration</h1>
            <div className="flex items-center gap-4">
              {isRunning && (
                <Badge variant="default" className="animate-pulse">
                  <Activity className="h-3 w-3 mr-1" />
                  {phase?.title}
                </Badge>
              )}
              {progress > 0 && (
                <div className="flex items-center gap-2">
                  <Progress value={progress} className="w-32" />
                  <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-auto">
          <Tabs defaultValue="process" className="h-full">
            <TabsList>
              <TabsTrigger value="process">Collaboration Process</TabsTrigger>
              <TabsTrigger value="findings">Test Findings</TabsTrigger>
              <TabsTrigger value="messages">Team Communication</TabsTrigger>
              {showResults && <TabsTrigger value="results">Results</TabsTrigger>}
            </TabsList>

            <TabsContent value="process" className="mt-6">
              <div className="space-y-4">
                {collaborationPhases.map((phase, idx) => (
                  <motion.div
                    key={phase.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`${
                      phase.status === 'active' ? 'border-primary shadow-lg' :
                      phase.status === 'completed' ? 'border-green-500' : ''
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                            phase.status === 'completed' ? 'bg-green-500' :
                            phase.status === 'active' ? 'bg-primary' :
                            'bg-muted'
                          }`}>
                            {phase.status === 'completed' ? (
                              <CheckCircle className="h-6 w-6" />
                            ) : (
                              idx + 1
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className={`font-medium ${
                                phase.status === 'active' ? 'text-primary' : ''
                              }`}>
                                {phase.title}
                              </h3>
                              <div className="flex items-center gap-2">
                                <Badge variant={
                                  phase.team === 'ux' ? 'secondary' :
                                  phase.team === 'testing' ? 'default' :
                                  'outline'
                                }>
                                  {phase.team === 'both' ? 'UX + Testing' : phase.team.toUpperCase()}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  {phase.duration}
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {phase.description}
                            </p>
                            
                            {phase.status === 'active' && phase.id === 'test' && findings.length > 0 && (
                              <div className="mt-3 space-y-1">
                                {findings.slice(0, 3).map(finding => (
                                  <div key={finding.id} className="flex items-center gap-2 text-xs">
                                    <Badge variant={
                                      finding.severity === 'critical' ? 'destructive' :
                                      finding.severity === 'high' ? 'default' :
                                      'secondary'
                                    } className="text-xs">
                                      {finding.severity}
                                    </Badge>
                                    <span className="text-muted-foreground">{finding.description}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
              
              {/* Collaboration Benefits */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Collaboration Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <Zap className="h-5 w-5 text-yellow-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Rapid Iteration</p>
                        <p className="text-xs text-muted-foreground">
                          Quick feedback loops between design and testing
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Comprehensive Coverage</p>
                        <p className="text-xs text-muted-foreground">
                          Multiple perspectives catch more issues
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Brain className="h-5 w-5 text-purple-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Shared Learning</p>
                        <p className="text-xs text-muted-foreground">
                          Both teams learn and improve together
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Quality Improvement</p>
                        <p className="text-xs text-muted-foreground">
                          Higher quality outcomes through collaboration
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="findings" className="mt-6">
              <div className="space-y-4">
                {findings.length > 0 ? (
                  findings.map((finding) => (
                    <Card key={finding.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge variant={
                              finding.type === 'security' ? 'destructive' :
                              finding.type === 'accessibility' ? 'default' :
                              finding.type === 'bug' ? 'secondary' :
                              'outline'
                            }>
                              {finding.type}
                            </Badge>
                            <Badge variant={
                              finding.severity === 'critical' ? 'destructive' :
                              finding.severity === 'high' ? 'default' :
                              finding.severity === 'medium' ? 'secondary' :
                              'outline'
                            }>
                              {finding.severity}
                            </Badge>
                            <span className="text-sm text-muted-foreground">by {finding.tester}</span>
                          </div>
                          <Badge variant={
                            finding.status === 'validated' ? 'default' :
                            finding.status === 'fixing' ? 'secondary' :
                            'outline'
                          }>
                            {finding.status}
                          </Badge>
                        </div>
                        <p className="font-medium text-sm mb-1">{finding.description}</p>
                        <p className="text-xs text-muted-foreground mb-2">Impact: {finding.impact}</p>
                        {finding.suggestedFix && (
                          <div className="flex items-start gap-2 p-2 bg-muted rounded">
                            <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5" />
                            <p className="text-xs">{finding.suggestedFix}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <Bug className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      Test findings will appear here during the testing phase
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="messages" className="mt-6">
              <ScrollArea className="h-[600px]">
                <div className="space-y-3">
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="font-medium">{msg.from}</span>
                          <ArrowRight className="h-3 w-3" />
                          <span>{msg.to}</span>
                          <span>•</span>
                          <span>{msg.timestamp.toLocaleTimeString()}</span>
                        </div>
                        <p className="text-sm mt-1">{msg.message}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="results" className="mt-6">
              <div className="space-y-6">
                {/* Summary Stats */}
                <div className="grid md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold">{stats.total}</p>
                      <p className="text-sm text-muted-foreground">Total Findings</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold text-red-500">{stats.critical}</p>
                      <p className="text-sm text-muted-foreground">Critical Issues</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold text-green-500">{stats.fixed}</p>
                      <p className="text-sm text-muted-foreground">Fixed & Validated</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold">{stats.fixRate}%</p>
                      <p className="text-sm text-muted-foreground">Fix Rate</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Collaboration Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle>Collaboration Success</CardTitle>
                    <CardDescription>
                      Effective teamwork between UX and Testing MoE teams
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Result:</strong> All critical issues identified and fixed through collaborative iteration.
                        The design is now ready for production with high confidence.
                      </AlertDescription>
                    </Alert>
                    
                    <div className="mt-4 space-y-2">
                      <p className="text-sm"><strong>Time to Production-Ready:</strong> 2 hours</p>
                      <p className="text-sm"><strong>Iterations Required:</strong> {iterationCount}</p>
                      <p className="text-sm"><strong>Team Collaboration Points:</strong> {messages.length}</p>
                      <p className="text-sm"><strong>Quality Confidence:</strong> High</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Right Panel - Live Status */}
      <div className="w-96 border-l flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Collaboration Status</h3>
          <p className="text-sm text-muted-foreground">
            Real-time collaboration metrics
          </p>
        </div>
        
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {/* Current Activity */}
            {isRunning && phase && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Current Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Phase:</span>
                      <span className="font-medium">{phase.title}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Team:</span>
                      <Badge variant={phase.team === 'both' ? 'default' : 'outline'}>
                        {phase.team === 'both' ? 'Both Teams' : phase.team.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Duration:</span>
                      <span className="text-sm text-muted-foreground">{phase.duration}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Finding Summary */}
            {findings.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Finding Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(
                      findings.reduce((acc, f) => {
                        acc[f.type] = (acc[f.type] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <span className="text-sm capitalize">{type}:</span>
                        <Badge variant="outline">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Collaboration Principles */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Collaboration Principles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MessageSquare className="h-4 w-4 text-blue-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Clear Communication</p>
                      <p className="text-xs text-muted-foreground">
                        Structured feedback between teams
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <RefreshCw className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Rapid Iteration</p>
                      <p className="text-xs text-muted-foreground">
                        Quick design-test-fix cycles
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <GitBranch className="h-4 w-4 text-purple-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Continuous Learning</p>
                      <p className="text-xs text-muted-foreground">
                        Both teams improve together
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
        
        {/* Key Metrics */}
        {messages.length > 0 && (
          <div className="p-4 border-t bg-muted/50">
            <h4 className="font-medium mb-3 text-sm">Session Metrics</h4>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div>
                <p className="text-2xl font-bold">{messages.length}</p>
                <p className="text-xs text-muted-foreground">Messages</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{findings.filter(f => f.status === 'validated').length}</p>
                <p className="text-xs text-muted-foreground">Validated Fixes</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}