import React, { memo, useMemo, useCallback, useState, useEffect, useRef } from 'react';
import { PERFORMANCE_BUDGET, apiCache } from '../../src/lib/performance';

// Enhanced Virtual List with better performance for long lists
interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  height: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
  overscan?: number;
  getItemKey?: (item: T, index: number) => string | number;
  onScroll?: (scrollTop: number, scrollHeight: number) => void;
}

export function VirtualList<T>({ 
  items, 
  itemHeight, 
  height, 
  renderItem, 
  className,
  overscan = 5,
  getItemKey = (_, index) => index,
  onScroll
}: VirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollTime = useRef(0);

  const { visibleStart, visibleEnd, totalHeight } = useMemo(() => {
    const start = Math.floor(scrollTop / itemHeight);
    const end = Math.min(
      start + Math.ceil(height / itemHeight) + overscan,
      items.length
    );
    return {
      visibleStart: Math.max(0, start - overscan),
      visibleEnd: end,
      totalHeight: items.length * itemHeight
    };
  }, [scrollTop, itemHeight, height, overscan, items.length]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const now = performance.now();
    
    // Throttle scroll updates for better performance
    if (now - lastScrollTime.current < PERFORMANCE_BUDGET.SCROLL_THROTTLE_DELAY) {
      return;
    }
    
    const newScrollTop = e.currentTarget.scrollTop;
    setScrollTop(newScrollTop);
    onScroll?.(newScrollTop, totalHeight);
    lastScrollTime.current = now;
  }, [totalHeight, onScroll]);

  const visibleItems = useMemo(() => {
    return items.slice(visibleStart, visibleEnd).map((item, index) => ({
      item,
      index: visibleStart + index,
      key: getItemKey(item, visibleStart + index)
    }));
  }, [items, visibleStart, visibleEnd, getItemKey]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height, overflow: 'auto' }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {visibleItems.map(({ item, index, key }) => (
          <div
            key={key}
            style={{
              position: 'absolute',
              top: index * itemHeight,
              height: itemHeight,
              width: '100%'
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
}

// Enhanced Debounced Search Hook
export function useDebouncedSearch<T>(
  searchFn: (query: string) => Promise<T[]>,
  delay: number = PERFORMANCE_BUDGET.SEARCH_DEBOUNCE_DELAY
) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const searchTimeoutRef = useRef<NodeJS.Timeout>();
  const abortControllerRef = useRef<AbortController>();
  const cacheRef = useRef(new Map<string, { results: T[]; timestamp: number }>());

  const search = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    // Check cache first
    const cached = cacheRef.current.get(searchQuery);
    if (cached && Date.now() - cached.timestamp < 30000) { // 30 second cache
      setResults(cached.results);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    abortControllerRef.current = new AbortController();

    try {
      const searchResults = await searchFn(searchQuery);
      
      // Cache results
      cacheRef.current.set(searchQuery, {
        results: searchResults,
        timestamp: Date.now()
      });
      
      // Clean old cache entries (keep last 20)
      if (cacheRef.current.size > 20) {
        const entries = Array.from(cacheRef.current.entries());
        entries.sort((a, b) => b[1].timestamp - a[1].timestamp);
        cacheRef.current.clear();
        entries.slice(0, 20).forEach(([key, value]) => {
          cacheRef.current.set(key, value);
        });
      }

      setResults(searchResults);
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [searchFn]);

  // Debounced search effect
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      search(query);
    }, delay);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query, delay, search]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return {
    query,
    setQuery,
    results,
    loading,
    error,
    clearCache: () => cacheRef.current.clear()
  };
}

// Basic debounce hook - used for general purpose debouncing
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

// Enhanced Pagination Hook for Benchmark History
export function usePagination<T>(
  data: T[],
  itemsPerPage: number = 50,
  prefetchPages: number = 2
) {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const totalPages = Math.ceil(data.length / itemsPerPage);
  
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, itemsPerPage]);

  // Prefetch adjacent pages for smooth navigation
  const prefetchedPages = useMemo(() => {
    const pages = new Map<number, T[]>();
    const startPage = Math.max(1, currentPage - prefetchPages);
    const endPage = Math.min(totalPages, currentPage + prefetchPages);
    
    for (let page = startPage; page <= endPage; page++) {
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      pages.set(page, data.slice(startIndex, endIndex));
    }
    
    return pages;
  }, [data, currentPage, itemsPerPage, prefetchPages, totalPages]);

  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      setLoading(true);
      
      // Simulate async operation
      requestAnimationFrame(() => {
        setCurrentPage(page);
        setLoading(false);
      });
    }
  }, [currentPage, totalPages]);

  const nextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const prevPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  return {
    currentPage,
    totalPages,
    data: paginatedData,
    prefetchedPages,
    loading,
    goToPage,
    nextPage,
    prevPage,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
    totalItems: data.length
  };
}

// Memoized Analyzer Results Component
export interface AnalyzerResult {
  id: string;
  name: string;
  score: number;
  issues: any[];
  metrics: Record<string, number>;
  timestamp: number;
}

const AnalyzerResultCard = memo(({ 
  result, 
  onSelect 
}: { 
  result: AnalyzerResult;
  onSelect: (result: AnalyzerResult) => void;
}) => {
  const handleClick = useCallback(() => {
    onSelect(result);
  }, [result, onSelect]);

  return (
    <div 
      className="p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={handleClick}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium">{result.name}</h3>
        <div className="text-sm text-muted-foreground">
          Score: {result.score}
        </div>
      </div>
      <div className="text-sm text-muted-foreground">
        Issues: {result.issues.length} | 
        Metrics: {Object.keys(result.metrics).length}
      </div>
    </div>
  );
});

AnalyzerResultCard.displayName = 'AnalyzerResultCard';

// Memoized Results List with Enhanced Performance
export const MemoizedAnalyzerResults = memo(({ 
  results,
  onResultSelect,
  sortBy = 'score',
  filterFn
}: {
  results: AnalyzerResult[];
  onResultSelect: (result: AnalyzerResult) => void;
  sortBy?: 'score' | 'name' | 'timestamp';
  filterFn?: (result: AnalyzerResult) => boolean;
}) => {
  const processedResults = useMemo(() => {
    let filtered = filterFn ? results.filter(filterFn) : results;
    
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'score':
          return b.score - a.score;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'timestamp':
          return b.timestamp - a.timestamp;
        default:
          return 0;
      }
    });
  }, [results, sortBy, filterFn]);

  return (
    <div className="space-y-2">
      {processedResults.map(result => (
        <AnalyzerResultCard
          key={result.id}
          result={result}
          onSelect={onResultSelect}
        />
      ))}
    </div>
  );
});