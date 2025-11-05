import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Hook for optimistic updates
export function useOptimisticUpdate<T>(
  initialValue: T,
  updateFn?: (value: T) => Promise<T>
) {
  const [optimisticValue, setOptimisticValue] = useState(initialValue);
  const [actualValue, setActualValue] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = useCallback(async (newValue: T) => {
    // Immediately update UI (optimistic)
    setOptimisticValue(newValue);
    setError(null);
    
    if (updateFn) {
      setIsLoading(true);
      try {
        // Perform actual update in background
        const result = await updateFn(newValue);
        setActualValue(result);
        setOptimisticValue(result); // Sync optimistic with actual
      } catch (err) {
        // Revert optimistic update on error
        setOptimisticValue(actualValue);
        setError(err instanceof Error ? err.message : 'Update failed');
      } finally {
        setIsLoading(false);
      }
    } else {
      setActualValue(newValue);
    }
  }, [actualValue, updateFn]);

  return {
    value: optimisticValue,
    actualValue,
    isLoading,
    error,
    update
  };
}

// Hook for instant UI feedback with background sync
export function useInstantFeedback() {
  const [feedbackQueue, setFeedbackQueue] = useState<Array<{
    id: string;
    action: string;
    timestamp: number;
    status: 'pending' | 'success' | 'error';
  }>>([]);

  const addFeedback = useCallback((action: string, backgroundTask?: () => Promise<void>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const feedback = {
      id,
      action,
      timestamp: Date.now(),
      status: 'pending' as const
    };

    // Add to queue immediately
    setFeedbackQueue(prev => [...prev, feedback]);

    // Execute background task if provided
    if (backgroundTask) {
      backgroundTask()
        .then(() => {
          setFeedbackQueue(prev => 
            prev.map(f => f.id === id ? { ...f, status: 'success' } : f)
          );
          // Remove after success animation
          setTimeout(() => {
            setFeedbackQueue(prev => prev.filter(f => f.id !== id));
          }, 2000);
        })
        .catch(() => {
          setFeedbackQueue(prev => 
            prev.map(f => f.id === id ? { ...f, status: 'error' } : f)
          );
          // Remove after error is shown
          setTimeout(() => {
            setFeedbackQueue(prev => prev.filter(f => f.id !== id));
          }, 3000);
        });
    } else {
      // Remove immediately if no background task
      setTimeout(() => {
        setFeedbackQueue(prev => prev.filter(f => f.id !== id));
      }, 1000);
    }

    return id;
  }, []);

  return { feedbackQueue, addFeedback };
}

// Component for fake progress that starts immediately
interface FakeProgressProps {
  isActive: boolean;
  onComplete?: () => void;
  duration?: number;
}

export function FakeProgress({ isActive, onComplete, duration = 3000 }: FakeProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setProgress(0);
      return;
    }

    // Instant 20% for immediate feedback
    setProgress(20);

    // Gradual progress for remaining 80%
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = duration - elapsed;
      
      if (remaining <= 0) {
        setProgress(100);
        clearInterval(interval);
        onComplete?.();
        return;
      }

      // Logarithmic progress curve for realistic feel
      const rawProgress = (elapsed / duration) * 80 + 20;
      const easedProgress = 20 + (80 * (1 - Math.exp(-elapsed / (duration * 0.3))));
      setProgress(Math.min(100, easedProgress));
    }, 50);

    return () => clearInterval(interval);
  }, [isActive, duration, onComplete]);

  if (!isActive) return null;

  return (
    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
      <motion.div
        className="h-full bg-primary rounded-full"
        initial={{ width: '0%' }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    </div>
  );
}

// Animated counter for badge updates
interface AnimatedCounterProps {
  value: number;
  className?: string;
}

export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValue = useRef(value);

  useEffect(() => {
    if (value !== prevValue.current) {
      // Animate the number change
      const startValue = prevValue.current;
      const endValue = value;
      const duration = 200;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out animation
        const easedProgress = 1 - (1 - progress) * (1 - progress);
        const currentValue = Math.round(startValue + (endValue - startValue) * easedProgress);
        
        setDisplayValue(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
      prevValue.current = value;
    }
  }, [value]);

  return (
    <motion.span
      key={displayValue}
      initial={{ scale: 1.2, opacity: 0.7 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={className}
    >
      {displayValue}
    </motion.span>
  );
}

// Staggered content reveal for better perceived performance
interface StaggeredRevealProps {
  children: React.ReactNode[];
  staggerDelay?: number;
  className?: string;
}

export function StaggeredReveal({ 
  children, 
  staggerDelay = 100, 
  className = '' 
}: StaggeredRevealProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: index * (staggerDelay / 1000),
            ease: 'easeOut'
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

// Instant loading state that morphs into real content
interface MorphingLoaderProps {
  isLoading: boolean;
  loadingContent: React.ReactNode;
  children: React.ReactNode;
}

export function MorphingLoader({ 
  isLoading, 
  loadingContent, 
  children 
}: MorphingLoaderProps) {
  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 0.95,
            transition: { duration: 0.2 }
          }}
        >
          {loadingContent}
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ 
            opacity: 0,
            scale: 0.95
          }}
          animate={{ 
            opacity: 1,
            scale: 1
          }}
          transition={{ 
            duration: 0.3,
            ease: 'easeOut'
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Preload hook for performance optimization
export function usePreload() {
  const preloadedViews = useRef(new Set<string>());

  const preloadView = useCallback((viewName: string) => {
    if (preloadedViews.current.has(viewName)) return;

    preloadedViews.current.add(viewName);
    
    // Simulate preloading (in real app, this would prefetch data)
    console.log(`Preloading ${viewName}...`);
    
    // Example: Prefetch common API calls
    switch (viewName) {
      case 'dashboard':
        // Prefetch dashboard metrics
        break;
      case 'models':
        // Prefetch model list
        break;
      case 'patterns':
        // Prefetch pattern data
        break;
    }
  }, []);

  return { preloadView };
}

// Hook for activity indicators
export function useActivityIndicator() {
  const [activities, setActivities] = useState<Array<{
    id: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
  }>>([]);

  const addActivity = useCallback((message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setActivities(prev => [...prev, { id, message, type }]);

    // Auto-remove after delay
    setTimeout(() => {
      setActivities(prev => prev.filter(a => a.id !== id));
    }, type === 'error' ? 5000 : 3000);

    return id;
  }, []);

  const removeActivity = useCallback((id: string) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  }, []);

  return { activities, addActivity, removeActivity };
}