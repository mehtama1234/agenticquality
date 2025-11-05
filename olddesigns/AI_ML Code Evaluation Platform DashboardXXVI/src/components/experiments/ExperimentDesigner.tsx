import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Slider } from '../ui/slider';
import { 
  ChevronLeft,
  ChevronRight,
  Check,
  AlertCircle,
  Target,
  Brain,
  Shield,
  Zap,
  DollarSign,
  Activity,
  Wrench,
  Calendar,
  Database,
  FileText,
  Clock,
  TrendingUp,
  Sparkles,
  Play,
  X,
  Info
} from 'lucide-react';

// Experiment types
const experimentTypes = [
  {
    id: 'model-comparison',
    name: 'Model Comparison',
    description: 'Compare performance across multiple models on the same task',
    icon: Brain,
    estimatedDuration: '2-4 hours'
  },
  {
    id: 'performance-test',
    name: 'Performance Test',
    description: 'Evaluate model performance on specific benchmarks',
    icon: TrendingUp,
    estimatedDuration: '1-2 hours'
  },
  {
    id: 'cost-analysis',
    name: 'Cost Analysis',
    description: 'Analyze cost-effectiveness and token efficiency',
    icon: DollarSign,
    estimatedDuration: '3-6 hours'
  },
  {
    id: 'pattern-discovery',
    name: 'Pattern Discovery',
    description: 'Discover patterns and anti-patterns in code analysis',
    icon: Target,
    estimatedDuration: '4-8 hours'
  }
];

// Available models with 6D capabilities
const availableModels = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    costPerToken: 0.00003,
    capabilities: {
      correctness: 87,
      security: 85,
      performance: 82,
      maintainability: 86,
      cost: 45,
      scalability: 84
    },
    strengths: ['High accuracy', 'Complex reasoning', 'Code generation'],
    limitations: ['Higher cost', 'Slower response times'],
    estimatedCost: '$0.12 per 1K tokens'
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude-3-Sonnet',
    provider: 'Anthropic',
    costPerToken: 0.000015,
    capabilities: {
      correctness: 84,
      security: 89,
      performance: 80,
      maintainability: 88,
      cost: 75,
      scalability: 82
    },
    strengths: ['Security analysis', 'Code review', 'Documentation'],
    limitations: ['Moderate performance', 'Limited API availability'],
    estimatedCost: '$0.045 per 1K tokens'
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude-3-Haiku',
    provider: 'Anthropic',
    costPerToken: 0.0000025,
    capabilities: {
      correctness: 78,
      security: 82,
      performance: 85,
      maintainability: 83,
      cost: 95,
      scalability: 88
    },
    strengths: ['Fast responses', 'Cost-effective', 'Good for simple tasks'],
    limitations: ['Lower accuracy', 'Limited complex reasoning'],
    estimatedCost: '$0.0075 per 1K tokens'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    costPerToken: 0.000001,
    capabilities: {
      correctness: 79,
      security: 73,
      performance: 92,
      maintainability: 81,
      cost: 98,
      scalability: 90
    },
    strengths: ['Very low cost', 'Fast processing', 'Good scalability'],
    limitations: ['Lower security analysis', 'Inconsistent quality'],
    estimatedCost: '$0.003 per 1K tokens'
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5-Turbo',
    provider: 'OpenAI',
    costPerToken: 0.000002,
    capabilities: {
      correctness: 76,
      security: 68,
      performance: 75,
      maintainability: 78,
      cost: 92,
      scalability: 86
    },
    strengths: ['Good balance', 'Reliable', 'Wide availability'],
    limitations: ['Lower accuracy', 'Limited advanced features'],
    estimatedCost: '$0.006 per 1K tokens'
  }
];

// Available datasets
const availableDatasets = [
  {
    id: 'humaneval',
    name: 'HumanEval',
    description: 'Python programming problems with test cases',
    size: '164 problems',
    focus: 'Code correctness and functionality'
  },
  {
    id: 'mbpp',
    name: 'MBPP',
    description: 'Mostly Basic Python Problems',
    size: '974 problems',
    focus: 'Basic programming skills'
  },
  {
    id: 'security-benchmarks',
    name: 'Security Benchmarks',
    description: 'Code security vulnerability detection',
    size: '500+ samples',
    focus: 'Security analysis and vulnerability detection'
  },
  {
    id: 'performance-suite',
    name: 'Performance Suite',
    description: 'Algorithm optimization challenges',
    size: '200 problems',
    focus: 'Performance optimization and efficiency'
  },
  {
    id: 'custom-codebase',
    name: 'Custom Codebase',
    description: 'Your uploaded code repository',
    size: 'Variable',
    focus: 'Real-world code analysis'
  }
];

// 6D dimensions
const dimensions = [
  { key: 'correctness', label: 'Correctness', color: '#3B82F6', icon: Target },
  { key: 'security', label: 'Security', color: '#EF4444', icon: Shield },
  { key: 'performance', label: 'Performance', color: '#10B981', icon: Zap },
  { key: 'maintainability', label: 'Maintainability', color: '#8B5CF6', icon: Wrench },
  { key: 'cost', label: 'Cost Efficiency', color: '#F59E0B', icon: DollarSign },
  { key: 'scalability', label: 'Scalability', color: '#06B6D4', icon: Activity },
];

interface ExperimentConfig {
  // Step 1: Objective
  name: string;
  type: string;
  description: string;
  successCriteria: string[];
  
  // Step 2: Models
  selectedModels: string[];
  
  // Step 3: Parameters
  dataset: string;
  focusDimensions: string[];
  budgetLimit: number;
  timeLimit: number;
  sampleSize: number;
  
  // Calculated
  estimatedCost: number;
  estimatedDuration: string;
}

interface ExperimentDesignerProps {
  onClose: () => void;
  onLaunch: (config: ExperimentConfig) => void;
}

export function ExperimentDesigner({ onClose, onLaunch }: ExperimentDesignerProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [config, setConfig] = useState<ExperimentConfig>({
    name: '',
    type: '',
    description: '',
    successCriteria: [''],
    selectedModels: [],
    dataset: '',
    focusDimensions: ['correctness', 'security', 'performance'],
    budgetLimit: 100,
    timeLimit: 240, // minutes
    sampleSize: 100,
    estimatedCost: 0,
    estimatedDuration: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { number: 1, title: 'Define Objective', icon: Target },
    { number: 2, title: 'Select Models', icon: Brain },
    { number: 3, title: 'Configure Parameters', icon: Database },
    { number: 4, title: 'Review & Launch', icon: Play }
  ];

  // Validation functions
  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!config.name.trim()) {
      newErrors.name = 'Experiment name is required';
    }
    
    if (!config.type) {
      newErrors.type = 'Experiment type is required';
    }
    
    if (!config.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (config.successCriteria.filter(c => c.trim()).length === 0) {
      newErrors.successCriteria = 'At least one success criterion is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (config.selectedModels.length === 0) {
      newErrors.models = 'At least one model must be selected';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!config.dataset) {
      newErrors.dataset = 'Dataset selection is required';
    }
    
    if (config.focusDimensions.length === 0) {
      newErrors.dimensions = 'At least one dimension must be selected';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Calculate estimated cost and duration
  const calculateEstimates = () => {
    const selectedModelData = availableModels.filter(m => config.selectedModels.includes(m.id));
    const avgCostPerToken = selectedModelData.reduce((sum, model) => sum + model.costPerToken, 0) / selectedModelData.length;
    const estimatedTokens = config.sampleSize * 1000; // Rough estimate
    const totalCost = avgCostPerToken * estimatedTokens * selectedModelData.length;
    
    const baseDuration = config.sampleSize / 10; // Base minutes
    const modelMultiplier = selectedModelData.length;
    const dimensionMultiplier = config.focusDimensions.length / 3;
    const totalDuration = Math.round(baseDuration * modelMultiplier * dimensionMultiplier);
    
    return {
      cost: totalCost,
      duration: totalDuration < 60 ? `${totalDuration} min` : `${Math.round(totalDuration / 60)} hr ${totalDuration % 60} min`
    };
  };

  const handleNext = () => {
    let isValid = false;
    
    switch (currentStep) {
      case 1:
        isValid = validateStep1();
        break;
      case 2:
        isValid = validateStep2();
        break;
      case 3:
        isValid = validateStep3();
        break;
      default:
        isValid = true;
    }
    
    if (isValid && currentStep < 4) {
      setCurrentStep(currentStep + 1);
      
      // Calculate estimates when moving to step 4
      if (currentStep === 3) {
        const estimates = calculateEstimates();
        setConfig(prev => ({
          ...prev,
          estimatedCost: estimates.cost,
          estimatedDuration: estimates.duration
        }));
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleLaunch = () => {
    onLaunch(config);
  };

  const addSuccessCriterion = () => {
    setConfig(prev => ({
      ...prev,
      successCriteria: [...prev.successCriteria, '']
    }));
  };

  const updateSuccessCriterion = (index: number, value: string) => {
    setConfig(prev => ({
      ...prev,
      successCriteria: prev.successCriteria.map((c, i) => i === index ? value : c)
    }));
  };

  const removeSuccessCriterion = (index: number) => {
    setConfig(prev => ({
      ...prev,
      successCriteria: prev.successCriteria.filter((_, i) => i !== index)
    }));
  };

  const toggleModel = (modelId: string) => {
    setConfig(prev => ({
      ...prev,
      selectedModels: prev.selectedModels.includes(modelId)
        ? prev.selectedModels.filter(id => id !== modelId)
        : [...prev.selectedModels, modelId]
    }));
  };

  const toggleDimension = (dimensionKey: string) => {
    setConfig(prev => ({
      ...prev,
      focusDimensions: prev.focusDimensions.includes(dimensionKey)
        ? prev.focusDimensions.filter(d => d !== dimensionKey)
        : [...prev.focusDimensions, dimensionKey]
    }));
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto mx-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Experiment Designer
              </CardTitle>
              <CardDescription>
                Design and configure AI experiments for comprehensive code analysis
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between mt-6">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep > step.number 
                    ? 'bg-primary border-primary text-primary-foreground' 
                    : currentStep === step.number
                    ? 'border-primary text-primary'
                    : 'border-muted text-muted-foreground'
                }`}>
                  {currentStep > step.number ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                <div className={`ml-3 ${index < steps.length - 1 ? 'mr-6' : ''}`}>
                  <div className={`font-medium text-sm ${
                    currentStep >= step.number ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-px mx-4 ${
                    currentStep > step.number ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <Progress value={(currentStep / 4) * 100} className="mt-4" />
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Step 1: Define Objective */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Define Your Experiment</h3>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="exp-name">Experiment Name *</Label>
                    <Input
                      id="exp-name"
                      placeholder="e.g., Security Analysis Comparison Q1 2024"
                      value={config.name}
                      onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
                      className={errors.name ? 'border-destructive' : ''}
                    />
                    {errors.name && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        {errors.name}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label>Experiment Type *</Label>
                    <RadioGroup
                      value={config.type}
                      onValueChange={(value) => setConfig(prev => ({ ...prev, type: value }))}
                      className="mt-2"
                    >
                      {experimentTypes.map((type) => (
                        <div key={type.id} className="flex items-center space-x-2">
                          <RadioGroupItem value={type.id} id={type.id} />
                          <Label htmlFor={type.id} className="flex-1 cursor-pointer">
                            <div className="flex items-center gap-3">
                              <type.icon className="h-4 w-4" />
                              <div>
                                <div className="font-medium">{type.name}</div>
                                <div className="text-sm text-muted-foreground">{type.description}</div>
                                <div className="text-xs text-muted-foreground">
                                  Estimated duration: {type.estimatedDuration}
                                </div>
                              </div>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                    {errors.type && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        {errors.type}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="exp-description">Description *</Label>
                    <Textarea
                      id="exp-description"
                      placeholder="Describe the goals and scope of this experiment..."
                      rows={3}
                      value={config.description}
                      onChange={(e) => setConfig(prev => ({ ...prev, description: e.target.value }))}
                      className={errors.description ? 'border-destructive' : ''}
                    />
                    {errors.description && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        {errors.description}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <Label>Success Criteria *</Label>
                      <Button variant="outline" size="sm" onClick={addSuccessCriterion}>
                        Add Criterion
                      </Button>
                    </div>
                    <div className="space-y-2 mt-2">
                      {config.successCriteria.map((criterion, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Input
                            placeholder={`Success criterion ${index + 1}`}
                            value={criterion}
                            onChange={(e) => updateSuccessCriterion(index, e.target.value)}
                          />
                          {config.successCriteria.length > 1 && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeSuccessCriterion(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                    {errors.successCriteria && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        {errors.successCriteria}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Select Models */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Select Models for Testing</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose the AI models you want to include in your experiment. Each model's 6D capabilities are shown below.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableModels.map((model) => (
                    <Card key={model.id} className={`cursor-pointer transition-colors ${
                      config.selectedModels.includes(model.id) ? 'ring-2 ring-primary' : ''
                    }`}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Checkbox
                              checked={config.selectedModels.includes(model.id)}
                              onCheckedChange={() => toggleModel(model.id)}
                            />
                            <div>
                              <CardTitle className="text-base">{model.name}</CardTitle>
                              <CardDescription>{model.provider}</CardDescription>
                            </div>
                          </div>
                          <Badge variant="secondary">{model.estimatedCost}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {/* 6D Capabilities */}
                        <div className="space-y-2 mb-4">
                          <div className="text-sm font-medium">6D Capabilities</div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            {dimensions.map((dim) => {
                              const score = model.capabilities[dim.key as keyof typeof model.capabilities];
                              return (
                                <div key={dim.key} className="flex items-center justify-between">
                                  <span className="text-muted-foreground">{dim.label}</span>
                                  <span className="font-medium" style={{ color: dim.color }}>
                                    {score}%
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Strengths and Limitations */}
                        <div className="space-y-2">
                          <div>
                            <div className="text-xs font-medium text-green-600 mb-1">Strengths</div>
                            <div className="text-xs text-muted-foreground">
                              {model.strengths.join(', ')}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs font-medium text-amber-600 mb-1">Limitations</div>
                            <div className="text-xs text-muted-foreground">
                              {model.limitations.join(', ')}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {errors.models && (
                  <div className="flex items-center gap-1 mt-4 text-sm text-destructive">
                    <AlertCircle className="h-3 w-3" />
                    {errors.models}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Configure Parameters */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Configure Experiment Parameters</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Dataset Selection *</Label>
                      <Select value={config.dataset} onValueChange={(value) => setConfig(prev => ({ ...prev, dataset: value }))}>
                        <SelectTrigger className={errors.dataset ? 'border-destructive' : ''}>
                          <SelectValue placeholder="Choose a dataset" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableDatasets.map((dataset) => (
                            <SelectItem key={dataset.id} value={dataset.id}>
                              <div>
                                <div className="font-medium">{dataset.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {dataset.description} • {dataset.size}
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.dataset && (
                        <div className="flex items-center gap-1 mt-1 text-sm text-destructive">
                          <AlertCircle className="h-3 w-3" />
                          {errors.dataset}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label>Sample Size</Label>
                      <div className="space-y-2">
                        <Slider
                          value={[config.sampleSize]}
                          onValueChange={(value) => setConfig(prev => ({ ...prev, sampleSize: value[0] }))}
                          max={1000}
                          min={10}
                          step={10}
                        />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>10 samples</span>
                          <span className="font-medium">{config.sampleSize} samples</span>
                          <span>1000 samples</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label>Budget Limit (USD)</Label>
                      <Input
                        type="number"
                        min="1"
                        max="1000"
                        value={config.budgetLimit}
                        onChange={(e) => setConfig(prev => ({ ...prev, budgetLimit: parseInt(e.target.value) || 0 }))}
                      />
                    </div>

                    <div>
                      <Label>Time Limit (minutes)</Label>
                      <Select 
                        value={config.timeLimit.toString()} 
                        onValueChange={(value) => setConfig(prev => ({ ...prev, timeLimit: parseInt(value) }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                          <SelectItem value="240">4 hours</SelectItem>
                          <SelectItem value="480">8 hours</SelectItem>
                          <SelectItem value="1440">24 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>Focus Dimensions *</Label>
                    <div className="space-y-3 mt-2">
                      {dimensions.map((dimension) => (
                        <div key={dimension.key} className="flex items-center space-x-2">
                          <Checkbox
                            id={dimension.key}
                            checked={config.focusDimensions.includes(dimension.key)}
                            onCheckedChange={() => toggleDimension(dimension.key)}
                          />
                          <Label htmlFor={dimension.key} className="flex items-center gap-2 cursor-pointer">
                            <dimension.icon 
                              className="h-4 w-4" 
                              style={{ color: dimension.color }}
                            />
                            <span>{dimension.label}</span>
                          </Label>
                        </div>
                      ))}
                    </div>
                    {errors.dimensions && (
                      <div className="flex items-center gap-1 mt-2 text-sm text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        {errors.dimensions}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review & Launch */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Review Experiment Configuration</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Experiment Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Experiment Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="text-sm font-medium">Name</div>
                        <div className="text-sm text-muted-foreground">{config.name}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Type</div>
                        <div className="text-sm text-muted-foreground">
                          {experimentTypes.find(t => t.id === config.type)?.name}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Description</div>
                        <div className="text-sm text-muted-foreground">{config.description}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Success Criteria</div>
                        <ul className="text-sm text-muted-foreground list-disc list-inside">
                          {config.successCriteria.filter(c => c.trim()).map((criterion, index) => (
                            <li key={index}>{criterion}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Configuration Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Configuration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="text-sm font-medium">Selected Models ({config.selectedModels.length})</div>
                        <div className="text-sm text-muted-foreground">
                          {config.selectedModels.map(modelId => 
                            availableModels.find(m => m.id === modelId)?.name
                          ).join(', ')}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Dataset</div>
                        <div className="text-sm text-muted-foreground">
                          {availableDatasets.find(d => d.id === config.dataset)?.name}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Focus Dimensions ({config.focusDimensions.length})</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {config.focusDimensions.map(dimKey => {
                            const dim = dimensions.find(d => d.key === dimKey);
                            return (
                              <Badge key={dimKey} variant="outline" style={{ borderColor: dim?.color, color: dim?.color }}>
                                {dim?.label}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Sample Size</div>
                        <div className="text-sm text-muted-foreground">{config.sampleSize} samples</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Cost and Duration Estimates */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Estimated Cost
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-primary">
                        ${config.estimatedCost.toFixed(2)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Budget: ${config.budgetLimit}
                      </div>
                      {config.estimatedCost > config.budgetLimit && (
                        <div className="text-sm text-destructive mt-1">
                          ⚠️ Exceeds budget limit
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Estimated Duration
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-primary">
                        {config.estimatedDuration}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Limit: {Math.floor(config.timeLimit / 60)}h {config.timeLimit % 60}m
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Expected Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm space-y-1">
                        <div>• Model performance comparison</div>
                        <div>• 6D dimension analysis</div>
                        <div>• Cost-effectiveness metrics</div>
                        <div>• Detailed insights report</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Warning if cost exceeds budget */}
                {config.estimatedCost > config.budgetLimit && (
                  <Card className="border-destructive bg-destructive/10">
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 text-destructive">
                        <AlertCircle className="h-4 w-4" />
                        <span className="font-medium">Budget Warning</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        The estimated cost (${config.estimatedCost.toFixed(2)}) exceeds your budget limit (${config.budgetLimit}). 
                        Consider reducing the sample size or selecting fewer models.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <Separator />
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            {currentStep < 4 ? (
              <Button onClick={handleNext} className="gap-2">
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button 
                onClick={handleLaunch} 
                className="gap-2 bg-gradient-to-r from-primary to-blue-600"
                disabled={config.estimatedCost > config.budgetLimit}
              >
                <Play className="h-4 w-4" />
                Launch Experiment
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}