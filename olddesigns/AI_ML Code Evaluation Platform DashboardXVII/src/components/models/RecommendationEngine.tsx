import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Brain, 
  Target, 
  Zap, 
  DollarSign, 
  Shield, 
  Award,
  CheckCircle2,
  TrendingUp,
  Clock,
  ArrowRight,
  Sparkles,
  BarChart3
} from 'lucide-react';

interface RecommendationCriteria {
  task: 'coding' | 'analysis' | 'security' | 'general';
  priority: 'cost' | 'accuracy' | 'speed' | 'balanced';
  constraints: {
    maxCost?: number;
    minAccuracy?: number;
    maxResponseTime?: number;
  };
}

interface ModelRecommendationResult {
  model: string;
  provider: string;
  score: number;
  reasoning: string;
  pros: string[];
  cons: string[];
  metrics: {
    accuracy: number;
    speed: number;
    cost: number;
    reliability: number;
  };
  confidence: number;
}

interface RecommendationEngineProps {
  criteria: RecommendationCriteria;
  onRecommendationSelect: (model: string) => void;
  onCompareRecommendations: (models: string[]) => void;
}

// Mock recommendation data - in real app this would come from ML service
const generateRecommendations = (criteria: RecommendationCriteria): ModelRecommendationResult[] => {
  const baseRecommendations = [
    {
      model: "GPT-4 Turbo",
      provider: "OpenAI",
      score: 92,
      reasoning: "Excellent balance of accuracy and speed with comprehensive language understanding.",
      pros: ["High accuracy", "Fast responses", "Versatile", "Strong reasoning"],
      cons: ["Higher cost", "Rate limits"],
      metrics: { accuracy: 89, speed: 85, cost: 40, reliability: 96 },
      confidence: 94
    },
    {
      model: "Claude-3 Sonnet",
      provider: "Anthropic",
      score: 88,
      reasoning: "Great value proposition with strong safety features and reliable performance.",
      pros: ["Cost effective", "Safety focused", "Reliable", "Good reasoning"],
      cons: ["Slightly slower", "Limited availability"],
      metrics: { accuracy: 85, speed: 78, cost: 75, reliability: 94 },
      confidence: 91
    },
    {
      model: "Gemini Pro",
      provider: "Google",
      score: 79,
      reasoning: "Most cost-effective option with decent quality for standard tasks.",
      pros: ["Very low cost", "Fast responses", "Good availability"],
      cons: ["Lower accuracy", "Limited context"],
      metrics: { accuracy: 80, speed: 88, cost: 95, reliability: 91 },
      confidence: 85
    }
  ];

  // Adjust scores based on criteria
  return baseRecommendations.map(rec => {
    let adjustedScore = rec.score;
    
    switch (criteria.priority) {
      case 'cost':
        adjustedScore = (rec.score * 0.3) + (rec.metrics.cost * 0.7);
        break;
      case 'accuracy':
        adjustedScore = (rec.score * 0.3) + (rec.metrics.accuracy * 0.7);
        break;
      case 'speed':
        adjustedScore = (rec.score * 0.3) + (rec.metrics.speed * 0.7);
        break;
    }
    
    return { ...rec, score: Math.round(adjustedScore) };
  }).sort((a, b) => b.score - a.score);
};

export function RecommendationEngine({ 
  criteria, 
  onRecommendationSelect, 
  onCompareRecommendations 
}: RecommendationEngineProps) {
  const [recommendations, setRecommendations] = useState<ModelRecommendationResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRecommendations, setSelectedRecommendations] = useState<string[]>([]);

  useEffect(() => {
    const generateRecs = async () => {
      setIsLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      const results = generateRecommendations(criteria);
      setRecommendations(results);
      setIsLoading(false);
    };

    generateRecs();
  }, [criteria]);

  const getTaskIcon = (task: string) => {
    switch (task) {
      case 'coding': return Brain;
      case 'analysis': return BarChart3;
      case 'security': return Shield;
      default: return Target;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'cost': return DollarSign;
      case 'accuracy': return Target;
      case 'speed': return Zap;
      default: return Award;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-[#059669]';
    if (score >= 80) return 'text-[#0066CC]';
    if (score >= 70) return 'text-[#D97706]';
    return 'text-[#DC2626]';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-[#059669]/10 border-[#059669]/20';
    if (score >= 80) return 'bg-[#0066CC]/10 border-[#0066CC]/20';
    if (score >= 70) return 'bg-[#D97706]/10 border-[#D97706]/20';
    return 'bg-[#DC2626]/10 border-[#DC2626]/20';
  };

  const toggleSelection = (model: string) => {
    setSelectedRecommendations(prev => 
      prev.includes(model) 
        ? prev.filter(m => m !== model)
        : [...prev, model].slice(0, 3)
    );
  };

  if (isLoading) {
    return (
      <Card className="border-[#E5E7EB]">
        <CardContent className="p-8">
          <div className="text-center space-y-4">
            <div className="animate-spin h-8 w-8 border-2 border-[#0066CC] border-t-transparent rounded-full mx-auto" />
            <div>
              <h3 className="font-medium text-[#1A1A1A]">Analyzing Requirements</h3>
              <p className="text-sm text-[#6B7280]">Finding the best models for your needs...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const TaskIcon = getTaskIcon(criteria.task);
  const PriorityIcon = getPriorityIcon(criteria.priority);

  return (
    <div className="space-y-6">
      {/* Criteria Summary */}
      <Card className="border-[#E5E7EB]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#1A1A1A]">
            <Sparkles className="h-5 w-5 text-[#0066CC]" />
            Recommendation Criteria
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <TaskIcon className="h-4 w-4 text-[#0066CC]" />
              <div>
                <div className="text-sm font-medium text-[#1A1A1A] capitalize">{criteria.task}</div>
                <div className="text-xs text-[#6B7280]">Task Type</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <PriorityIcon className="h-4 w-4 text-[#0066CC]" />
              <div>
                <div className="text-sm font-medium text-[#1A1A1A] capitalize">{criteria.priority}</div>
                <div className="text-xs text-[#6B7280]">Priority</div>
              </div>
            </div>
            {criteria.constraints.maxCost && (
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-[#D97706]" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">${criteria.constraints.maxCost}</div>
                  <div className="text-xs text-[#6B7280]">Max Cost</div>
                </div>
              </div>
            )}
            {criteria.constraints.minAccuracy && (
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#059669]" />
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">{criteria.constraints.minAccuracy}%</div>
                  <div className="text-xs text-[#6B7280]">Min Accuracy</div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Selection Bar */}
      {selectedRecommendations.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-[#0066CC]/5 border border-[#E5E7EB] rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[#1A1A1A]">
              {selectedRecommendations.length} recommendation{selectedRecommendations.length > 1 ? 's' : ''} selected
            </span>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setSelectedRecommendations([])}
            >
              Clear
            </Button>
            <Button 
              size="sm"
              onClick={() => onCompareRecommendations(selectedRecommendations)}
              disabled={selectedRecommendations.length < 2}
              className="bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
            >
              Compare Selected
            </Button>
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <Card 
            key={rec.model} 
            className={`border-[#E5E7EB] hover:shadow-md transition-all duration-200 ${
              selectedRecommendations.includes(rec.model) ? 'bg-[#0066CC]/5 border-[#0066CC]' : ''
            }`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {index === 0 && (
                    <Badge className="bg-[#059669]/10 text-[#059669] border-[#059669]/20">
                      Best Match
                    </Badge>
                  )}
                  <div>
                    <CardTitle className="text-lg text-[#1A1A1A]">{rec.model}</CardTitle>
                    <CardDescription className="text-[#6B7280]">{rec.provider}</CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${getScoreColor(rec.score)}`}>
                    {rec.score}
                  </div>
                  <div className="text-xs text-[#6B7280]">Match Score</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Reasoning */}
              <p className="text-sm text-[#6B7280]">{rec.reasoning}</p>

              {/* Metrics */}
              <div className="grid grid-cols-4 gap-4">
                {Object.entries(rec.metrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-lg font-semibold text-[#1A1A1A]">{value}%</div>
                    <div className="text-xs text-[#6B7280] capitalize">{key}</div>
                  </div>
                ))}
              </div>

              {/* Pros & Cons */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-[#059669] mb-2">Pros</h4>
                  <ul className="space-y-1">
                    {rec.pros.map((pro, i) => (
                      <li key={i} className="text-xs text-[#6B7280] flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-[#059669]" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#DC2626] mb-2">Cons</h4>
                  <ul className="space-y-1">
                    {rec.cons.map((con, i) => (
                      <li key={i} className="text-xs text-[#6B7280] flex items-center gap-1">
                        <div className="h-3 w-3 rounded-full bg-[#DC2626] flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Confidence */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B7280]">Confidence</span>
                  <span className="text-[#1A1A1A] font-medium">{rec.confidence}%</span>
                </div>
                <Progress value={rec.confidence} className="w-full" />
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button 
                  className="flex-1 bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
                  onClick={() => onRecommendationSelect(rec.model)}
                >
                  Select Model
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => toggleSelection(rec.model)}
                  className={selectedRecommendations.includes(rec.model) ? 'bg-[#0066CC]/10 border-[#0066CC]' : ''}
                >
                  {selectedRecommendations.includes(rec.model) ? '✓' : '+'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}