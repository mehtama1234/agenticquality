import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Play, Pause, CheckCircle, XCircle, Clock, Activity, BarChart3 } from 'lucide-react';
import { apiService } from '../services/api';

interface Workflow {
  id: string;
  name: string;
  domain: string;
  isRealProject?: boolean;
  projectMetrics?: {
    timeReduction: string;
    costSavings: string;
    accuracyTarget: string;
    throughputIncrease: string;
  };
  steps: Array<{
    name: string;
    type: string;
    duration?: number; // minutes
    automationLevel?: number; // percentage
    agents?: Array<{
      name: string;
      type: 'ai' | 'human';
      status: 'active' | 'idle' | 'processing';
    }>;
    inputs: string[];
    outputs: string[];
    currentTask?: string;
    queueSize?: number;
  }>;
}

interface ExecutionResult {
  workflowId: string;
  workflowName: string;
  success: boolean;
  results: Array<{
    step: string;
    status: string;
    confidence: number;
    processingTime: number;
  }>;
  totalTime: number;
  averageConfidence: number;
  timestamp: string;
}

export function WorkflowExecution() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [executing, setExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [executionHistory, setExecutionHistory] = useState<ExecutionResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add real E-commerce Company workflow first
    const ecommerceWorkflow: Workflow = {
      id: 'ecommerce-3p-real',
      name: 'E-commerce Company 3P Consistency (Real Project)',
      domain: 'ecommerce',
      isRealProject: true,
      projectMetrics: {
        timeReduction: '73% (45 min → 15 min)',
        costSavings: '$33M annually',
        accuracyTarget: '96% (up from 87%)',
        throughputIncrease: '180% (127 → 356 products/day)'
      },
      steps: [
        {
          name: 'Data Preparation',
          type: 'processing',
          duration: 2,
          automationLevel: 95,
          agents: [
            { name: 'Document Parser AI', type: 'ai', status: 'active' },
            { name: 'Schema Validator AI', type: 'ai', status: 'active' },
            { name: 'Data Quality Specialist', type: 'human', status: 'idle' }
          ],
          inputs: ['Product listings', 'Consistency guidelines'],
          outputs: ['Structured product data', 'Validation reports'],
          currentTask: 'Processing 1,247 product consistency rules',
          queueSize: 23
        },
        {
          name: 'Annotation Execution',
          type: 'analysis',
          duration: 8,
          automationLevel: 70,
          agents: [
            { name: 'Consistency Checker AI', type: 'ai', status: 'processing' },
            { name: 'Pattern Matcher AI', type: 'ai', status: 'active' },
            { name: 'Electronics Specialist', type: 'human', status: 'active' },
            { name: 'Customer Experience Reviewer', type: 'human', status: 'processing' }
          ],
          inputs: ['Structured product data'],
          outputs: ['Consistency scores', 'Flagged items'],
          currentTask: 'Checking 847 products against consistency rules',
          queueSize: 67
        },
        {
          name: 'Quality Control',
          type: 'validation',
          duration: 3,
          automationLevel: 85,
          agents: [
            { name: 'Quality Validator AI', type: 'ai', status: 'active' },
            { name: 'Quality Auditor', type: 'human', status: 'active' }
          ],
          inputs: ['Consistency scores', 'Flagged items'],
          outputs: ['Quality metrics', 'Approved annotations'],
          currentTask: 'Validating 127 flagged consistency issues',
          queueSize: 15
        },
        {
          name: 'Review & Approval',
          type: 'review',
          duration: 1,
          automationLevel: 60,
          agents: [
            { name: 'Report Generator AI', type: 'ai', status: 'active' },
            { name: 'Compliance Officer', type: 'human', status: 'processing' },
            { name: 'Process Coordinator', type: 'human', status: 'active' }
          ],
          inputs: ['Quality metrics', 'Approved annotations'],
          outputs: ['Summary reports', 'Final approvals'],
          currentTask: 'Reviewing 23 complex edge cases',
          queueSize: 8
        },
        {
          name: 'Delivery',
          type: 'output',
          duration: 1,
          automationLevel: 80,
          agents: [
            { name: 'Report Generator AI', type: 'ai', status: 'active' },
            { name: 'Process Coordinator', type: 'human', status: 'idle' }
          ],
          inputs: ['Summary reports', 'Final approvals'],
          outputs: ['P0 metrics', 'Quality reports', 'Consistency evaluations'],
          currentTask: 'Formatting deliverables for client',
          queueSize: 2
        }
      ]
    };

    setWorkflows([ecommerceWorkflow]);
    setSelectedWorkflow(ecommerceWorkflow);

    // Then load other workflows
    loadWorkflows();
  }, []);

  const loadWorkflows = async () => {
    try {
      const response = await apiService.getWorkflows();
      if (response.success) {
        setWorkflows(response.data);
        if (response.data.length > 0) {
          setSelectedWorkflow(response.data[0]);
        }
      }
    } catch (error) {
      console.error('Failed to load workflows:', error);
    } finally {
      setLoading(false);
    }
  };

  const executeWorkflow = async () => {
    if (!selectedWorkflow) return;

    setExecuting(true);
    try {
      // Sample input data based on domain
      const inputData = getInputDataForDomain(selectedWorkflow.domain);
      
      const response = await apiService.executeWorkflow(selectedWorkflow.id, inputData);
      if (response.success) {
        setExecutionResult(response.data);
        setExecutionHistory(prev => [response.data, ...prev.slice(0, 4)]);
      }
    } catch (error) {
      console.error('Failed to execute workflow:', error);
    } finally {
      setExecuting(false);
    }
  };

  const getInputDataForDomain = (domain: string) => {
    const inputs: Record<string, any> = {
      'ecommerce': {
        productListings: '1,247 product listings for consistency evaluation',
        guidelines: 'E-commerce Company 3P Consistency Evaluation SOP V8',
        categories: ['Electronics', 'Home & Garden', 'Sports', 'Clothing'],
        evaluationType: '3P Consistency Assessment',
        clientRequirements: 'P0 metrics reporting and quality evaluation'
      },
      'medical': {
        image: 'sample-xray.dcm',
        metadata: { patientId: 'P' + Math.floor(Math.random() * 100000), modality: 'X-RAY' }
      },
      'financial': {
        document: 'invoice-' + Date.now() + '.pdf',
        vendor: 'Sample Corp',
        amount: Math.floor(Math.random() * 10000)
      },
      'customer-support': {
        ticket_text: 'Sample customer inquiry about order status',
        customerId: 'C' + Math.floor(Math.random() * 100000)
      }
    };
    return inputs[domain] || {};
  };

  const getStepIcon = (type: string) => {
    const icons: Record<string, JSX.Element> = {
      processing: <Activity className="w-4 h-4" />,
      analysis: <BarChart3 className="w-4 h-4" />,
      validation: <CheckCircle className="w-4 h-4" />,
      review: <Clock className="w-4 h-4" />,
      output: <CheckCircle className="w-4 h-4" />,
      validator: <CheckCircle className="w-4 h-4" />,
      classifier: <BarChart3 className="w-4 h-4" />,
      extractor: <Activity className="w-4 h-4" />,
      analyzer: <Activity className="w-4 h-4" />,
      generator: <Activity className="w-4 h-4" />
    };
    return icons[type] || <Activity className="w-4 h-4" />;
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading workflows...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {selectedWorkflow?.isRealProject ? '🏆 Live Workflow Simulation' : 'Workflow Execution'}
          </h2>
          <p className="text-muted-foreground">
            {selectedWorkflow?.isRealProject
              ? 'Real-time simulation of E-commerce Company production workflow with live agent status'
              : 'Execute and monitor annotation workflows'
            }
          </p>
          {selectedWorkflow?.isRealProject && (
            <div className="mt-2 flex gap-2">
              <Badge className="bg-purple-600">Real Enterprise Data</Badge>
              <Badge variant="outline">15-min Duration</Badge>
              <Badge variant="outline">$33M Savings</Badge>
            </div>
          )}
        </div>
        <Button
          onClick={executeWorkflow}
          disabled={!selectedWorkflow || executing}
          size="lg"
          className={selectedWorkflow?.isRealProject ? "bg-purple-600 hover:bg-purple-700" : ""}
        >
          {executing ? (
            <>
              <Clock className="mr-2 h-4 w-4 animate-spin" />
              {selectedWorkflow?.isRealProject ? 'Simulating Real Workflow...' : 'Executing...'}
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              {selectedWorkflow?.isRealProject ? 'Start Live Simulation' : 'Execute Workflow'}
            </>
          )}
        </Button>
      </div>

      {/* Real Project Metrics Banner */}
      {selectedWorkflow?.isRealProject && selectedWorkflow.projectMetrics && (
        <Card className="border-purple-200 bg-purple-50 dark:bg-purple-950/20">
          <CardContent className="p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">73%</div>
                <div className="text-sm text-muted-foreground">Time Reduction</div>
                <div className="text-xs text-purple-600">45 min → 15 min</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">$33M</div>
                <div className="text-sm text-muted-foreground">Annual Savings</div>
                <div className="text-xs text-purple-600">73% cost reduction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">96%</div>
                <div className="text-sm text-muted-foreground">Accuracy Target</div>
                <div className="text-xs text-purple-600">Up from 87%</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">180%</div>
                <div className="text-sm text-muted-foreground">Throughput Increase</div>
                <div className="text-xs text-purple-600">127 → 356 products/day</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="workflows" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          {selectedWorkflow?.isRealProject && (
            <TabsTrigger value="live-agents">Live Agents (10)</TabsTrigger>
          )}
          <TabsTrigger value="execution">Current Execution</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="workflows" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workflows.map((workflow) => (
              <Card
                key={workflow.id}
                className={`cursor-pointer transition-colors ${
                  selectedWorkflow?.id === workflow.id
                    ? workflow.isRealProject
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/20'
                      : 'border-primary'
                    : workflow.isRealProject
                    ? 'border-purple-200 hover:border-purple-400'
                    : ''
                }`}
                onClick={() => setSelectedWorkflow(workflow)}
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {workflow.isRealProject && '🏆'}
                    {workflow.name}
                  </CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex gap-2">
                      <Badge variant={workflow.isRealProject ? "default" : "outline"} className={workflow.isRealProject ? "bg-purple-600" : ""}>
                        {workflow.domain}
                      </Badge>
                      {workflow.isRealProject && (
                        <Badge className="bg-purple-600">Real Data</Badge>
                      )}
                    </div>
                    {workflow.isRealProject && workflow.projectMetrics && (
                      <div className="text-xs text-purple-600 font-medium mt-2">
                        • {workflow.projectMetrics.timeReduction} • {workflow.projectMetrics.costSavings}
                      </div>
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">
                      {workflow.steps.length} steps
                      {workflow.isRealProject && (
                        <span className="text-purple-600 font-medium"> • 15 minutes total</span>
                      )}
                    </div>
                    <div className="space-y-1">
                      {workflow.steps.map((step, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            {getStepIcon(step.type)}
                            <span className="font-medium">{step.name}</span>
                            {workflow.isRealProject && step.duration && (
                              <Badge variant="outline" className="text-xs">
                                {step.duration}min
                              </Badge>
                            )}
                          </div>
                          {workflow.isRealProject && step.automationLevel && (
                            <div className="ml-6 text-xs">
                              <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Automation: {step.automationLevel}%</span>
                                <span className="text-muted-foreground">
                                  {step.agents?.filter(a => a.type === 'ai').length || 0} AI + {step.agents?.filter(a => a.type === 'human').length || 0} Human
                                </span>
                              </div>
                              <Progress value={step.automationLevel} className="h-1 mt-1" />
                            </div>
                          )}
                          {workflow.isRealProject && step.currentTask && (
                            <div className="ml-6 text-xs text-purple-600 bg-purple-50 dark:bg-purple-950/20 rounded px-2 py-1">
                              🔄 {step.currentTask}
                              {step.queueSize && step.queueSize > 0 && (
                                <span className="ml-2 text-orange-600">({step.queueSize} in queue)</span>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Live Agents Tab - Only for Real Projects */}
        {selectedWorkflow?.isRealProject && (
          <TabsContent value="live-agents" className="space-y-4">
            <div className="grid gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Real-Time Agent Status
                  </CardTitle>
                  <CardDescription>
                    Live status of 5 AI agents + 5 human specialists working on E-commerce Company 3P consistency evaluation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* AI Agents Section */}
                    <div>
                      <h4 className="font-semibold text-sm text-purple-600 mb-3">🤖 AI Agents (5)</h4>
                      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {selectedWorkflow.steps.flatMap(step =>
                          step.agents?.filter(agent => agent.type === 'ai') || []
                        ).slice(0, 5).map((agent, idx) => (
                          <Card key={idx} className="p-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm">{agent.name}</span>
                              <Badge
                                variant={agent.status === 'active' ? 'default' :
                                        agent.status === 'processing' ? 'destructive' : 'secondary'}
                                className={agent.status === 'active' ? 'bg-green-600' :
                                          agent.status === 'processing' ? 'bg-blue-600' : ''}
                              >
                                {agent.status === 'active' ? '🟢 Active' :
                                 agent.status === 'processing' ? '🔵 Processing' : '⚫ Idle'}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {agent.status === 'active' && 'Ready for new tasks'}
                              {agent.status === 'processing' && 'Processing consistency checks'}
                              {agent.status === 'idle' && 'Waiting for tasks'}
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Human Agents Section */}
                    <div>
                      <h4 className="font-semibold text-sm text-purple-600 mb-3">👥 Human Specialists (5)</h4>
                      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {selectedWorkflow.steps.flatMap(step =>
                          step.agents?.filter(agent => agent.type === 'human') || []
                        ).slice(0, 5).map((agent, idx) => (
                          <Card key={idx} className="p-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm">{agent.name}</span>
                              <Badge
                                variant={agent.status === 'active' ? 'default' :
                                        agent.status === 'processing' ? 'destructive' : 'secondary'}
                                className={agent.status === 'active' ? 'bg-green-600' :
                                          agent.status === 'processing' ? 'bg-orange-600' : ''}
                              >
                                {agent.status === 'active' ? '🟢 Active' :
                                 agent.status === 'processing' ? '🟠 Reviewing' : '⚫ Available'}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {agent.status === 'active' && 'Available for complex cases'}
                              {agent.status === 'processing' && 'Reviewing flagged items'}
                              {agent.status === 'idle' && 'On standby'}
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Current Tasks Summary */}
                    <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                      <h4 className="font-semibold text-sm mb-3">Current Workflow Status</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Products processed today:</span>
                          <span className="font-medium">847 / 1,247</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Consistency issues flagged:</span>
                          <span className="font-medium text-orange-600">127 requiring review</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Average processing time:</span>
                          <span className="font-medium text-green-600">15 minutes (vs 45 min manual)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Quality score:</span>
                          <span className="font-medium text-purple-600">96% accuracy maintained</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}

        <TabsContent value="execution" className="space-y-4">
          {executionResult ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{executionResult.workflowName}</span>
                  <Badge variant={executionResult.success ? "default" : "destructive"}>
                    {executionResult.success ? 'Success' : 'Failed'}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Executed at {new Date(executionResult.timestamp).toLocaleString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Total Time</div>
                    <div className="text-2xl font-bold">{executionResult.totalTime}ms</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Average Confidence</div>
                    <div className="text-2xl font-bold">
                      {(executionResult.averageConfidence * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-medium">Execution Steps</div>
                  {executionResult.results.map((result, index) => (
                    <div key={index} className="space-y-2 p-3 bg-muted rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="font-medium">{result.step}</span>
                        </div>
                        <Badge variant="outline">{result.processingTime}ms</Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span>Confidence</span>
                          <span>{(result.confidence * 100).toFixed(1)}%</span>
                        </div>
                        <Progress value={result.confidence * 100} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                <Activity className="w-12 h-12 mb-4" />
                <p>No execution results yet</p>
                <p className="text-sm">Select a workflow and click Execute to start</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          {executionHistory.length > 0 ? (
            <div className="space-y-4">
              {executionHistory.map((execution, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{execution.workflowName}</CardTitle>
                      <Badge variant={execution.success ? "default" : "destructive"}>
                        {execution.success ? 'Success' : 'Failed'}
                      </Badge>
                    </div>
                    <CardDescription>
                      {new Date(execution.timestamp).toLocaleString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Time</div>
                        <div className="font-medium">{execution.totalTime}ms</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Confidence</div>
                        <div className="font-medium">
                          {(execution.averageConfidence * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Steps</div>
                        <div className="font-medium">{execution.results.length}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                <Clock className="w-12 h-12 mb-4" />
                <p>No execution history</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}