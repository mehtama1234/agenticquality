import React from 'react';
import { ArrowRight, TrendingUp, TrendingDown, Minus, CheckCircle, AlertTriangle, Star, FileText, Info, Shield, Search } from 'lucide-react';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';

interface PatternCategoryCardProps {
  title: string;
  count: number;
  examples: string[];
  impact: string;
  color: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: number;
  description?: string;
  onClick?: () => void;
  className?: string;
}

export function PatternCategoryCard({
  title,
  count,
  examples,
  impact,
  color,
  trend,
  trendValue,
  description,
  onClick,
  className = ''
}: PatternCategoryCardProps) {
  const getTrendIcon = () => {
    if (!trend) return null;
    
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-[#22C55E]" />;
      case 'down':
        return <TrendingDown className="h-3 w-3 text-[#DC2626]" />;
      case 'stable':
      default:
        return <Minus className="h-3 w-3 text-[#71717A]" />;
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

  const getCategoryIcon = () => {
    // Return different icons based on the category type
    if (title.toLowerCase().includes('best') || title.toLowerCase().includes('practice')) {
      return <CheckCircle className="h-4 w-4 text-[#22C55E]" />;
    } else if (title.toLowerCase().includes('anti') || title.toLowerCase().includes('mistake')) {
      return <AlertTriangle className="h-4 w-4 text-[#DC2626]" />;
    } else if (title.toLowerCase().includes('emerging') || title.toLowerCase().includes('new')) {
      return <Star className="h-4 w-4 text-[#0066CC]" />;
    } else {
      return <FileText className="h-4 w-4 text-[#71717A]" />;
    }
  };

  return (
    <Card 
      className={`border-[#E5E7EB] p-4 cursor-pointer ${className} ${
        onClick ? 'hover:border-[#0066CC]/30' : ''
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
        <div className="flex items-center gap-2">
          {getCategoryIcon()}
          <h3 className="text-sm font-medium text-[#1A1A1A]">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-xl font-medium" style={{ color }}>
            {count}
          </div>
          {onClick && <ArrowRight className="h-4 w-4 text-[#6B7280]" />}
        </div>
      </div>

      {/* Description */}
      {description && (
        <p className="text-xs text-[#6B7280] mb-3">{description}</p>
      )}
      
      {/* Examples */}
      <div className="space-y-2 mb-3">
        <div className="text-xs font-medium text-[#6B7280]">Examples:</div>
        {examples.slice(0, 3).map((example, i) => (
          <div key={i} className="text-xs text-[#6B7280] flex items-start gap-2">
            <div 
              className="w-1 h-1 rounded-full bg-[#6B7280] mt-2 shrink-0"
              style={{ backgroundColor: `${color}80` }}
            />
            <span className="flex-1">{example}</span>
          </div>
        ))}
        {examples.length > 3 && (
          <div className="text-xs text-[#6B7280] italic">
            +{examples.length - 3} more patterns
          </div>
        )}
      </div>
      
      {/* Impact and Trend */}
      <div className="pt-3 border-t border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-xs text-[#6B7280]">Impact:</span>
            <Badge 
              style={{ 
                backgroundColor: `${color}15`,
                color: color,
                border: `1px solid ${color}30`
              }}
              className="text-xs"
            >
              {impact}
            </Badge>
          </div>
          
          {/* Trend Indicator */}
          {trend && (
            <div className={`flex items-center gap-1 text-xs ${getTrendColor()}`}>
              {getTrendIcon()}
              {trendValue && (
                <span>
                  {trend === 'up' ? '+' : trend === 'down' ? '-' : ''}{Math.abs(trendValue)}%
                </span>
              )}
            </div>
          )}
        </div>
        
        {/* Category-specific recommendations */}
        <div className="mt-2">
          {title.toLowerCase().includes('best') && (
            <div className="text-xs text-[#22C55E] bg-[#22C55E]/5 px-2 py-1 rounded flex items-center gap-1">
              <Info className="h-3 w-3" />
              <span>Adopt these patterns in your codebase</span>
            </div>
          )}
          {title.toLowerCase().includes('anti') && (
            <div className="text-xs text-[#DC2626] bg-[#DC2626]/5 px-2 py-1 rounded flex items-center gap-1">
              <Shield className="h-3 w-3" />
              <span>Avoid these patterns to improve quality</span>
            </div>
          )}
          {title.toLowerCase().includes('emerging') && (
            <div className="text-xs text-[#0066CC] bg-[#0066CC]/5 px-2 py-1 rounded flex items-center gap-1">
              <Search className="h-3 w-3" />
              <span>Monitor these trends for future adoption</span>
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar for Category Completion */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-[#6B7280]">Coverage</span>
          <span className="text-[#1A1A1A] font-medium">
            {Math.min(100, Math.round((count / 50) * 100))}%
          </span>
        </div>
        <div className="w-full h-1 bg-[#E5E7EB] rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full"
            style={{ 
              width: `${Math.min(100, (count / 50) * 100)}%`,
              backgroundColor: color
            }}
          />
        </div>
      </div>
    </Card>
  );
}

export default PatternCategoryCard;