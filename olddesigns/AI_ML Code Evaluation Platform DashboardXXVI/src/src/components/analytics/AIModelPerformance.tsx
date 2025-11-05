import React, { useState } from 'react';
import { useAIModelPerformance } from '../../data/hooks/useMetrics';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { TrendingUp, TrendingDown, Cpu, Target, Clock, FileText, ArrowRight, Star, RefreshCw } from 'lucide-react';

interface AIModelPerformanceProps {
  selectedTimeframe?: 'week' | 'month' | 'quarter';
  onModelSelect?: (model: string) => void;
  onViewDetails?: (model: string, analyzer: string) => void;
}

export function AIModelPerformance({
  selectedTimeframe = 'week',
  onModelSelect,
  onViewDetails
}: AIModelPerformanceProps) {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'score' | 'issues' | 'trend'>('score');

  const { models, loading, error, topPerformer, averageScore, totalIssues } = useAIModelPerformance(sortBy);

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-4">{error}</p>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-[#059669]" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-[#DC2626]" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-[#6B7280]" />;
    }
  };

  const ModelScoreCard = ({ model }: { model: any }) => (
    <Card 
      className={`border-[#E5E7EB] p-4 cursor-pointer ${
        selectedModel === model.model ? 'ring-2 ring-[#0066CC]' : ''
      }`}
      onClick={() => {
        setSelectedModel(model.model);
        onModelSelect?.(model.model);
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${model.color}20` }}
          >
            <Cpu className="h-4 w-4" style={{ color: model.color }} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-[#1A1A1A]">{model.model}</h3>
            <div className="flex items-center gap-1 mt-1">
              {getTrendIcon(model.trend)}
              <span className="text-xs text-[#6B7280]">
                {model.trend === 'up' ? 'Improving' : model.trend === 'down' ? 'Declining' : 'Stable'}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-medium text-[#1A1A1A]">{model.score}</div>
          <div className="text-xs text-[#6B7280]">Quality Score</div>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-[#6B7280]">Issues Found</span>
          <span className="font-medium text-[#1A1A1A]">{model.issues.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#6B7280]">Files Analyzed</span>
          <span className="font-medium text-[#1A1A1A]">{model.totalAnalyzed.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#6B7280]">Avg Response</span>
          <span className="font-medium text-[#1A1A1A]">{model.avgTime}</span>
        </div>
      </div>

      {/* Strengths */}
      <div className="mt-3">
        <div className="text-xs font-medium text-[#059669] mb-1">Strengths</div>
        <div className="flex flex-wrap gap-1">
          {model.strengths.slice(0, 2).map((strength: string, index: number) => (
            <Badge key={index} className="bg-[#059669]/10 text-[#059669] text-xs">
              {strength}
            </Badge>
          ))}
        </div>
      </div>

      {/* Weaknesses */}
      <div className="mt-2">
        <div className="text-xs font-medium text-[#D97706] mb-1">Areas to Improve</div>
        <div className="flex flex-wrap gap-1">
          {model.weaknesses.slice(0, 2).map((weakness: string, index: number) => (
            <Badge key={index} className="bg-[#D97706]/10 text-[#D97706] text-xs">
              {weakness}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-[#1A1A1A] flex items-center gap-2">
            <Star className="h-5 w-5 text-[#0066CC]" />
            AI Model Code Quality
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Compare AI model performance across all code analyzers
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#6B7280]">Sort by:</span>
          {(['score', 'issues', 'trend'] as const).map((sort) => (
            <Button
              key={sort}
              size="sm"
              variant={sortBy === sort ? 'default' : 'outline'}
              onClick={() => setSortBy(sort)}
              className={sortBy === sort ? 'bg-[#0066CC] text-white' : ''}
            >
              {sort.charAt(0).toUpperCase() + sort.slice(1)}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Model Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {models.map((model) => (
          <ModelScoreCard key={model.model} model={model} />
        ))}
      </div>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Performers */}
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-base font-medium text-[#1A1A1A] mb-3 flex items-center gap-2">
            <Target className="h-4 w-4 text-[#059669]" />
            Top Performers
          </h3>
          <div className="space-y-2">
            {models.slice(0, 3).map((model, index) => (
              <div key={model.model} className="flex items-center justify-between p-2 rounded">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white ${
                    index === 0 ? 'bg-[#059669]' : index === 1 ? 'bg-[#0066CC]' : 'bg-[#D97706]'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-sm font-medium text-[#1A1A1A]">{model.model}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-[#1A1A1A]">{model.score}</div>
                  <div className="text-xs text-[#6B7280]">{model.issues} issues</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Key Metrics */}
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-base font-medium text-[#1A1A1A] mb-3 flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#0066CC]" />
            Key Metrics
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-[#6B7280]">Average Quality Score</span>
              <span className="text-sm font-medium text-[#1A1A1A]">
                {averageScore.toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#6B7280]">Total Issues Found</span>
              <span className="text-sm font-medium text-[#1A1A1A]">
                {totalIssues.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#6B7280]">Files Analyzed</span>
              <span className="text-sm font-medium text-[#1A1A1A]">
                {models.reduce((sum, m) => sum + m.totalAnalyzed, 0).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#6B7280]">Models Improving</span>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-[#059669]" />
                <span className="text-sm font-medium text-[#059669]">
                  {models.filter(m => m.trend === 'up').length}/{models.length}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Model Comparison Table */}
      <Card className="border-[#E5E7EB] p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-[#1A1A1A]">
            Detailed Comparison
          </h2>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => onViewDetails?.('all', 'all')}
          >
            View Full Report
            <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="text-left text-sm font-medium text-[#6B7280] pb-3">Model</th>
                <th className="text-right text-sm font-medium text-[#6B7280] pb-3">Score</th>
                <th className="text-right text-sm font-medium text-[#6B7280] pb-3">Issues</th>
                <th className="text-right text-sm font-medium text-[#6B7280] pb-3">Accuracy</th>
                <th className="text-right text-sm font-medium text-[#6B7280] pb-3">Reliability</th>
                <th className="text-center text-sm font-medium text-[#6B7280] pb-3">Trend</th>
              </tr>
            </thead>
            <tbody>
              {models.map((model) => (
                <tr key={model.model} className="border-b border-[#E5E7EB] last:border-b-0">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${model.color}20` }}
                      >
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: model.color }} />
                      </div>
                      <span className="text-sm font-medium text-[#1A1A1A]">{model.model}</span>
                    </div>
                  </td>
                  <td className="text-right py-3">
                    <span className="text-sm font-medium text-[#1A1A1A]">{model.score}</span>
                  </td>
                  <td className="text-right py-3">
                    <span className="text-sm text-[#6B7280]">{model.issues}</span>
                  </td>
                  <td className="text-right py-3">
                    <span className="text-sm text-[#6B7280]">{model.accuracy}%</span>
                  </td>
                  <td className="text-right py-3">
                    <span className="text-sm text-[#6B7280]">{model.reliability}%</span>
                  </td>
                  <td className="text-center py-3">
                    {getTrendIcon(model.trend)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export default AIModelPerformance;