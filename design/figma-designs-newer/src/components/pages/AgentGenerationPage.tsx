import { useState, useEffect } from 'react';
import { 
  Play, 
  Code, 
  TestTube, 
  Shield, 
  Zap, 
  CheckCircle, 
  Clock,
  Eye,
  Download,
  Send,
  Cpu,
  Database,
  MessageSquare
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Textarea } from '../ui/textarea';
import { ScrollArea } from '../ui/scroll-area';

interface GenerationPhase {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  progress: number;
  duration?: number;
  icon: typeof Code;
}

interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'info' | 'warning' | 'error' | 'success';
  phase: string;
  message: string;
}

interface AgentMetrics {
  tokensUsed: number;
  processingTime: number;
  qualityScore: number;
  testsPassed: number;
  testsTotal: number;
}

export function AgentGenerationPage() {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [phases, setPhases] = useState<GenerationPhase[]>([
    {
      id: '1',
      name: 'BDD Scenario Generation',
      description: 'Converting requirements to Gherkin scenarios',
      status: 'completed',
      progress: 100,
      duration: 12,
      icon: TestTube
    },
    {
      id: '2',
      name: 'Agent Architecture Design',
      description: 'Designing agent structure and interfaces',
      status: 'completed',
      progress: 100,
      duration: 8,
      icon: Code
    },
    {
      id: '3',
      name: 'Code Generation',
      description: 'Generating LangChain implementation',
      status: 'running',
      progress: 75,
      icon: Cpu
    },
    {
      id: '4',
      name: 'Security Analysis',
      description: 'Checking for vulnerabilities and best practices',
      status: 'pending',
      progress: 0,
      icon: Shield
    },
    {
      id: '5',
      name: 'Performance Optimization',
      description: 'Optimizing for speed and resource usage',
      status: 'pending',
      progress: 0,
      icon: Zap
    },
    {
      id: '6',
      name: 'Testing & Validation',
      description: 'Running automated tests and validation',
      status: 'pending',
      progress: 0,
      icon: TestTube
    }
  ]);

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: '1',
      timestamp: new Date(Date.now() - 120000),
      level: 'info',
      phase: 'BDD Generation',
      message: 'Starting BDD scenario generation from requirements...'
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 118000),
      level: 'success',
      phase: 'BDD Generation',
      message: 'Generated 12 BDD scenarios successfully'
    },
    {
      id: '3',
      timestamp: new Date(Date.now() - 60000),
      level: 'info',
      phase: 'Architecture',
      message: 'Designing agent architecture with LangChain framework'
    },
    {
      id: '4',
      timestamp: new Date(Date.now() - 58000),
      level: 'success',
      phase: 'Architecture',
      message: 'Agent contract and interfaces defined'
    },
    {
      id: '5',
      timestamp: new Date(Date.now() - 30000),
      level: 'info',
      phase: 'Code Generation',
      message: 'Generating Python implementation with LangChain'
    },
    {
      id: '6',
      timestamp: new Date(Date.now() - 15000),
      level: 'info',
      phase: 'Code Generation',
      message: 'Creating integration handlers for external APIs'
    },
    {
      id: '7',
      timestamp: new Date(Date.now() - 5000),
      level: 'warning',
      phase: 'Code Generation',
      message: 'Large context window detected, optimizing token usage'
    }
  ]);

  const [metrics, setMetrics] = useState<AgentMetrics>({
    tokensUsed: 24567,
    processingTime: 156,
    qualityScore: 87,
    testsPassed: 8,
    testsTotal: 12
  });

  const [generatedCode, setGeneratedCode] = useState(`from langchain.agents import Agent, Tool
from langchain.llms import OpenAI
from langchain.memory import ConversationBufferMemory
from langchain.tools import BaseTool
from typing import Dict, List, Any
import logging

class CustomerSupportAgent:
    """
    AI Agent for automated customer support ticket routing
    and prioritization based on business requirements.
    """
    
    def __init__(self, config: Dict[str, Any]):
        self.llm = OpenAI(temperature=0.1)
        self.memory = ConversationBufferMemory()
        self.tools = self._initialize_tools(config)
        self.agent = self._create_agent()
    
    def _initialize_tools(self, config: Dict[str, Any]) -> List[BaseTool]:
        """Initialize agent tools based on configuration."""
        tools = []
        
        # Ticket analysis tool
        ticket_analyzer = Tool(
            name="TicketAnalyzer",
            description="Analyze customer support tickets for category and priority",
            func=self._analyze_ticket
        )
        tools.append(ticket_analyzer)
        
        # CRM integration tool
        if config.get('crm_integration'):
            crm_tool = Tool(
                name="CRMIntegration", 
                description="Update CRM system with ticket information",
                func=self._update_crm
            )
            tools.append(crm_tool)
        
        return tools
    
    def _analyze_ticket(self, ticket_content: str) -> Dict[str, Any]:
        """Analyze ticket content and determine category/priority."""
        prompt = f"""
        Analyze this customer support ticket:
        {ticket_content}
        
        Return analysis in the following format:
        Category: [technical|billing|general]
        Priority: [high|medium|low]
        Urgency: [urgent|normal|low]
        Customer Tier: [premium|standard|basic]
        """
        
        response = self.llm(prompt)
        return self._parse_analysis(response)
    
    def process_ticket(self, ticket: Dict[str, Any]) -> Dict[str, Any]:
        """Main entry point for processing support tickets."""
        try:
            # Analyze the ticket
            analysis = self._analyze_ticket(ticket['content'])
            
            # Update ticket with analysis
            ticket.update(analysis)
            
            # Route to appropriate team
            routing = self._route_ticket(ticket)
            ticket.update(routing)
            
            # Log processing
            logging.info(f"Processed ticket {ticket['id']}: {analysis}")
            
            return ticket
            
        except Exception as e:
            logging.error(f"Error processing ticket {ticket['id']}: {str(e)}")
            return {"error": str(e)}
`);

  const [testInput, setTestInput] = useState(`{
  "id": "TICKET-12345",
  "content": "I'm having trouble accessing my premium account dashboard. The page keeps loading but never displays my data. This is urgent as I have a presentation tomorrow.",
  "customer_email": "john.doe@company.com",
  "created_at": "2024-01-15T10:30:00Z"
}`);

  const [testResult, setTestResult] = useState<any>(null);

  // Simulate progress
  useEffect(() => {
    const interval = setInterval(() => {
      setPhases(prev => {
        const updated = [...prev];
        const runningPhase = updated.find(p => p.status === 'running');
        
        if (runningPhase && runningPhase.progress < 100) {
          runningPhase.progress += 5;
          
          // Add log entries
          if (runningPhase.progress % 25 === 0) {
            const newLog: LogEntry = {
              id: Date.now().toString(),
              timestamp: new Date(),
              level: 'info',
              phase: runningPhase.name,
              message: `${runningPhase.name} progress: ${runningPhase.progress}%`
            };
            setLogs(prev => [...prev, newLog]);
          }
          
          if (runningPhase.progress >= 100) {
            runningPhase.status = 'completed';
            runningPhase.duration = 18;
            
            // Start next phase
            const nextPhaseIndex = updated.findIndex(p => p.id === runningPhase.id) + 1;
            if (nextPhaseIndex < updated.length) {
              updated[nextPhaseIndex].status = 'running';
            }
          }
        }
        
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleTestAgent = () => {
    try {
      const input = JSON.parse(testInput);
      const result = {
        original: input,
        analysis: {
          category: 'technical',
          priority: 'high',
          urgency: 'urgent',
          customer_tier: 'premium',
          confidence: 0.94
        },
        routing: {
          assigned_team: 'Technical Support - Senior',
          estimated_resolution: '2-4 hours',
          escalation_needed: false
        },
        processing_time: '1.2s'
      };
      setTestResult(result);
    } catch (error) {
      setTestResult({ error: 'Invalid JSON input' });
    }
  };

  const getPhaseStatusIcon = (phase: GenerationPhase) => {
    switch (phase.status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'running':
        return <div className="h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      case 'error':
        return <div className="h-4 w-4 bg-red-500 rounded-full" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getLogColor = (level: LogEntry['level']) => {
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

  const overallProgress = phases.reduce((acc, phase) => acc + phase.progress, 0) / phases.length;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">Customer Support Agent Generation</h1>
              <p className="text-muted-foreground">Creating AI agent from workflow specifications</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                GPT-4 Turbo
              </Badge>
              <Badge variant="outline" className="text-xs">
                LangChain v0.1
              </Badge>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Overall Progress</span>
              <span className="text-sm font-medium">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="w-full" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex">
        {/* Left Panel - Progress & Logs */}
        <div className="w-96 border-r border-border bg-card/30 backdrop-blur-sm flex flex-col">
          {/* Generation Phases */}
          <Card className="border-0 bg-transparent">
            <CardHeader>
              <CardTitle className="text-lg">Generation Phases</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {phases.map((phase) => {
                const Icon = phase.icon;
                return (
                  <div
                    key={phase.id}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card/50 backdrop-blur-sm"
                  >
                    <div className="shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium truncate">{phase.name}</p>
                        {getPhaseStatusIcon(phase)}
                      </div>
                      <p className="text-xs text-muted-foreground">{phase.description}</p>
                      {phase.status === 'running' && (
                        <Progress value={phase.progress} className="mt-2" />
                      )}
                      {phase.duration && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Completed in {phase.duration}s
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Separator />

          {/* Live Logs */}
          <div className="flex-1 flex flex-col">
            <div className="p-4">
              <h3 className="font-medium mb-2">Generation Logs</h3>
            </div>
            <ScrollArea className="flex-1 px-4 pb-4">
              <div className="space-y-2">
                {logs.map((log) => (
                  <div key={log.id} className="text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">
                        {log.timestamp.toLocaleTimeString()}
                      </span>
                      <Badge variant="outline" className="text-xs h-4">
                        {log.phase}
                      </Badge>
                    </div>
                    <p className={`mt-1 ${getLogColor(log.level)}`}>{log.message}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Main Content - Code Preview & Testing */}
        <div className="flex-1 flex flex-col">
          {/* Metrics Bar */}
          <div className="p-4 border-b border-border bg-card/50 backdrop-blur-sm">
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-semibold text-blue-600">{metrics.tokensUsed.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Tokens Used</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-green-600">{metrics.processingTime}s</div>
                <div className="text-xs text-muted-foreground">Processing Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-purple-600">{metrics.qualityScore}%</div>
                <div className="text-xs text-muted-foreground">Quality Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-orange-600">
                  {metrics.testsPassed}/{metrics.testsTotal}
                </div>
                <div className="text-xs text-muted-foreground">Tests Passed</div>
              </div>
            </div>
          </div>

          {/* Code Preview & Testing */}
          <div className="flex-1 flex">
            {/* Code Preview */}
            <div className="flex-1 flex flex-col">
              <div className="p-4 border-b border-border bg-card/30 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Generated Agent Code</h3>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
              
              <ScrollArea className="flex-1">
                <pre className="p-4 text-xs font-mono bg-muted/50 text-foreground whitespace-pre-wrap">
                  {generatedCode}
                </pre>
              </ScrollArea>
            </div>

            {/* Testing Panel */}
            <div className="w-96 border-l border-border bg-card/30 backdrop-blur-sm flex flex-col">
              <div className="p-4 border-b border-border">
                <h3 className="font-medium">Agent Testing</h3>
                <p className="text-sm text-muted-foreground">Test your agent with sample data</p>
              </div>
              
              <div className="flex-1 p-4 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Test Input (JSON)</label>
                  <Textarea
                    value={testInput}
                    onChange={(e) => setTestInput(e.target.value)}
                    className="font-mono text-xs"
                    rows={8}
                  />
                </div>
                
                <Button onClick={handleTestAgent} className="w-full">
                  <Play className="h-4 w-4 mr-2" />
                  Test Agent
                </Button>
                
                {testResult && (
                  <div>
                    <label className="text-sm font-medium mb-2 block">Test Result</label>
                    <pre className="p-3 text-xs font-mono bg-muted/50 rounded-lg border overflow-auto max-h-64">
                      {JSON.stringify(testResult, null, 2)}
                    </pre>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-border">
                <Button className="w-full" disabled={overallProgress < 100}>
                  <Send className="h-4 w-4 mr-2" />
                  Submit for Review
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}