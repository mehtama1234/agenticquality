import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  useFormValidation, 
  ValidatedInput, 
  ValidationRule,
  CostEstimator,
  TimeEstimator
} from '../common/FormValidation';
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
  Database,
  Play,
  X,
  AlertTriangle,
  Clock,
  TrendingUp,
  Info
} from 'lucide-react';
import { cn } from '../ui/utils';

// Available models with compatibility info
const availableModels = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    costPerToken: 0.00003,
    compatibility: ['code-analysis', 'security', 'performance'],
    incompatibleWith: ['gemini-pro'], // Example incompatibility
    estimatedCost: 120,
    strengths: ['High accuracy', 'Complex reasoning'],
    limitations: ['Higher cost', 'Slower response']
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude-3-Sonnet',
    provider: 'Anthropic',
    costPerToken: 0.000015,
    compatibility: ['security', 'code-review', 'maintainability'],
    incompatibleWith: [],
    estimatedCost: 65,
    strengths: ['Security analysis', 'Code review'],
    limitations: ['Moderate performance']
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude-3-Haiku',
    provider: 'Anthropic',
    costPerToken: 0.0000025,
    compatibility: ['performance', 'cost-optimization'],
    incompatibleWith: [],
    estimatedCost: 25,
    strengths: ['Fast', 'Cost-effective'],
    limitations: ['Lower accuracy']
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    costPerToken: 0.000001,
    compatibility: ['performance', 'scalability'],
    incompatibleWith: ['gpt-4'], // Example incompatibility
    estimatedCost: 15,
    strengths: ['Very low cost', 'Fast processing'],
    limitations: ['Inconsistent quality']
  }
];

const experimentTypes = [
  {
    id: 'model-comparison',
    name: 'Model Comparison',
    description: 'Compare performance across multiple models',
    requiredModels: 2,
    estimatedDuration: '2-4 hours',
    complexity: 'medium'
  },
  {
    id: 'performance-test',
    name: 'Performance Test',
    description: 'Evaluate model performance on benchmarks',
    requiredModels: 1,
    estimatedDuration: '1-2 hours',
    complexity: 'low'
  },
  {
    id: 'cost-analysis',
    name: 'Cost Analysis',
    description: 'Analyze cost-effectiveness',
    requiredModels: 2,
    estimatedDuration: '3-6 hours',
    complexity: 'high'
  }
];

interface ExperimentConfig {
  name: string;
  type: string;
  description: string;
  selectedModels: string[];
  dataset: string;
  budgetLimit: number;
  complexity: 'low' | 'medium' | 'high';
  tests: string[];
}

interface EnhancedExperimentDesignerProps {
  onClose: () => void;
  onLaunch: (config: ExperimentConfig) => void;
}

export function EnhancedExperimentDesigner({ onClose, onLaunch }: EnhancedExperimentDesignerProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const { fields, validations, isDirty, updateField, validateAllFields } = useFormValidation();
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [incompatibilityWarnings, setIncompatibilityWarnings] = useState<string[]>([]);

  // Validation rules
  const nameRules: ValidationRule[] = [
    { type: 'required', message: 'Experiment name is required' },
    { type: 'minLength', value: 3, message: 'Name should be at least 3 characters' },
    { 
      type: 'custom', 
      value: (value: string) => {
        if (/experiment|test|analysis/i.test(value)) {
          return { isValid: true, level: 'success' as const, message: 'Good descriptive name!' };
        }
        return { isValid: false, level: 'warning' as const, message: 'Consider a more descriptive name' };
      },
      level: 'warning',
      message: 'Consider including keywords like "experiment", "test", or "analysis"'
    }
  ];

  const descriptionRules: ValidationRule[] = [
    { type: 'required', message: 'Description is required' },
    { type: 'minLength', value: 20, message: 'Description should be at least 20 characters for clarity' }
  ];

  // Check model compatibility
  useEffect(() => {
    const warnings: string[] = [];
    const selectedModelData = availableModels.filter(m => selectedModels.includes(m.id));
    
    for (let i = 0; i < selectedModelData.length; i++) {
      for (let j = i + 1; j < selectedModelData.length; j++) {
        const model1 = selectedModelData[i];
        const model2 = selectedModelData[j];
        
        if (model1.incompatibleWith.includes(model2.id)) {
          warnings.push(`${model1.name} and ${model2.name} may have compatibility issues`);
        }
      }
    }
    
    setIncompatibilityWarnings(warnings);
  }, [selectedModels]);

  // Calculate selections for cost/time estimators
  const selections = {
    models: selectedModels,
    complexity: fields.complexity || 'medium',
    tests: fields.tests || [],
    frequency: 'medium'
  };

  const getSelectedExperimentType = () => {
    return experimentTypes.find(t => t.id === fields.type);
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return fields.name?.trim() && fields.type && fields.description?.trim();
      case 2:
        const expType = getSelectedExperimentType();
        return selectedModels.length >= (expType?.requiredModels || 1);
      case 3:
        return fields.dataset && fields.budgetLimit;
      default:
        return true;
    }
  };

  const handleModelToggle = (modelId: string) => {
    setSelectedModels(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    );
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Define Your Experiment</h3>
        
        <div className="space-y-4">
          {/* Experiment Name */}
          <div>
            <Label htmlFor="name" className="text-sm font-medium">Experiment Name</Label>
            <ValidatedInput
              name="name"
              value={fields.name || ''}
              onChange={(value) => updateField('name', value, nameRules)}
              validation={validations.name}
              isDirty={isDirty.name}
              placeholder="e.g., GPT-4 vs Claude Security Analysis"
              className="mt-1"
            />
          </div>

          {/* Experiment Type */}
          <div>
            <Label className="text-sm font-medium">Experiment Type</Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
              {experimentTypes.map((type) => (
                <motion.div
                  key={type.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    type="button"
                    onClick={() => updateField('type', type.id)}
                    className={cn(
                      'w-full p-4 text-left border rounded-lg transition-all',
                      fields.type === type.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20'
                        : 'border-border hover:border-blue-300'
                    )}
                  >
                    <h4 className="font-medium">{type.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{type.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {type.estimatedDuration}
                      </Badge>
                      <Badge variant="outline" className="text-xs capitalize">
                        {type.complexity}
                      </Badge>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description" className="text-sm font-medium">Description</Label>
            <ValidatedInput
              name="description"
              value={fields.description || ''}
              onChange={(value) => updateField('description', value, descriptionRules)}
              validation={validations.description}
              isDirty={isDirty.description}
              placeholder="Describe what you want to test and analyze..."
              className="mt-1"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Select Models</h3>
        
        {getSelectedExperimentType() && (
          <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium">
                This experiment requires at least {getSelectedExperimentType()?.requiredModels} model(s)
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableModels.map((model) => {
            const isSelected = selectedModels.includes(model.id);
            const isIncompatible = selectedModels.some(selectedId => {
              const selectedModel = availableModels.find(m => m.id === selectedId);
              return selectedModel?.incompatibleWith.includes(model.id);
            });

            return (
              <motion.div
                key={model.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className={cn(
                    'cursor-pointer transition-all border-2',
                    isSelected 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20'
                      : isIncompatible
                      ? 'border-red-300 bg-red-50 dark:bg-red-950/20'
                      : 'border-border hover:border-blue-300'
                  )}
                  onClick={() => !isIncompatible && handleModelToggle(model.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">{model.name}</CardTitle>
                        <CardDescription>{model.provider}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        {isIncompatible && (
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                        )}
                        {isSelected && (
                          <Check className="h-4 w-4 text-blue-500" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm">
                        <div className="font-medium text-green-600">
                          ~${model.estimatedCost}/month
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Strengths</div>
                        <div className="flex flex-wrap gap-1">
                          {model.strengths.slice(0, 2).map((strength, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {strength}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {isIncompatible && (
                        <div className="text-xs text-red-600 flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" />
                          Incompatible with selected models
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Compatibility Warnings */}
        <AnimatePresence>
          {incompatibilityWarnings.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <span className="font-medium text-yellow-800 dark:text-yellow-200">
                  Compatibility Warnings
                </span>
              </div>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                {incompatibilityWarnings.map((warning, idx) => (
                  <li key={idx}>• {warning}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Configure Parameters</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {/* Dataset Selection */}
            <div>
              <Label className="text-sm font-medium">Dataset</Label>
              <Select value={fields.dataset || ''} onValueChange={(value) => updateField('dataset', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select dataset" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="humaneval">HumanEval (164 problems)</SelectItem>
                  <SelectItem value="mbpp">MBPP (974 problems)</SelectItem>
                  <SelectItem value="security">Security Benchmarks</SelectItem>
                  <SelectItem value="custom">Custom Codebase</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Budget Limit */}
            <div>
              <Label className="text-sm font-medium">
                Budget Limit: ${fields.budgetLimit || 100}
              </Label>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={fields.budgetLimit || 100}
                onChange={(e) => updateField('budgetLimit', Number(e.target.value))}
                className="mt-2 w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>$10</span>
                <span>$1000</span>
              </div>
            </div>

            {/* Complexity */}
            <div>
              <Label className="text-sm font-medium">Test Complexity</Label>
              <RadioGroup 
                value={fields.complexity || 'medium'} 
                onValueChange={(value) => updateField('complexity', value)}
                className="mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="low" />
                  <Label htmlFor="low" className="text-sm">Low - Basic tests</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="text-sm">Medium - Comprehensive tests</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="high" />
                  <Label htmlFor="high" className="text-sm">High - Exhaustive analysis</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="space-y-4">
            {/* Cost Estimator */}
            <CostEstimator selections={selections} />
            
            {/* Time Estimator */}
            <TimeEstimator selections={selections} />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Review & Launch</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Experiment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <span className="text-sm font-medium">Name: </span>
              <span className="text-sm">{fields.name}</span>
            </div>
            <div>
              <span className="text-sm font-medium">Type: </span>
              <span className="text-sm">{getSelectedExperimentType()?.name}</span>
            </div>
            <div>
              <span className="text-sm font-medium">Models: </span>
              <div className="flex flex-wrap gap-1 mt-1">
                {selectedModels.map(modelId => {
                  const model = availableModels.find(m => m.id === modelId);
                  return (
                    <Badge key={modelId} variant="secondary" className="text-xs">
                      {model?.name}
                    </Badge>
                  );
                })}
              </div>
            </div>
            <div>
              <span className="text-sm font-medium">Budget: </span>
              <span className="text-sm">${fields.budgetLimit}</span>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <CostEstimator selections={selections} />
          <TimeEstimator selections={selections} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Design Experiment</CardTitle>
              <CardDescription>Create a comprehensive AI model evaluation</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between mt-6">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors',
                  step < currentStep 
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : step === currentStep
                    ? 'border-blue-500 text-blue-500'
                    : 'border-muted text-muted-foreground'
                )}>
                  {step < currentStep ? <Check className="h-4 w-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={cn(
                    'w-16 h-0.5 mx-2 transition-colors',
                    step < currentStep ? 'bg-blue-500' : 'bg-muted'
                  )} />
                )}
              </div>
            ))}
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderStep4()}
            </motion.div>
          </AnimatePresence>
        </CardContent>

        <CardContent className="border-t bg-muted/30 flex items-center justify-between p-6">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>

          <div className="text-sm text-muted-foreground">
            Step {currentStep} of 4
          </div>

          {currentStep < 4 ? (
            <Button
              onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
              disabled={!canProceedToNextStep()}
              className="gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={() => onLaunch({
                name: fields.name,
                type: fields.type,
                description: fields.description,
                selectedModels,
                dataset: fields.dataset,
                budgetLimit: fields.budgetLimit,
                complexity: fields.complexity || 'medium',
                tests: fields.tests || []
              })}
              disabled={!canProceedToNextStep()}
              className="gap-2 bg-green-600 hover:bg-green-700"
            >
              <Play className="h-4 w-4" />
              Launch Experiment
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}