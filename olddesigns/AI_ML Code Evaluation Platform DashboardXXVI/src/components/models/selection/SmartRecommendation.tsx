import { useState } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Label } from '../../ui/label';
import { Slider } from '../../ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { RadioGroup, RadioGroupItem } from '../../ui/radio-group';
import { 
  Lightbulb, 
  Star, 
  TrendingUp, 
  DollarSign,
  Clock,
  CheckCircle,
  Zap,
  BarChart3,
  Target,
  Cpu,
  Brain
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

interface SmartRecommendationProps {
  models: Model[];
  onModelSelect: (modelId: string) => void;
}

interface RecommendationCriteria {
  taskType: string;
  budget: number;
  qualityRequirements: number;
  contextSize: number;
  responseTime: 'fast' | 'balanced' | 'thorough';
  priorityFactors: string[];
}

interface Recommendation {
  model: Model;
  score: number;
  reasons: string[];
  tradeoffs: {
    pros: string[];
    cons: string[];
  };
  estimatedCost: number;
}

export function SmartRecommendation({ models, onModelSelect }: SmartRecommendationProps) {
  const [criteria, setCriteria] = useState<RecommendationCriteria>({
    taskType: '',
    budget: 100,
    qualityRequirements: 80,
    contextSize: 16,
    responseTime: 'balanced',
    priorityFactors: []
  });
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const taskTypes = [
    { value: 'code_generation', label: 'Code Generation', icon: '💻' },
    { value: 'chat_assistant', label: 'Chat Assistant', icon: '💬' },
    { value: 'content_writing', label: 'Content Writing', icon: '✍️' },
    { value: 'data_analysis', label: 'Data Analysis', icon: '📊' },
    { value: 'research', label: 'Research & Analysis', icon: '🔍' },
    { value: 'creative_writing', label: 'Creative Writing', icon: '🎨' },
    { value: 'translation', label: 'Translation', icon: '🌐' },
    { value: 'summarization', label: 'Summarization', icon: '📝' }
  ];

  const priorityFactors = [
    { value: 'cost', label: 'Low Cost', icon: DollarSign },
    { value: 'speed', label: 'Fast Response', icon: Zap },
    { value: 'accuracy', label: 'High Accuracy', icon: Target },
    { value: 'context', label: 'Large Context', icon: Cpu },
    { value: 'reliability', label: 'Reliability', icon: CheckCircle },
    { value: 'creativity', label: 'Creativity', icon: Brain }
  ];

  const generateRecommendations = async () => {
    setIsGenerating(true);
    
    try {
      // In a real implementation, this would call the API
      const response = await fetch('http://localhost:47890/api/v1/models/recommend', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // Add query parameters for the criteria
      });

      let recommendationData;
      
      if (response.ok) {
        recommendationData = await response.json();
      } else {
        throw new Error('API call failed');
      }
      
      setRecommendations(recommendationData.recommendations || []);
    } catch (error) {
      console.error('Error getting recommendations:', error);
      
      // Fallback to mock recommendation logic
      const mockRecommendations = generateMockRecommendations();
      setRecommendations(mockRecommendations);
    } finally {
      setIsGenerating(false);
      setShowResults(true);
    }
  };

  const generateMockRecommendations = (): Recommendation[] => {
    // Simple scoring algorithm based on criteria
    const scoredModels = models.map(model => {
      let score = 0;
      const reasons: string[] = [];
      const pros: string[] = [];
      const cons: string[] = [];

      // Task type scoring
      switch (criteria.taskType) {
        case 'code_generation':
          score += model.performance.coding * 0.4;
          if (model.performance.coding >= 90) reasons.push('Excellent coding capabilities');
          break;
        case 'creative_writing':
          score += model.performance.creative * 0.4;
          if (model.performance.creative >= 90) reasons.push('Outstanding creative writing skills');
          break;
        case 'research':
          score += model.performance.reasoning * 0.4;
          if (model.performance.reasoning >= 90) reasons.push('Superior reasoning abilities');
          break;
        default:
          score += model.performance.overallScore * 0.4;
      }

      // Budget consideration
      const costScore = Math.max(0, 100 - (model.pricing.inputTokens * 1000));
      score += costScore * 0.2;
      if (model.pricing.inputTokens * 1000 <= criteria.budget) {
        reasons.push('Fits within budget');
        pros.push('Cost-effective');
      } else {
        cons.push('Above budget');
      }

      // Quality requirements
      if (model.performance.overallScore >= criteria.qualityRequirements) {
        score += 20;
        reasons.push('Meets quality requirements');
        pros.push('High quality output');
      } else {
        cons.push('May not meet quality standards');
      }

      // Context window
      if (model.capabilities.contextWindow >= criteria.contextSize * 1000) {
        score += 10;
        pros.push('Large context window');
      }

      // Response time preferences
      switch (criteria.responseTime) {
        case 'fast':
          score += model.performance.speed * 0.1;
          if (model.performance.speed >= 90) pros.push('Very fast responses');
          break;
        case 'thorough':
          score += (100 - model.performance.speed) * 0.05;
          if (model.performance.speed <= 80) pros.push('Thorough, detailed responses');
          break;
      }

      // Priority factors
      criteria.priorityFactors.forEach(factor => {
        switch (factor) {
          case 'cost':
            if (model.pricing.inputTokens <= 0.001) pros.push('Very affordable');
            break;
          case 'speed':
            if (model.performance.speed >= 90) pros.push('Lightning fast');
            break;
          case 'accuracy':
            if (model.performance.overallScore >= 95) pros.push('Highly accurate');
            break;
        }
      });

      // Add general pros/cons
      if (model.status === 'stable') pros.push('Production ready');
      if (model.popularityScore >= 90) pros.push('Widely trusted');
      if (model.capabilities.supportedModalities.length > 1) pros.push('Multimodal capabilities');

      const estimatedCost = (criteria.budget * 30) * (model.pricing.inputTokens * 1000) / 100;

      return {
        model,
        score: Math.min(100, score),
        reasons: reasons.slice(0, 3),
        tradeoffs: {
          pros: pros.slice(0, 4),
          cons: cons.slice(0, 3)
        },
        estimatedCost
      };
    });

    return scoredModels
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  };

  const formatCost = (cost: number) => {
    return `$${cost.toFixed(2)}/month`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-muted-foreground';
  };

  if (showResults) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-foreground">Recommendations</h2>
            <p className="text-sm text-muted-foreground">
              Based on your requirements for {taskTypes.find(t => t.value === criteria.taskType)?.label || 'your task'}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setShowResults(false);
              setRecommendations([]);
            }}
          >
            New Search
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => (
            <Card key={rec.model.id} className={`p-6 ${index === 0 ? 'ring-2 ring-primary' : ''}`}>
              {index === 0 && (
                <Badge className="mb-4 gap-1">
                  <Star className="h-3 w-3" />
                  Best Match
                </Badge>
              )}
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-medium text-foreground">{rec.model.name}</h3>
                  <p className="text-sm text-muted-foreground">{rec.model.provider}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    <span className={`text-sm font-medium ${getScoreColor(rec.score)}`}>
                      {rec.score.toFixed(0)}% Match
                    </span>
                  </div>
                  <Badge variant="outline">{formatCost(rec.estimatedCost)}</Badge>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Why recommended:</h4>
                  <ul className="space-y-1">
                    {rec.reasons.map((reason, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle className="h-3 w-3 text-success mt-0.5 flex-shrink-0" />
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-xs font-medium text-success mb-1">Pros</h5>
                    <ul className="space-y-1">
                      {rec.tradeoffs.pros.slice(0, 2).map((pro, i) => (
                        <li key={i} className="text-xs text-muted-foreground">• {pro}</li>
                      ))}
                    </ul>
                  </div>
                  {rec.tradeoffs.cons.length > 0 && (
                    <div>
                      <h5 className="text-xs font-medium text-warning mb-1">Considerations</h5>
                      <ul className="space-y-1">
                        {rec.tradeoffs.cons.slice(0, 2).map((con, i) => (
                          <li key={i} className="text-xs text-muted-foreground">• {con}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <Button 
                  className="w-full"
                  variant={index === 0 ? 'default' : 'outline'}
                  onClick={() => onModelSelect(rec.model.id)}
                >
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-medium text-foreground">Smart Model Recommendations</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Tell us about your project and we'll recommend the perfect AI model
        </p>
      </div>

      <Card className="p-6 space-y-6">
        {/* Task Type */}
        <div className="space-y-3">
          <Label className="text-base font-medium">What are you building?</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {taskTypes.map(type => (
              <Card
                key={type.value}
                className={`p-3 cursor-pointer transition-colors ${
                  criteria.taskType === type.value ? 'ring-2 ring-primary bg-primary/5' : 'hover:bg-muted/50'
                }`}
                onClick={() => setCriteria({ ...criteria, taskType: type.value })}
              >
                <div className="text-center space-y-1">
                  <div className="text-lg">{type.icon}</div>
                  <div className="text-sm font-medium text-foreground">{type.label}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-3">
          <Label className="text-base font-medium">Monthly Budget</Label>
          <div className="space-y-2">
            <Slider
              value={[criteria.budget]}
              onValueChange={(value) => setCriteria({ ...criteria, budget: value[0] })}
              max={500}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>$10</span>
              <span className="font-medium text-foreground">${criteria.budget}/month</span>
              <span>$500+</span>
            </div>
          </div>
        </div>

        {/* Quality Requirements */}
        <div className="space-y-3">
          <Label className="text-base font-medium">Quality Requirements</Label>
          <div className="space-y-2">
            <Slider
              value={[criteria.qualityRequirements]}
              onValueChange={(value) => setCriteria({ ...criteria, qualityRequirements: value[0] })}
              max={100}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Good enough</span>
              <span className="font-medium text-foreground">{criteria.qualityRequirements}%</span>
              <span>Best possible</span>
            </div>
          </div>
        </div>

        {/* Context Size */}
        <div className="space-y-3">
          <Label className="text-base font-medium">Context Size Needs</Label>
          <div className="space-y-2">
            <Slider
              value={[criteria.contextSize]}
              onValueChange={(value) => setCriteria({ ...criteria, contextSize: value[0] })}
              min={4}
              max={200}
              step={4}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Short docs</span>
              <span className="font-medium text-foreground">{criteria.contextSize}K tokens</span>
              <span>Very long docs</span>
            </div>
          </div>
        </div>

        {/* Response Time */}
        <div className="space-y-3">
          <Label className="text-base font-medium">Response Time Preference</Label>
          <RadioGroup
            value={criteria.responseTime}
            onValueChange={(value: any) => setCriteria({ ...criteria, responseTime: value })}
            className="grid grid-cols-3 gap-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="fast" id="fast" />
              <Label htmlFor="fast" className="cursor-pointer">
                <div>
                  <div className="font-medium">Fast</div>
                  <div className="text-xs text-muted-foreground">Speed over depth</div>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="balanced" id="balanced" />
              <Label htmlFor="balanced" className="cursor-pointer">
                <div>
                  <div className="font-medium">Balanced</div>
                  <div className="text-xs text-muted-foreground">Good speed & quality</div>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="thorough" id="thorough" />
              <Label htmlFor="thorough" className="cursor-pointer">
                <div>
                  <div className="font-medium">Thorough</div>
                  <div className="text-xs text-muted-foreground">Quality over speed</div>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Priority Factors */}
        <div className="space-y-3">
          <Label className="text-base font-medium">Priority Factors (optional)</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {priorityFactors.map(factor => {
              const Icon = factor.icon;
              const isSelected = criteria.priorityFactors.includes(factor.value);
              
              return (
                <Card
                  key={factor.value}
                  className={`p-3 cursor-pointer transition-colors ${
                    isSelected ? 'ring-2 ring-primary bg-primary/5' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => {
                    const newFactors = isSelected
                      ? criteria.priorityFactors.filter(f => f !== factor.value)
                      : [...criteria.priorityFactors, factor.value];
                    setCriteria({ ...criteria, priorityFactors: newFactors });
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{factor.label}</span>
                    {isSelected && <CheckCircle className="h-4 w-4 text-primary ml-auto" />}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <Button 
          className="w-full gap-2" 
          onClick={generateRecommendations}
          disabled={!criteria.taskType || isGenerating}
        >
          {isGenerating ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-background border-t-transparent rounded-full" />
              Analyzing...
            </>
          ) : (
            <>
              <Star className="h-4 w-4" />
              Get Recommendations
            </>
          )}
        </Button>
      </Card>
    </div>
  );
}