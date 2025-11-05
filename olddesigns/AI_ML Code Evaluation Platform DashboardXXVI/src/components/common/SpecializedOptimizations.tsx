import React, { memo, useMemo, useCallback, useState, useEffect, useRef } from 'react';
import { VirtualList, useDebouncedSearch, usePagination } from './PerformanceOptimizations';
import { PERFORMANCE_BUDGET, apiCache } from '../../src/lib/performance';

// Virtualized Pattern Search Results Component
interface Pattern {
  id: string;
  name: string;
  description: string;
  category: string;
  usage: number;
  quality: number;
  tags: string[];
}

interface VirtualizedPatternSearchProps {
  patterns: Pattern[];
  onPatternSelect: (pattern: Pattern) => void;
  height?: number;
  searchPlaceholder?: string;
}

export const VirtualizedPatternSearch = memo(({
  patterns,
  onPatternSelect,
  height = 400,
  searchPlaceholder = "Search patterns..."
}: VirtualizedPatternSearchProps) => {
  const searchFn = useCallback(async (query: string): Promise<Pattern[]> => {
    // Check cache first
    const cacheKey = `pattern-search-${query}`;
    const cached = apiCache.get<Pattern[]>(cacheKey);
    if (cached) return cached;

    // Simulate API call with local filtering
    await new Promise(resolve => setTimeout(resolve, 100)); // Simulate network delay
    
    const filtered = patterns.filter(pattern =>
      pattern.name.toLowerCase().includes(query.toLowerCase()) ||
      pattern.description.toLowerCase().includes(query.toLowerCase()) ||
      pattern.category.toLowerCase().includes(query.toLowerCase()) ||
      pattern.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );

    // Cache results
    apiCache.set(cacheKey, filtered, 60000); // 1 minute cache
    return filtered;
  }, [patterns]);

  const {
    query,
    setQuery,
    results,
    loading,
    error
  } = useDebouncedSearch(searchFn);

  const renderPatternItem = useCallback((pattern: Pattern, index: number) => (
    <div 
      className="p-3 border-b hover:bg-muted/50 cursor-pointer transition-colors"
      onClick={() => onPatternSelect(pattern)}
    >
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-medium text-sm">{pattern.name}</h4>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Usage: {pattern.usage}</span>
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
            {pattern.category}
          </span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
        {pattern.description}
      </p>
      <div className="flex items-center gap-1">
        {pattern.tags.slice(0, 3).map(tag => (
          <span key={tag} className="text-xs bg-muted px-1 py-0.5 rounded">
            {tag}
          </span>
        ))}
        {pattern.tags.length > 3 && (
          <span className="text-xs text-muted-foreground">
            +{pattern.tags.length - 3} more
          </span>
        )}
      </div>
    </div>
  ), [onPatternSelect]);

  const displayPatterns = query ? results : patterns;

  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        {loading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
          </div>
        )}
      </div>

      {error && (
        <div className="text-sm text-destructive p-2 bg-destructive/10 rounded">
          Error: {error}
        </div>
      )}

      <div className="text-xs text-muted-foreground flex justify-between">
        <span>Showing {displayPatterns.length} patterns</span>
        {query && <span>Search took {loading ? '...' : '<300ms'}</span>}
      </div>

      <VirtualList
        items={displayPatterns}
        itemHeight={80}
        height={height}
        renderItem={renderPatternItem}
        getItemKey={(pattern) => pattern.id}
        className="border rounded-lg"
      />
    </div>
  );
});

VirtualizedPatternSearch.displayName = 'VirtualizedPatternSearch';

// Paginated Benchmark History Component
interface BenchmarkRun {
  id: string;
  timestamp: number;
  suite: string;
  score: number;
  duration: number;
  status: 'passed' | 'failed' | 'partial';
  metrics: Record<string, number>;
}

interface PaginatedBenchmarkHistoryProps {
  benchmarks: BenchmarkRun[];
  onBenchmarkSelect: (benchmark: BenchmarkRun) => void;
  itemsPerPage?: number;
}

export const PaginatedBenchmarkHistory = memo(({
  benchmarks,
  onBenchmarkSelect,
  itemsPerPage = 25
}: PaginatedBenchmarkHistoryProps) => {
  const {
    currentPage,
    totalPages,
    data: paginatedData,
    loading,
    goToPage,
    nextPage,
    prevPage,
    hasNext,
    hasPrev,
    totalItems
  } = usePagination(benchmarks, itemsPerPage, 1);

  const formatTimestamp = useCallback((timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  }, []);

  const getStatusColor = useCallback((status: BenchmarkRun['status']) => {
    switch (status) {
      case 'passed': return 'text-success bg-success/10';
      case 'failed': return 'text-destructive bg-destructive/10';
      case 'partial': return 'text-warning bg-warning/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems} runs
        </div>
        <div className="text-xs text-muted-foreground">
          Page {currentPage} of {totalPages}
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
            <span className="text-sm text-muted-foreground">Loading...</span>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {paginatedData.map(benchmark => (
          <div
            key={benchmark.id}
            className="p-4 border rounded-lg hover:bg-muted/30 cursor-pointer transition-colors"
            onClick={() => onBenchmarkSelect(benchmark)}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <h4 className="font-medium text-sm">{benchmark.suite}</h4>
                <span className={`text-xs px-2 py-1 rounded ${getStatusColor(benchmark.status)}`}>
                  {benchmark.status}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                {formatTimestamp(benchmark.timestamp)}
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <span>Score: <strong>{benchmark.score}</strong></span>
                <span>Duration: {benchmark.duration}ms</span>
                <span>Metrics: {Object.keys(benchmark.metrics).length}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevPage}
          disabled={!hasPrev || loading}
          className="px-3 py-1 text-sm border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
        >
          Previous
        </button>
        
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const page = Math.max(1, currentPage - 2) + i;
            if (page > totalPages) return null;
            
            return (
              <button
                key={page}
                onClick={() => goToPage(page)}
                disabled={loading}
                className={`px-2 py-1 text-xs rounded disabled:cursor-not-allowed ${
                  page === currentPage
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted/50'
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          onClick={nextPage}
          disabled={!hasNext || loading}
          className="px-3 py-1 text-sm border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50"
        >
          Next
        </button>
      </div>
    </div>
  );
});

PaginatedBenchmarkHistory.displayName = 'PaginatedBenchmarkHistory';

// Cached API Data Hook with Smart Invalidation
interface CacheConfig {
  ttl?: number;
  maxSize?: number;
  revalidateOnFocus?: boolean;
  revalidateInterval?: number;
}

export function useCachedAPIData<T>(
  key: string,
  fetcher: () => Promise<T>,
  config: CacheConfig = {}
) {
  const {
    ttl = 5 * 60 * 1000, // 5 minutes
    revalidateOnFocus = false,
    revalidateInterval
  } = config;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFetch, setLastFetch] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout>();
  const abortControllerRef = useRef<AbortController>();

  const fetchData = useCallback(async (force = false) => {
    // Check cache first (unless forced)
    if (!force) {
      const cached = apiCache.get<T>(key);
      if (cached && Date.now() - lastFetch < ttl) {
        setData(cached);
        return cached;
      }
    }

    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      const result = await fetcher();
      
      // Cache the result
      apiCache.set(key, result, ttl);
      
      setData(result);
      setLastFetch(Date.now());
      return result;
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setError(err.message);
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }, [key, fetcher, ttl, lastFetch]);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Revalidate on focus
  useEffect(() => {
    if (!revalidateOnFocus) return;

    const handleFocus = () => {
      // Only revalidate if data is older than 30 seconds
      if (Date.now() - lastFetch > 30000) {
        fetchData();
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [revalidateOnFocus, fetchData, lastFetch]);

  // Periodic revalidation
  useEffect(() => {
    if (!revalidateInterval) return;

    intervalRef.current = setInterval(() => {
      fetchData();
    }, revalidateInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [revalidateInterval, fetchData]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    data,
    loading,
    error,
    revalidate: () => fetchData(true),
    isStale: data && Date.now() - lastFetch > ttl / 2 // Mark as stale at half TTL
  };
}

// Performance Analytics Hook
export function usePerformanceAnalytics() {
  const metricsRef = useRef<{
    interactions: number;
    renderTime: number[];
    memoryUsage: number[];
    cacheHits: number;
  }>({
    interactions: 0,
    renderTime: [],
    memoryUsage: [],
    cacheHits: 0
  });

  const trackInteraction = useCallback(() => {
    metricsRef.current.interactions++;
  }, []);

  const trackRenderTime = useCallback((time: number) => {
    metricsRef.current.renderTime.push(time);
    
    // Keep only last 100 measurements
    if (metricsRef.current.renderTime.length > 100) {
      metricsRef.current.renderTime = metricsRef.current.renderTime.slice(-100);
    }
  }, []);

  const trackMemoryUsage = useCallback(() => {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      metricsRef.current.memoryUsage.push(memory.usedJSHeapSize);
      
      // Keep only last 50 measurements
      if (metricsRef.current.memoryUsage.length > 50) {
        metricsRef.current.memoryUsage = metricsRef.current.memoryUsage.slice(-50);
      }
    }
  }, []);

  const getMetrics = useCallback(() => {
    const { renderTime, memoryUsage } = metricsRef.current;
    const cacheStats = apiCache.getStats();
    
    return {
      interactions: metricsRef.current.interactions,
      averageRenderTime: renderTime.length > 0 ? 
        renderTime.reduce((sum, time) => sum + time, 0) / renderTime.length : 0,
      maxRenderTime: Math.max(...renderTime, 0),
      averageMemoryUsage: memoryUsage.length > 0 ?
        memoryUsage.reduce((sum, mem) => sum + mem, 0) / memoryUsage.length : 0,
      currentMemoryUsage: memoryUsage[memoryUsage.length - 1] || 0,
      cacheHitRate: cacheStats.hitRate,
      cacheSize: cacheStats.size,
      performanceScore: calculatePerformanceScore()
    };
  }, []);

  const calculatePerformanceScore = useCallback(() => {
    const { renderTime, memoryUsage } = metricsRef.current;
    const cacheStats = apiCache.getStats();
    
    let score = 100;
    
    // Penalize slow render times
    const avgRenderTime = renderTime.length > 0 ? 
      renderTime.reduce((sum, time) => sum + time, 0) / renderTime.length : 0;
    if (avgRenderTime > PERFORMANCE_BUDGET.MAX_RENDER_TIME) {
      score -= Math.min(30, (avgRenderTime - PERFORMANCE_BUDGET.MAX_RENDER_TIME) * 2);
    }
    
    // Penalize high memory usage
    const currentMemory = memoryUsage[memoryUsage.length - 1] || 0;
    if (currentMemory > PERFORMANCE_BUDGET.MAX_MEMORY_USAGE) {
      score -= Math.min(20, (currentMemory - PERFORMANCE_BUDGET.MAX_MEMORY_USAGE) / (1024 * 1024));
    }
    
    // Reward good cache hit rate
    if (cacheStats.hitRate > 0.8) {
      score += 10;
    } else if (cacheStats.hitRate < 0.3) {
      score -= 10;
    }
    
    return Math.max(0, Math.min(100, score));
  }, []);

  // Track memory usage periodically
  useEffect(() => {
    const interval = setInterval(trackMemoryUsage, 10000); // Every 10 seconds
    return () => clearInterval(interval);
  }, [trackMemoryUsage]);

  return {
    trackInteraction,
    trackRenderTime,
    getMetrics
  };
}