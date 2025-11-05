import React from 'react';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';

interface PatternCardProps {
  pattern: string;
  count: number;
  severity: 'high' | 'medium' | 'low';
  description?: string;
}

export function PatternCard({ pattern, count, severity, description }: PatternCardProps) {
  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-[#DC2626] text-white';
      case 'medium':
        return 'bg-[#D97706] text-white';
      case 'low':
        return 'bg-[#0066CC] text-white';
      default:
        return 'bg-[#71717A] text-white';
    }
  };

  return (
    <Card className="border-[#E5E7EB] p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="text-sm font-medium text-[#1A1A1A] mb-1">{pattern}</h4>
          <p className="text-sm text-[#6B7280]">
            Found {count} time{count !== 1 ? 's' : ''}
          </p>
          {description && (
            <p className="text-xs text-[#6B7280] mt-2">{description}</p>
          )}
        </div>
        <Badge className={getSeverityStyles(severity)}>
          {severity}
        </Badge>
      </div>
    </Card>
  );
}

export default PatternCard;