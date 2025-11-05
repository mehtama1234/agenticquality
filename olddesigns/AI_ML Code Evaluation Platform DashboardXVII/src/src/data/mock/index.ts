// Export all mock data from a central location
export * from './analyzers';
export * from './patterns';
export * from './benchmarks';
export * from './metrics';

// Master mock data object for easy access
import { mockAnalyzers, mockAnalyzerStats, mockIssues } from './analyzers';
import { mockPatterns, mockPatternStats, mockPatternCategories } from './patterns';
import { mockBenchmarks, mockBenchmarkCategories, mockCompanyBenchmarks, mockBenchmarkChartData } from './benchmarks';
import { 
  mockAIModelPerformance, 
  mockProductivityMetrics, 
  mockPredictionData, 
  mockQualityPredictions,
  mockCurationStages,
  mockTimeSeriesData
} from './metrics';

export const mockData = {
  // Analyzers
  analyzers: mockAnalyzers,
  analyzerStats: mockAnalyzerStats,
  issues: mockIssues,
  
  // Patterns
  patterns: mockPatterns,
  patternStats: mockPatternStats,
  patternCategories: mockPatternCategories,
  
  // Benchmarks
  benchmarks: mockBenchmarks,
  benchmarkCategories: mockBenchmarkCategories,
  companyBenchmarks: mockCompanyBenchmarks,
  benchmarkChartData: mockBenchmarkChartData,
  
  // Metrics & Analytics
  aiModelPerformance: mockAIModelPerformance,
  productivityMetrics: mockProductivityMetrics,
  predictionData: mockPredictionData,
  qualityPredictions: mockQualityPredictions,
  curationStages: mockCurationStages,
  timeSeriesData: mockTimeSeriesData
};

// Data summary for debugging
export const dataSummary = {
  analyzers: mockAnalyzers.length,
  patterns: mockPatterns.length,
  benchmarks: mockBenchmarks.length,
  issues: mockIssues.length,
  models: mockAIModelPerformance.length,
  predictions: mockQualityPredictions.length,
  curationStages: mockCurationStages.length
};