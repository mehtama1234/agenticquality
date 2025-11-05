import React, { memo, useMemo, useCallback, useState, useEffect, useRef } from 'react';

// Simple virtual scrolling implementation without external dependencies
interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  height: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
  overscan?: number;
}

export function VirtualList<T>({ 
  items, 
  itemHeight, 
  height, 
  renderItem, 
  className,
  overscan = 5 
}: VirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(height / itemHeight) + overscan,
    items.length
  );

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height, overflow: 'auto' }}
      onScroll={handleScroll}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {items.slice(visibleStart, visibleEnd).map((item, index) => (
          <div
            key={visibleStart + index}
            style={{
              position: 'absolute',
              top: (visibleStart + index) * itemHeight,
              height: itemHeight,
              width: '100%'
            }}
          >
            {renderItem(item, visibleStart + index)}
          </div>
        ))}
      </div>
    </div>
  );
}

// Lazy loading component
interface LazyComponentProps {
  loader: () => Promise<{ default: React.ComponentType<any> }>;
  fallback?: React.ReactNode;
  children?: React.ReactNode;
}

export function LazyComponent({ loader, fallback, children }: LazyComponentProps) {
  const [Component, setComponent] = useState<React.ComponentType<any> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    loader()
      .then(module => {
        setComponent(() => module.default);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, [loader]);

  if (loading) {
    return <>{fallback}</>;
  }

  if (error) {
    return <div>Error loading component: {error.message}</div>;
  }

  if (!Component) {
    return null;
  }

  return <Component>{children}</Component>;
}

// Intersection Observer hook for lazy loading
export function useIntersectionObserver(
  ref: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
): boolean {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      options
    );

    observer.observe(element);
    return () => observer.unobserve(element);
  }, [ref, options]);

  return isIntersecting;
}

// Lazy loading wrapper
interface LazyLoadProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  rootMargin?: string;
  threshold?: number;
  className?: string;
}

export function LazyLoad({ 
  children, 
  fallback, 
  rootMargin = '50px', 
  threshold = 0.1,
  className 
}: LazyLoadProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { rootMargin, threshold });

  return (
    <div ref={ref} className={className}>
      {isVisible ? children : fallback}
    </div>
  );
}

// Debounced value hook
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Throttled callback hook
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastRun = useRef(Date.now());

  return useCallback(
    ((...args) => {
      if (Date.now() - lastRun.current >= delay) {
        callback(...args);
        lastRun.current = Date.now();
      }
    }) as T,
    [callback, delay]
  );
}

// Memoized component factory
export function createMemoComponent<P extends object>(
  Component: React.ComponentType<P>,
  propsAreEqual?: (prevProps: P, nextProps: P) => boolean
) {
  return memo(Component, propsAreEqual);
}

// Performance monitoring hook
export function usePerformanceMonitor(name: string) {
  const startTimeRef = useRef<number>();

  useEffect(() => {
    startTimeRef.current = performance.now();
    
    return () => {
      if (startTimeRef.current) {
        const duration = performance.now() - startTimeRef.current;
        console.log(`[Performance] ${name}: ${duration.toFixed(2)}ms`);
        
        // In production, send to analytics
        if (typeof window !== 'undefined' && window.localStorage?.getItem('enable_analytics') === 'true') {
          // Analytics.track('performance', { component: name, duration });
        }
      }
    };
  }, [name]);
}

// Bundle size optimization utilities
export const ChunkBoundary = memo(({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
});

ChunkBoundary.displayName = 'ChunkBoundary';

// Heavy computation wrapper with Web Workers
interface WebWorkerProps<T, R> {
  data: T;
  worker: (data: T) => Promise<R>;
  fallback: (data: T) => R;
  onResult: (result: R) => void;
  onError?: (error: Error) => void;
}

export function useWebWorker<T, R>({
  data,
  worker,
  fallback,
  onResult,
  onError
}: WebWorkerProps<T, R>) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!data) return;

    setLoading(true);

    // Try Web Worker first, fallback to main thread
    if (typeof Worker !== 'undefined') {
      worker(data)
        .then(result => {
          onResult(result);
          setLoading(false);
        })
        .catch(error => {
          console.warn('Web Worker failed, using fallback:', error);
          try {
            const result = fallback(data);
            onResult(result);
          } catch (fallbackError) {
            onError?.(fallbackError as Error);
          }
          setLoading(false);
        });
    } else {
      // No Web Worker support, use main thread
      try {
        const result = fallback(data);
        onResult(result);
      } catch (error) {
        onError?.(error as Error);
      }
      setLoading(false);
    }
  }, [data, worker, fallback, onResult, onError]);

  return { loading };
}

// Image optimization component
interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  quality?: number;
  priority?: boolean;
}

export const OptimizedImage = memo(({ 
  src, 
  alt, 
  width, 
  height, 
  quality = 75, 
  priority = false,
  className,
  ...props 
}: OptimizedImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const optimizedSrc = useMemo(() => {
    // In a real app, you'd use a service like Cloudinary or Next.js Image
    const params = new URLSearchParams();
    if (width) params.set('w', width.toString());
    if (height) params.set('h', height.toString());
    params.set('q', quality.toString());
    
    return params.toString() ? `${src}?${params}` : src;
  }, [src, width, height, quality]);

  return (
    <img
      {...props}
      src={optimizedSrc}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      onLoad={() => setLoaded(true)}
      onError={() => setError(true)}
      style={{
        ...props.style,
        opacity: loaded ? 1 : 0,
        transition: 'opacity 0.2s ease-in-out'
      }}
    />
  );
});

OptimizedImage.displayName = 'OptimizedImage';

// Enhanced preloading hook
export function useEnhancedPreloading() {
  const preloadCache = useRef(new Map<string, any>());
  const preloadPromises = useRef(new Map<string, Promise<any>>());

  const preloadData = useCallback(async (key: string, fetcher: () => Promise<any>) => {
    // Return cached data if available
    if (preloadCache.current.has(key)) {
      return preloadCache.current.get(key);
    }

    // Return existing promise if already loading
    if (preloadPromises.current.has(key)) {
      return preloadPromises.current.get(key);
    }

    // Start new fetch
    const promise = fetcher().then(data => {
      preloadCache.current.set(key, data);
      preloadPromises.current.delete(key);
      return data;
    });

    preloadPromises.current.set(key, promise);
    return promise;
  }, []);

  const preloadOnHover = useCallback((key: string, fetcher: () => Promise<any>) => {
    return {
      onMouseEnter: () => preloadData(key, fetcher),
      className: 'preload-hint'
    };
  }, [preloadData]);

  const getCachedData = useCallback((key: string) => {
    return preloadCache.current.get(key);
  }, []);

  return { preloadData, preloadOnHover, getCachedData };
}

// Prefetch API calls hook
export function usePrefetch() {
  const prefetchCache = useRef(new Map<string, Promise<any>>());

  const prefetch = useCallback(async (endpoint: string, options?: RequestInit) => {
    if (prefetchCache.current.has(endpoint)) {
      return prefetchCache.current.get(endpoint);
    }

    const promise = fetch(endpoint, options).then(res => res.json());
    prefetchCache.current.set(endpoint, promise);
    
    return promise;
  }, []);

  const prefetchOnInteraction = useCallback((endpoint: string, options?: RequestInit) => {
    return {
      onMouseEnter: () => prefetch(endpoint, options),
      onFocus: () => prefetch(endpoint, options)
    };
  }, [prefetch]);

  return { prefetch, prefetchOnInteraction };
}

// Optimistic state management
export function useOptimisticState<T>(
  initialState: T,
  syncFn?: (state: T) => Promise<T>
) {
  const [optimisticState, setOptimisticState] = useState(initialState);
  const [confirmedState, setConfirmedState] = useState(initialState);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateOptimistic = useCallback(async (newState: T) => {
    // Immediately update UI
    setOptimisticState(newState);
    setError(null);

    if (syncFn) {
      setIsPending(true);
      try {
        const confirmedValue = await syncFn(newState);
        setConfirmedState(confirmedValue);
        setOptimisticState(confirmedValue);
      } catch (err) {
        // Revert to confirmed state on error
        setOptimisticState(confirmedState);
        setError(err instanceof Error ? err.message : 'Update failed');
      } finally {
        setIsPending(false);
      }
    } else {
      setConfirmedState(newState);
    }
  }, [confirmedState, syncFn]);

  return {
    state: optimisticState,
    confirmedState,
    isPending,
    error,
    update: updateOptimistic
  };
}

// Smart batching for rapid updates
export function useBatchedUpdates<T>(
  initialState: T,
  batchDelay: number = 300
) {
  const [state, setState] = useState(initialState);
  const pendingUpdates = useRef<Partial<T>[]>([]);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const batchUpdate = useCallback((update: Partial<T>) => {
    pendingUpdates.current.push(update);

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout for batch processing
    timeoutRef.current = setTimeout(() => {
      setState(prevState => {
        const newState = { ...prevState };
        pendingUpdates.current.forEach(update => {
          Object.assign(newState, update);
        });
        pendingUpdates.current = [];
        return newState;
      });
    }, batchDelay);
  }, [batchDelay]);

  const flushUpdates = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      setState(prevState => {
        const newState = { ...prevState };
        pendingUpdates.current.forEach(update => {
          Object.assign(newState, update);
        });
        pendingUpdates.current = [];
        return newState;
      });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { state, batchUpdate, flushUpdates };
}