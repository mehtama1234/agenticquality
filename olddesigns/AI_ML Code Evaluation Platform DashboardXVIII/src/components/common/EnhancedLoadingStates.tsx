import React, { useState, useEffect } from 'react';
import { 
  Loader2, 
  WifiOff, 
  RefreshCw, 
  Settings, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Search,
  BarChart3,
  Download,
  GitCompare,
  Zap
} from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { cn } from '../ui/utils';

// Enhanced Skeleton with shimmer effect
interface EnhancedSkeletonProps extends React.ComponentProps<"div"> {
  shimmer?: boolean;
  rounded?: boolean;
}

export function EnhancedSkeleton({ 
  className, 
  shimmer = true, 
  rounded = false,
  ...props 
}: EnhancedSkeletonProps) {
  return (
    <div
      className={cn(
        'bg-accent rounded-md',
        shimmer && 'skeleton-shimmer',
        rounded && 'rounded-full',
        className
      )}
      {...props}
    />
  );
}

// Multi-step progress indicator
interface ProgressStep {
  id: string;
  label: string;
  status: 'pending' | 'active' | 'completed' | 'error';
  estimatedTime?: string;
}

interface MultiStepProgressProps {
  steps: ProgressStep[];
  currentStep: string;
  showEstimatedTime?: boolean;
  className?: string;
}

export function MultiStepProgress({ 
  steps, 
  currentStep, 
  showEstimatedTime = true,
  className 
}: MultiStepProgressProps) {
  const currentStepIndex = steps.findIndex(step => step.id === currentStep);
  const progressPercentage = currentStepIndex >= 0 ? ((currentStepIndex + 1) / steps.length) * 100 : 0;
  
  const currentStepData = steps.find(step => step.id === currentStep);
  
  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="font-medium text-sm">
            {currentStepData?.label || 'Processing...'}
          </h3>
          {showEstimatedTime && currentStepData?.estimatedTime && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>Est. {currentStepData.estimatedTime} remaining</span>
            </div>
          )}
        </div>
        <Badge variant="secondary" className="text-xs">
          {currentStepIndex + 1} of {steps.length}
        </Badge>
      </div>
      
      <Progress value={progressPercentage} className="h-2" />
      
      <div className="grid grid-cols-1 gap-2">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={cn(
              'flex items-center gap-2 text-xs progress-step',
              step.status === 'active' && 'active',
              step.status === 'completed' && 'completed'
            )}
          >
            {step.status === 'completed' && (
              <CheckCircle className="h-3 w-3 text-green-500" />
            )}
            {step.status === 'active' && (
              <Loader2 className="h-3 w-3 animate-spin text-blue-500" />
            )}
            {step.status === 'error' && (
              <AlertCircle className="h-3 w-3 text-red-500" />
            )}
            {step.status === 'pending' && (
              <div className="h-3 w-3 rounded-full border border-muted-foreground/30" />
            )}
            <span className={cn(
              step.status === 'pending' && 'text-muted-foreground',
              step.status === 'completed' && 'text-green-600 dark:text-green-400'
            )}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Staggered content loader
interface StaggeredLoaderProps {
  children: React.ReactNode[];
  delay?: number;
  isLoading?: boolean;
}

export function StaggeredLoader({ children, delay = 100, isLoading = false }: StaggeredLoaderProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {children.map((child, index) => (
          <div
            key={index}
            className={cn('stagger-animation', `stagger-${Math.min(index + 1, 6)}`)}
          >
            {child}
          </div>
        ))}
      </div>
    );
  }
  
  return (
    <div className="space-y-4 content-fade-in">
      {children}
    </div>
  );
}

// Dashboard card skeleton with realistic layout
export function DashboardCardSkeleton({ showIcon = true }: { showIcon?: boolean }) {
  return (
    <Card className="p-6 loading-transition">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showIcon && <EnhancedSkeleton className="h-5 w-5 rounded" />}
            <EnhancedSkeleton className="h-4 w-32" />
          </div>
          <EnhancedSkeleton className="h-6 w-12 rounded-full" />
        </div>
        <div className="space-y-2">
          <EnhancedSkeleton className="h-8 w-20" />
          <EnhancedSkeleton className="h-3 w-24" />
        </div>
        <div className="flex items-center gap-2">
          <EnhancedSkeleton className="h-3 w-3 rounded-full" />
          <EnhancedSkeleton className="h-3 w-16" />
        </div>
      </div>
    </Card>
  );
}

// Chart skeleton with more realistic proportions
export function ChartSkeleton({ 
  height = 300, 
  showLegend = true,
  showControls = true 
}: { 
  height?: number;
  showLegend?: boolean;
  showControls?: boolean;
}) {
  return (
    <Card className="p-6 loading-transition">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <EnhancedSkeleton className="h-5 w-40" />
          {showControls && (
            <div className="flex gap-2">
              <EnhancedSkeleton className="h-8 w-20 rounded" />
              <EnhancedSkeleton className="h-8 w-8 rounded" />
            </div>
          )}
        </div>
        
        {/* Chart area */}
        <div className="relative">
          <EnhancedSkeleton 
            className="w-full rounded" 
            style={{ height }}
          />
          {/* Simulated chart elements */}
          <div className="absolute inset-4 space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <EnhancedSkeleton 
                key={i}
                className="h-2 rounded-full"
                style={{ width: `${Math.random() * 60 + 20}%` }}
              />
            ))}
          </div>
        </div>
        
        {showLegend && (
          <div className="flex justify-center gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <EnhancedSkeleton className="h-3 w-3 rounded-full" />
                <EnhancedSkeleton className="h-3 w-16" />
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

// Search results skeleton with ghost cards
export function SearchResultsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <Search className="h-4 w-4 text-muted-foreground animate-pulse" />
        <EnhancedSkeleton className="h-4 w-32" />
      </div>
      
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className={cn(
          'p-4 search-ghost-card',
          `stagger-${Math.min(i + 1, 6)}`
        )}>
          <div className="flex items-start gap-3">
            <EnhancedSkeleton className="h-8 w-8 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <EnhancedSkeleton className="h-4 w-3/4" />
              <EnhancedSkeleton className="h-3 w-full" />
              <EnhancedSkeleton className="h-3 w-1/2" />
              <div className="flex gap-2 mt-3">
                <EnhancedSkeleton className="h-5 w-12 rounded" />
                <EnhancedSkeleton className="h-5 w-16 rounded" />
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

// Model comparison skeleton
export function ModelComparisonSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {Array.from({ length: 2 }).map((_, i) => (
        <Card key={i} className="p-6 loading-transition">
          <div className="space-y-4">
            {/* Model header */}
            <div className="flex items-center gap-3">
              <EnhancedSkeleton className="h-10 w-10 rounded" />
              <div className="space-y-1">
                <EnhancedSkeleton className="h-5 w-24" />
                <EnhancedSkeleton className="h-3 w-32" />
              </div>
            </div>
            
            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="text-center space-y-1">
                  <EnhancedSkeleton className="h-6 w-12 mx-auto" />
                  <EnhancedSkeleton className="h-3 w-16 mx-auto" />
                </div>
              ))}
            </div>
            
            {/* Performance chart */}
            <EnhancedSkeleton className="h-32 w-full rounded" />
          </div>
        </Card>
      ))}
    </div>
  );
}

// Export progress indicator
export function ExportProgress({ 
  stage = 'preparing',
  progress = 0,
  filename = 'analysis_results.pdf'
}: {
  stage?: string;
  progress?: number;
  filename?: string;
}) {
  const stages = [
    { id: 'preparing', label: 'Preparing data', icon: BarChart3 },
    { id: 'processing', label: 'Processing analysis', icon: Zap },
    { id: 'generating', label: 'Generating report', icon: Download },
    { id: 'finalizing', label: 'Finalizing export', icon: CheckCircle }
  ];
  
  const currentStage = stages.find(s => s.id === stage);
  const CurrentIcon = currentStage?.icon || Download;
  
  return (
    <Card className="p-6 max-w-md mx-auto">
      <div className="space-y-4 text-center">
        <div className="flex justify-center">
          <div className="rounded-full bg-blue-50 dark:bg-blue-950/20 p-3">
            <CurrentIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-medium">Exporting {filename}</h3>
          <p className="text-sm text-muted-foreground">
            {currentStage?.label || 'Processing...'}
          </p>
        </div>
        
        <Progress value={progress} className="h-2" />
        
        <div className="text-xs text-muted-foreground">
          {progress}% complete
        </div>
      </div>
    </Card>
  );
}

// Inline loading states for specific actions
export function InlineChartLoading() {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Loader2 className="h-3 w-3 animate-spin" />
      <span>Updating chart data...</span>
    </div>
  );
}

export function InlineRefreshIcon({ isRefreshing }: { isRefreshing: boolean }) {
  return (
    <RefreshCw 
      className={cn(
        'h-4 w-4 text-muted-foreground hover:text-foreground transition-colors',
        isRefreshing && 'animate-spin'
      )} 
    />
  );
}

// Analysis progress with realistic steps
export function AnalysisProgress() {
  const [currentStep, setCurrentStep] = useState('scanning');
  
  const analysisSteps: ProgressStep[] = [
    { id: 'scanning', label: 'Scanning code patterns', status: 'active', estimatedTime: '2m' },
    { id: 'security', label: 'Analyzing security vulnerabilities', status: 'pending', estimatedTime: '1m 30s' },
    { id: 'performance', label: 'Evaluating performance metrics', status: 'pending', estimatedTime: '1m' },
    { id: 'quality', label: 'Assessing code quality', status: 'pending', estimatedTime: '45s' },
    { id: 'recommendations', label: 'Generating recommendations', status: 'pending', estimatedTime: '30s' }
  ];
  
  // Simulate progress
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const currentIndex = analysisSteps.findIndex(step => step.id === prev);
        if (currentIndex < analysisSteps.length - 1) {
          return analysisSteps[currentIndex + 1].id;
        }
        return prev;
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <Card className="p-6 max-w-lg mx-auto">
      <MultiStepProgress 
        steps={analysisSteps} 
        currentStep={currentStep}
        showEstimatedTime={true}
      />
    </Card>
  );
}

// Full page loading with better messaging
export function PageLoading({ 
  message = 'Loading...', 
  showProgress = false,
  estimatedTime 
}: { 
  message?: string;
  showProgress?: boolean;
  estimatedTime?: string;
}) {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[400px]">
      <div className="text-center space-y-4 max-w-sm">
        <div className="flex justify-center">
          <div className="rounded-full bg-primary/10 p-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-medium">{message}</h3>
          {estimatedTime && (
            <p className="text-sm text-muted-foreground">
              Estimated time: {estimatedTime}
            </p>
          )}
        </div>
        
        {showProgress && (
          <div className="w-full bg-muted rounded-full h-1 progress-indeterminate">
            <div className="h-1 bg-primary rounded-full"></div>
          </div>
        )}
      </div>
    </div>
  );
}

// Progressive loading wrapper with stagger support
interface ProgressiveLoadingProps {
  isLoading: boolean;
  skeleton: React.ComponentType<any>;
  children: React.ReactNode;
  delay?: number;
  staggered?: boolean;
  skeletonProps?: any;
}

export function ProgressiveLoading({ 
  isLoading, 
  skeleton: SkeletonComponent, 
  children, 
  delay = 0,
  staggered = false,
  skeletonProps = {}
}: ProgressiveLoadingProps) {
  const [showSkeleton, setShowSkeleton] = useState(isLoading);
  
  useEffect(() => {
    if (isLoading) {
      setShowSkeleton(true);
    } else if (delay > 0) {
      const timer = setTimeout(() => setShowSkeleton(false), delay);
      return () => clearTimeout(timer);
    } else {
      setShowSkeleton(false);
    }
  }, [isLoading, delay]);
  
  if (showSkeleton) {
    return <SkeletonComponent {...skeletonProps} />;
  }
  
  return (
    <div className={staggered ? 'content-fade-in' : ''}>
      {children}
    </div>
  );
}

// Network and error states (keeping existing ones but enhanced)
export function OfflineState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="p-8 text-center max-w-md fade-in-scale">
        <div className="flex flex-col items-center space-y-4">
          <div className="rounded-full bg-muted p-4">
            <WifiOff className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">You're offline</h3>
            <p className="text-muted-foreground">
              Check your internet connection and try again.
            </p>
          </div>
          <Button onClick={onRetry} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </div>
      </Card>
    </div>
  );
}

export function MaintenanceMode() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="p-8 text-center max-w-lg fade-in-scale">
        <div className="flex flex-col items-center space-y-4">
          <div className="rounded-full bg-muted p-4">
            <Settings className="h-8 w-8 text-muted-foreground animate-spin" />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Under Maintenance</h2>
            <p className="text-muted-foreground">
              We're performing scheduled maintenance to improve your experience. 
              We'll be back shortly.
            </p>
          </div>
          <Button onClick={() => window.location.reload()} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Check Again
          </Button>
        </div>
      </Card>
    </div>
  );
}