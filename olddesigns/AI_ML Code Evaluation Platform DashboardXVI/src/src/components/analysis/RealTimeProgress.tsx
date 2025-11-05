import React from 'react';
import { Card } from '../../../components/ui/card';
import { Clock, CheckCircle, Loader2 } from 'lucide-react';

interface AnalyzerProgress {
  id: string;
  name: string;
  progress: number;
  status: 'pending' | 'running' | 'complete' | 'error';
  filesProcessed?: number;
  totalFiles?: number;
  estimatedTime?: string;
}

interface RealTimeProgressProps {
  analyzers: AnalyzerProgress[];
  totalProgress?: number;
  estimatedTimeRemaining?: string;
  isRunning?: boolean;
}

export function RealTimeProgress({
  analyzers,
  totalProgress = 0,
  estimatedTimeRemaining = '2m 34s',
  isRunning = true
}: RealTimeProgressProps) {
  // Calculate overall progress if not provided
  const calculatedProgress = totalProgress || (analyzers.length > 0 
    ? Math.round(analyzers.reduce((sum, analyzer) => sum + analyzer.progress, 0) / analyzers.length)
    : 0);

  const completedAnalyzers = analyzers.filter(a => a.status === 'complete').length;
  const runningAnalyzers = analyzers.filter(a => a.status === 'running').length;
  const errorAnalyzers = analyzers.filter(a => a.status === 'error').length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="h-4 w-4 text-[#22C55E]" />;
      case 'running':
        return <Loader2 className="h-4 w-4 text-[#0066CC] animate-spin" />;
      case 'error':
        return <div className="h-4 w-4 rounded-full bg-[#DC2626]" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-[#71717A]" />;
    }
  };

  const getProgressColor = (progress: number, status: string) => {
    if (status === 'error') return '#DC2626';
    if (status === 'complete') return '#22C55E';
    if (progress > 0) return '#0066CC';
    return '#71717A';
  };

  return (
    <Card className="border-[#E5E7EB] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-[#1A1A1A]">
          Analysis Progress
        </h2>
        {isRunning && (
          <div className="flex items-center gap-2 text-sm text-[#0066CC]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Running</span>
          </div>
        )}
      </div>

      {/* Overall Progress */}
      <div className="mb-6 p-4 bg-[#F3F4F6] rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[#1A1A1A]">Overall Progress</span>
          <span className="text-sm text-[#6B7280]">{calculatedProgress}%</span>
        </div>
        <div className="w-full h-3 bg-[#E5E7EB] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#0066CC] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${calculatedProgress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2 text-xs text-[#6B7280]">
          <span>{completedAnalyzers} of {analyzers.length} analyzers complete</span>
          {runningAnalyzers > 0 && <span>{runningAnalyzers} running</span>}
          {errorAnalyzers > 0 && <span className="text-[#DC2626]">{errorAnalyzers} errors</span>}
        </div>
      </div>
      
      {/* Individual Analyzer Progress */}
      <div className="space-y-4">
        {analyzers.map((analyzer) => (
          <div key={analyzer.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {getStatusIcon(analyzer.status)}
                <span className="text-sm font-medium text-[#1A1A1A]">
                  {analyzer.name}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                {analyzer.filesProcessed && analyzer.totalFiles && (
                  <span>{analyzer.filesProcessed}/{analyzer.totalFiles} files</span>
                )}
                <span>{analyzer.progress}%</span>
              </div>
            </div>
            <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-300 ease-out"
                style={{ 
                  width: `${analyzer.progress}%`,
                  backgroundColor: getProgressColor(analyzer.progress, analyzer.status)
                }}
              />
            </div>
            {analyzer.status === 'error' && (
              <p className="text-xs text-[#DC2626] mt-1">
                Analysis failed - check configuration
              </p>
            )}
            {analyzer.estimatedTime && analyzer.status === 'running' && (
              <p className="text-xs text-[#6B7280] mt-1">
                Est. {analyzer.estimatedTime} remaining
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Footer with Time Estimate */}
      <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-[#6B7280]">
            <Clock className="h-4 w-4" />
            <span>Estimated time remaining</span>
          </div>
          <span className="font-medium text-[#1A1A1A]">{estimatedTimeRemaining}</span>
        </div>
        
        {/* Quick Stats */}
        <div className="flex items-center gap-4 mt-3 text-xs text-[#6B7280]">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
            {completedAnalyzers} Complete
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#0066CC]" />
            {runningAnalyzers} Running
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#71717A]" />
            {analyzers.length - completedAnalyzers - runningAnalyzers - errorAnalyzers} Pending
          </span>
          {errorAnalyzers > 0 && (
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-[#DC2626]" />
              {errorAnalyzers} Errors
            </span>
          )}
        </div>
      </div>

      {/* Completion Message */}
      {calculatedProgress === 100 && (
        <div className="mt-4 p-3 bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-lg">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-[#22C55E]" />
            <span className="text-sm font-medium text-[#1A1A1A]">Analysis Complete!</span>
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            All {analyzers.length} analyzers have finished processing your code.
          </p>
        </div>
      )}
    </Card>
  );
}

export default RealTimeProgress;