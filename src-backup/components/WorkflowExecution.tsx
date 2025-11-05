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
  steps: Array<{
    name: string;
    type: string;
    inputs: string[];
    outputs: string[];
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
          <h2 className="text-2xl font-bold tracking-tight">Workflow Execution</h2>
          <p className="text-muted-foreground">Execute and monitor annotation workflows</p>
        </div>
        <Button 
          onClick={executeWorkflow} 
          disabled={!selectedWorkflow || executing}
          size="lg"
        >
          {executing ? (
            <>
              <Clock className="mr-2 h-4 w-4 animate-spin" />
              Executing...
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4" />
              Execute Workflow
            </>
          )}
        </Button>
      </div>

      <Tabs defaultValue="workflows" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="execution">Current Execution</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="workflows" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workflows.map((workflow) => (
              <Card 
                key={workflow.id} 
                className={`cursor-pointer transition-colors ${
                  selectedWorkflow?.id === workflow.id ? 'border-primary' : ''
                }`}
                onClick={() => setSelectedWorkflow(workflow)}
              >
                <CardHeader>
                  <CardTitle className="text-lg">{workflow.name}</CardTitle>
                  <CardDescription>
                    <Badge variant="outline">{workflow.domain}</Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">
                      {workflow.steps.length} steps
                    </div>
                    <div className="space-y-1">
                      {workflow.steps.map((step, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          {getStepIcon(step.type)}
                          <span>{step.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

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