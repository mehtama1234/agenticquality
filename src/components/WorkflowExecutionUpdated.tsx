import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Play, Pause, CheckCircle, XCircle, Clock, Activity, BarChart3 } from 'lucide-react';
import { apiService } from '../services/api';
import {
  getClientProjects,
  getClientProject,
  DEFAULT_PROJECT_ID,
  ClientProject,
  WorkflowStep as ClientWorkflowStep,
  Agent
} from '../data/clientDemoData';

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
    agents?: Agent[];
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
    // Convert client projects to workflows
    const clientWorkflows: Workflow[] = getClientProjects().map(project => ({
      id: project.id,
      name: project.name,
      domain: project.industry.toLowerCase(),
      isRealProject: project.isRealProject,
      projectMetrics: project.businessMetrics,
      steps: project.workflow.steps.map(step => ({
        name: step.name,
        type: step.type,
        duration: step.duration,
        automationLevel: step.automationLevel,
        agents: step.agents,
        inputs: step.inputs,
        outputs: step.outputs,
        currentTask: step.currentTask,
        queueSize: step.queueSize
      }))
    }));

    setWorkflows(clientWorkflows);

    // Set default workflow to the real project
    const defaultWorkflow = clientWorkflows.find(w => w.id === DEFAULT_PROJECT_ID) || clientWorkflows[0];
    setSelectedWorkflow(defaultWorkflow);

    // Then load additional workflows from API
    loadWorkflows();
  }, []);

  const loadWorkflows = async () => {
    try {
      const response = await apiService.getWorkflows();
      if (response.success) {
        // Merge API workflows with client project workflows
        setWorkflows(prev => [...prev, ...response.data]);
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
      'e-commerce': {
        productListings: '1,247 product listings for consistency evaluation',
        guidelines: 'E-commerce Company 3P Consistency Evaluation SOP V8',
        categories: ['Electronics', 'Home & Garden', 'Sports', 'Clothing'],
        evaluationType: '3P Consistency Assessment',
        clientRequirements: 'P0 metrics reporting and quality evaluation'
      },
      'ecommerce': {
        productListings: '1,247 product listings for consistency evaluation',
        guidelines: 'E-commerce Company 3P Consistency Evaluation SOP V8',
        categories: ['Electronics', 'Home & Garden', 'Sports', 'Clothing'],
        evaluationType: '3P Consistency Assessment',
        clientRequirements: 'P0 metrics reporting and quality evaluation'
      },
      'healthcare': {
        images: '145 chest X-ray DICOM files',
        metadata: { patientCount: 145, modality: 'X-RAY', priority: 'pneumonia_detection' },
        guidelines: 'Clinical pneumonia detection standards'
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
              ? 'Real-time simulation of client production workflow with live agent status'
              : 'Execute and monitor annotation workflows'
            }
          </p>
          {selectedWorkflow?.isRealProject && (
            <div className="mt-2 flex gap-2">
              <Badge className="bg-purple-600">Real Enterprise Data</Badge>
              <Badge variant="outline">{selectedWorkflow.steps.reduce((sum, step) => sum + (step.duration || 0), 0)}-min Duration</Badge>
              <Badge variant="outline">{selectedWorkflow.projectMetrics?.costSavings || 'Savings Available'}</Badge>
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
                <div className="text-2xl font-bold text-purple-600">
                  {selectedWorkflow.projectMetrics.timeReduction.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Time Reduction</div>
                <div className="text-xs text-purple-600">
                  {selectedWorkflow.projectMetrics.timeReduction.includes('→') ?
                    selectedWorkflow.projectMetrics.timeReduction.split(' ').slice(1).join(' ') :
                    'vs manual process'
                  }
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {selectedWorkflow.projectMetrics.costSavings.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Cost Savings</div>
                <div className="text-xs text-purple-600">
                  {selectedWorkflow.projectMetrics.costSavings.includes('annually') ? 'per year' : 'total savings'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {selectedWorkflow.projectMetrics.accuracyTarget.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Accuracy Target</div>
                <div className="text-xs text-purple-600">
                  {selectedWorkflow.projectMetrics.accuracyTarget.includes('(') ?
                    selectedWorkflow.projectMetrics.accuracyTarget.match(/\\((.+)\\)/)?.[1] || 'improved' :
                    'maintained'
                  }
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {selectedWorkflow.projectMetrics.throughputIncrease.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Throughput Increase</div>
                <div className="text-xs text-purple-600">
                  {selectedWorkflow.projectMetrics.throughputIncrease.includes('→') ?
                    'capacity expansion' : 'performance gain'
                  }
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="workflows" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workflows">Client Projects</TabsTrigger>
          {selectedWorkflow?.isRealProject && (
            <TabsTrigger value="live-agents">
              Live Agents ({selectedWorkflow.steps.reduce((sum, step) => sum + (step.agents?.length || 0), 0)})
            </TabsTrigger>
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
                        <span className="text-purple-600 font-medium">
                          {' • '}{workflow.steps.reduce((sum, step) => sum + (step.duration || 0), 0)} minutes total
                        </span>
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
                    Live status of agents working on {selectedWorkflow.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* AI Agents Section */}
                    <div>
                      <h4 className="font-semibold text-sm text-purple-600 mb-3">
                        🤖 AI Agents ({selectedWorkflow.steps.flatMap(step => step.agents?.filter(agent => agent.type === 'ai') || []).length})
                      </h4>
                      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {selectedWorkflow.steps.flatMap(step =>
                          step.agents?.filter(agent => agent.type === 'ai') || []
                        ).map((agent, idx) => (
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
                              {agent.status === 'processing' && 'Processing current workload'}
                              {agent.status === 'idle' && 'Waiting for tasks'}
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Human Agents Section */}
                    <div>
                      <h4 className="font-semibold text-sm text-purple-600 mb-3">
                        👥 Human Specialists ({selectedWorkflow.steps.flatMap(step => step.agents?.filter(agent => agent.type === 'human') || []).length})
                      </h4>
                      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {selectedWorkflow.steps.flatMap(step =>
                          step.agents?.filter(agent => agent.type === 'human') || []
                        ).map((agent, idx) => (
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
                        {selectedWorkflow.steps.filter(step => step.currentTask).map((step, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{step.name}:</span>
                            <span className="font-medium">{step.currentTask}</span>
                          </div>
                        ))}
                        <div className="flex justify-between pt-2 border-t">
                          <span>Average automation level:</span>
                          <span className="font-medium text-purple-600">
                            {Math.round(selectedWorkflow.steps.reduce((sum, step) => sum + (step.automationLevel || 0), 0) / selectedWorkflow.steps.length)}%
                          </span>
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
                          <span>Confidence: {(result.confidence * 100).toFixed(1)}%</span>
                          <span>Status: {result.status}</span>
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
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="text-center">
                  <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Execution Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    {selectedWorkflow?.isRealProject
                      ? 'Start the live simulation to see real-time workflow execution'
                      : 'Select a workflow and click Execute to begin'
                    }
                  </p>
                  <Button onClick={executeWorkflow} disabled={!selectedWorkflow}>
                    <Play className="mr-2 h-4 w-4" />
                    {selectedWorkflow?.isRealProject ? 'Start Simulation' : 'Execute Workflow'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          {executionHistory.length > 0 ? (
            <div className="space-y-4">
              {executionHistory.map((result, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-base">{result.workflowName}</CardTitle>
                    <CardDescription>
                      {new Date(result.timestamp).toLocaleString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Time: </span>
                        <span className="font-medium">{result.totalTime}ms</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Confidence: </span>
                        <span className="font-medium">{(result.averageConfidence * 100).toFixed(1)}%</span>
                      </div>
                      <Badge variant={result.success ? "default" : "destructive"}>
                        {result.success ? 'Success' : 'Failed'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Execution History</h3>
                <p className="text-muted-foreground">
                  Execution history will appear here after running workflows
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}