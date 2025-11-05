import React from 'react';

interface AnalysisProgressProps {
  label: string;
  progress: number;
}

export function AnalysisProgress({ label, progress }: AnalysisProgressProps) {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-[#1A1A1A]">{label}</span>
        <span className="text-[#6B7280]">{clampedProgress}%</span>
      </div>
      <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
        <div 
          className="h-full bg-[#0066CC] transition-all duration-300 ease-out"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
}

export default AnalysisProgress;