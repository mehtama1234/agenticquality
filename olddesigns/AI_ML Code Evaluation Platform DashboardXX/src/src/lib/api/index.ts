/**
 * API Services - Centralized export point
 * All API services configured to use backend-new server at port 47890
 */

// Export the main API client
export { apiClient, ApiClient } from './client';
export type { ApiResponse, RequestConfig } from './client';

// Export all service modules
export { costService } from './services/costs';
export { modelService } from './services/models';
export { patternService } from './services/patterns';
export { benchmarkService } from './services/benchmarks';
export { analyzerService } from './services/analyzers';
export { realityService } from './services/reality';

// Export service types for convenience
export type {
  // Cost service types
  CostDashboardData,
  CostBreakdownRequest,
  CostBreakdownData,
  OptimizationRequest,
  OptimizationRecommendation,
  CostAlert,
  AlertsRequest
} from './services/costs';

export type {
  // Model service types
  ModelProfile,
  TaskAnalysisRequest,
  ModelRecommendation,
  ComparisonRequest,
  ModelComparison,
  RecommendationRequest
} from './services/models';

export type {
  // Pattern service types
  Pattern,
  PatternCategory,
  PatternStatistics,
  PatternSearchFilters,
  PatternSearchResponse,
  PatternSuggestion,
  SimilarPattern,
  PatternSuggestionsRequest
} from './services/patterns';

export type {
  // Benchmark service types
  BenchmarkDataset,
  BenchmarkConfig,
  BenchmarkRun,
  ModelResult,
  ProblemResult,
  BenchmarkResults,
  LeaderboardEntry,
  BenchmarkLeaderboard,
  BenchmarkComparison,
  AvailableBenchmarksResponse,
  RunBenchmarkRequest,
  RunBenchmarkResponse
} from './services/benchmarks';

export type {
  // Analyzer service types
  AnalyzerProfile,
  AnalysisRequest,
  AnalysisResult,
  AnalyzerResult,
  Issue,
  AnalysisMetrics,
  Recommendation,
  AnalyzerConfig
} from './services/analyzers';

// Utility function to test API connectivity
export async function testApiConnection(): Promise<boolean> {
  return apiClient.testConnection();
}

// Utility function to get current API base URL
export function getApiBaseUrl(): string {
  return apiClient.getBaseUrl();
}

// Utility function to update API base URL
export function setApiBaseUrl(newBaseUrl: string): void {
  apiClient.setBaseUrl(newBaseUrl);
}