import { useState, useCallback, useRef, useEffect } from 'react';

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
    state: optimisticValue,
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