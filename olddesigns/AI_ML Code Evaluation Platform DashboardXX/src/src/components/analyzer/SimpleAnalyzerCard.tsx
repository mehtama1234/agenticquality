import React from 'react';
import { Card } from '../../../components/ui/card';

interface SimpleAnalyzerCardProps {
  name: string;
  description: string;
  score: string | number;
}

export function SimpleAnalyzerCard({ name, description, score }: SimpleAnalyzerCardProps) {
  return (
    <Card className="border-[#E5E7EB] p-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-medium text-[#1A1A1A]">{name}</h3>
          <p className="text-sm text-[#6B7280]">{description}</p>
        </div>
        <div className="text-2xl font-medium text-[#0066CC]">{score}</div>
      </div>
    </Card>
  );
}

export default SimpleAnalyzerCard;