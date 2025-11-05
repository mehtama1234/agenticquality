import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Clock, Zap, Shield, Target, Award } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
  icon: React.ComponentType<{ className?: string }>;
  suffix?: string;
  description?: string;
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  trend, 
  icon: Icon, 
  suffix = '', 
  description 
}: MetricCardProps) {
  const getTrendColor = (trend?: string) => {
    switch (trend) {
      case 'up': return 'text-[#059669]';
      case 'down': return 'text-[#DC2626]';
      default: return 'text-[#6B7280]';
    }
  };

  const getTrendIcon = (trend?: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3" />;
      case 'down': return <TrendingDown className="h-3 w-3" />;
      default: return null;
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-[#6B7280]">{title}</CardTitle>
        <Icon className="h-4 w-4 text-[#6B7280]" />
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-[#1A1A1A]">
              {value}{suffix}
            </div>
            {description && (
              <p className="text-xs text-[#6B7280] mt-1">{description}</p>
            )}
          </div>
          {change !== undefined && trend && (
            <div className={`flex items-center gap-1 text-xs ${getTrendColor(trend)}`}>
              {getTrendIcon(trend)}
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface ModelPerformanceProps {
  data: Array<{
    date: string;
    gpt4: number;
    claude3: number;
    gemini: number;
  }>;
}

export function ModelPerformanceChart({ data }: ModelPerformanceProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base text-[#1A1A1A]">Performance Trends</CardTitle>
        <CardDescription className="text-sm text-[#6B7280]">
          Model accuracy over time
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                stroke="#E5E7EB"
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                stroke="#E5E7EB"
              />
              <Line 
                type="monotone" 
                dataKey="gpt4" 
                stroke="#0066CC" 
                strokeWidth={2}
                dot={{ fill: '#0066CC', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="claude3" 
                stroke="#059669" 
                strokeWidth={2}
                dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="gemini" 
                stroke="#D97706" 
                strokeWidth={2}
                dot={{ fill: '#D97706', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-4">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 bg-[#0066CC] rounded-full" />
            <span className="text-[#6B7280]">GPT-4</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 bg-[#059669] rounded-full" />
            <span className="text-[#6B7280]">Claude-3</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 bg-[#D97706] rounded-full" />
            <span className="text-[#6B7280]">Gemini</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface CostAnalysisProps {
  data: Array<{
    model: string;
    cost: number;
    evaluations: number;
  }>;
}

export function CostAnalysisChart({ data }: CostAnalysisProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base text-[#1A1A1A]">Cost Analysis</CardTitle>
        <CardDescription className="text-sm text-[#6B7280]">
          Total spending by model this month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="model" 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                stroke="#E5E7EB"
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                stroke="#E5E7EB"
              />
              <Bar 
                dataKey="cost" 
                fill="#0066CC" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

interface ModelScoreProps {
  modelName: string;
  scores: {
    accuracy: number;
    speed: number;
    reliability: number;
    cost: number;
    security: number;
  };
}

export function ModelScoreCard({ modelName, scores }: ModelScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-[#059669]';
    if (score >= 60) return 'text-[#D97706]';
    return 'text-[#DC2626]';
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-[#059669]';
    if (score >= 60) return 'bg-[#D97706]';
    return 'bg-[#DC2626]';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base text-[#1A1A1A]">{modelName}</CardTitle>
        <CardDescription className="text-sm text-[#6B7280]">
          Performance metrics breakdown
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(scores).map(([metric, score]) => (
          <div key={metric} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm capitalize text-[#6B7280]">{metric}</span>
              <span className={`text-sm font-medium ${getScoreColor(score)}`}>
                {score}%
              </span>
            </div>
            <div className="w-full bg-[#E5E7EB] rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(score)}`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}