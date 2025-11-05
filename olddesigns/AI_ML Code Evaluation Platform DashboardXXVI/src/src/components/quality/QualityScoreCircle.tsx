import React from 'react';

interface QualityScoreCircleProps {
  score: number;
  label: string;
}

export function QualityScoreCircle({ score, label }: QualityScoreCircleProps) {
  const circumference = 2 * Math.PI * 56;
  const strokeDashoffset = circumference * (1 - score / 100);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90">
          <circle 
            cx="64" 
            cy="64" 
            r="56" 
            fill="none" 
            stroke="#E5E7EB" 
            strokeWidth="12" 
          />
          <circle 
            cx="64" 
            cy="64" 
            r="56" 
            fill="none" 
            stroke="#0066CC" 
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-medium text-[#1A1A1A]">{score}</span>
        </div>
      </div>
      <span className="text-sm text-[#6B7280] mt-2">{label}</span>
    </div>
  );
}

export default QualityScoreCircle;