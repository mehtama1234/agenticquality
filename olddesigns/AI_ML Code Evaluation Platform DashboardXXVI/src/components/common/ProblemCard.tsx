import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Lock, Bug, Zap, AlertTriangle } from 'lucide-react';

interface ProblemCardProps {
  id: number;
  title: string;
  risk: string;
  file: string;
  ai: string;
  type: 'security' | 'error' | 'performance';
  onFix: () => void;
  onViewDetails: () => void;
}

const getIcon = (type: string) => {
  switch (type) {
    case 'security': return Lock;
    case 'error': return Bug;
    case 'performance': return Zap;
    default: return AlertTriangle;
  }
};

const getColorClass = (type: string) => {
  switch (type) {
    case 'security': return 'border-l-[#DC2626]';
    case 'error': return 'border-l-[#DC2626]';
    case 'performance': return 'border-l-[#D97706]';
    default: return 'border-l-[#6B7280]';
  }
};

export default function ProblemCard({ 
  title, risk, file, ai, type, onFix, onViewDetails 
}: ProblemCardProps) {
  const IconComponent = getIcon(type);
  
  return (
    <Card className={`border-l-4 ${getColorClass(type)} bg-white border-[#E5E7EB]`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-full bg-red-100 dark:bg-red-900/20">
            <IconComponent className="h-5 w-5 text-[#DC2626]" />
          </div>
          
          <div className="flex-1 space-y-2">
            <h3 className="text-lg text-[#1A1A1A]">{title}</h3>
            <p className="text-[#DC2626]">Risk: {risk}</p>
            <p className="text-sm text-[#6B7280]">
              File: {file} | AI: {ai}
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button size="sm" className="bg-[#DC2626] hover:bg-[#DC2626]/90 text-white" onClick={onFix}>
              Fix Now
            </Button>
            <Button size="sm" variant="outline" onClick={onViewDetails}>
              See Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}