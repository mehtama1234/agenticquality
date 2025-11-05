import React, { useState, useEffect } from 'react';
import { ProgressiveLoading, EnhancedErrorState, EnhancedEmptyState } from './EnhancedErrorStates';

interface SmartLoadingWrapperProps {
  children: React.ReactNode;
  loadingStages?: Array<{
    stage: 'connecting' | 'loading' | 'processing' | 'finalizing';
    message: string;
    duration: number;
  }>;
  onError?: (error: Error) => void;
  onRetry?: () => void;
  isEmpty?: boolean;
  emptyStateConfig?: {
    type: 'noData' | 'noResults' | 'firstTime' | 'filtered';
    title?: string;
    message?: string;
    actionLabel?: string;
    onAction?: () => void;
  };
}

export function SmartLoadingWrapper({ 
  children, 
  loadingStages = [
    { stage: 'connecting', message: 'Connecting to analysis service...', duration: 1000 },
    { stage: 'loading', message: 'Loading your data...', duration: 2000 },
    { stage: 'processing', message: 'Processing analysis results...', duration: 1500 },
    { stage: 'finalizing', message: 'Preparing visualization...', duration: 500 }
  ],
  onError,
  onRetry,
  isEmpty = false,
  emptyStateConfig
}: SmartLoadingWrapperProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [currentStage, setCurrentStage] = useState(0);
  const [error, setError] = useState<Error | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let progressInterval: NodeJS.Timeout;

    const runLoadingSequence = async () => {
      try {
        for (let i = 0; i < loadingStages.length; i++) {
          setCurrentStage(i);
          
          // Simulate progress within each stage
          const stage = loadingStages[i];
          const progressStart = (i / loadingStages.length) * 100;
          const progressEnd = ((i + 1) / loadingStages.length) * 100;
          
          progressInterval = setInterval(() => {
            setProgress(prev => {
              const increment = (progressEnd - progressStart) / (stage.duration / 100);
              const newProgress = prev + increment;
              return Math.min(newProgress, progressEnd);
            });
          }, 100);
          
          await new Promise(resolve => {
            timeoutId = setTimeout(resolve, stage.duration);
          });
          
          clearInterval(progressInterval);
        }
        
        setProgress(100);
        setTimeout(() => setIsLoading(false), 300);
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Loading failed');
        setError(error);
        onError?.(error);
        setIsLoading(false);
      }
    };

    runLoadingSequence();

    return () => {
      clearTimeout(timeoutId);
      clearInterval(progressInterval);
    };
  }, [loadingStages, onError]);

  const handleRetry = () => {
    setError(null);
    setIsLoading(true);
    setCurrentStage(0);
    setProgress(0);
    onRetry?.();
  };

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px] p-6">
        <EnhancedErrorState
          type="api"
          title="Loading Failed"
          message="We encountered an issue while loading this content."
          onRetry={handleRetry}
          onHelp={() => console.log('Help requested')}
          showDetails={process.env.NODE_ENV === 'development'}
          details={error.message}
        />
      </div>
    );
  }

  if (isLoading) {
    const currentStageConfig = loadingStages[currentStage];
    return (
      <div className="flex items-center justify-center min-h-[400px] p-6">
        <ProgressiveLoading
          stage={currentStageConfig.stage}
          message={currentStageConfig.message}
          progress={progress}
          estimatedTime={`${Math.ceil((loadingStages.length - currentStage) * 2)} seconds`}
        />
      </div>
    );
  }

  if (isEmpty && emptyStateConfig) {
    return (
      <div className="flex items-center justify-center min-h-[400px] p-6">
        <EnhancedEmptyState
          type={emptyStateConfig.type}
          title={emptyStateConfig.title}
          message={emptyStateConfig.message}
          actionLabel={emptyStateConfig.actionLabel}
          onAction={emptyStateConfig.onAction}
        />
      </div>
    );
  }

  return <>{children}</>;
}

// Pre-configured loading wrappers for common scenarios
export function AnalysisLoadingWrapper({ children, isEmpty, onRetry }: { 
  children: React.ReactNode; 
  isEmpty?: boolean; 
  onRetry?: () => void;
}) {
  return (
    <SmartLoadingWrapper
      loadingStages={[
        { stage: 'connecting', message: 'Connecting to analysis servers...', duration: 800 },
        { stage: 'loading', message: 'Scanning your codebase...', duration: 2500 },
        { stage: 'processing', message: 'Running quality analysis...', duration: 3000 },
        { stage: 'finalizing', message: 'Generating insights and recommendations...', duration: 1200 }
      ]}
      isEmpty={isEmpty}
      emptyStateConfig={{
        type: 'noData',
        title: 'No Analysis Results',
        message: 'Start by running your first code analysis to see quality metrics and recommendations.',
        actionLabel: 'Start Analysis',
        onAction: onRetry
      }}
      onRetry={onRetry}
    >
      {children}
    </SmartLoadingWrapper>
  );
}

export function CostLoadingWrapper({ children, isEmpty, onRetry }: { 
  children: React.ReactNode; 
  isEmpty?: boolean; 
  onRetry?: () => void;
}) {
  return (
    <SmartLoadingWrapper
      loadingStages={[
        { stage: 'connecting', message: 'Connecting to billing service...', duration: 600 },
        { stage: 'loading', message: 'Retrieving usage data...', duration: 1500 },
        { stage: 'processing', message: 'Calculating costs and trends...', duration: 2000 },
        { stage: 'finalizing', message: 'Preparing cost breakdown...', duration: 900 }
      ]}
      isEmpty={isEmpty}
      emptyStateConfig={{
        type: 'noData',
        title: 'No Usage Data',
        message: 'Cost information will appear here once you start using analysis services.',
        actionLabel: 'View Pricing',
        onAction: onRetry
      }}
      onRetry={onRetry}
    >
      {children}
    </SmartLoadingWrapper>
  );
}

export function BenchmarkLoadingWrapper({ children, isEmpty, onRetry }: { 
  children: React.ReactNode; 
  isEmpty?: boolean; 
  onRetry?: () => void;
}) {
  return (
    <SmartLoadingWrapper
      loadingStages={[
        { stage: 'connecting', message: 'Connecting to benchmark database...', duration: 700 },
        { stage: 'loading', message: 'Loading performance baselines...', duration: 1800 },
        { stage: 'processing', message: 'Running comparative analysis...', duration: 2500 },
        { stage: 'finalizing', message: 'Compiling benchmark results...', duration: 1000 }
      ]}
      isEmpty={isEmpty}
      emptyStateConfig={{
        type: 'noData',
        title: 'No Benchmarks Available',
        message: 'Run performance benchmarks to compare your code against industry standards.',
        actionLabel: 'Run Benchmarks',
        onAction: onRetry
      }}
      onRetry={onRetry}
    >
      {children}
    </SmartLoadingWrapper>
  );
}