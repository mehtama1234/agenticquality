import { useState, useEffect } from 'react';
import { mockPatterns, mockPatternStats, mockPatternCategories } from '../mock/patterns';
import { PatternType, PatternStats, PatternCategory } from '../types/pattern.types';

interface UsePatternsReturn {
  data: PatternType[];
  stats: PatternStats;
  categories: PatternCategory[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function usePatterns(): UsePatternsReturn {
  const [data, setData] = useState<PatternType[]>([]);
  const [stats, setStats] = useState<PatternStats>(mockPatternStats);
  const [categories, setCategories] = useState<PatternCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    
    // Simulate API call with realistic delay
    setTimeout(() => {
      try {
        setData(mockPatterns);
        setStats(mockPatternStats);
        setCategories(mockPatternCategories);
        setLoading(false);
      } catch (err) {
        setError('Failed to load pattern data');
        setLoading(false);
      }
    }, Math.random() * 400 + 300); // 300-700ms delay
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    stats,
    categories,
    loading,
    error,
    refetch: fetchData
  };
}

// Hook for single pattern
export function usePattern(patternId: string) {
  const { data, loading, error } = usePatterns();
  const pattern = data.find(p => p.id === patternId);
  
  return {
    pattern,
    loading,
    error,
    notFound: !loading && !pattern
  };
}

// Hook for patterns by category
export function usePatternsByCategory(category?: string) {
  const { data, loading, error, stats } = usePatterns();
  
  const filteredData = category 
    ? data.filter(p => p.category === category)
    : data;
    
  return {
    data: filteredData,
    loading,
    error,
    stats,
    count: filteredData.length
  };
}

// Hook for pattern search and filtering
export function usePatternSearch(searchTerm: string, category?: string) {
  const { data, loading, error } = usePatterns();
  
  const filteredData = data.filter(pattern => {
    const matchesSearch = !searchTerm || 
      pattern.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pattern.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !category || pattern.category === category;
    
    return matchesSearch && matchesCategory;
  });
  
  return {
    data: filteredData,
    loading,
    error,
    count: filteredData.length,
    hasResults: filteredData.length > 0
  };
}