import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { LucideIcon } from 'lucide-react';

interface ProblemCardProps {
  id: string | number;
  type: 'security' | 'error' | 'performance' | 'warning';
  severity?: 'high' | 'medium' | 'low';
  icon: LucideIcon;
  title: string;
  description?: string;
  risk?: string;
  file: string;
  line?: number;
  model?: string;
  onFixClick?: () => void;
  onViewClick?: () => void;
  onManualFixClick?: () => void;
  className?: string;
}

const typeConfig = {
  security: {
    borderColor: '#DC2626',
    iconColor: '#DC2626',
    bgColor: 'bg-red-100 dark:bg-red-900/20',
    label: 'Security Issue'
  },
  error: {
    borderColor: '#DC2626', 
    iconColor: '#DC2626',
    bgColor: 'bg-red-100 dark:bg-red-900/20',
    label: 'Code Error'
  },
  performance: {
    borderColor: '#D97706',
    iconColor: '#D97706', 
    bgColor: 'bg-orange-100 dark:bg-orange-900/20',
    label: 'Performance Issue'
  },
  warning: {
    borderColor: '#D97706',
    iconColor: '#D97706',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
    label: 'Warning'
  }
};

const severityConfig = {
  high: { color: '#DC2626', text: 'High' },
  medium: { color: '#D97706', text: 'Medium' },
  low: { color: '#6B7280', text: 'Low' }
};

export function ProblemCard({
  id,
  type,
  severity,
  icon: Icon,
  title,
  description,
  risk,
  file,
  line,
  model,
  onFixClick,
  onViewClick,
  onManualFixClick,
  className = ''
}: ProblemCardProps) {
  const config = typeConfig[type];
  
  return (
    <Card 
      className={`bg-white border border-[#E5E7EB] shadow-none ${className}`}
      style={{ borderLeft: `4px solid ${config.borderColor}` }}
    >
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-full ${config.bgColor}`}>
              <Icon className="h-5 w-5" style={{ color: config.iconColor }} />
            </div>
            
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-medium text-[#1A1A1A]">
                  {config.label}
                </h3>
                {severity && (
                  <Badge 
                    variant="outline" 
                    className="text-xs"
                    style={{ 
                      borderColor: severityConfig[severity].color,
                      color: severityConfig[severity].color
                    }}
                  >
                    {severityConfig[severity].text}
                  </Badge>
                )}
              </div>
              
              <p className="text-base text-[#1A1A1A]">{title}</p>
              
              {description && (
                <p className="text-sm text-[#6B7280]">{description}</p>
              )}
              
              {risk && (
                <p className="text-sm font-medium" style={{ color: config.iconColor }}>
                  Risk: {risk}
                </p>
              )}
              
              <div className="space-y-1 text-sm text-[#6B7280]">
                <p>File: {file}{line ? ` line ${line}` : ''}</p>
                {model && <p>AI Model: {model}</p>}
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            {onViewClick && (
              <Button 
                size="sm"
                variant="outline"
                className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F9FAFB]"
                onClick={onViewClick}
              >
                View Details
              </Button>
            )}
            {onFixClick && (
              <Button 
                size="sm"
                className="bg-[#0066CC] text-white hover:bg-[#0052A3]"
                onClick={onFixClick}
              >
                Fix Issue
              </Button>
            )}
            {onManualFixClick && (
              <Button 
                size="sm"
                variant="outline"
                className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F9FAFB]"
                onClick={onManualFixClick}
              >
                Manual Fix
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}