import React, { useState, useEffect, useRef } from 'react';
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/components/ui/use-toast';
import {
  Users,
  Brain,
  Shield,
  Zap,
  Target,
  Eye,
  Camera,
  Monitor,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Play,
  Pause,
  RotateCcw,
  Download,
  FileText,
  Bug,
  Lightbulb,
  TrendingUp,
  BarChart3,
  GitBranch,
  Code2,
  TestTube,
  Microscope,
  Scale,
  Gavel,
  UserCheck,
  Accessibility,
  Globe,
  Smartphone,
  Clock,
  Activity,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  ChevronRight,
  Sparkles,
  Award,
  Flag,
  Settings
} from 'lucide-react';

// Testing Personas - Different types of LLM judges
const testingPersonas = [
  {
    id: 'ux-critic',
    name: 'Dr. Usability Expert',
    role: 'UX/Usability Judge',
    avatar: '👩‍🏫',
    expertise: 'User experience, accessibility, intuitive design',
    personality: 'Detail-oriented, empathetic, user-focused',
    criteria: ['Navigation clarity', 'Visual hierarchy', 'Error handling', 'User feedback', 'Accessibility'],
    severity: 'balanced'
  },
  {
    id: 'security-auditor',
    name: 'Security Hawk',
    role: 'Security & Compliance Judge',
    avatar: '🦅',
    expertise: 'Security vulnerabilities, data protection, compliance',
    personality: 'Paranoid, thorough, risk-averse',
    criteria: ['Data protection', 'Authentication', 'Authorization', 'Input validation', 'Audit trails'],
    severity: 'strict'
  },
  {
    id: 'performance-optimizer',
    name: 'Speed Demon',
    role: 'Performance Judge',
    avatar: '⚡',
    expertise: 'Load times, optimization, resource usage',
    personality: 'Impatient, metrics-driven, efficiency-obsessed',
    criteria: ['Load speed', 'Render performance', 'Memory usage', 'Network efficiency', 'Caching'],
    severity: 'strict'
  },
  {
    id: 'business-analyst',
    name: 'ROI Calculator',
    role: 'Business Value Judge',
    avatar: '💼',
    expertise: 'Business impact, ROI, user conversion',
    personality: 'Pragmatic, results-oriented, cost-conscious',
    criteria: ['Value delivery', 'User conversion', 'Time savings', 'Cost efficiency', 'Competitive edge'],
    severity: 'lenient'
  },
  {
    id: 'accessibility-advocate',
    name: 'Inclusive Isabella',
    role: 'Accessibility Judge',
    avatar: '♿',
    expertise: 'WCAG compliance, screen readers, keyboard navigation',
    personality: 'Passionate, inclusive, detail-focused',
    criteria: ['Screen reader support', 'Keyboard navigation', 'Color contrast', 'ARIA labels', 'Focus management'],
    severity: 'strict'
  },
  {
    id: 'chaos-engineer',
    name: 'Chaos Monkey',
    role: 'Edge Case Judge',
    avatar: '🐒',
    expertise: 'Edge cases, error scenarios, stress testing',
    personality: 'Mischievous, creative, unpredictable',
    criteria: ['Error recovery', 'Edge case handling', 'Graceful degradation', 'Data integrity', 'System resilience'],
    severity: 'harsh'
  }
];

// Test scenarios to evaluate
const testScenarios = [
  {
    id: 'guideline-upload',
    title: 'Guideline Upload Flow',
    description: 'Testing the complete guideline upload and extraction process',
    steps: [
      'User drags PDF file to upload area',
      'System validates file type and size',
      'Upload progress is shown',
      'Extraction begins automatically',
      'Requirements are displayed in real-time'
    ],
    screenshots: ['upload-start', 'upload-progress', 'extraction-active', 'results-display']
  },
  {
    id: 'agent-creation',
    title: 'AI Agent Creation from Guidelines',
    description: 'Testing how agents are created from extracted requirements',
    steps: [
      'Requirements are analyzed',
      'Gaps are identified',
      'Agents are proposed',
      'Human reviews and approves',
      'Agents are deployed'
    ],
    screenshots: ['requirements-list', 'gap-analysis', 'agent-proposals', 'human-review', 'deployment']
  },
  {
    id: 'workflow-building',
    title: 'Visual Workflow Builder',
    description: 'Testing the drag-and-drop workflow creation interface',
    steps: [
      'Canvas loads with toolbar',
      'User drags nodes to canvas',
      'Connections are drawn between nodes',
      'Workflow is validated',
      'Save and deploy workflow'
    ],
    screenshots: ['empty-canvas', 'nodes-added', 'connections-made', 'validation-pass', 'deployed']
  }
];

interface TestResult {
  personaId: string;
  scenarioId: string;
  overallScore: number;
  findings: Finding[];
  recommendations: string[];
  screenshotAnalysis: ScreenshotAnalysis[];
  timestamp: Date;
}

interface Finding {
  id: string;
  type: 'issue' | 'warning' | 'success' | 'suggestion';
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  description: string;
  impact: string;
  screenshot?: string;
  element?: string;
}

interface ScreenshotAnalysis {
  screenshotId: string;
  observations: string[];
  issues: string[];
  suggestions: string[];
  accessibilityNotes: string[];
}

export function LLMJudgeTestingMoE() {
  const { toast } = useToast();
  const [selectedScenario, setSelectedScenario] = useState<string>(testScenarios[0].id);
  const [selectedPersonas, setSelectedPersonas] = useState<string[]>(['ux-critic', 'security-auditor']);
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [testProgress, setTestProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [showResultsDialog, setShowResultsDialog] = useState(false);
  const [currentScreenshot, setCurrentScreenshot] = useState<string>('');
  const [consensusView, setConsensusView] = useState(false);
  
  // Simulate Playwright screenshot capture
  const captureScreenshot = (screenshotId: string) => {
    setCurrentScreenshot(screenshotId);
    // In real implementation, this would use Playwright to capture actual screenshots
  };

  // Start testing process
  const startTesting = () => {
    if (selectedPersonas.length === 0) {
      toast({
        title: "Select Testing Personas",
        description: "Please select at least one testing persona",
        variant: "destructive"
      });
      return;
    }

    setIsTestRunning(true);
    setTestProgress(0);
    setCurrentStep(0);
    setTestResults([]);
    
    const scenario = testScenarios.find(s => s.id === selectedScenario)!;
    const totalSteps = scenario.steps.length;
    
    // Simulate step-by-step testing
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        const next = prev + 1;
        if (next >= totalSteps) {
          clearInterval(stepInterval);
          completeTestingProcess();
          return prev;
        }
        
        // Capture screenshot for each step
        if (scenario.screenshots[next]) {
          captureScreenshot(scenario.screenshots[next]);
        }
        
        setTestProgress((next / totalSteps) * 100);
        
        // Simulate each persona analyzing the current step
        selectedPersonas.forEach(personaId => {
          simulatePersonaAnalysis(personaId, scenario.id, next);
        });
        
        return next;
      });
    }, 2000);
  };

  // Simulate persona analysis
  const simulatePersonaAnalysis = (personaId: string, scenarioId: string, stepIndex: number) => {
    const persona = testingPersonas.find(p => p.id === personaId)!;
    
    // Generate findings based on persona personality
    const findings: Finding[] = [];
    
    if (persona.id === 'ux-critic' && stepIndex === 0) {
      findings.push({
        id: `finding-${Date.now()}-1`,
        type: 'warning',
        severity: 'medium',
        category: 'Usability',
        description: 'Upload area lacks clear file type indicators',
        impact: 'Users might try uploading unsupported file types',
        element: 'upload-dropzone'
      });
    }
    
    if (persona.id === 'security-auditor' && stepIndex === 1) {
      findings.push({
        id: `finding-${Date.now()}-2`,
        type: 'issue',
        severity: 'high',
        category: 'Security',
        description: 'File validation happens client-side only',
        impact: 'Malicious files could be uploaded by bypassing client validation',
        element: 'file-validator'
      });
    }
    
    if (persona.id === 'accessibility-advocate') {
      findings.push({
        id: `finding-${Date.now()}-3`,
        type: 'issue',
        severity: 'high',
        category: 'Accessibility',
        description: 'Drag and drop has no keyboard alternative',
        impact: 'Keyboard users cannot upload files',
        element: 'upload-area'
      });
    }
    
    // Add success findings too
    if (persona.id === 'performance-optimizer' && stepIndex === 2) {
      findings.push({
        id: `finding-${Date.now()}-4`,
        type: 'success',
        severity: 'low',
        category: 'Performance',
        description: 'Chunked upload implementation is efficient',
        impact: 'Large files upload without blocking the UI',
        element: 'upload-progress'
      });
    }
    
    // Store partial results
    const partialResult: TestResult = {
      personaId,
      scenarioId,
      overallScore: Math.random() * 30 + 60, // 60-90 score
      findings,
      recommendations: [],
      screenshotAnalysis: [],
      timestamp: new Date()
    };
    
    setTestResults(prev => [...prev.filter(r => r.personaId !== personaId), partialResult]);
  };

  // Complete testing and generate final report
  const completeTestingProcess = () => {
    setIsTestRunning(false);
    setTestProgress(100);
    
    // Generate comprehensive recommendations
    const finalResults = testResults.map(result => ({
      ...result,
      recommendations: generateRecommendations(result),
      screenshotAnalysis: generateScreenshotAnalysis(result)
    }));
    
    setTestResults(finalResults);
    setShowResultsDialog(true);
    
    toast({
      title: "Testing Complete",
      description: `${selectedPersonas.length} judges have evaluated the scenario`,
    });
  };

  // Generate recommendations based on findings
  const generateRecommendations = (result: TestResult): string[] => {
    const recommendations: string[] = [];
    const persona = testingPersonas.find(p => p.id === result.personaId)!;
    
    if (persona.id === 'ux-critic') {
      recommendations.push(
        'Add visual indicators for supported file types',
        'Include tooltips for complex UI elements',
        'Improve error messages with actionable next steps'
      );
    }
    
    if (persona.id === 'security-auditor') {
      recommendations.push(
        'Implement server-side file validation',
        'Add file scanning for malware detection',
        'Include audit logs for all file uploads'
      );
    }
    
    if (persona.id === 'accessibility-advocate') {
      recommendations.push(
        'Add keyboard shortcuts for all drag-drop actions',
        'Ensure all interactive elements have ARIA labels',
        'Test with screen readers and fix announcements'
      );
    }
    
    return recommendations;
  };

  // Generate screenshot analysis
  const generateScreenshotAnalysis = (result: TestResult): ScreenshotAnalysis[] => {
    const scenario = testScenarios.find(s => s.id === result.scenarioId)!;
    
    return scenario.screenshots.map(screenshotId => ({
      screenshotId,
      observations: [
        'Clear visual hierarchy observed',
        'Consistent color scheme applied',
        'Adequate spacing between elements'
      ],
      issues: result.findings
        .filter(f => f.type === 'issue')
        .map(f => f.description),
      suggestions: [
        'Consider adding loading skeletons',
        'Increase touch target sizes for mobile',
        'Add focus indicators for keyboard navigation'
      ],
      accessibilityNotes: [
        'Color contrast meets WCAG AA standards',
        'Focus order follows logical flow',
        'Interactive elements are properly labeled'
      ]
    }));
  };

  // Calculate consensus score across all personas
  const getConsensusScore = () => {
    if (testResults.length === 0) return 0;
    const avgScore = testResults.reduce((sum, r) => sum + r.overallScore, 0) / testResults.length;
    return Math.round(avgScore);
  };

  // Get severity distribution
  const getSeverityDistribution = () => {
    const distribution = { critical: 0, high: 0, medium: 0, low: 0 };
    testResults.forEach(result => {
      result.findings.forEach(finding => {
        if (finding.type === 'issue' || finding.type === 'warning') {
          distribution[finding.severity]++;
        }
      });
    });
    return distribution;
  };

  const scenario = testScenarios.find(s => s.id === selectedScenario)!;

  return (
    <div className="h-screen flex bg-background">
      {/* Left Panel - Test Configuration */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Microscope className="h-5 w-5" />
            LLM Judge Testing MoE
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Multi-perspective testing with AI judges
          </p>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {/* Scenario Selection */}
            <div>
              <Label className="text-base font-medium mb-3">Test Scenario</Label>
              <RadioGroup value={selectedScenario} onValueChange={setSelectedScenario}>
                {testScenarios.map(scenario => (
                  <div key={scenario.id} className="flex items-start space-x-2 mb-3">
                    <RadioGroupItem value={scenario.id} id={scenario.id} className="mt-1" />
                    <Label htmlFor={scenario.id} className="cursor-pointer">
                      <div>
                        <p className="font-medium">{scenario.title}</p>
                        <p className="text-xs text-muted-foreground">{scenario.description}</p>
                      </div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <Separator />
            
            {/* Persona Selection */}
            <div>
              <Label className="text-base font-medium mb-3">Testing Personas</Label>
              <div className="space-y-2">
                {testingPersonas.map(persona => (
                  <Card 
                    key={persona.id}
                    className={`cursor-pointer transition-all ${
                      selectedPersonas.includes(persona.id) 
                        ? 'border-primary shadow-sm' 
                        : 'hover:border-muted-foreground/50'
                    }`}
                    onClick={() => {
                      if (selectedPersonas.includes(persona.id)) {
                        setSelectedPersonas(selectedPersonas.filter(id => id !== persona.id));
                      } else {
                        setSelectedPersonas([...selectedPersonas, persona.id]);
                      }
                    }}
                  >
                    <CardHeader className="p-3">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{persona.avatar}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm">{persona.name}</p>
                            <Badge 
                              variant={
                                persona.severity === 'strict' ? 'destructive' :
                                persona.severity === 'harsh' ? 'default' :
                                persona.severity === 'balanced' ? 'secondary' :
                                'outline'
                              }
                              className="text-xs"
                            >
                              {persona.severity}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{persona.role}</p>
                          <p className="text-xs mt-1">{persona.expertise}</p>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
            
            <Separator />
            
            {/* Test Controls */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="consensus">Consensus View</Label>
                <Switch 
                  id="consensus"
                  checked={consensusView}
                  onCheckedChange={setConsensusView}
                />
              </div>
              
              <Button 
                className="w-full" 
                size="lg"
                onClick={startTesting}
                disabled={isTestRunning || selectedPersonas.length === 0}
              >
                {isTestRunning ? (
                  <>
                    <RotateCcw className="h-4 w-4 mr-2 animate-spin" />
                    Testing in Progress...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Start Testing
                  </>
                )}
              </Button>
              
              {selectedPersonas.length === 0 && (
                <p className="text-xs text-muted-foreground text-center">
                  Select at least one testing persona
                </p>
              )}
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Center - Testing Visualization */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Testing Scenario: {scenario.title}</h1>
            <div className="flex items-center gap-2">
              {isTestRunning && (
                <Badge variant="default" className="animate-pulse">
                  <Activity className="h-3 w-3 mr-1" />
                  Testing Step {currentStep + 1}/{scenario.steps.length}
                </Badge>
              )}
              {testResults.length > 0 && !isTestRunning && (
                <Button variant="outline" size="sm" onClick={() => setShowResultsDialog(true)}>
                  <FileText className="h-4 w-4 mr-1" />
                  View Report
                </Button>
              )}
            </div>
          </div>
          {isTestRunning && (
            <Progress value={testProgress} className="mt-3" />
          )}
        </div>

        <div className="flex-1 p-6 overflow-auto">
          <Tabs defaultValue="scenario" className="h-full">
            <TabsList>
              <TabsTrigger value="scenario">Scenario Steps</TabsTrigger>
              <TabsTrigger value="screenshot">Screenshot Analysis</TabsTrigger>
              <TabsTrigger value="findings">Live Findings</TabsTrigger>
              {testResults.length > 0 && (
                <TabsTrigger value="consensus">Consensus View</TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="scenario" className="mt-6">
              <div className="space-y-4">
                {scenario.steps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`${
                      isTestRunning && currentStep === idx ? 'border-primary shadow-lg' :
                      !isTestRunning || currentStep > idx ? 'border-green-500' : ''
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                            !isTestRunning || currentStep > idx ? 'bg-green-500' :
                            isTestRunning && currentStep === idx ? 'bg-primary' :
                            'bg-muted'
                          }`}>
                            {!isTestRunning || currentStep > idx ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              idx + 1
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium ${
                              isTestRunning && currentStep === idx ? 'text-primary' : ''
                            }`}>
                              Step {idx + 1}: {step}
                            </p>
                            {isTestRunning && currentStep === idx && (
                              <div className="mt-2 space-y-1">
                                {selectedPersonas.map(personaId => {
                                  const persona = testingPersonas.find(p => p.id === personaId)!;
                                  return (
                                    <div key={personaId} className="flex items-center gap-2 text-xs text-muted-foreground">
                                      <span>{persona.avatar}</span>
                                      <span>{persona.name} is analyzing...</span>
                                      <RotateCcw className="h-3 w-3 animate-spin" />
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="screenshot" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Screenshot Analysis</CardTitle>
                  <CardDescription>
                    Automated visual testing with Playwright
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {currentScreenshot ? (
                    <div className="space-y-4">
                      <div className="bg-muted rounded-lg p-8 flex items-center justify-center h-64">
                        <div className="text-center">
                          <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                          <p className="text-muted-foreground">
                            Screenshot: {currentScreenshot}
                          </p>
                        </div>
                      </div>
                      
                      {isTestRunning && (
                        <div className="space-y-2">
                          {selectedPersonas.map(personaId => {
                            const persona = testingPersonas.find(p => p.id === personaId)!;
                            return (
                              <Alert key={personaId}>
                                <Eye className="h-4 w-4" />
                                <AlertDescription>
                                  <span className="font-medium">{persona.name}:</span> Analyzing visual elements for {persona.expertise}
                                </AlertDescription>
                              </Alert>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Monitor className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                      <p className="text-muted-foreground">
                        Screenshots will appear here during testing
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="findings" className="mt-6">
              <div className="space-y-4">
                {testResults.length > 0 ? (
                  testResults.flatMap(result => 
                    result.findings.map(finding => {
                      const persona = testingPersonas.find(p => p.id === result.personaId)!;
                      return (
                        <Card key={finding.id}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="text-lg">{persona.avatar}</span>
                                <span className="font-medium text-sm">{persona.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge 
                                  variant={
                                    finding.severity === 'critical' ? 'destructive' :
                                    finding.severity === 'high' ? 'default' :
                                    finding.severity === 'medium' ? 'secondary' :
                                    'outline'
                                  }
                                >
                                  {finding.severity}
                                </Badge>
                                <Badge 
                                  variant={
                                    finding.type === 'issue' ? 'destructive' :
                                    finding.type === 'warning' ? 'secondary' :
                                    finding.type === 'success' ? 'default' :
                                    'outline'
                                  }
                                >
                                  {finding.type}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-sm mb-1">{finding.description}</p>
                            <p className="text-xs text-muted-foreground">
                              Impact: {finding.impact}
                            </p>
                            {finding.element && (
                              <p className="text-xs text-muted-foreground mt-1">
                                Element: <code className="bg-muted px-1 rounded">{finding.element}</code>
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })
                  )
                ) : (
                  <div className="text-center py-12">
                    <Bug className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      Findings will appear here as testing progresses
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="consensus" className="mt-6">
              {testResults.length > 0 && (
                <div className="space-y-6">
                  {/* Consensus Score */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Scale className="h-5 w-5" />
                        Consensus Score
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-center py-8">
                        <div className="text-center">
                          <div className={`text-6xl font-bold ${
                            getConsensusScore() >= 80 ? 'text-green-500' :
                            getConsensusScore() >= 60 ? 'text-yellow-500' :
                            'text-red-500'
                          }`}>
                            {getConsensusScore()}%
                          </div>
                          <p className="text-muted-foreground mt-2">
                            Average score from {testResults.length} judges
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Severity Distribution */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Issue Severity Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {Object.entries(getSeverityDistribution()).map(([severity, count]) => (
                          <div key={severity} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Badge 
                                variant={
                                  severity === 'critical' ? 'destructive' :
                                  severity === 'high' ? 'default' :
                                  severity === 'medium' ? 'secondary' :
                                  'outline'
                                }
                              >
                                {severity}
                              </Badge>
                              <span className="text-sm capitalize">{severity} Issues</span>
                            </div>
                            <span className="font-medium">{count}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Judge Agreement Matrix */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Judge Agreement Areas</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Alert>
                          <CheckCircle className="h-4 w-4" />
                          <AlertDescription>
                            <strong>High Agreement:</strong> File validation needs server-side implementation
                          </AlertDescription>
                        </Alert>
                        <Alert>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <strong>Mixed Views:</strong> UI complexity - some find it intuitive, others overwhelming
                          </AlertDescription>
                        </Alert>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Right Panel - Active Judges */}
      <div className="w-96 border-l flex flex-col">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Active Testing Judges</h3>
          <p className="text-sm text-muted-foreground">
            {selectedPersonas.length} judges selected
          </p>
        </div>
        
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-3">
            {selectedPersonas.map(personaId => {
              const persona = testingPersonas.find(p => p.id === personaId)!;
              const personaResults = testResults.find(r => r.personaId === personaId);
              
              return (
                <Card key={personaId}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{persona.avatar}</div>
                      <div className="flex-1">
                        <p className="font-medium">{persona.name}</p>
                        <p className="text-xs text-muted-foreground">{persona.role}</p>
                        <div className="mt-2">
                          <p className="text-xs font-medium mb-1">Testing Criteria:</p>
                          <div className="flex flex-wrap gap-1">
                            {persona.criteria.map((criterion, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {criterion}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  {personaResults && (
                    <CardContent className="pt-0 border-t">
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm">Score:</span>
                        <span className={`font-bold ${
                          personaResults.overallScore >= 80 ? 'text-green-500' :
                          personaResults.overallScore >= 60 ? 'text-yellow-500' :
                          'text-red-500'
                        }`}>
                          {personaResults.overallScore.toFixed(0)}%
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm">Issues Found:</span>
                        <span className="font-medium">
                          {personaResults.findings.filter(f => f.type === 'issue').length}
                        </span>
                      </div>
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        </ScrollArea>

        {/* Testing Stats */}
        {testResults.length > 0 && (
          <div className="p-4 border-t bg-muted/50">
            <h4 className="font-medium mb-3">Testing Summary</h4>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div>
                <p className="text-2xl font-bold">
                  {testResults.reduce((sum, r) => sum + r.findings.length, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Total Findings</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">
                  {getConsensusScore()}%
                </p>
                <p className="text-xs text-muted-foreground">Consensus Score</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Dialog */}
      <Dialog open={showResultsDialog} onOpenChange={setShowResultsDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Testing Report: {scenario.title}</DialogTitle>
            <DialogDescription>
              Comprehensive analysis from {selectedPersonas.length} testing personas
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Overall Results */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-3xl font-bold text-green-500">{getConsensusScore()}%</p>
                  <p className="text-sm text-muted-foreground">Consensus Score</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-3xl font-bold">
                    {testResults.reduce((sum, r) => sum + r.findings.filter(f => f.type === 'issue').length, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Issues Found</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-3xl font-bold">
                    {testResults.reduce((sum, r) => sum + r.recommendations.length, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Recommendations</p>
                </CardContent>
              </Card>
            </div>

            {/* Individual Judge Reports */}
            <Accordion type="single" collapsible>
              {testResults.map(result => {
                const persona = testingPersonas.find(p => p.id === result.personaId)!;
                return (
                  <AccordionItem key={result.personaId} value={result.personaId}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{persona.avatar}</span>
                        <span>{persona.name}</span>
                        <Badge variant={result.overallScore >= 80 ? 'default' : result.overallScore >= 60 ? 'secondary' : 'destructive'}>
                          {result.overallScore.toFixed(0)}%
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4">
                      {/* Findings */}
                      <div>
                        <h4 className="font-medium mb-2">Findings</h4>
                        <div className="space-y-2">
                          {result.findings.map(finding => (
                            <Alert key={finding.id} variant={finding.type === 'issue' ? 'destructive' : 'default'}>
                              <AlertDescription>
                                <div className="flex items-start justify-between">
                                  <span>{finding.description}</span>
                                  <Badge variant="outline" className="ml-2">
                                    {finding.severity}
                                  </Badge>
                                </div>
                              </AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      </div>
                      
                      {/* Recommendations */}
                      <div>
                        <h4 className="font-medium mb-2">Recommendations</h4>
                        <ul className="space-y-1">
                          {result.recommendations.map((rec, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5" />
                              <span className="text-sm">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>

            {/* Priority Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flag className="h-5 w-5 text-red-500" />
                  Priority Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="font-medium">1.</span>
                    <span>Implement server-side file validation (Critical - Security)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-medium">2.</span>
                    <span>Add keyboard navigation alternatives (High - Accessibility)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-medium">3.</span>
                    <span>Improve error messages with clear actions (Medium - UX)</span>
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              // Export report functionality
              toast({
                title: "Report Exported",
                description: "Testing report saved to test-results.json"
              });
            }}>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button onClick={() => setShowResultsDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}