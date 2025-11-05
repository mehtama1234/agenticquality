import { useState } from 'react';
import { 
  Shield, 
  Code, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Star,
  MessageCircle,
  ChevronRight,
  Filter,
  Search,
  Play,
  Pause,
  XCircle,
  ArrowUpCircle,
  User,
  GitBranch,
  Zap
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Progress } from '../ui/progress';

interface ReviewItem {
  id: string;
  agentName: string;
  submitter: string;
  submittedAt: Date;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_review' | 'approved' | 'rejected' | 'changes_requested';
  assignedTo?: string;
  description: string;
  tags: string[];
  scores: {
    security: number;
    performance: number;
    quality: number;
  };
}

interface SecurityIssue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  description: string;
  file: string;
  line: number;
  suggestion: string;
}

interface PerformanceMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  baseline?: number;
}

export function TechnicalReviewPage() {
  const [selectedItem, setSelectedItem] = useState<ReviewItem | null>(null);
  const [activeTab, setActiveTab] = useState<'code' | 'security' | 'performance' | 'feedback'>('code');
  const [feedback, setFeedback] = useState('');

  const reviewQueue: ReviewItem[] = [
    {
      id: '1',
      agentName: 'Customer Support Automation',
      submitter: 'Sarah Chen',
      submittedAt: new Date(Date.now() - 3600000),
      priority: 'high',
      status: 'in_review',
      assignedTo: 'Alex Johnson',
      description: 'AI agent for automated ticket routing and prioritization with CRM integration',
      tags: ['langchain', 'gpt-4', 'salesforce'],
      scores: {
        security: 85,
        performance: 78,
        quality: 92
      }
    },
    {
      id: '2', 
      agentName: 'Document Processing Pipeline',
      submitter: 'Mike Torres',
      submittedAt: new Date(Date.now() - 7200000),
      priority: 'medium',
      status: 'pending',
      description: 'OCR and document classification system for legal documents',
      tags: ['opencv', 'transformers', 'pdf'],
      scores: {
        security: 72,
        performance: 65,
        quality: 88
      }
    },
    {
      id: '3',
      agentName: 'Sales Lead Qualifier',
      submitter: 'Jennifer Wu',
      submittedAt: new Date(Date.now() - 10800000),
      priority: 'low',
      status: 'changes_requested',
      assignedTo: 'David Park',
      description: 'Lead scoring and qualification based on interaction patterns',
      tags: ['sklearn', 'pandas', 'crm'],
      scores: {
        security: 94,
        performance: 82,
        quality: 76
      }
    }
  ];

  const securityIssues: SecurityIssue[] = [
    {
      id: '1',
      severity: 'high',
      category: 'Input Validation',
      description: 'User input not properly sanitized before API calls',
      file: 'agent_core.py',
      line: 127,
      suggestion: 'Implement input validation using pydantic models'
    },
    {
      id: '2',
      severity: 'medium',
      category: 'API Security',
      description: 'API keys hardcoded in configuration',
      file: 'config.py',
      line: 15,
      suggestion: 'Use environment variables or secure vault for API keys'
    },
    {
      id: '3',
      severity: 'low',
      category: 'Logging',
      description: 'Sensitive data may be logged in debug mode',
      file: 'utils.py',
      line: 89,
      suggestion: 'Add data sanitization to logging functions'
    }
  ];

  const performanceMetrics: PerformanceMetric[] = [
    {
      name: 'Response Time',
      value: 1.2,
      unit: 's',
      status: 'good',
      baseline: 2.0
    },
    {
      name: 'Memory Usage',
      value: 256,
      unit: 'MB',
      status: 'warning',
      baseline: 200
    },
    {
      name: 'Token Consumption',
      value: 1247,
      unit: 'tokens/req',
      status: 'critical',
      baseline: 800
    },
    {
      name: 'Throughput',
      value: 45,
      unit: 'req/min',
      status: 'good',
      baseline: 30
    }
  ];

  const mockCode = `from langchain.agents import Agent, Tool
from langchain.llms import OpenAI  
from langchain.memory import ConversationBufferMemory
from langchain.tools import BaseTool
from typing import Dict, List, Any
import logging
import os

class CustomerSupportAgent:
    """
    AI Agent for automated customer support ticket routing
    and prioritization based on business requirements.
    
    Security Review Notes:
    - Line 15: API key should be environment variable ⚠️
    - Line 45: Input validation needed 🔴  
    - Line 78: Sensitive data logging risk ⚠️
    """
    
    def __init__(self, config: Dict[str, Any]):
        # TODO: Move to environment variable
        self.api_key = "sk-abc123..."  # Line 15 - Security Issue
        
        self.llm = OpenAI(
            temperature=0.1,
            api_key=self.api_key
        )
        self.memory = ConversationBufferMemory()
        self.tools = self._initialize_tools(config)
        self.agent = self._create_agent()
        
        # Performance optimization needed
        self.max_tokens = 4000  # Consider reducing for cost efficiency
    
    def _analyze_ticket(self, ticket_content: str) -> Dict[str, Any]:
        """Analyze ticket content and determine category/priority."""
        
        # Line 45 - Input validation needed
        if not ticket_content:
            raise ValueError("Ticket content cannot be empty")
            
        # This could be optimized with caching
        prompt = f'''
        Analyze this customer support ticket:
        {ticket_content}
        
        Return analysis in the following format:
        Category: [technical|billing|general] 
        Priority: [high|medium|low]
        Urgency: [urgent|normal|low]
        Customer Tier: [premium|standard|basic]
        '''
        
        response = self.llm(prompt, max_tokens=self.max_tokens)
        
        # Line 78 - Potential sensitive data logging
        logging.debug(f"Raw LLM response: {response}")
        
        return self._parse_analysis(response)
    
    def process_ticket(self, ticket: Dict[str, Any]) -> Dict[str, Any]:
        """Main entry point for processing support tickets."""
        try:
            # Validate required fields
            required_fields = ['id', 'content', 'customer_email']
            for field in required_fields:
                if field not in ticket:
                    raise ValueError(f"Required field '{field}' missing")
            
            # Analyze the ticket  
            analysis = self._analyze_ticket(ticket['content'])
            
            # Update ticket with analysis
            ticket.update(analysis)
            
            # Route to appropriate team
            routing = self._route_ticket(ticket)
            ticket.update(routing)
            
            # Audit logging (secure)
            logging.info(f"Processed ticket {ticket['id']}: Category={analysis.get('category')}")
            
            return ticket
            
        except Exception as e:
            logging.error(f"Error processing ticket {ticket.get('id', 'unknown')}: {str(e)}")
            return {"error": str(e), "ticket_id": ticket.get('id')}

# Performance benchmarking results:
# - Average response time: 1.2s (target: <2s) ✅
# - Memory usage: 256MB (target: <200MB) ⚠️  
# - Token consumption: 1247 tokens/req (target: <800) 🔴
# - Throughput: 45 req/min (target: >30) ✅`;

  const currentItem = selectedItem || reviewQueue[0];

  const getStatusColor = (status: ReviewItem['status']) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'rejected':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      case 'changes_requested':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'in_review':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority: ReviewItem['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      default:
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
    }
  };

  const getSeverityColor = (severity: SecurityIssue['severity']) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 bg-red-50 dark:bg-red-950/50';
      case 'high':
        return 'text-red-500 bg-red-50 dark:bg-red-950/30';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/50';
      default:
        return 'text-blue-600 bg-blue-50 dark:bg-blue-950/50';
    }
  };

  const getMetricColor = (status: PerformanceMetric['status']) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      default:
        return 'text-red-600';
    }
  };

  return (
    <div className="h-full flex">
      {/* Review Queue */}
      <div className="w-96 border-r border-border bg-card/30 backdrop-blur-sm flex flex-col">
        {/* Queue Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Review Queue</h2>
            <Badge variant="secondary" className="bg-red-500/10 text-red-700 dark:text-red-300">
              3 pending
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search agents..." className="pl-10" />
            </div>
            <Button variant="outline" size="sm" className="w-full">
              <Filter className="h-4 w-4 mr-2" />
              Filter & Sort
            </Button>
          </div>
        </div>

        {/* Queue Items */}
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-2">
            {reviewQueue.map((item) => (
              <Card
                key={item.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  currentItem.id === item.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedItem(item)}
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-sm line-clamp-2">{item.agentName}</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          by {item.submitter}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getStatusColor(item.status)}`}
                      >
                        {item.status.replace('_', ' ')}
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getPriorityColor(item.priority)}`}
                      >
                        {item.priority}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className={`font-semibold ${getMetricColor(
                          item.scores.security >= 80 ? 'good' : 
                          item.scores.security >= 60 ? 'warning' : 'critical'
                        )}`}>
                          {item.scores.security}%
                        </div>
                        <div className="text-muted-foreground">Security</div>
                      </div>
                      <div className="text-center">
                        <div className={`font-semibold ${getMetricColor(
                          item.scores.performance >= 80 ? 'good' : 
                          item.scores.performance >= 60 ? 'warning' : 'critical'
                        )}`}>
                          {item.scores.performance}%
                        </div>
                        <div className="text-muted-foreground">Performance</div>
                      </div>
                      <div className="text-center">
                        <div className={`font-semibold ${getMetricColor(
                          item.scores.quality >= 80 ? 'good' : 
                          item.scores.quality >= 60 ? 'warning' : 'critical'
                        )}`}>
                          {item.scores.quality}%
                        </div>
                        <div className="text-muted-foreground">Quality</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{item.submittedAt.toLocaleTimeString()}</span>
                      {item.assignedTo && (
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {item.assignedTo}
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Review Area */}
      <div className="flex-1 flex flex-col">
        {/* Review Header */}
        <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-semibold">{currentItem.agentName}</h1>
                <Badge className={getStatusColor(currentItem.status)}>
                  {currentItem.status.replace('_', ' ')}
                </Badge>
                <Badge variant="outline" className={getPriorityColor(currentItem.priority)}>
                  {currentItem.priority} priority
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground">{currentItem.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Submitted by {currentItem.submitter}</span>
                <span>•</span>
                <span>{currentItem.submittedAt.toLocaleString()}</span>
                {currentItem.assignedTo && (
                  <>
                    <span>•</span>
                    <span>Assigned to {currentItem.assignedTo}</span>
                  </>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <GitBranch className="h-4 w-4 mr-2" />
                Compare Versions
              </Button>
              <Button variant="destructive" size="sm">
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </Button>
              <Button variant="outline" size="sm">
                <ArrowUpCircle className="h-4 w-4 mr-2" />
                Request Changes
              </Button>
              <Button size="sm">
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve
              </Button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-border bg-card/30 backdrop-blur-sm">
          <div className="flex">
            {(['code', 'security', 'performance', 'feedback'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'code' && <Code className="h-4 w-4 mr-2 inline" />}
                {tab === 'security' && <Shield className="h-4 w-4 mr-2 inline" />}
                {tab === 'performance' && <Zap className="h-4 w-4 mr-2 inline" />}
                {tab === 'feedback' && <MessageCircle className="h-4 w-4 mr-2 inline" />}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'code' && (
            <ScrollArea className="h-full">
              <pre className="p-6 text-xs font-mono bg-muted/50 text-foreground whitespace-pre-wrap">
                {mockCode}
              </pre>
            </ScrollArea>
          )}

          {activeTab === 'security' && (
            <div className="h-full p-6 space-y-6">
              <div className="grid grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Security Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">{currentItem.scores.security}%</div>
                    <Progress value={currentItem.scores.security} className="mt-2" />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Critical Issues</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">0</div>
                    <p className="text-xs text-muted-foreground mt-1">Must fix before approval</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Total Issues</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{securityIssues.length}</div>
                    <p className="text-xs text-muted-foreground mt-1">Across all severity levels</p>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="font-medium mb-4">Security Issues</h3>
                <div className="space-y-3">
                  {securityIssues.map((issue) => (
                    <Card key={issue.id} className={`border ${getSeverityColor(issue.severity)}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge 
                                variant="secondary" 
                                className={`text-xs ${getSeverityColor(issue.severity)}`}
                              >
                                {issue.severity}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {issue.category}
                              </Badge>
                            </div>
                            <p className="font-medium text-sm">{issue.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {issue.file}:{issue.line}
                            </p>
                            <p className="text-xs text-blue-600 mt-2">
                              💡 {issue.suggestion}
                            </p>
                          </div>
                          <AlertTriangle className={`h-4 w-4 mt-1 ${
                            issue.severity === 'critical' ? 'text-red-600' :
                            issue.severity === 'high' ? 'text-red-500' :
                            issue.severity === 'medium' ? 'text-yellow-600' : 'text-blue-600'
                          }`} />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="h-full p-6 space-y-6">
              <div className="grid grid-cols-4 gap-4">
                {performanceMetrics.map((metric) => (
                  <Card key={metric.name}>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <p className="text-xs text-muted-foreground">{metric.name}</p>
                        <div className={`text-lg font-semibold ${getMetricColor(metric.status)}`}>
                          {metric.value} {metric.unit}
                        </div>
                        {metric.baseline && (
                          <div className="text-xs text-muted-foreground">
                            Baseline: {metric.baseline} {metric.unit}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Performance Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Strengths</h4>
                      <ul className="text-sm space-y-1 text-green-600">
                        <li>✅ Response time within acceptable range</li>
                        <li>✅ High throughput capability</li>
                        <li>✅ Efficient error handling</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Areas for Improvement</h4>
                      <ul className="text-sm space-y-1 text-orange-600">
                        <li>⚠️ Memory usage above baseline</li>
                        <li>🔴 Token consumption too high</li>
                        <li>⚠️ Could benefit from response caching</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="h-full p-6 space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <Star className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                    <p className="text-sm font-medium">Security</p>
                    <div className="flex gap-1 justify-center mt-2">
                      {[1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= 4 ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <Star className="h-4 w-4 text-gray-300" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <Zap className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                    <p className="text-sm font-medium">Performance</p>
                    <div className="flex gap-1 justify-center mt-2">
                      {[1, 2, 3].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-blue-500 text-blue-500"
                        />
                      ))}
                      {[4, 5].map((star) => (
                        <Star key={star} className="h-4 w-4 text-gray-300" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <Code className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <p className="text-sm font-medium">Code Quality</p>
                    <div className="flex gap-1 justify-center mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= 5 ? 'fill-green-500 text-green-500' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Review Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Provide detailed feedback on the agent implementation, security concerns, performance optimizations, or code quality improvements..."
                    rows={8}
                  />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Markdown supported</span>
                      <span>•</span>
                      <span>Auto-save enabled</span>
                    </div>
                    <Button>
                      Submit Feedback
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}