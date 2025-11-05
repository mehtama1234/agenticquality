import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { Slider } from '../../ui/slider';
import { RadioGroup, RadioGroupItem } from '../../ui/radio-group';
import { Label } from '../../ui/label';
import { 
  ArrowRight, 
  ArrowLeft, 
  Star, 
  Zap, 
  Target,
  DollarSign,
  Clock,
  CheckCircle,
  Sparkles
} from 'lucide-react';

interface Model {
  id: string;
  name: string;
  provider: string;
  version: string;
  description: string;
  pricing: {
    inputTokens: number;
    outputTokens: number;
    currency: string;
  };
  capabilities: {
    contextWindow: number;
    maxOutputTokens: number;
    supportedModalities: string[];
    languages: string[];
  };
  performance: {
    overallScore: number;
    reasoning: number;
    coding: number;
    creative: number;
    speed: number;
  };
  useCases: string[];
  popularityScore: number;
  releaseDate: string;
  status: 'stable' | 'beta' | 'preview';
}

interface QuickSelectionWizardProps {
  models: Model[];
  isOpen: boolean;
  onClose: () => void;
  onComplete: (modelId: string) => void;
}

interface WizardState {
  step: number;
  useCase: string;
  budget: number;
  responseTime: 'fast' | 'balanced' | 'quality';
  quality: number;
  contextSize: number;
}

export function QuickSelectionWizard({ models, isOpen, onClose, onComplete }: QuickSelectionWizardProps) {
  const [state, setState] = useState<WizardState>({
    step: 1,
    useCase: '',
    budget: 100,
    responseTime: 'balanced',
    quality: 80,
    contextSize: 16
  });

  const [recommendations, setRecommendations] = useState<Model[]>([]);

  const useCases = [
    {
      id: 'web-app',
      title: 'Web Application',
      description: 'React, Vue, Angular development',
      icon: '🌐',
      requirements: { speed: 80, quality: 90, cost: 70 }
    },
    {
      id: 'cli-tool',
      title: 'CLI Tool',
      description: 'Command-line applications, scripts',
      icon: '⚡',
      requirements: { speed: 90, quality: 80, cost: 80 }
    },
    {
      id: 'data-science',
      title: 'Data Science',
      description: 'Python, ML, data analysis',
      icon: '📊',
      requirements: { speed: 60, quality: 95, cost: 50 }
    },
    {
      id: 'mobile-app',
      title: 'Mobile App',
      description: 'iOS, Android, React Native',
      icon: '📱',
      requirements: { speed: 70, quality: 85, cost: 70 }
    },
    {
      id: 'system-programming',
      title: 'Systems Programming',
      description: 'C, Rust, performance-critical code',
      icon: '⚙️',
      requirements: { speed: 50, quality: 95, cost: 60 }
    },
    {
      id: 'api-development',
      title: 'API Development',
      description: 'REST APIs, microservices',
      icon: '🔗',
      requirements: { speed: 80, quality: 85, cost: 70 }
    }
  ];

  const generateRecommendations = () => {
    const selectedUseCase = useCases.find(uc => uc.id === state.useCase);
    if (!selectedUseCase) return;

    // Score models based on wizard inputs
    const scoredModels = models.map(model => {
      let score = 0;
      const reasons: string[] = [];

      // Use case specific scoring
      switch (state.useCase) {
        case 'web-app':
          score += model.performance.speed * 0.4;
          score += model.performance.overallScore * 0.3;
          score += (100 - model.pricing.inputTokens * 1000) * 0.3;
          break;
        case 'cli-tool':
          score += model.performance.speed * 0.5;
          score += model.performance.reasoning * 0.3;
          score += model.performance.overallScore * 0.2;
          break;
        case 'data-science':
          score += model.performance.reasoning * 0.5;
          score += model.performance.overallScore * 0.3;
          score += (model.capabilities.contextWindow / 1000) * 0.2;
          break;
        case 'mobile-app':
          score += model.performance.creative * 0.4;
          score += model.performance.overallScore * 0.4;
          score += model.performance.speed * 0.2;
          break;
        case 'system-programming':
          score += model.performance.coding * 0.6;
          score += model.performance.overallScore * 0.4;
          break;
        case 'api-development':
          score += model.performance.overallScore * 0.4;
          score += model.capabilities.languages.length * 5;
          score += model.performance.speed * 0.3;
          break;
      }

      // Budget consideration
      const costScore = Math.max(0, 100 - (model.pricing.inputTokens * 1000));
      if (model.pricing.inputTokens * 1000 <= state.budget / 10) {
        score += 20;
        reasons.push('Fits budget');
      }

      // Response time preference
      switch (state.responseTime) {
        case 'fast':
          score += model.performance.speed * 0.3;
          break;
        case 'quality':
          score += model.performance.overallScore * 0.3;
          break;
        case 'balanced':
          score += (model.performance.speed + model.performance.overallScore) * 0.15;
          break;
      }

      // Quality requirements
      if (model.performance.overallScore >= state.quality) {
        score += 15;
        reasons.push('Meets quality standards');
      }

      // Context size
      if (model.capabilities.contextWindow >= state.contextSize * 1000) {
        score += 10;
        reasons.push('Large enough context');
      }

      return { ...model, wizardScore: score, wizardReasons: reasons };
    });

    const topModels = scoredModels
      .sort((a, b) => b.wizardScore - a.wizardScore)
      .slice(0, 3);

    setRecommendations(topModels);
    setState(prev => ({ ...prev, step: 4 }));
  };

  const nextStep = () => {
    if (state.step === 3) {
      generateRecommendations();
    } else {
      setState(prev => ({ ...prev, step: prev.step + 1 }));
    }
  };

  const prevStep = () => {
    setState(prev => ({ ...prev, step: prev.step - 1 }));
  };

  const canProceed = () => {
    switch (state.step) {
      case 1:
        return state.useCase !== '';
      case 2:
      case 3:
        return true;
      default:
        return false;
    }
  };

  const getStepTitle = () => {
    switch (state.step) {
      case 1:
        return 'What are you coding?';
      case 2:
        return 'Development Budget & Context';
      case 3:
        return 'Code Performance Preferences';
      case 4:
        return 'Perfect Code Models';
      default:
        return '';
    }
  };

  const getStepDescription = () => {
    switch (state.step) {
      case 1:
        return 'Choose your primary development project type';
      case 2:
        return 'Set your budget and context size for development';
      case 3:
        return 'Configure your code quality and speed preferences';
      case 4:
        return 'Here are the best AI models for your coding project';
      default:
        return '';
    }
  };

  const formatCost = (model: Model) => {
    const monthlyCost = (state.budget / 10) * (model.pricing.inputTokens * 1000);
    return `~$${monthlyCost.toFixed(0)}/month`;
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {useCases.map(useCase => (
          <Card
            key={useCase.id}
            className={`p-4 cursor-pointer transition-all hover:shadow-md ${
              state.useCase === useCase.id 
                ? 'ring-2 ring-primary bg-primary/5' 
                : 'hover:bg-muted/50'
            }`}
            onClick={() => setState(prev => ({ ...prev, useCase: useCase.id }))}
          >
            <div className="text-center space-y-2">
              <div className="text-2xl">{useCase.icon}</div>
              <h3 className="text-sm font-medium text-foreground">{useCase.title}</h3>
              <p className="text-xs text-muted-foreground">{useCase.description}</p>
            </div>
            {state.useCase === useCase.id && (
              <div className="mt-3 flex justify-center">
                <CheckCircle className="h-4 w-4 text-primary" />
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">Development Budget</Label>
        <div className="space-y-2">
          <Slider
            value={[state.budget]}
            onValueChange={(value) => setState(prev => ({ ...prev, budget: value[0] }))}
            max={500}
            step={10}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>$10</span>
            <span className="font-medium text-foreground">${state.budget}/month</span>
            <span>$500+</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-base font-medium">Code Context Size</Label>
        <div className="space-y-2">
          <Slider
            value={[state.contextSize]}
            onValueChange={(value) => setState(prev => ({ ...prev, contextSize: value[0] }))}
            min={4}
            max={200}
            step={4}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Small functions</span>
            <span className="font-medium text-foreground">{state.contextSize}K tokens</span>
            <span>Large codebases</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">Code Generation Priority</Label>
        <RadioGroup
          value={state.responseTime}
          onValueChange={(value: any) => setState(prev => ({ ...prev, responseTime: value }))}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="fast" id="fast" />
            <Label htmlFor="fast" className="cursor-pointer">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <span className="font-medium">Fast Coding</span>
                </div>
                <div className="text-xs text-muted-foreground">Quick iterations</div>
              </div>
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="balanced" id="balanced" />
            <Label htmlFor="balanced" className="cursor-pointer">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  <span className="font-medium">Balanced</span>
                </div>
                <div className="text-xs text-muted-foreground">Speed & code quality</div>
              </div>
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="quality" id="quality" />
            <Label htmlFor="quality" className="cursor-pointer">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  <span className="font-medium">High Quality</span>
                </div>
                <div className="text-xs text-muted-foreground">Best code quality</div>
              </div>
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <Label className="text-base font-medium">Minimum Code Quality Score</Label>
        <div className="space-y-2">
          <Slider
            value={[state.quality]}
            onValueChange={(value) => setState(prev => ({ ...prev, quality: value[0] }))}
            max={100}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Functional code</span>
            <span className="font-medium text-foreground">{state.quality}% minimum</span>
            <span>Production-ready</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="text-lg font-medium text-foreground">Perfect Matches Found!</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Based on your requirements for {useCases.find(uc => uc.id === state.useCase)?.title}
        </p>
      </div>

      <div className="space-y-4">
        {recommendations.map((model, index) => (
          <Card 
            key={model.id} 
            className={`p-6 cursor-pointer transition-all hover:shadow-lg ${
              index === 0 ? 'ring-2 ring-primary bg-primary/5' : ''
            }`}
            onClick={() => onComplete(model.id)}
          >
            {index === 0 && (
              <Badge className="mb-4 gap-1">
                <Star className="h-3 w-3" />
                Best Match
              </Badge>
            )}
            
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-medium text-foreground">{model.name}</h3>
                  <p className="text-sm text-muted-foreground">{model.provider}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{formatCost(model)}</div>
                  <div className="text-xs text-muted-foreground">Estimated cost</div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">{model.description}</p>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-warning" />
                  <span className="text-sm font-medium">{model.performance.overallScore}/100</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Speed: {model.performance.speed}/100</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">${(model.pricing.inputTokens * 1000).toFixed(2)}/1K</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {(model as any).wizardReasons?.slice(0, 3).map((reason: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {reason}
                  </Badge>
                ))}
              </div>

              <Button 
                className="w-full gap-2"
                variant={index === 0 ? 'default' : 'outline'}
              >
                <CheckCircle className="h-4 w-4" />
                Select {model.name}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            Quick Model Selection
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Step {state.step} of 4</span>
              <span className="text-muted-foreground">{Math.round((state.step / 4) * 100)}% complete</span>
            </div>
            <Progress value={(state.step / 4) * 100} className="h-2" />
          </div>

          {/* Step Header */}
          <div className="text-center space-y-2">
            <h2 className="text-lg font-medium text-foreground">{getStepTitle()}</h2>
            <p className="text-sm text-muted-foreground">{getStepDescription()}</p>
          </div>

          {/* Step Content */}
          <div className="min-h-[300px]">
            {state.step === 1 && renderStep1()}
            {state.step === 2 && renderStep2()}
            {state.step === 3 && renderStep3()}
            {state.step === 4 && renderStep4()}
          </div>

          {/* Navigation */}
          {state.step < 4 && (
            <div className="flex items-center justify-between pt-4 border-t">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={state.step === 1}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              
              <Button
                onClick={nextStep}
                disabled={!canProceed()}
                className="gap-2"
              >
                {state.step === 3 ? 'Get Recommendations' : 'Next'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          {state.step === 4 && (
            <div className="flex items-center justify-center pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => setState(prev => ({ ...prev, step: 1, useCase: '', recommendations: [] }))}
              >
                Start Over
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}