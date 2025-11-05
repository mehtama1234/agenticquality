import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Star, 
  Zap, 
  DollarSign,
  Clock,
  Brain,
  Code,
  Database,
  Globe,
  Smartphone,
  Save,
  FileText
} from 'lucide-react';

const steps = [
  { id: 1, title: 'Model Selection', description: 'Choose AI models to evaluate' },
  { id: 2, title: 'Benchmark Selection', description: 'Select evaluation benchmarks' },
  { id: 3, title: 'Configuration', description: 'Configure evaluation parameters' },
  { id: 4, title: 'Review & Launch', description: 'Review and start evaluation' }
];

const models = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    description: 'Most capable model for complex reasoning',
    pricing: '$0.03/1K tokens',
    performance: 95,
    speed: 'Medium',
    features: ['Advanced reasoning', 'Code generation', 'Multimodal'],
    logo: '🤖'
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    description: 'Fast and efficient for most tasks',
    pricing: '$0.002/1K tokens',
    performance: 87,
    speed: 'Fast',
    features: ['Quick responses', 'Cost effective', 'Good reasoning'],
    logo: '🤖'
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude-3 Sonnet',
    provider: 'Anthropic',
    description: 'Balanced performance and speed',
    pricing: '$0.015/1K tokens',
    performance: 92,
    speed: 'Medium',
    features: ['Safe outputs', 'Long context', 'Analytical'],
    logo: '🧠'
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude-3 Haiku',
    provider: 'Anthropic',
    description: 'Fastest Claude model',
    pricing: '$0.0008/1K tokens',
    performance: 85,
    speed: 'Very Fast',
    features: ['Ultra fast', 'Cost effective', 'Reliable'],
    logo: '🧠'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    description: 'Google\'s most capable model',
    pricing: '$0.0005/1K tokens',
    performance: 89,
    speed: 'Fast',
    features: ['Multimodal', 'Large context', 'Efficient'],
    logo: '💎'
  }
];

const benchmarks = [
  {
    id: 'humaneval',
    name: 'HumanEval',
    category: 'Code Generation',
    difficulty: 'Medium',
    description: 'Evaluates code generation capabilities with Python programming problems',
    duration: '~15 min',
    icon: Code,
    tasks: 164
  },
  {
    id: 'mbpp',
    name: 'MBPP',
    category: 'Code Generation',
    difficulty: 'Easy',
    description: 'Mostly Basic Python Problems for code synthesis evaluation',
    duration: '~20 min',
    icon: Code,
    tasks: 974
  },
  {
    id: 'gsm8k',
    name: 'GSM8K',
    category: 'Math Reasoning',
    difficulty: 'Medium',
    description: 'Grade school math word problems requiring multi-step reasoning',
    duration: '~30 min',
    icon: Brain,
    tasks: 1319
  },
  {
    id: 'hellaswag',
    name: 'HellaSwag',
    category: 'Common Sense',
    difficulty: 'Hard',
    description: 'Common sense natural language inference',
    duration: '~25 min',
    icon: Globe,
    tasks: 10042
  },
  {
    id: 'truthfulqa',
    name: 'TruthfulQA',
    category: 'Truthfulness',
    difficulty: 'Hard',
    description: 'Tests model\'s tendency to reproduce falsehoods',
    duration: '~35 min',
    icon: Database,
    tasks: 817
  }
];

export function EvaluationCreator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedBenchmarks, setSelectedBenchmarks] = useState<string[]>([]);
  const [config, setConfig] = useState({
    evaluationName: '',
    description: '',
    temperature: 0.7,
    maxTokens: 2048,
    enableLogging: true,
    enableRetries: true,
    timeout: 30
  });

  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  // Enhanced handler functions
  const toggleModel = (modelId: string) => {
    setSelectedModels(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    );
    console.log('Model selection updated:', modelId);
  };

  const toggleBenchmark = (benchmarkId: string) => {
    setSelectedBenchmarks(prev => 
      prev.includes(benchmarkId) 
        ? prev.filter(id => id !== benchmarkId)
        : [...prev, benchmarkId]
    );
    console.log('Benchmark selection updated:', benchmarkId);
  };

  const handleCreateEvaluation = () => {
    if (!config.evaluationName.trim() || selectedModels.length === 0) {
      console.error('Please provide evaluation name and select models');
      return;
    }
    
    const evaluationConfig = {
      name: config.evaluationName,
      description: config.description,
      models: selectedModels,
      benchmarks: selectedBenchmarks,
      config: {
        temperature: config.temperature,
        maxTokens: config.maxTokens,
        timeout: config.timeout,
        enableLogging: config.enableLogging,
        enableRetries: config.enableRetries
      },
      createdAt: new Date().toISOString()
    };
    
    console.log('Creating evaluation:', evaluationConfig);
    
    // Simulate evaluation creation
    alert(`Evaluation "${config.evaluationName}" created successfully!\n\n` +
          `Models: ${selectedModels.join(', ')}\n` +
          `Benchmarks: ${selectedBenchmarks.join(', ')}\n` +
          `Estimated completion: ${selectedBenchmarks.length * 25} minutes\n\n` +
          'The evaluation will run in the background and you\'ll be notified when complete.');
  };

  const handleSaveTemplate = () => {
    const template = {
      name: config.evaluationName || 'Untitled Template',
      models: selectedModels,
      benchmarks: selectedBenchmarks,
      config: config
    };
    
    console.log('Saving evaluation template:', template);
    alert(`Template "${template.name}" saved successfully!\n\nYou can reuse this configuration for future evaluations.`);
  };

  const handleLoadTemplate = (templateId: string) => {
    console.log('Loading template:', templateId);
    // In a real app, this would load from storage/API
    alert(`Loading template: ${templateId}\n\nThis would restore a previously saved evaluation configuration.`);
  };

  const handleQuickSetup = (setupType: 'code' | 'reasoning' | 'general') => {
    const quickSetups = {
      code: {
        models: ['gpt-4', 'claude-3-sonnet', 'gemini-pro'],
        benchmarks: ['humaneval', 'mbpp'],
        name: 'Code Generation Evaluation'
      },
      reasoning: {
        models: ['gpt-4', 'claude-3-sonnet'],
        benchmarks: ['gsm8k', 'hellaswag'],
        name: 'Reasoning & Logic Evaluation'
      },
      general: {
        models: ['gpt-4', 'gpt-3.5-turbo', 'claude-3-sonnet', 'gemini-pro'],
        benchmarks: ['humaneval', 'gsm8k', 'truthfulqa'],
        name: 'General AI Capabilities Evaluation'
      }
    };
    
    const setup = quickSetups[setupType];
    setSelectedModels(setup.models);
    setSelectedBenchmarks(setup.benchmarks);
    setConfig(prev => ({ ...prev, evaluationName: setup.name }));
    
    console.log('Applied quick setup:', setupType, setup);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return selectedModels.length > 0;
      case 2: return selectedBenchmarks.length > 0;
      case 3: return config.evaluationName.trim() !== '';
      case 4: return true;
      default: return false;
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length && canProceed()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Select AI Models</h3>
              <p className="text-muted-foreground">
                Choose one or more AI models to evaluate and compare
              </p>
            </div>
            
            {/* Quick Setup Buttons */}
            <div className="flex flex-wrap gap-2 p-4 bg-muted/20 rounded-lg">
              <span className="text-sm font-medium text-muted-foreground w-full mb-2">Quick Setup:</span>
              <Button 
                onClick={() => handleQuickSetup('code')} 
                variant="outline" 
                size="sm"
                className="gap-2"
              >
                <Code className="h-4 w-4" />
                Code Evaluation
              </Button>
              <Button 
                onClick={() => handleQuickSetup('reasoning')} 
                variant="outline" 
                size="sm"
                className="gap-2"
              >
                <Brain className="h-4 w-4" />
                Reasoning
              </Button>
              <Button 
                onClick={() => handleQuickSetup('general')} 
                variant="outline" 
                size="sm"
                className="gap-2"
              >
                <Star className="h-4 w-4" />
                General AI
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {models.map((model) => (
                <Card 
                  key={model.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedModels.includes(model.id) 
                      ? 'ring-2 ring-primary bg-primary/5' 
                      : ''
                  }`}
                  onClick={() => toggleModel(model.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{model.logo}</span>
                          <CardTitle className="text-base">{model.name}</CardTitle>
                        </div>
                        <p className="text-sm text-muted-foreground">{model.provider}</p>
                      </div>
                      {selectedModels.includes(model.id) && (
                        <Badge variant="secondary" className="bg-primary text-primary-foreground">
                          <Check className="h-3 w-3 mr-1" />
                          Selected
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">{model.description}</p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Performance</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${model.performance}%` }}
                            />
                          </div>
                          <span className="font-medium">{model.performance}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Speed</span>
                        <span className="font-medium">{model.speed}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Pricing</span>
                        <span className="font-medium">{model.pricing}</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex flex-wrap gap-1">
                        {model.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Select Benchmarks</h3>
              <p className="text-muted-foreground">
                Choose evaluation benchmarks to test your selected models
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benchmarks.map((benchmark) => {
                const Icon = benchmark.icon;
                return (
                  <Card 
                    key={benchmark.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedBenchmarks.includes(benchmark.id) 
                        ? 'ring-2 ring-primary bg-primary/5' 
                        : ''
                    }`}
                    onClick={() => toggleBenchmark(benchmark.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className="h-4 w-4 text-primary" />
                            <CardTitle className="text-base">{benchmark.name}</CardTitle>
                          </div>
                          <p className="text-sm text-muted-foreground">{benchmark.category}</p>
                        </div>
                        {selectedBenchmarks.includes(benchmark.id) && (
                          <Badge variant="secondary" className="bg-primary text-primary-foreground">
                            <Check className="h-3 w-3 mr-1" />
                            Selected
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">{benchmark.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Difficulty</span>
                          <Badge 
                            variant={
                              benchmark.difficulty === 'Easy' ? 'secondary' :
                              benchmark.difficulty === 'Medium' ? 'default' : 'destructive'
                            }
                          >
                            {benchmark.difficulty}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Duration</span>
                          <span className="font-medium">{benchmark.duration}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Tasks</span>
                          <span className="font-medium">{benchmark.tasks.toLocaleString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Configuration</h3>
              <p className="text-muted-foreground">
                Configure evaluation parameters and settings
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Basic Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="evalName">Evaluation Name</Label>
                    <Input
                      id="evalName"
                      placeholder="e.g., Code Generation Benchmark Q1 2024"
                      value={config.evaluationName}
                      onChange={(e) => setConfig({...config, evaluationName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the purpose of this evaluation..."
                      value={config.description}
                      onChange={(e) => setConfig({...config, description: e.target.value})}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Model Parameters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Temperature: {config.temperature}</Label>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.1"
                      value={config.temperature}
                      onChange={(e) => setConfig({...config, temperature: parseFloat(e.target.value)})}
                      className="w-full"
                    />
                    <p className="text-xs text-muted-foreground">
                      Controls randomness in model outputs
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxTokens">Max Tokens</Label>
                    <Input
                      id="maxTokens"
                      type="number"
                      value={config.maxTokens}
                      onChange={(e) => setConfig({...config, maxTokens: parseInt(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeout">Timeout (seconds)</Label>
                    <Input
                      id="timeout"
                      type="number"
                      value={config.timeout}
                      onChange={(e) => setConfig({...config, timeout: parseInt(e.target.value)})}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">Advanced Options</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Enable Detailed Logging</Label>
                        <p className="text-xs text-muted-foreground">
                          Log detailed evaluation steps
                        </p>
                      </div>
                      <Switch
                        checked={config.enableLogging}
                        onCheckedChange={(checked) => setConfig({...config, enableLogging: checked})}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Enable Retries</Label>
                        <p className="text-xs text-muted-foreground">
                          Retry failed evaluations automatically
                        </p>
                      </div>
                      <Switch
                        checked={config.enableRetries}
                        onCheckedChange={(checked) => setConfig({...config, enableRetries: checked})}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    <Button 
                      onClick={handleSaveTemplate} 
                      variant="outline" 
                      size="sm"
                      className="gap-2"
                    >
                      <Save className="h-4 w-4" />
                      Save Template
                    </Button>
                    <Button 
                      onClick={() => handleLoadTemplate('default')} 
                      variant="outline" 
                      size="sm"
                      className="gap-2"
                    >
                      <FileText className="h-4 w-4" />
                      Load Template
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Review & Launch</h3>
              <p className="text-muted-foreground">
                Review your evaluation configuration before launching
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Selected Models</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {selectedModels.map(modelId => {
                      const model = models.find(m => m.id === modelId);
                      return model ? (
                        <div key={modelId} className="flex items-center gap-2 p-2 rounded bg-muted/50">
                          <span>{model.logo}</span>
                          <span className="font-medium">{model.name}</span>
                          <Badge variant="outline" className="ml-auto">{model.provider}</Badge>
                        </div>
                      ) : null;
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Selected Benchmarks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {selectedBenchmarks.map(benchmarkId => {
                      const benchmark = benchmarks.find(b => b.id === benchmarkId);
                      const Icon = benchmark?.icon;
                      return benchmark && Icon ? (
                        <div key={benchmarkId} className="flex items-center gap-2 p-2 rounded bg-muted/50">
                          <Icon className="h-4 w-4 text-primary" />
                          <span className="font-medium">{benchmark.name}</span>
                          <Badge variant="outline" className="ml-auto">{benchmark.category}</Badge>
                        </div>
                      ) : null;
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">Configuration Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Evaluation Name</p>
                      <p className="font-medium">{config.evaluationName || 'Untitled Evaluation'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Temperature</p>
                      <p className="font-medium">{config.temperature}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Max Tokens</p>
                      <p className="font-medium">{config.maxTokens}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Timeout</p>
                      <p className="font-medium">{config.timeout}s</p>
                    </div>
                  </div>
                  {config.description && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-muted-foreground text-sm mb-1">Description</p>
                      <p className="text-sm">{config.description}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <Zap className="h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-medium">Ready to Launch</h4>
                    <p className="text-sm text-muted-foreground">
                      Estimated completion time: ~{selectedBenchmarks.length * 25} minutes
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardTitle>Create New Evaluation</CardTitle>
              <CardDescription>
                Step {currentStep} of {steps.length}: {steps[currentStep - 1].description}
              </CardDescription>
            </div>
            <div className="text-sm text-muted-foreground">
              {Math.round(progress)}% complete
            </div>
          </div>
          <Progress value={progress} className="h-2" />
          
          {/* Step indicators */}
          <div className="flex items-center justify-between mt-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm ${
                  currentStep > step.id 
                    ? 'bg-primary text-primary-foreground' 
                    : currentStep === step.id
                    ? 'bg-primary/20 text-primary border-2 border-primary'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {currentStep > step.id ? <Check className="h-4 w-4" /> : step.id}
                </div>
                <div className="ml-2 text-sm">
                  <div className={currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'}>
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-px w-16 mx-4 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </CardHeader>
      </Card>

      {/* Step Content */}
      <div className="min-h-[600px]">
        {renderStepContent()}
      </div>

      {/* Navigation */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Button>
            
            <div className="text-sm text-muted-foreground">
              {selectedModels.length} models, {selectedBenchmarks.length} benchmarks selected
            </div>

            <Button
              onClick={currentStep === steps.length ? handleCreateEvaluation : nextStep}
              disabled={!canProceed()}
              className="gap-2"
            >
              {currentStep === steps.length ? (
                <>
                  <Zap className="h-4 w-4" />
                  Launch Evaluation
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}