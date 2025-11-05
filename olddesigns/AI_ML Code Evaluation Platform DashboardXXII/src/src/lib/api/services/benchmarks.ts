/**
 * Benchmark Service - API integration for unified benchmarking system
 * Handles HumanEval, MBPP, and other industry-standard benchmarks
 */

import { apiClient, ApiResponse } from '../client';

// Types for benchmark data
export interface BenchmarkDataset {
  id: string;
  name: string;
  description: string;
  type: 'code_generation' | 'code_completion' | 'bug_fixing' | 'refactoring' | 'security';
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  language: string[];
  total_problems: number;
  estimated_time_minutes: number;
  category: string;
  status: 'available' | 'running' | 'completed' | 'failed';
  version: string;
  created_at: string;
  updated_at: string;
}

export interface BenchmarkConfig {
  dataset_id: string;
  model_ids: string[];
  parameters: {
    temperature?: number;
    max_tokens?: number;
    top_p?: number;
    timeout_seconds?: number;
    num_samples?: number;
    batch_size?: number;
  };
  filters?: {
    difficulty?: string[];
    categories?: string[];
    min_problem_id?: number;
    max_problem_id?: number;
  };
  evaluation_metrics: string[];
  name?: string;
  description?: string;
}

export interface BenchmarkRun {
  id: string;
  name: string;
  dataset_id: string;
  dataset_name: string;
  model_ids: string[];
  status: 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';
  progress: {
    completed: number;
    total: number;
    percentage: number;
    current_stage: string;
    estimated_time_remaining_minutes?: number;
  };
  config: BenchmarkConfig;
  results?: BenchmarkResults;
  started_at?: string;
  completed_at?: string;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

export interface ModelResult {
  model_id: string;
  model_name: string;
  metrics: {
    pass_at_k: { [k: string]: number };
    accuracy: number;
    avg_completion_time_ms: number;
    syntax_correctness: number;
    compilation_success_rate: number;
    test_pass_rate: number;
    code_quality_score: number;
    security_score?: number;
    efficiency_score?: number;
  };
  problems_solved: number;
  total_problems: number;
  detailed_results: ProblemResult[];
}

export interface ProblemResult {
  problem_id: string;
  problem_title: string;
  difficulty: string;
  category: string;
  success: boolean;
  execution_time_ms: number;
  generated_code: string;
  test_results: {
    passed: number;
    failed: number;
    syntax_errors: number;
    runtime_errors: number;
  };
  quality_metrics: {
    readability_score: number;
    maintainability_score: number;
    efficiency_score: number;
    security_score: number;
  };
}

export interface BenchmarkResults {
  run_id: string;
  dataset_name: string;
  total_problems: number;
  completion_time_minutes: number;
  model_results: ModelResult[];
  summary: {
    best_model: string;
    avg_accuracy: number;
    avg_completion_time: number;
    total_cost: number;
  };
  insights: string[];
  recommendations: string[];
}

export interface LeaderboardEntry {
  rank: number;
  model_id: string;
  model_name: string;
  organization: string;
  score: number;
  accuracy: number;
  avg_time_ms: number;
  problems_solved: number;
  total_problems: number;
  run_date: string;
  version?: string;
  parameters?: { [key: string]: any };
}

export interface BenchmarkLeaderboard {
  dataset_id: string;
  dataset_name: string;
  last_updated: string;
  total_entries: number;
  entries: LeaderboardEntry[];
  categories: {
    category: string;
    top_entry: LeaderboardEntry;
  }[];
}

export interface BenchmarkComparison {
  models: string[];
  datasets: string[];
  metrics: {
    metric_name: string;
    results: {
      model_id: string;
      dataset_id: string;
      value: number;
      rank: number;
    }[];
  }[];
  summary: {
    best_overall: string;
    best_by_dataset: { [dataset: string]: string };
    best_by_metric: { [metric: string]: string };
  };
}

export interface AvailableBenchmarksResponse {
  datasets: BenchmarkDataset[];
  categories: string[];
  languages: string[];
  total_datasets: number;
}

export interface RunBenchmarkRequest {
  config: BenchmarkConfig;
  priority?: 'low' | 'normal' | 'high';
  notify_on_completion?: boolean;
}

export interface RunBenchmarkResponse {
  run_id: string;
  status: string;
  estimated_completion_time: string;
  queue_position?: number;
}

// Benchmark service implementation
class BenchmarkService {
  
  /**
   * Get available benchmark datasets
   */
  async getAvailableDatasets(): Promise<AvailableBenchmarksResponse> {
    try {
      const response = await apiClient.get<AvailableBenchmarksResponse>('/api/v1/benchmarks/available');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch available benchmarks:', error);
      
      // Mock fallback data for development
      return {
        datasets: [
          {
            id: 'humaneval',
            name: 'HumanEval',
            description: 'Hand-written programming problems for code generation evaluation',
            type: 'code_generation',
            difficulty: 'medium',
            language: ['python'],
            total_problems: 164,
            estimated_time_minutes: 45,
            category: 'Code Generation',
            status: 'available',
            version: '1.0',
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-15T10:30:00Z'
          },
          {
            id: 'mbpp',
            name: 'MBPP (Mostly Basic Python Problems)',
            description: 'Collection of crowd-sourced Python programming problems',
            type: 'code_generation',
            difficulty: 'easy',
            language: ['python'],
            total_problems: 974,
            estimated_time_minutes: 120,
            category: 'Code Generation',
            status: 'available',
            version: '1.0',
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-10T14:20:00Z'
          },
          {
            id: 'codecontests',
            name: 'CodeContests',
            description: 'Programming contest problems for advanced evaluation',
            type: 'code_generation',
            difficulty: 'hard',
            language: ['python', 'java', 'cpp'],
            total_problems: 13500,
            estimated_time_minutes: 300,
            category: 'Competitive Programming',
            status: 'available',
            version: '1.0',
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-05T09:15:00Z'
          },
          {
            id: 'security-eval',
            name: 'Security Code Evaluation',
            description: 'Security-focused coding challenges and vulnerability detection',
            type: 'security',
            difficulty: 'expert',
            language: ['python', 'javascript', 'java'],
            total_problems: 250,
            estimated_time_minutes: 90,
            category: 'Security',
            status: 'available',
            version: '1.1',
            created_at: '2024-01-10T00:00:00Z',
            updated_at: '2024-01-20T16:45:00Z'
          },
          {
            id: 'refactoring-bench',
            name: 'Code Refactoring Benchmark',
            description: 'Evaluate code improvement and refactoring capabilities',
            type: 'refactoring',
            difficulty: 'medium',
            language: ['python', 'javascript', 'typescript'],
            total_problems: 180,
            estimated_time_minutes: 60,
            category: 'Code Quality',
            status: 'available',
            version: '2.0',
            created_at: '2024-01-15T00:00:00Z',
            updated_at: '2024-01-25T11:30:00Z'
          }
        ],
        categories: ['Code Generation', 'Competitive Programming', 'Security', 'Code Quality', 'Bug Fixing'],
        languages: ['python', 'javascript', 'typescript', 'java', 'cpp', 'go', 'rust'],
        total_datasets: 5
      };
    }
  }

  /**
   * Run a benchmark with specified configuration
   */
  async runBenchmark(request: RunBenchmarkRequest): Promise<RunBenchmarkResponse> {
    try {
      const response = await apiClient.post<RunBenchmarkResponse>('/api/v1/benchmarks/run', request);
      return response.data;
    } catch (error) {
      console.error('Failed to start benchmark run:', error);
      
      // Mock response for development
      return {
        run_id: `run_${Date.now()}`,
        status: 'queued',
        estimated_completion_time: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        queue_position: 2
      };
    }
  }

  /**
   * Compare models across multiple benchmarks
   */
  async compareBenchmarks(request: {
    model_ids: string[];
    dataset_ids: string[];
    metrics?: string[];
  }): Promise<BenchmarkComparison> {
    try {
      const response = await apiClient.post<BenchmarkComparison>('/api/v1/benchmarks/compare', request);
      return response.data;
    } catch (error) {
      console.error('Failed to compare benchmarks:', error);
      
      // Mock comparison data
      return {
        models: request.model_ids,
        datasets: request.dataset_ids,
        metrics: [
          {
            metric_name: 'accuracy',
            results: request.model_ids.flatMap((modelId, modelIndex) =>
              request.dataset_ids.map((datasetId, datasetIndex) => ({
                model_id: modelId,
                dataset_id: datasetId,
                value: 85 - modelIndex * 5 + Math.random() * 10,
                rank: modelIndex + 1
              }))
            )
          },
          {
            metric_name: 'avg_completion_time',
            results: request.model_ids.flatMap((modelId, modelIndex) =>
              request.dataset_ids.map((datasetId, datasetIndex) => ({
                model_id: modelId,
                dataset_id: datasetId,
                value: 1200 + modelIndex * 200 + Math.random() * 300,
                rank: modelIndex + 1
              }))
            )
          }
        ],
        summary: {
          best_overall: request.model_ids[0],
          best_by_dataset: Object.fromEntries(
            request.dataset_ids.map(id => [id, request.model_ids[0]])
          ),
          best_by_metric: {
            accuracy: request.model_ids[0],
            avg_completion_time: request.model_ids[0]
          }
        }
      };
    }
  }

  /**
   * Get leaderboard for a specific dataset
   */
  async getLeaderboard(datasetId: string, limit: number = 50): Promise<BenchmarkLeaderboard> {
    try {
      const response = await apiClient.get<BenchmarkLeaderboard>(
        `/api/v1/benchmarks/leaderboard/${datasetId}?limit=${limit}`
      );
      return response.data;
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
      
      // Mock leaderboard data
      const mockEntries: LeaderboardEntry[] = [
        {
          rank: 1,
          model_id: 'gpt-4-turbo',
          model_name: 'GPT-4 Turbo',
          organization: 'OpenAI',
          score: 87.2,
          accuracy: 87.2,
          avg_time_ms: 2400,
          problems_solved: 143,
          total_problems: 164,
          run_date: '2024-01-25T14:30:00Z',
          version: 'gpt-4-turbo-2024-04-09'
        },
        {
          rank: 2,
          model_id: 'claude-3-opus',
          model_name: 'Claude 3 Opus',
          organization: 'Anthropic',
          score: 84.8,
          accuracy: 84.8,
          avg_time_ms: 1950,
          problems_solved: 139,
          total_problems: 164,
          run_date: '2024-01-24T16:15:00Z'
        },
        {
          rank: 3,
          model_id: 'gemini-pro',
          model_name: 'Gemini Pro',
          organization: 'Google',
          score: 82.3,
          accuracy: 82.3,
          avg_time_ms: 2100,
          problems_solved: 135,
          total_problems: 164,
          run_date: '2024-01-23T10:45:00Z'
        },
        {
          rank: 4,
          model_id: 'codellama-34b',
          model_name: 'CodeLlama 34B',
          organization: 'Meta',
          score: 79.9,
          accuracy: 79.9,
          avg_time_ms: 3200,
          problems_solved: 131,
          total_problems: 164,
          run_date: '2024-01-22T12:20:00Z'
        },
        {
          rank: 5,
          model_id: 'starcoder-15b',
          model_name: 'StarCoder 15B',
          organization: 'BigCode',
          score: 76.2,
          accuracy: 76.2,
          avg_time_ms: 2800,
          problems_solved: 125,
          total_problems: 164,
          run_date: '2024-01-21T09:30:00Z'
        }
      ];

      return {
        dataset_id: datasetId,
        dataset_name: datasetId === 'humaneval' ? 'HumanEval' : 'MBPP',
        last_updated: '2024-01-25T14:30:00Z',
        total_entries: mockEntries.length,
        entries: mockEntries.slice(0, limit),
        categories: [
          {
            category: 'Code Generation',
            top_entry: mockEntries[0]
          },
          {
            category: 'Problem Solving',
            top_entry: mockEntries[1]
          }
        ]
      };
    }
  }

  /**
   * Get benchmark run status and results
   */
  async getBenchmarkRun(runId: string): Promise<BenchmarkRun> {
    try {
      const response = await apiClient.get<BenchmarkRun>(`/api/v1/benchmarks/runs/${runId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch benchmark run:', error);
      throw error;
    }
  }

  /**
   * Get list of benchmark runs with pagination
   */
  async getBenchmarkRuns(
    page: number = 1, 
    limit: number = 20,
    status?: string
  ): Promise<{ runs: BenchmarkRun[]; total: number; page: number; total_pages: number }> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(status && { status })
      });

      const response = await apiClient.get<{
        runs: BenchmarkRun[];
        total: number;
        page: number;
        total_pages: number;
      }>(`/api/v1/benchmarks/runs?${params}`);
      
      return response.data;
    } catch (error) {
      console.error('Failed to fetch benchmark runs:', error);
      
      // Mock runs data
      return {
        runs: [],
        total: 0,
        page: 1,
        total_pages: 1
      };
    }
  }

  /**
   * Cancel a running benchmark
   */
  async cancelBenchmarkRun(runId: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiClient.post<{ success: boolean; message: string }>(
        `/api/v1/benchmarks/runs/${runId}/cancel`
      );
      return response.data;
    } catch (error) {
      console.error('Failed to cancel benchmark run:', error);
      throw error;
    }
  }

  /**
   * Get benchmark insights and recommendations
   */
  async getBenchmarkInsights(datasetId?: string, modelId?: string): Promise<{
    insights: string[];
    recommendations: string[];
    trends: { metric: string; direction: 'up' | 'down' | 'stable'; change: number }[];
  }> {
    try {
      const params = new URLSearchParams();
      if (datasetId) params.append('dataset_id', datasetId);
      if (modelId) params.append('model_id', modelId);

      const response = await apiClient.get<{
        insights: string[];
        recommendations: string[];
        trends: { metric: string; direction: 'up' | 'down' | 'stable'; change: number }[];
      }>(`/api/v1/benchmarks/insights?${params}`);
      
      return response.data;
    } catch (error) {
      console.error('Failed to fetch benchmark insights:', error);
      
      // Mock insights
      return {
        insights: [
          'GPT-4 Turbo shows the strongest performance on complex algorithmic problems',
          'Claude 3 demonstrates superior code quality and readability scores',
          'Code generation accuracy has improved 15% over the last quarter',
          'Security-focused benchmarks reveal common vulnerability patterns'
        ],
        recommendations: [
          'Consider ensemble approaches for critical applications',
          'Focus on fine-tuning for domain-specific problems',
          'Implement additional code review for security-sensitive tasks',
          'Benchmark regularly to track model performance degradation'
        ],
        trends: [
          { metric: 'accuracy', direction: 'up', change: 5.2 },
          { metric: 'completion_time', direction: 'down', change: -8.1 },
          { metric: 'code_quality', direction: 'up', change: 3.7 }
        ]
      };
    }
  }
}

// Export singleton instance
export const benchmarkService = new BenchmarkService();

// Export types for component usage
export type {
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
};