// Export all hooks from a central location
export { useBenchmarks, useIndustryBenchmarks, useBenchmarkStats } from './useBenchmarks';
export { useAnalyzers } from './useAnalyzers';
export { useMetrics } from './useMetrics';
export { useModels } from './useModels';
export { usePatterns } from './usePatterns';
export { useResults, useAnalysis, useEvaluation } from './useResults';

// Re-export types for convenience
export type { 
  AnalyzerType, 
  AnalyzerStats, 
  Issue,
  PatternType, 
  PatternStats,
  BenchmarkType,
  AIModelPerformance,
  ProductivityMetric,
  QualityPrediction
} from '../types';

// Common hook utilities
import { useState, useEffect } from 'react';

// Generic data fetching hook
export function useDataFetch<T>(
  fetchFn: () => Promise<T>,
  dependencies: React.DependencyList = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetch();
  }, dependencies);

  return { data, loading, error, refetch };
}

// Debounced search hook
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Local storage hook
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [storedValue, setValue] as const;
}