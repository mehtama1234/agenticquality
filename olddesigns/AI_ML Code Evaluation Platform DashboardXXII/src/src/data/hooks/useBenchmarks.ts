import { useState, useEffect } from 'react';
import { 
  mockBenchmarks, 
  mockBenchmarkCategories, 
  mockCompanyBenchmarks, 
  mockBenchmarkChartData 
} from '../mock/benchmarks';
import { BenchmarkType, BenchmarkCategory, CompanyBenchmark, BenchmarkData } from '../types/benchmark.types';

interface UseBenchmarksReturn {
  data: BenchmarkType[];
  categories: BenchmarkCategory[];
  companies: CompanyBenchmark[];
  chartData: BenchmarkData[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useBenchmarks(): UseBenchmarksReturn {
  const [data, setData] = useState<BenchmarkType[]>([]);
  const [categories, setCategories] = useState<BenchmarkCategory[]>([]);
  const [companies, setCompanies] = useState<CompanyBenchmark[]>([]);
  const [chartData, setChartData] = useState<BenchmarkData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    
    // Simulate API call with realistic delay
    setTimeout(() => {
      try {
        setData(mockBenchmarks);
        setCategories(mockBenchmarkCategories);
        setCompanies(mockCompanyBenchmarks);
        setChartData(mockBenchmarkChartData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load benchmark data');
        setLoading(false);
      }
    }, Math.random() * 600 + 400); // 400-1000ms delay
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    categories,
    companies,
    chartData,
    loading,
    error,
    refetch: fetchData
  };
}

// Hook for single benchmark
export function useBenchmark(benchmarkId: string) {
  const { data, loading, error } = useBenchmarks();
  const benchmark = data.find(b => b.id === benchmarkId);
  
  return {
    benchmark,
    loading,
    error,
    notFound: !loading && !benchmark
  };
}

// Hook for industry comparison
export function useIndustryBenchmarks(industry: string = 'Technology', companySize: string = 'Mid-size') {
  const { categories, companies, chartData, loading, error } = useBenchmarks();
  
  // Filter companies by industry and size
  const filteredCompanies = companies.filter(
    c => c.industry === industry && c.size.includes(companySize.split(' ')[0])
  );
  
  // Add runBenchmark function
  const runBenchmark = async (benchmarkIds: string[]) => {
    console.log('Running benchmarks:', benchmarkIds);
    
    // Simulate benchmark execution
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Benchmark execution completed for:', benchmarkIds);
        resolve(benchmarkIds);
      }, 1000 + Math.random() * 2000); // 1-3 second execution
    });
  };
  
  return {
    categories,
    companies: filteredCompanies,
    chartData,
    loading,
    error,
    industry,
    companySize,
    runBenchmark
  };
}

// Hook for benchmark statistics
export function useBenchmarkStats() {
  const { data, categories, loading, error } = useBenchmarks();
  
  if (loading || error) {
    return { loading, error, stats: null };
  }
  
  const overallScore = categories.reduce((sum, cat) => sum + cat.yourScore, 0) / categories.length;
  const industryAvg = categories.reduce((sum, cat) => sum + cat.industryAverage, 0) / categories.length;
  const topPerformersAvg = categories.reduce((sum, cat) => sum + cat.topPerformers, 0) / categories.length;
  const overallPercentile = Math.round(categories.reduce((sum, cat) => sum + cat.percentile, 0) / categories.length);
  
  const stats = {
    overallScore: Math.round(overallScore * 10) / 10,
    industryAverage: Math.round(industryAvg * 10) / 10,
    topPerformers: Math.round(topPerformersAvg * 10) / 10,
    percentile: overallPercentile,
    totalBenchmarks: data.length,
    categoriesCount: categories.length,
    gap: Math.round((overallScore - industryAvg) * 10) / 10
  };
  
  return {
    stats,
    loading: false,
    error: null
  };
}