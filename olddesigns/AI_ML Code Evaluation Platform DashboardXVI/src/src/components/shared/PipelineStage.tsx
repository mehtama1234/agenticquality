import React from 'react';
import { Check, Clock, AlertCircle, Loader2 } from 'lucide-react';

interface PipelineStageProps {
  number: string;
  title: string;
  description: string;
  status: 'pending' | 'running' | 'complete' | 'error';
  progress?: number;
  stats?: Record<string, string | number>;
  onClick?: () => void;
}

export function PipelineStage({
  number,
  title,
  description,
  status,
  progress,
  stats,
  onClick
}: PipelineStageProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'complete':
        return <Check className="h-5 w-5" />;
      case 'running':
        return <Loader2 className="h-5 w-5 animate-spin" />;
      case 'error':
        return <AlertCircle className="h-5 w-5" />;
      case 'pending':
      default:
        return <Clock className="h-5 w-5" />;
    }
  };

  const getStatusColors = () => {
    switch (status) {
      case 'complete':
        return {
          bg: 'bg-[#22C55E]',
          text: 'text-white',
          border: 'border-[#22C55E]'
        };
      case 'running':
        return {
          bg: 'bg-[#0066CC]',
          text: 'text-white',
          border: 'border-[#0066CC]'
        };
      case 'error':
        return {
          bg: 'bg-[#DC2626]',
          text: 'text-white',
          border: 'border-[#DC2626]'
        };
      case 'pending':
      default:
        return {
          bg: 'bg-[#F3F4F6]',
          text: 'text-[#71717A]',
          border: 'border-[#E5E7EB]'
        };
    }
  };

  const statusColors = getStatusColors();

  return (
    <div 
      className={`flex items-center gap-4 p-4 rounded-lg border border-[#E5E7EB] hover:shadow-md transition-shadow ${
        onClick ? 'cursor-pointer' : ''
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
      {/* Status Indicator */}
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${statusColors.bg} ${statusColors.text}`}>
        {status === 'complete' ? (
          getStatusIcon()
        ) : (
          <div className="flex items-center justify-center">
            {status === 'running' ? getStatusIcon() : (
              <span className="text-sm font-medium">{number}</span>
            )}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="flex-1">
        <h3 className="text-sm font-medium text-[#1A1A1A]">{title}</h3>
        <p className="text-xs text-[#6B7280] mt-1">{description}</p>
        
        {/* Progress Bar */}
        {progress !== undefined && (
          <div className="mt-2 w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                status === 'complete' ? 'bg-[#22C55E]' : 
                status === 'running' ? 'bg-[#0066CC]' : 
                status === 'error' ? 'bg-[#DC2626]' : 
                'bg-[#71717A]'
              }`}
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${title} progress: ${progress}%`}
            />
          </div>
        )}
        
        {/* Progress Percentage */}
        {progress !== undefined && (
          <div className="text-xs text-[#6B7280] mt-1">
            {progress}% complete
          </div>
        )}
      </div>
      
      {/* Stats */}
      {stats && Object.keys(stats).length > 0 && (
        <div className="text-right">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="text-xs">
              <span className="text-[#6B7280]">{key}: </span>
              <span className="font-medium text-[#1A1A1A]">
                {typeof value === 'number' ? value.toLocaleString() : value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PipelineStage;