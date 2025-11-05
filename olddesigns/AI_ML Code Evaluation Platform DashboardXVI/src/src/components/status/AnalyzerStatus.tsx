import React from 'react';
import { Loader2, CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react';

type StatusType = 'running' | 'complete' | 'pending' | 'error' | 'cancelled';

interface AnalyzerStatusProps {
  status: StatusType;
  label: string;
  description?: string;
  showDescription?: boolean;
}

export function AnalyzerStatus({ 
  status, 
  label, 
  description, 
  showDescription = false 
}: AnalyzerStatusProps) {
  const getStatusIcon = (status: StatusType) => {
    switch (status) {
      case 'running':
        return <Loader2 className="h-4 w-4 text-[#0066CC] animate-spin" />;
      case 'complete':
        return <CheckCircle className="h-4 w-4 text-[#22C55E]" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-[#DC2626]" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-[#6B7280]" />;
      case 'pending':
      default:
        return <Clock className="h-4 w-4 text-[#6B7280]" />;
    }
  };

  const getStatusColor = (status: StatusType) => {
    switch (status) {
      case 'running':
        return 'text-[#0066CC]';
      case 'complete':
        return 'text-[#22C55E]';
      case 'error':
        return 'text-[#DC2626]';
      case 'cancelled':
        return 'text-[#6B7280]';
      case 'pending':
      default:
        return 'text-[#6B7280]';
    }
  };

  const getStatusLabel = (status: StatusType) => {
    switch (status) {
      case 'running':
        return 'Running';
      case 'complete':
        return 'Complete';
      case 'error':
        return 'Error';
      case 'cancelled':
        return 'Cancelled';
      case 'pending':
      default:
        return 'Pending';
    }
  };

  return (
    <div className="flex items-start gap-2 min-h-[20px]">
      <div className="flex-shrink-0 mt-0.5">
        {getStatusIcon(status)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[#1A1A1A]">{label}</span>
          <span className={`text-xs font-medium ${getStatusColor(status)}`}>
            {getStatusLabel(status)}
          </span>
        </div>
        {showDescription && description && (
          <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

// Additional status variants for different contexts
export function AnalyzerStatusCompact({ status, label }: AnalyzerStatusProps) {
  return (
    <div className="flex items-center gap-2">
      {status === 'running' ? (
        <Loader2 className="h-4 w-4 text-[#0066CC] animate-spin" />
      ) : status === 'complete' ? (
        <CheckCircle className="h-4 w-4 text-[#22C55E]" />
      ) : status === 'error' ? (
        <XCircle className="h-4 w-4 text-[#DC2626]" />
      ) : (
        <Clock className="h-4 w-4 text-[#6B7280]" />
      )}
      <span className="text-sm text-[#1A1A1A]">{label}</span>
    </div>
  );
}

// Status badge variant
export function AnalyzerStatusBadge({ status }: { status: StatusType }) {
  const getBadgeStyles = (status: StatusType) => {
    switch (status) {
      case 'running':
        return 'bg-[#0066CC]/10 text-[#0066CC] border-[#0066CC]/20';
      case 'complete':
        return 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20';
      case 'error':
        return 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20';
      case 'cancelled':
        return 'bg-[#6B7280]/10 text-[#6B7280] border-[#6B7280]/20';
      case 'pending':
      default:
        return 'bg-[#6B7280]/10 text-[#6B7280] border-[#6B7280]/20';
    }
  };

  const getStatusText = (status: StatusType) => {
    switch (status) {
      case 'running':
        return 'Running';
      case 'complete':
        return 'Complete';
      case 'error':
        return 'Error';
      case 'cancelled':
        return 'Cancelled';
      case 'pending':
      default:
        return 'Pending';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${getBadgeStyles(status)}`}>
      {status === 'running' && <Loader2 className="h-3 w-3 animate-spin" />}
      {status === 'complete' && <CheckCircle className="h-3 w-3" />}
      {status === 'error' && <XCircle className="h-3 w-3" />}
      {(status === 'pending' || status === 'cancelled') && <Clock className="h-3 w-3" />}
      {getStatusText(status)}
    </span>
  );
}

export default AnalyzerStatus;