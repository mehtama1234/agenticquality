import React, { memo, useMemo, useCallback, useState, useEffect, useRef } from 'react';
import { FixedSizeList as List, FixedSizeGrid as Grid } from 'react-window';

// Virtual scrolling for large lists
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
  const Row = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      {renderItem(items[index], index)}
    </div>
  ), [items, renderItem]);

  return (
    <List
      className={className}
      height={height}
      itemCount={items.length}
      itemSize={itemHeight}
      overscanCount={overscan}
    >
      {Row}
    </List>
  );
}

// Virtual scrolling for large grids
interface VirtualGridProps<T> {
  items: T[];
  columnCount: number;
  rowHeight: number;
  columnWidth: number;
  height: number;
  width: number;
  renderCell: (item: T | undefined, rowIndex: number, columnIndex: number) => React.ReactNode;
  className?: string;
}

export function VirtualGrid<T>({ 
  items, 
  columnCount, 
  rowHeight, 
  columnWidth, 
  height, 
  width, 
  renderCell, 
  className 
}: VirtualGridProps<T>) {
  const rowCount = Math.ceil(items.length / columnCount);

  const Cell = useCallback(({ 
    columnIndex, 
    rowIndex, 
    style 
  }: { 
    columnIndex: number; 
    rowIndex: number; 
    style: React.CSSProperties; 
  }) => {
    const itemIndex = rowIndex * columnCount + columnIndex;
    const item = items[itemIndex];
    
    return (
      <div style={style}>
        {renderCell(item, rowIndex, columnIndex)}
      </div>
    );
  }, [items, columnCount, renderCell]);

  return (
    <Grid
      className={className}
      columnCount={columnCount}
      columnWidth={columnWidth}
      height={height}
      rowCount={rowCount}
      rowHeight={rowHeight}
      width={width}
    >
      {Cell}
    </Grid>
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
        if (process.env.NODE_ENV === 'production') {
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