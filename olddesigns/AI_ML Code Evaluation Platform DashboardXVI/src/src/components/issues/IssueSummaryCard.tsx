import React from 'react';
import { Card } from '../../../components/ui/card';

interface IssueSummaryCardProps {
  critical: number;
  high: number;
  medium: number;
}

export function IssueSummaryCard({ critical, high, medium }: IssueSummaryCardProps) {
  return (
    <Card className="border-[#E5E7EB] p-4">
      <h3 className="text-sm font-medium text-[#6B7280] mb-3">Issues Found</h3>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm text-[#DC2626]">Critical</span>
          <span className="text-sm font-medium text-[#1A1A1A]">{critical}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-[#D97706]">High</span>
          <span className="text-sm font-medium text-[#1A1A1A]">{high}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-[#0066CC]">Medium</span>
          <span className="text-sm font-medium text-[#1A1A1A]">{medium}</span>
        </div>
      </div>
    </Card>
  );
}

export default IssueSummaryCard;