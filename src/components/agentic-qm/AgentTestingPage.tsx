import { useState, useEffect } from 'react';
import { useGuidelines } from '../../contexts/GuidelinesContext';
import { 
  Play, 
  Pause, 
  Square, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TestTube,
  FileText,
  Zap,
  AlertTriangle,
  Download,
  Upload,
  RotateCcw,
  Settings
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface TestScenario {
  id: string;
  title: string;
  description: string;
  type: 'bdd' | 'performance' | 'security' | 'custom';
  status: 'pending' | 'running' | 'passed' | 'failed' | 'skipped';
  duration?: number;
  gherkinScript?: string;
  expectedResult?: string;
  actualResult?: string;
  errorMessage?: string;
}

interface TestSuite {
  id: string;
  name: string;
  description: string;
  scenarios: TestScenario[];
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  duration: number;
}

interface TestExecution {
  isRunning: boolean;
  currentScenario?: string;
  progress: number;
  startTime?: Date;
  logs: Array<{
    id: string;
    timestamp: Date;
    level: 'info' | 'success' | 'warning' | 'error';
    message: string;
    scenario?: string;
  }>;
}

export function AgentTestingPage() {
  const { guidelinesData, selectedAgents, workflowDesign, setCurrentStep } = useGuidelines();
  const [selectedSuite, setSelectedSuite] = useState<string>('bdd');
  const [execution, setExecution] = useState<TestExecution>({
    isRunning: false,
    progress: 0,
    logs: []
  });
  
  // Generate test scenarios from guidelines
  const generateGuidelineTests = (): TestScenario[] => {
    if (!guidelinesData) return [];
    
    const scenarios: TestScenario[] = [];
    
    // Generate tests for each quality requirement
    guidelinesData.qualityRequirements.forEach((req, index) => {
      scenarios.push({
        id: `quality-${req.id}`,
        title: `Quality Test: ${req.type}`,
        description: `Validate ${req.requirement}`,
        type: 'custom',
        status: 'pending',
        gherkinScript: `Given the agent is configured for ${req.type} requirements
When I test the agent with sample data
Then it should meet ${req.value} ${req.type} target
And maintain ${req.priority} priority level`,
        expectedResult: `${req.type}: ${req.value}, Priority: ${req.priority}`
      });
    });
    
    // Generate tests for each agent requirement
    guidelinesData.agentRequirements.forEach(req => {
      scenarios.push({
        id: `agent-${req.id}`,
        title: `Agent Test: ${req.purpose}`,
        description: `Test agent for ${req.dataType} processing`,
        type: 'bdd',
        status: 'pending',
        gherkinScript: `Given I have ${req.dataType} data for processing
When I process it through the ${req.purpose} agent
Then it should achieve ${req.accuracy} accuracy
And complete processing within acceptable time`,
        expectedResult: `Accuracy: ${req.accuracy}, Data Type: ${req.dataType}`
      });
    });
    
    return scenarios;
  };

  // Add guidelines-based test suite if available
  const guidelineScenarios = generateGuidelineTests();
  
  const testSuites: TestSuite[] = [
    ...(guidelineScenarios.length > 0 ? [{
      id: 'guidelines',
      name: 'Guidelines Validation',
      description: `Tests generated from ${guidelinesData?.documentName || 'guidelines'}`,
      scenarios: guidelineScenarios,
      totalTests: guidelineScenarios.length,
      passedTests: 0,
      failedTests: 0,
      skippedTests: 0,
      duration: 0
    }] : []),
    {
      id: 'bdd',
      name: 'BDD Scenarios',
      description: 'Behavior-driven development scenarios from requirements',
      scenarios: [
        {
          id: 'bdd-1',
          title: 'Ticket Analysis and Categorization',
          description: 'Test automatic ticket categorization functionality',
          type: 'bdd',
          status: 'passed',
          duration: 2.3,
          gherkinScript: `Given I have a customer support ticket with content "My premium account login is not working"
When I process the ticket through the agent
Then the ticket should be categorized as "technical"
And the priority should be set to "high"
And the customer tier should be identified as "premium"`,
          expectedResult: 'Category: technical, Priority: high, Customer Tier: premium',
          actualResult: 'Category: technical, Priority: high, Customer Tier: premium'
        },
        {
          id: 'bdd-2',
          title: 'CRM Integration Update',
          description: 'Test CRM system integration and data synchronization',
          type: 'bdd',
          status: 'failed',
          duration: 1.8,
          gherkinScript: `Given I have processed a ticket with ID "TICKET-12345"
When the agent updates the CRM system
Then the ticket information should be synchronized to Salesforce
And the customer record should be updated with the latest interaction`,
          expectedResult: 'CRM record updated successfully',
          actualResult: 'API authentication failed',
          errorMessage: 'Salesforce API returned 401 Unauthorized'
        },
        {
          id: 'bdd-3',
          title: 'Multi-language Support Detection',
          description: 'Test detection and handling of multi-language tickets',
          type: 'bdd',
          status: 'running',
          gherkinScript: `Given I have a ticket written in Spanish: "No puedo acceder a mi cuenta"
When I process the ticket through the agent
Then the language should be detected as "Spanish"
And the response should be generated in Spanish
And the ticket should be routed to Spanish-speaking support team`
        },
        {
          id: 'bdd-4',
          title: 'Escalation Rules Application',
          description: 'Test automatic escalation based on business rules',
          type: 'bdd',
          status: 'pending',
          gherkinScript: `Given I have a high-priority ticket from a premium customer
And the ticket contains keywords indicating legal issues
When I process the ticket through the agent
Then the ticket should be immediately escalated to management
And a notification should be sent to the legal team`
        }
      ],
      totalTests: 4,
      passedTests: 1,
      failedTests: 1,
      skippedTests: 0,
      duration: 4.1
    },
    {
      id: 'performance',
      name: 'Performance Tests',
      description: 'Load testing and performance validation',
      scenarios: [
        {
          id: 'perf-1',
          title: 'Response Time Under Load',
          description: 'Test response times with 50 concurrent requests',
          type: 'performance',
          status: 'passed',
          duration: 15.2,
          expectedResult: 'Response time < 2 seconds',
          actualResult: 'Average response time: 1.4 seconds'
        },
        {
          id: 'perf-2',
          title: 'Memory Usage Optimization',
          description: 'Monitor memory consumption during extended operation',
          type: 'performance',
          status: 'failed',
          duration: 30.5,
          expectedResult: 'Memory usage < 200MB',
          actualResult: 'Peak memory usage: 287MB',
          errorMessage: 'Memory threshold exceeded during batch processing'
        }
      ],
      totalTests: 2,
      passedTests: 1,
      failedTests: 1,
      skippedTests: 0,
      duration: 45.7
    },
    {
      id: 'security',
      name: 'Security Tests',
      description: 'Security validation and vulnerability testing',
      scenarios: [
        {
          id: 'sec-1',
          title: 'Input Sanitization',
          description: 'Test protection against malicious input',
          type: 'security',
          status: 'passed',
          duration: 3.1,
          expectedResult: 'Malicious input blocked',
          actualResult: 'SQL injection attempt detected and blocked'
        },
        {
          id: 'sec-2',
          title: 'API Key Protection',
          description: 'Verify API keys are not exposed in logs or responses',
          type: 'security',
          status: 'passed',
          duration: 1.9,
          expectedResult: 'No API keys exposed',
          actualResult: 'All API keys properly masked in outputs'
        }
      ],
      totalTests: 2,
      passedTests: 2,
      failedTests: 0,
      skippedTests: 0,
      duration: 5.0
    }
  ];

  const currentSuite = testSuites.find(suite => suite.id === selectedSuite) || testSuites[0];

  const getStatusIcon = (status: TestScenario['status']) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'running':
        return <div className="h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      case 'skipped':
        return <Clock className="h-4 w-4 text-gray-500" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: TestScenario['status']) => {
    switch (status) {
      case 'passed':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'failed':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      case 'running':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300';
      case 'skipped':
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
      default:
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
    }
  };

  const getTypeIcon = (type: TestScenario['type']) => {
    switch (type) {
      case 'bdd':
        return <FileText className="h-4 w-4" />;
      case 'performance':
        return <Zap className="h-4 w-4" />;
      case 'security':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <TestTube className="h-4 w-4" />;
    }
  };

  const handleRunTests = () => {
    setExecution({
      isRunning: true,
      progress: 0,
      startTime: new Date(),
      logs: [{
        id: Date.now().toString(),
        timestamp: new Date(),
        level: 'info',
        message: `Starting test execution for ${currentSuite.name}`
      }]
    });

    // Simulate test execution
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setExecution(prev => ({
        ...prev,
        progress,
        logs: [...prev.logs, {
          id: Date.now().toString(),
          timestamp: new Date(),
          level: 'info',
          message: `Test progress: ${progress}%`
        }]
      }));

      if (progress >= 100) {
        clearInterval(interval);
        setExecution(prev => ({
          ...prev,
          isRunning: false,
          logs: [...prev.logs, {
            id: Date.now().toString(),
            timestamp: new Date(),
            level: 'success',
            message: 'Test execution completed'
          }]
        }));
      }
    }, 500);
  };

  const handleStopTests = () => {
    setExecution(prev => ({
      ...prev,
      isRunning: false,
      logs: [...prev.logs, {
        id: Date.now().toString(),
        timestamp: new Date(),
        level: 'warning',
        message: 'Test execution stopped by user'
      }]
    }));
  };

  const getLogColor = (level: string) => {
    switch (level) {
      case 'error':
        return 'text-red-500';
      case 'warning':
        return 'text-yellow-500';
      case 'success':
        return 'text-green-500';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Guidelines Banner */}
      {guidelinesData && (
        <div className="p-4 bg-green-50 dark:bg-green-950/50 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-green-900 dark:text-green-100">
                Testing based on {guidelinesData.documentName || 'guidelines'}
              </p>
              <p className="text-sm text-green-700 dark:text-green-300">
                {guidelineScenarios.length} automated tests generated from requirements • {selectedAgents.length} agents selected
              </p>
            </div>
            <Button 
              onClick={() => setCurrentStep('deploy')}
              className="bg-green-600 hover:bg-green-700"
            >
              Deploy to Production →
            </Button>
          </div>
        </div>
      )}
      
      <div className="flex-1 flex">
        {/* Test Suites Sidebar */}
        <div className="w-80 border-r border-border bg-card/30 backdrop-blur-sm flex flex-col">
          {/* Controls */}
        <div className="p-4 border-b border-border">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Test Suites</h2>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex gap-2">
              {!execution.isRunning ? (
                <Button onClick={handleRunTests} size="sm" className="flex-1">
                  <Play className="h-4 w-4 mr-2" />
                  Run Tests
                </Button>
              ) : (
                <Button onClick={handleStopTests} variant="destructive" size="sm" className="flex-1">
                  <Square className="h-4 w-4 mr-2" />
                  Stop
                </Button>
              )}
              <Button variant="outline" size="sm">
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>

            {execution.isRunning && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{execution.progress}%</span>
                </div>
                <Progress value={execution.progress} />
              </div>
            )}
          </div>
        </div>

        {/* Test Suites List */}
        <div className="flex-1 overflow-auto">
          {testSuites.map((suite) => (
            <button
              key={suite.id}
              onClick={() => setSelectedSuite(suite.id)}
              className={`w-full text-left p-4 border-b border-border hover:bg-card/50 transition-colors ${
                selectedSuite === suite.id ? 'bg-primary/10 border-l-4 border-l-primary' : ''
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{suite.name}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {suite.totalTests}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {suite.description}
                </p>
                
                <div className="flex gap-3 text-xs">
                  <span className="text-green-600">
                    ✓ {suite.passedTests}
                  </span>
                  <span className="text-red-600">
                    ✗ {suite.failedTests}
                  </span>
                  <span className="text-gray-500">
                    ⊘ {suite.skippedTests}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Import/Export */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Suite Header */}
        <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold">{currentSuite.name}</h1>
                <p className="text-muted-foreground">{currentSuite.description}</p>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="text-center">
                  <div className="text-lg font-semibold text-green-600">{currentSuite.passedTests}</div>
                  <div className="text-xs text-muted-foreground">Passed</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-red-600">{currentSuite.failedTests}</div>
                  <div className="text-xs text-muted-foreground">Failed</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-600">{currentSuite.skippedTests}</div>
                  <div className="text-xs text-muted-foreground">Skipped</div>
                </div>
              </div>
            </div>

            {currentSuite.duration > 0 && (
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Last run: {currentSuite.duration}s</span>
                <span>•</span>
                <span>Success rate: {Math.round((currentSuite.passedTests / currentSuite.totalTests) * 100)}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Test Content */}
        <div className="flex-1 flex">
          {/* Test Scenarios */}
          <div className="flex-1 overflow-auto">
            <div className="p-6 space-y-4">
              {currentSuite.scenarios.map((scenario) => (
                <Card key={scenario.id} className="border-l-4 border-l-primary/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          {getTypeIcon(scenario.type)}
                          <h3 className="font-medium">{scenario.title}</h3>
                          <Badge className={`text-xs ${getStatusColor(scenario.status)}`}>
                            {scenario.status}
                          </Badge>
                          {scenario.duration && (
                            <Badge variant="outline" className="text-xs">
                              {scenario.duration}s
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{scenario.description}</p>
                      </div>
                      {getStatusIcon(scenario.status)}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {scenario.gherkinScript && (
                      <div>
                        <label className="text-sm font-medium mb-2 block">Scenario Script</label>
                        <pre className="text-xs font-mono bg-muted/50 p-3 rounded border overflow-auto">
                          {scenario.gherkinScript}
                        </pre>
                      </div>
                    )}

                    {(scenario.expectedResult || scenario.actualResult) && (
                      <div className="grid grid-cols-2 gap-4">
                        {scenario.expectedResult && (
                          <div>
                            <label className="text-sm font-medium mb-2 block">Expected Result</label>
                            <div className="text-sm p-3 bg-green-50 dark:bg-green-950/20 rounded border">
                              {scenario.expectedResult}
                            </div>
                          </div>
                        )}
                        
                        {scenario.actualResult && (
                          <div>
                            <label className="text-sm font-medium mb-2 block">Actual Result</label>
                            <div className={`text-sm p-3 rounded border ${
                              scenario.status === 'failed' 
                                ? 'bg-red-50 dark:bg-red-950/20' 
                                : 'bg-green-50 dark:bg-green-950/20'
                            }`}>
                              {scenario.actualResult}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {scenario.errorMessage && (
                      <div>
                        <label className="text-sm font-medium mb-2 block text-red-600">Error Details</label>
                        <div className="text-sm p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded">
                          {scenario.errorMessage}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Execution Logs */}
          <div className="w-96 border-l border-border bg-card/30 backdrop-blur-sm">
            <Card className="h-full border-0 bg-transparent">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TestTube className="h-5 w-5" />
                  Execution Logs
                </CardTitle>
              </CardHeader>
              
              <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="space-y-2">
                    {execution.logs.length > 0 ? (
                      execution.logs.map((log) => (
                        <div key={log.id} className="text-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-muted-foreground">
                              {log.timestamp.toLocaleTimeString()}
                            </span>
                            {log.scenario && (
                              <Badge variant="outline" className="text-xs h-4">
                                {log.scenario}
                              </Badge>
                            )}
                          </div>
                          <p className={getLogColor(log.level)}>{log.message}</p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <TestTube className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm text-muted-foreground">
                          Execution logs will appear here
                        </p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}