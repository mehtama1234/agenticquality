import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Star, TrendingUp, TrendingDown, DollarSign, Clock, Zap, Eye } from 'lucide-react';

interface Model {
  id: string;
  name: string;
  version: string;
  status: 'active' | 'paused' | 'inactive';
  pricing: number;
  contextWindow: number;
  accuracy: number;
  speed: number;
  reliability: number;
  lastEvaluation: string;
  totalEvaluations: number;
  trend: 'up' | 'down' | 'stable';
  provider: string;
  providerLogo: string;
}

interface ModelSelectorProps {
  models: Model[];
  selectedModel?: string;
  onModelSelect: (modelId: string) => void;
  onCompare?: (modelIds: string[]) => void;
}

export function ModelSelector({ models, selectedModel, onModelSelect, onCompare }: ModelSelectorProps) {
  const [comparisonList, setComparisonList] = useState<string[]>([]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-[#059669]/10 text-[#059669] border-[#059669]/20">Active</Badge>;
      case 'paused':
        return <Badge className="bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20">Paused</Badge>;
      case 'inactive':
        return <Badge className="bg-[#6B7280]/10 text-[#6B7280] border-[#6B7280]/20">Inactive</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-[#059669]" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-[#DC2626]" />;
      default:
        return <div className="h-4 w-4" />;
    }
  };

  const toggleComparison = (modelId: string) => {
    setComparisonList(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId].slice(0, 3) // Max 3 models for comparison
    );
  };

  const handleCompare = () => {
    if (onCompare && comparisonList.length >= 2) {
      onCompare(comparisonList);
    }
  };

  return (
    <div className="space-y-4">
      {/* Comparison Bar */}
      {comparisonList.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-[#0066CC]/5 border border-[#E5E7EB] rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[#1A1A1A]">
              {comparisonList.length} model{comparisonList.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex gap-1">
              {comparisonList.map(modelId => {
                const model = models.find(m => m.id === modelId);
                return model && (
                  <Badge key={modelId} variant="outline" className="text-xs">
                    {model.name}
                  </Badge>
                );
              })}
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setComparisonList([])}
            >
              Clear
            </Button>
            <Button 
              size="sm"
              onClick={handleCompare}
              disabled={comparisonList.length < 2}
              className="bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
            >
              Compare Models
            </Button>
          </div>
        </div>
      )}

      {/* Model Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {models.map((model) => (
          <Card 
            key={model.id} 
            className={`hover:shadow-md transition-all duration-200 cursor-pointer ${
              selectedModel === model.id ? 'ring-2 ring-[#0066CC] border-[#0066CC]' : ''
            } ${comparisonList.includes(model.id) ? 'bg-[#0066CC]/5' : ''}`}
            onClick={() => onModelSelect(model.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{model.providerLogo}</span>
                  <div>
                    <CardTitle className="text-base text-[#1A1A1A]">{model.name}</CardTitle>
                    <CardDescription className="text-xs text-[#6B7280]">
                      {model.provider} • {model.version}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {getTrendIcon(model.trend)}
                  {getStatusBadge(model.status)}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-lg font-semibold text-[#1A1A1A]">{model.accuracy}%</div>
                  <div className="text-xs text-[#6B7280]">Accuracy</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-[#1A1A1A]">{model.speed}s</div>
                  <div className="text-xs text-[#6B7280]">Speed</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-[#1A1A1A]">{model.reliability}%</div>
                  <div className="text-xs text-[#6B7280]">Reliability</div>
                </div>
              </div>

              {/* Cost & Context */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-[#6B7280]">
                  <DollarSign className="h-3 w-3" />
                  <span>${model.pricing}/1K tokens</span>
                </div>
                <div className="flex items-center gap-1 text-[#6B7280]">
                  <Eye className="h-3 w-3" />
                  <span>{model.contextWindow.toLocaleString()}</span>
                </div>
              </div>

              {/* Last Evaluation */}
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>Last eval: {model.lastEvaluation}</span>
                </div>
                <span>{model.totalEvaluations} evaluations</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button 
                  size="sm" 
                  className="flex-1 bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
                  onClick={(e) => {
                    e.stopPropagation();
                    onModelSelect(model.id);
                  }}
                >
                  Select Model
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleComparison(model.id);
                  }}
                  className={comparisonList.includes(model.id) ? 'bg-[#0066CC]/10 border-[#0066CC]' : ''}
                >
                  {comparisonList.includes(model.id) ? '✓' : '+'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}