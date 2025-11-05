import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from '../../../components/ui/card';

interface CircularProgressProps {
  value: number;
  size: number;
  strokeWidth: number;
  color: string;
}

function CircularProgress({ value, size, strokeWidth, color }: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        className="transform -rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-medium text-[#1A1A1A]">
          {value}%
        </span>
      </div>
    </div>
  );
}

interface ModelScoreCardProps {
  model: string;
  score: number;
  issues: number;
  trend: 'up' | 'down' | 'stable';
  color: string;
  onClick?: () => void;
  subtitle?: string;
  isSelected?: boolean;
}

export function ModelScoreCard({
  model,
  score,
  issues,
  trend,
  color,
  onClick,
  subtitle,
  isSelected = false
}: ModelScoreCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-[#22C55E]" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-[#DC2626]" />;
      case 'stable':
      default:
        return <Minus className="h-4 w-4 text-[#71717A]" />;
    }
  };

  const getTrendText = () => {
    switch (trend) {
      case 'up':
        return 'Improving';
      case 'down':
        return 'Declining';
      case 'stable':
      default:
        return 'Stable';
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-[#22C55E]';
      case 'down':
        return 'text-[#DC2626]';
      case 'stable':
      default:
        return 'text-[#71717A]';
    }
  };

  return (
    <Card 
      className={`border-[#E5E7EB] p-4 hover:shadow-md transition-all cursor-pointer ${
        isSelected ? 'ring-2 ring-[#0066CC] border-[#0066CC]' : ''
      }`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      } : undefined}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-[#1A1A1A]">{model}</h3>
          {subtitle && (
            <p className="text-xs text-[#6B7280] mt-1">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-1">
          {getTrendIcon()}
          <span className={`text-xs ${getTrendColor()}`}>
            {getTrendText()}
          </span>
        </div>
      </div>
      
      {/* Score and Progress */}
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xl font-medium" style={{ color }}>
            {score}%
          </div>
          <div className="text-xs text-[#6B7280]">
            {issues.toLocaleString()} issues found
          </div>
          
          {/* Additional metrics */}
          <div className="mt-2 space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#6B7280]">Quality</span>
              <span className="text-[#1A1A1A] font-medium">{score}%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#6B7280]">Issues</span>
              <span className="text-[#1A1A1A] font-medium">{issues}</span>
            </div>
          </div>
        </div>
        
        {/* Circular Progress */}
        <div className="w-16 h-16">
          <CircularProgress 
            value={score} 
            size={64} 
            strokeWidth={6} 
            color={color} 
          />
        </div>
      </div>

      {/* Performance Indicator */}
      <div className="mt-3 pt-3 border-t border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#6B7280]">Performance</span>
          <div className="flex items-center gap-1">
            <div 
              className="w-2 h-2 rounded-full"
              style={{ 
                backgroundColor: score >= 80 ? '#22C55E' : 
                               score >= 60 ? '#F59E0B' : 
                               '#DC2626' 
              }}
            />
            <span className="text-xs text-[#1A1A1A] font-medium">
              {score >= 80 ? 'Excellent' : 
               score >= 60 ? 'Good' : 
               'Needs Improvement'}
            </span>
          </div>
        </div>
      </div>

      {/* Score Bar */}
      <div className="mt-2">
        <div className="w-full h-1 bg-[#E5E7EB] rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500"
            style={{ 
              width: `${score}%`,
              backgroundColor: color
            }}
          />
        </div>
      </div>
    </Card>
  );
}

export default ModelScoreCard;