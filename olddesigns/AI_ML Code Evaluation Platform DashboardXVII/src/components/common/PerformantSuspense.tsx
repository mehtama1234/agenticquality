/**
 * Performance-Optimized Suspense Component
 * 
 * Provides intelligent loading states with performance monitoring
 * while maintaining the clean design standards.
 */

import React, { Suspense, useState, useEffect, useRef } from 'react';
import { SimpleLoading } from './SimpleLoading';
import { performanceTracker } from '../../src/lib/performance';
import { theme, getTextClass, getColorClass } from '../../src/lib/theme';

interface PerformantSuspenseProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  name?: string;
  timeout?: number;
  showProgress?: boolean;
  onLoadComplete?: (loadTime: number) => void;
  estimatedLoadTime?: number;
}

interface LoadingState {
  isLoading: boolean;
  startTime: number;
  progress: number;
  hasTimedOut: boolean;
  error?: Error;
}

export function PerformantSuspense({
  children,
  fallback,
  name = 'Component',
  timeout = 20000, // 20 second timeout
  showProgress = true,
  onLoadComplete,
  estimatedLoadTime = 2000,
}: PerformantSuspenseProps) {
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: true,
    startTime: Date.now(),
    progress: 0,
    hasTimedOut: false,
  });

  const progressIntervalRef = useRef<NodeJS.Timeout>();
  const timeoutRef = useRef<NodeJS.Timeout>();
  const performanceRef = useRef(performanceTracker.startTracking(`suspense-${name}`));

  // Progress simulation based on estimated load time
  useEffect(() => {
    if (!showProgress || !loadingState.isLoading) return;

    const startProgress = () => {
      let currentProgress = 0;
      const progressIncrement = 100 / (estimatedLoadTime / 100); // Update every 100ms

      progressIntervalRef.current = setInterval(() => {
        currentProgress += progressIncrement;
        
        // Slow down progress as it approaches 100%
        const dampedProgress = currentProgress > 80 
          ? 80 + (currentProgress - 80) * 0.3 
          : currentProgress;

        setLoadingState(prev => ({
          ...prev,
          progress: Math.min(dampedProgress, 95), // Never reach 100% until actual load
        }));
      }, 100);
    };

    startProgress();

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [loadingState.isLoading, showProgress, estimatedLoadTime]);

  // Timeout handling
  useEffect(() => {
    if (!loadingState.isLoading) return;

    timeoutRef.current = setTimeout(() => {
      setLoadingState(prev => ({
        ...prev,
        hasTimedOut: true,
      }));
      
      console.warn(`⚠️ Suspense timeout for ${name} after ${timeout}ms`);
    }, timeout);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [loadingState.isLoading, name, timeout]);

  // Handle successful load
  useEffect(() => {
    const handleLoad = () => {
      const loadTime = performanceRef.current.end();
      
      setLoadingState(prev => ({
        ...prev,
        isLoading: false,
        progress: 100,
      }));

      onLoadComplete?.(loadTime);

      // Clean up intervals
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };

    // Listen for component load (this is a simplified approach)
    // In a real implementation, you'd integrate with the actual loading lifecycle
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length > 0) {
          // Component has loaded
          setTimeout(handleLoad, 0);
          observer.disconnect();
        }
      });
    });

    return () => observer.disconnect();
  }, [onLoadComplete]);

  // Default fallback with performance monitoring
  const defaultFallback = (
    <div className="flex flex-col items-center justify-center min-h-[200px] p-6">
      {/* Loading indicator */}
      <div className="relative">
        <div className={`w-8 h-8 border-2 border-[${theme.colors.muted}] border-t-[${theme.colors.primary}] rounded-full animate-spin`} />
        
        {/* Progress ring */}
        {showProgress && (
          <svg 
            className="absolute inset-0 w-8 h-8 transform -rotate-90"
            viewBox="0 0 32 32"
          >
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="none"
              stroke={theme.colors.muted}
              strokeWidth="2"
              opacity="0.3"
            />
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="none"
              stroke={theme.colors.primary}
              strokeWidth="2"
              strokeDasharray={`${loadingState.progress * 0.88} 88`}
              strokeLinecap="round"
              className="transition-all duration-300 ease-out"
            />
          </svg>
        )}
      </div>

      {/* Loading text */}
      <div className="mt-4 text-center space-y-2">
        <div className={`${getTextClass('sm', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
          Loading {name}...
        </div>
        
        {showProgress && (
          <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
            {loadingState.progress.toFixed(0)}%
          </div>
        )}

        {loadingState.hasTimedOut && (
          <div className={`${getTextClass('xs')} ${getColorClass('warning', 'text')} mt-2`}>
            Taking longer than expected...
          </div>
        )}
      </div>

      {/* Performance info in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className={`mt-4 ${getTextClass('xs')} ${getColorClass('textSecondary', 'text')} text-center`}>
          <div>Estimated: {estimatedLoadTime}ms</div>
          <div>Elapsed: {Date.now() - loadingState.startTime}ms</div>
        </div>
      )}
    </div>
  );

  // Error boundary fallback
  if (loadingState.error) {
    return (
      <div className={`p-6 text-center border-2 border-[${theme.colors.destructive}] rounded-lg`}>
        <div className={`${getTextClass('lg', 'medium')} ${getColorClass('destructive', 'text')} mb-2`}>
          Failed to load {name}
        </div>
        <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')} mb-4`}>
          {loadingState.error.message}
        </div>
        <button
          onClick={() => window.location.reload()}
          className={`px-4 py-2 ${getColorClass('primary', 'bg')} ${getColorClass('background', 'text')} rounded-md hover:opacity-90 transition-opacity`}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <Suspense fallback={fallback || defaultFallback}>
      {children}
    </Suspense>
  );
}

// Higher-order component for automatic performance monitoring
export function withPerformantSuspense<P extends object>(
  Component: React.ComponentType<P>,
  options?: {
    name?: string;
    estimatedLoadTime?: number;
    showProgress?: boolean;
  }
) {
  const WrappedComponent = React.forwardRef<any, P>((props, ref) => (
    <PerformantSuspense
      name={options?.name || Component.displayName || Component.name}
      estimatedLoadTime={options?.estimatedLoadTime}
      showProgress={options?.showProgress}
    >
      <Component {...props} ref={ref} />
    </PerformantSuspense>
  ));

  WrappedComponent.displayName = `withPerformantSuspense(${Component.displayName || Component.name})`;
  
  return WrappedComponent;
}

// Preload-aware Suspense for route components
export function RouteSuspense({
  children,
  routeName,
  isPreloaded,
  ...props
}: PerformantSuspenseProps & {
  routeName: string;
  isPreloaded?: boolean;
}) {
  const estimatedLoadTime = isPreloaded ? 500 : 3000; // Faster if preloaded
  
  // Longer timeout for known problematic routes
  const problematicRoutes = ['overview', 'failure-analysis', 'pattern-intelligence'];
  const timeout = problematicRoutes.includes(routeName) ? 30000 : 20000;

  return (
    <PerformantSuspense
      {...props}
      name={`${routeName} page`}
      estimatedLoadTime={estimatedLoadTime}
      timeout={timeout}
      showProgress={!isPreloaded} // Don't show progress for preloaded routes
    >
      {children}
    </PerformantSuspense>
  );
}

// Utility for measuring actual load times
export function measureComponentLoadTime(componentName: string) {
  const start = performance.now();
  
  return {
    end: () => {
      const loadTime = performance.now() - start;
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`📊 ${componentName} load time: ${loadTime.toFixed(2)}ms`);
      }
      
      return loadTime;
    }
  };
}

export default PerformantSuspense;