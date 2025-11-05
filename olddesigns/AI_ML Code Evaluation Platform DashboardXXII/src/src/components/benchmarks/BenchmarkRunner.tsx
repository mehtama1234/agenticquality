/**
 * BenchmarkRunner - Configuration and execution interface for benchmarks
 * Allows users to select datasets, configure parameters, and run benchmarks
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Checkbox } from '../../../components/ui/checkbox';
import { Separator } from '../../../components/ui/separator';
import { Progress } from '../../../components/ui/progress';
import { Slider } from '../../../components/ui/slider';
import { toast } from 'sonner@2.0.3';
import { 
  Play, 
  Settings, 
  Database, 
  Clock, 
  Zap, 
  Shield, 
  Code, 
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

import { 
  benchmarkService, 
  BenchmarkDataset, 
  BenchmarkConfig, 
  RunBenchmarkRequest,
  BenchmarkRun 
} from '../../lib/api/services/benchmarks';

interface BenchmarkRunnerProps {
  onRunStarted?: (runId: string) => void;
  onRunCompleted?: (results: any) => void;
  preSelectedDatasets?: string[];
}

const BenchmarkRunner: React.FC<BenchmarkRunnerProps> = ({
  onRunStarted,
  onRunCompleted,
  preSelectedDatasets = []
}) => {
  const [datasets, setDatasets] = useState<BenchmarkDataset[]>([]);
  const [selectedDatasets, setSelectedDatasets] = useState<string[]>(preSelectedDatasets);
  const [selectedModels, setSelectedModels] = useState<string[]>(['gpt-4-turbo']);
  const [config, setConfig] = useState<Partial<BenchmarkConfig>>({
    parameters: {
      temperature: 0.1,
      max_tokens: 1000,
      top_p: 0.95,
      timeout_seconds: 30,
      num_samples: 1,
      batch_size: 5
    },
    evaluation_metrics: ['accuracy', 'pass_at_k', 'code_quality']
  });
  const [runName, setRunName] = useState('');
  const [runDescription, setRunDescription] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [currentRun, setCurrentRun] = useState<BenchmarkRun | null>(null);
  const [estimatedTime, setEstimatedTime] = useState<number>(0);

  // Available models (in a real app, this would come from an API)
  const availableModels = [
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'OpenAI' },
    { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI' },
    { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic' },
    { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet', provider: 'Anthropic' },
    { id: 'gemini-pro', name: 'Gemini Pro', provider: 'Google' },
    { id: 'codellama-34b', name: 'CodeLlama 34B', provider: 'Meta' },
    { id: 'starcoder-15b', name: 'StarCoder 15B', provider: 'BigCode' }
  ];

  const evaluationMetrics = [
    { id: 'accuracy', name: 'Accuracy', description: 'Overall correctness of solutions' },
    { id: 'pass_at_k', name: 'Pass@K', description: 'Success rate with K attempts' },
    { id: 'code_quality', name: 'Code Quality', description: 'Readability and maintainability' },
    { id: 'syntax_correctness', name: 'Syntax Correctness', description: 'Syntactic validity' },
    { id: 'compilation_success', name: 'Compilation Success', description: 'Compilation success rate' },
    { id: 'execution_time', name: 'Execution Time', description: 'Average execution time' },
    { id: 'security_score', name: 'Security Score', description: 'Security vulnerability assessment' }
  ];

  useEffect(() => {
    loadDatasets();
  }, []);

  useEffect(() => {
    calculateEstimatedTime();
  }, [selectedDatasets, selectedModels, config]);

  const loadDatasets = async () => {
    setLoading(true);
    try {
      const response = await benchmarkService.getAvailableDatasets();
      setDatasets(response.datasets);
      toast.success(`Loaded ${response.datasets.length} benchmark datasets`);
    } catch (error) {
      console.error('Failed to load datasets:', error);
      toast.error('Failed to load benchmark datasets');
    } finally {
      setLoading(false);
    }
  };

  const calculateEstimatedTime = () => {
    const selectedDatasetObjects = datasets.filter(d => selectedDatasets.includes(d.id));
    const totalProblems = selectedDatasetObjects.reduce((sum, d) => sum + d.total_problems, 0);
    const avgTimePerProblem = 2; // seconds per problem per model
    const totalTime = totalProblems * selectedModels.length * avgTimePerProblem * (config.parameters?.num_samples || 1);
    setEstimatedTime(Math.ceil(totalTime / 60)); // Convert to minutes
  };

  const handleDatasetToggle = (datasetId: string) => {
    setSelectedDatasets(prev =>
      prev.includes(datasetId)
        ? prev.filter(id => id !== datasetId)
        : [...prev, datasetId]
    );
  };

  const handleModelToggle = (modelId: string) => {
    setSelectedModels(prev =>
      prev.includes(modelId)
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    );
  };

  const handleMetricToggle = (metricId: string) => {
    const currentMetrics = config.evaluation_metrics || [];
    setConfig(prev => ({
      ...prev,
      evaluation_metrics: currentMetrics.includes(metricId)
        ? currentMetrics.filter(id => id !== metricId)
        : [...currentMetrics, metricId]
    }));
  };

  const handleParameterChange = (key: string, value: number | string) => {
    setConfig(prev => ({
      ...prev,
      parameters: {
        ...prev.parameters,
        [key]: value
      }
    }));
  };

  const validateConfiguration = (): string[] => {
    const errors: string[] = [];
    
    if (selectedDatasets.length === 0) {
      errors.push('Please select at least one benchmark dataset');
    }
    
    if (selectedModels.length === 0) {
      errors.push('Please select at least one model to evaluate');
    }
    
    if (!config.evaluation_metrics || config.evaluation_metrics.length === 0) {
      errors.push('Please select at least one evaluation metric');
    }
    
    if (config.parameters?.num_samples && config.parameters.num_samples > 10) {
      errors.push('Number of samples should not exceed 10 for performance reasons');
    }
    
    return errors;
  };

  const handleRunBenchmark = async () => {
    const errors = validateConfiguration();
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return;
    }

    setRunning(true);
    try {
      // Create run requests for each selected dataset
      const runPromises = selectedDatasets.map(async (datasetId) => {
        const runConfig: BenchmarkConfig = {
          dataset_id: datasetId,
          model_ids: selectedModels,
          parameters: config.parameters!,
          evaluation_metrics: config.evaluation_metrics!,
          name: runName || `Benchmark Run - ${new Date().toLocaleDateString()}`,
          description: runDescription
        };

        const request: RunBenchmarkRequest = {
          config: runConfig,
          priority: 'normal',
          notify_on_completion: true
        };

        return benchmarkService.runBenchmark(request);
      });

      const responses = await Promise.all(runPromises);
      
      toast.success(`Started ${responses.length} benchmark run(s) successfully`);
      
      // Notify parent component
      responses.forEach(response => {
        if (onRunStarted) {
          onRunStarted(response.run_id);
        }
      });

      // Reset form
      setRunName('');
      setRunDescription('');
      setSelectedDatasets([]);
      
    } catch (error) {
      console.error('Failed to start benchmark run:', error);
      toast.error('Failed to start benchmark run');
    } finally {
      setRunning(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'hard': return 'text-destructive bg-destructive/10';
      case 'expert': return 'text-purple-600 bg-purple-100';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'code_generation': return <Code className="h-4 w-4" />;
      case 'security': return <Shield className="h-4 w-4" />;
      case 'refactoring': return <RefreshCw className="h-4 w-4" />;
      default: return <Database className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-sm text-muted-foreground">Loading benchmark datasets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-lg text-foreground">Configure Benchmark Run</h1>
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          Select datasets, models, and parameters to evaluate AI model performance across industry-standard benchmarks
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Run Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                Run Configuration
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Configure your benchmark run with custom parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="run-name" className="text-sm text-foreground">Run Name</Label>
                  <Input
                    id="run-name"
                    placeholder="Enter run name..."
                    value={runName}
                    onChange={(e) => setRunName(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-sm text-foreground">Priority</Label>
                  <Select defaultValue="normal">
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="run-description" className="text-sm text-foreground">Description (Optional)</Label>
                <Textarea
                  id="run-description"
                  placeholder="Describe the purpose of this benchmark run..."
                  value={runDescription}
                  onChange={(e) => setRunDescription(e.target.value)}
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Dataset Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                Select Benchmark Datasets
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Choose which benchmark datasets to run ({selectedDatasets.length} selected)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {datasets.map((dataset) => (
                <div
                  key={dataset.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedDatasets.includes(dataset.id) 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:bg-muted/5'
                  }`}
                  onClick={() => handleDatasetToggle(dataset.id)}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={selectedDatasets.includes(dataset.id)}
                      onChange={() => handleDatasetToggle(dataset.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(dataset.type)}
                        <h3 className="text-base text-foreground">{dataset.name}</h3>
                        <Badge className={getDifficultyColor(dataset.difficulty)}>
                          {dataset.difficulty}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {dataset.total_problems} problems
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{dataset.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          ~{dataset.estimated_time_minutes} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Code className="h-3 w-3" />
                          {dataset.language.join(', ')}
                        </div>
                        <div>v{dataset.version}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Model Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Select Models to Evaluate
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Choose which AI models to benchmark ({selectedModels.length} selected)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {availableModels.map((model) => (
                  <div
                    key={model.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedModels.includes(model.id) 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:bg-muted/5'
                    }`}
                    onClick={() => handleModelToggle(model.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedModels.includes(model.id)}
                        onChange={() => handleModelToggle(model.id)}
                      />
                      <div className="flex-1">
                        <div className="text-sm text-foreground">{model.name}</div>
                        <div className="text-xs text-muted-foreground">{model.provider}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Evaluation Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Evaluation Metrics</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Select which metrics to evaluate during benchmarking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {evaluationMetrics.map((metric) => (
                  <div key={metric.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <Checkbox
                      checked={config.evaluation_metrics?.includes(metric.id) || false}
                      onChange={() => handleMetricToggle(metric.id)}
                      className="mt-1"
                    />
                    <div>
                      <div className="text-sm text-foreground">{metric.name}</div>
                      <div className="text-xs text-muted-foreground">{metric.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Advanced Parameters */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg text-foreground">Advanced Parameters</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Fine-tune model parameters for benchmark execution
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="gap-2"
                >
                  {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  {showAdvanced ? 'Hide' : 'Show'} Advanced
                </Button>
              </div>
            </CardHeader>
            {showAdvanced && (
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-foreground">Temperature</Label>
                    <div className="mt-2">
                      <Slider
                        value={[config.parameters?.temperature || 0.1]}
                        onValueChange={([value]) => handleParameterChange('temperature', value)}
                        max={2}
                        min={0}
                        step={0.1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>0 (Deterministic)</span>
                        <span>{config.parameters?.temperature || 0.1}</span>
                        <span>2 (Creative)</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-foreground">Max Tokens</Label>
                    <Input
                      type="number"
                      value={config.parameters?.max_tokens || 1000}
                      onChange={(e) => handleParameterChange('max_tokens', parseInt(e.target.value))}
                      className="mt-1"
                      min={100}
                      max={8000}
                    />
                  </div>
                  <div>
                    <Label className="text-sm text-foreground">Top P</Label>
                    <div className="mt-2">
                      <Slider
                        value={[config.parameters?.top_p || 0.95]}
                        onValueChange={([value]) => handleParameterChange('top_p', value)}
                        max={1}
                        min={0}
                        step={0.05}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>0</span>
                        <span>{config.parameters?.top_p || 0.95}</span>
                        <span>1</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-foreground">Timeout (seconds)</Label>
                    <Input
                      type="number"
                      value={config.parameters?.timeout_seconds || 30}
                      onChange={(e) => handleParameterChange('timeout_seconds', parseInt(e.target.value))}
                      className="mt-1"
                      min={10}
                      max={300}
                    />
                  </div>
                  <div>
                    <Label className="text-sm text-foreground">Number of Samples</Label>
                    <Input
                      type="number"
                      value={config.parameters?.num_samples || 1}
                      onChange={(e) => handleParameterChange('num_samples', parseInt(e.target.value))}
                      className="mt-1"
                      min={1}
                      max={10}
                    />
                  </div>
                  <div>
                    <Label className="text-sm text-foreground">Batch Size</Label>
                    <Input
                      type="number"
                      value={config.parameters?.batch_size || 5}
                      onChange={(e) => handleParameterChange('batch_size', parseInt(e.target.value))}
                      className="mt-1"
                      min={1}
                      max={20}
                    />
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </div>

        {/* Summary Panel */}
        <div className="space-y-6">
          {/* Run Summary */}
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Run Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Datasets:</span>
                  <span className="text-foreground">{selectedDatasets.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Models:</span>
                  <span className="text-foreground">{selectedModels.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Metrics:</span>
                  <span className="text-foreground">{config.evaluation_metrics?.length || 0}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Est. Time:</span>
                  <span className="text-foreground">{estimatedTime} min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Problems:</span>
                  <span className="text-foreground">
                    {datasets
                      .filter(d => selectedDatasets.includes(d.id))
                      .reduce((sum, d) => sum + d.total_problems, 0)}
                  </span>
                </div>
              </div>

              <Separator />

              {/* Validation Status */}
              <div className="space-y-2">
                <h4 className="text-sm text-foreground">Validation</h4>
                {validateConfiguration().length === 0 ? (
                  <div className="flex items-center gap-2 text-sm text-success">
                    <CheckCircle2 className="h-4 w-4" />
                    Configuration valid
                  </div>
                ) : (
                  <div className="space-y-1">
                    {validateConfiguration().map((error, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs text-destructive">
                        <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                        {error}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Separator />

              {/* Run Button */}
              <Button
                onClick={handleRunBenchmark}
                disabled={running || validateConfiguration().length > 0}
                className="w-full gap-2"
                size="lg"
              >
                {running ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Starting Run...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Start Benchmark Run
                  </>
                )}
              </Button>

              {estimatedTime > 60 && (
                <div className="flex items-start gap-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <Info className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-muted-foreground">
                    This run will take over an hour. Consider reducing the number of datasets or models for faster results.
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BenchmarkRunner;