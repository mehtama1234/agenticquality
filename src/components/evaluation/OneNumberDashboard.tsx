import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../lib/utils';

interface OneNumberDashboardProps {
  score: number;
  trend: number;
  subtitle?: string;
  breakdown?: {
    label: string;
    value: number;
    weight: number;
  }[];
}

export function OneNumberDashboard({ 
  score, 
  trend, 
  subtitle = "Agentic Excellence Score™",
  breakdown = []
}: OneNumberDashboardProps) {
  const getTrendIcon = () => {
    if (trend > 0) return <TrendingUp className="w-5 h-5" />;
    if (trend < 0) return <TrendingDown className="w-5 h-5" />;
    return <Minus className="w-5 h-5" />;
  };

  const getTrendColor = () => {
    if (trend > 0) return 'text-green-600';
    if (trend < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getScoreColor = (value: number) => {
    if (value >= 9) return 'from-green-500 to-emerald-600';
    if (value >= 7.5) return 'from-blue-500 to-cyan-600';
    if (value >= 6) return 'from-yellow-500 to-orange-600';
    return 'from-red-500 to-pink-600';
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border">
      {/* Main Score */}
      <div className="text-center mb-8">
        <div className="inline-block relative">
          <div className={cn(
            "text-8xl font-bold bg-gradient-to-br text-transparent bg-clip-text mb-2",
            getScoreColor(score)
          )}>
            {score.toFixed(1)}
          </div>
          <div className="text-3xl text-gray-400 absolute -right-8 top-0">/10</div>
        </div>
        <div className="text-lg text-gray-600 mt-2">{subtitle}</div>
        
        {/* Trend */}
        <div className={cn("flex items-center justify-center gap-2 mt-4", getTrendColor())}>
          {getTrendIcon()}
          <span className="font-medium">
            {trend > 0 ? '+' : ''}{trend.toFixed(1)}% from last week
          </span>
        </div>
      </div>

      {/* Breakdown */}
      {breakdown.length > 0 && (
        <div className="space-y-4 pt-6 border-t">
          <div className="text-sm text-gray-600 font-medium mb-3">Score Breakdown</div>
          {breakdown.map((item, index) => {
            const contribution = (item.value * item.weight / 100).toFixed(1);
            const getItemColor = (val: number) => {
              if (val >= 9) return 'bg-green-500';
              if (val >= 7.5) return 'bg-blue-500';
              if (val >= 6) return 'bg-yellow-500';
              return 'bg-red-500';
            };

            return (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">{item.label}</span>
                  <span className="font-medium">
                    {item.value.toFixed(1)} 
                    <span className="text-gray-400 ml-1">({item.weight}%)</span>
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 relative">
                  <div 
                    className={cn("h-2 rounded-full transition-all", getItemColor(item.value))}
                    style={{ width: `${item.value * 10}%` }}
                  />
                  <div className="absolute right-0 top-0 text-xs text-gray-500 -mt-5">
                    +{contribution}
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Total */}
          <div className="pt-4 border-t flex justify-between font-medium">
            <span>Total Score</span>
            <span className="text-lg">{score.toFixed(1)}/10</span>
          </div>
        </div>
      )}
    </div>
  );
}