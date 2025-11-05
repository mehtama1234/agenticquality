import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { TrendingUp, TrendingDown, Brain, Target, Clock, FileText, ArrowRight, Sparkles } from 'lucide-react';

interface ModelScore {
  model: string;
  score: number;
  issues: number;
  trend: 'up' | 'down' | 'stable';
  color: string;
  totalAnalyzed: number;
  avgTime: string;
  strengths: string[];
  weaknesses: string[];
}

interface AnalyzerPerformance {
  analyzer: string;
  category: string;
  models: {
    [key: string]: {
      score: number;
      issues: number;
      performance: 'excellent' | 'good' | 'fair' | 'poor';
    };
  };
}

interface AIModelPerformanceProps {
  models?: ModelScore[];
  analyzers?: AnalyzerPerformance[];
  selectedTimeframe?: 'week' | 'month' | 'quarter';
  onModelSelect?: (model: string) => void;
  onViewDetails?: (model: string, analyzer: string) => void;
}

export function AIModelPerformance({
  models,
  analyzers,
  selectedTimeframe = 'week',
  onModelSelect,
  onViewDetails
}: AIModelPerformanceProps) {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'score' | 'issues' | 'trend'>('score');

  // Sample model data if none provided
  const defaultModels: ModelScore[] = [
    {
      model: 'GPT-4',
      score: 82.5,
      issues: 234,
      trend: 'up',
      color: '#0066CC',
      totalAnalyzed: 1247,
      avgTime: '3.2s',
      strengths: ['Complex reasoning', 'Code documentation', 'Error handling'],
      weaknesses: ['Performance optimization', 'Memory usage']
    },
    {
      model: 'Claude 3',
      score: 85.3,
      issues: 189,
      trend: 'up',
      color: '#22C55E',
      totalAnalyzed: 1156,
      avgTime: '2.8s',
      strengths: ['Security patterns', 'Code structure', 'Type safety'],
      weaknesses: ['Bundle optimization', 'Async patterns']
    },
    {
      model: 'Gemini Pro',
      score: 78.9,
      issues: 267,
      trend: 'down',
      color: '#F59E0B',
      totalAnalyzed: 1089,
      avgTime: '4.1s',
      strengths: ['Testing coverage', 'API design', 'Documentation'],
      weaknesses: ['Security vulnerabilities', 'Complexity management']
    },
    {
      model: 'LLaMA 2',
      score: 76.4,
      issues: 298,
      trend: 'stable',
      color: '#71717A',
      totalAnalyzed: 967,
      avgTime: '5.2s',
      strengths: ['Naming conventions', 'Code duplication detection'],
      weaknesses: ['Advanced patterns', 'Performance analysis', 'Security']
    }
  ];

  // Sample analyzer performance data
  const defaultAnalyzers: AnalyzerPerformance[] = [
    {
      analyzer: 'Security Analyzer',
      category: 'Security & Risk',
      models: {
        'GPT-4': { score: 78, issues: 23, performance: 'good' },
        'Claude 3': { score: 89, issues: 15, performance: 'excellent' },
        'Gemini Pro': { score: 72, issues: 31, performance: 'fair' },
        'LLaMA 2': { score: 65, issues: 42, performance: 'poor' }
      }
    },
    {
      analyzer: 'Performance Analyzer',
      category: 'Performance',
      models: {
        'GPT-4': { score: 85, issues: 18, performance: 'excellent' },
        'Claude 3': { score: 79, issues: 24, performance: 'good' },
        'Gemini Pro': { score: 81, issues: 22, performance: 'good' },
        'LLaMA 2': { score: 74, issues: 35, performance: 'fair' }
      }
    },
    {
      analyzer: 'Code Quality',
      category: 'Code Quality',
      models: {
        'GPT-4': { score: 88, issues: 12, performance: 'excellent' },
        'Claude 3': { score: 91, issues: 8, performance: 'excellent' },
        'Gemini Pro': { score: 83, issues: 19, performance: 'good' },
        'LLaMA 2': { score: 79, issues: 28, performance: 'good' }
      }
    },
    {
      analyzer: 'Test Coverage',
      category: 'Testing',
      models: {
        'GPT-4': { score: 82, issues: 15, performance: 'good' },
        'Claude 3': { score: 84, issues: 13, performance: 'good' },
        'Gemini Pro': { score: 88, issues: 9, performance: 'excellent' },
        'LLaMA 2': { score: 76, issues: 22, performance: 'fair' }
      }
    }
  ];

  const displayModels = models || defaultModels;
  const displayAnalyzers = analyzers || defaultAnalyzers;

  // Sort models based on selected criteria
  const sortedModels = [...displayModels].sort((a, b) => {
    switch (sortBy) {
      case 'score':
        return b.score - a.score;
      case 'issues':
        return a.issues - b.issues; // Lower issues is better
      case 'trend':
        const trendOrder = { up: 3, stable: 2, down: 1 };
        return trendOrder[b.trend] - trendOrder[a.trend];
      default:
        return 0;
    }
  });

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-[#22C55E]" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-[#DC2626]" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-[#71717A]" />;
    }
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'excellent': return '#22C55E';
      case 'good': return '#0066CC';
      case 'fair': return '#F59E0B';
      case 'poor': return '#DC2626';
      default: return '#71717A';
    }
  };

  const ModelScoreCard = ({ model }: { model: ModelScore }) => (
    <Card 
      className={`border-[#E5E7EB] p-4 hover:shadow-md transition-all cursor-pointer ${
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
            <Brain className="h-4 w-4" style={{ color: model.color }} />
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
        <div className="text-xs font-medium text-[#22C55E] mb-1">Strengths</div>
        <div className="flex flex-wrap gap-1">
          {model.strengths.slice(0, 2).map((strength, index) => (
            <Badge key={index} className="bg-[#22C55E]/10 text-[#22C55E] text-xs">
              {strength}
            </Badge>
          ))}
        </div>
      </div>

      {/* Weaknesses */}
      <div className="mt-2">
        <div className="text-xs font-medium text-[#F59E0B] mb-1">Areas to Improve</div>
        <div className="flex flex-wrap gap-1">
          {model.weaknesses.slice(0, 2).map((weakness, index) => (
            <Badge key={index} className="bg-[#F59E0B]/10 text-[#F59E0B] text-xs">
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
          <h1 className="text-xl font-medium text-[#1A1A1A] flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#0066CC]" />
            AI Model Code Quality
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Compare AI model performance across all {displayAnalyzers.length} code analyzers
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
        {sortedModels.map((model) => (
          <ModelScoreCard key={model.model} model={model} />
        ))}
      </div>

      {/* Analyzer Breakdown */}
      <Card className="border-[#E5E7EB] p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-[#1A1A1A]">
            Quality Breakdown by Analyzer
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
        
        <div className="space-y-4">
          {displayAnalyzers.map((analyzer) => (
            <div key={analyzer.analyzer} className="border border-[#E5E7EB] rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-medium text-[#1A1A1A]">{analyzer.analyzer}</h3>
                  <p className="text-xs text-[#6B7280]">{analyzer.category}</p>
                </div>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => onViewDetails?.('all', analyzer.analyzer)}
                >
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(analyzer.models).map(([modelName, data]) => (
                  <div 
                    key={modelName}
                    className="p-2 bg-[#F3F4F6] rounded hover:bg-[#E5E7EB] transition-colors cursor-pointer"
                    onClick={() => onViewDetails?.(modelName, analyzer.analyzer)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-[#1A1A1A]">{modelName}</span>
                      <div 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: getPerformanceColor(data.performance) }}
                      />
                    </div>
                    <div className="text-xs text-[#6B7280]">
                      <div>Score: {data.score}</div>
                      <div>Issues: {data.issues}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Performers */}
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-base font-medium text-[#1A1A1A] mb-3 flex items-center gap-2">
            <Target className="h-4 w-4 text-[#22C55E]" />
            Top Performers
          </h3>
          <div className="space-y-2">
            {sortedModels.slice(0, 3).map((model, index) => (
              <div key={model.model} className="flex items-center justify-between p-2 rounded hover:bg-[#F3F4F6]">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white ${
                    index === 0 ? 'bg-[#22C55E]' : index === 1 ? 'bg-[#0066CC]' : 'bg-[#F59E0B]'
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
                {(sortedModels.reduce((sum, m) => sum + m.score, 0) / sortedModels.length).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#6B7280]">Total Issues Found</span>
              <span className="text-sm font-medium text-[#1A1A1A]">
                {sortedModels.reduce((sum, m) => sum + m.issues, 0).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#6B7280]">Files Analyzed</span>
              <span className="text-sm font-medium text-[#1A1A1A]">
                {sortedModels.reduce((sum, m) => sum + m.totalAnalyzed, 0).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#6B7280]">Models Improving</span>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-[#22C55E]" />
                <span className="text-sm font-medium text-[#22C55E]">
                  {sortedModels.filter(m => m.trend === 'up').length}/{sortedModels.length}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default AIModelPerformance;