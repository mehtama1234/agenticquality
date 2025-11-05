import { useState, useEffect } from 'react';
import { mockAnalyzers, mockAnalyzerStats, mockIssues } from '../mock/analyzers';
import { AnalyzerType, AnalyzerStats, Issue } from '../types/analyzer.types';

interface UseAnalyzersReturn {
  data: AnalyzerType[];
  stats: AnalyzerStats;
  issues: Issue[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useAnalyzers(): UseAnalyzersReturn {
  const [data, setData] = useState<AnalyzerType[]>([]);
  const [stats, setStats] = useState<AnalyzerStats>(mockAnalyzerStats);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    
    // Simulate API call with realistic delay
    setTimeout(() => {
      try {
        setData(mockAnalyzers);
        setStats(mockAnalyzerStats);
        setIssues(mockIssues);
        setLoading(false);
      } catch (err) {
        setError('Failed to load analyzer data');
        setLoading(false);
      }
    }, Math.random() * 500 + 200); // 200-700ms delay
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    stats,
    issues,
    loading,
    error,
    refetch: fetchData
  };
}

// Hook for single analyzer
export function useAnalyzer(analyzerId: string) {
  const { data, loading, error } = useAnalyzers();
  const analyzer = data.find(a => a.id === analyzerId);
  
  return {
    analyzer,
    loading,
    error,
    notFound: !loading && !analyzer
  };
}

// Hook for analyzers by category
export function useAnalyzersByCategory(category?: string) {
  const { data, loading, error, stats } = useAnalyzers();
  
  const filteredData = category 
    ? data.filter(a => a.category === category)
    : data;
    
  return {
    data: filteredData,
    loading,
    error,
    stats,
    count: filteredData.length
  };
}