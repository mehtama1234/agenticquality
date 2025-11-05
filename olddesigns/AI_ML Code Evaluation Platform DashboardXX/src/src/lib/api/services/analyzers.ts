/**
 * Code Analysis API Service
 * Handles analyzer management, code analysis, and results
 */

import { apiClient, type ApiResponse } from '../client';

// Types
export interface AnalyzerProfile {
  id: string;
  name: string;
  category: 'quality' | 'security' | 'performance' | 'maintainability' | 'complexity' | 'style';
  description: string;
  enabled: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
  language: string[];
  config: Record<string, any>;
  version: string;
  lastUpdated: string;
}

export interface AnalysisRequest {
  code: string;
  language: string;
  analyzers?: string[]; // specific analyzer IDs to run
  config?: {
    includeMetrics?: boolean;
    includeRecommendations?: boolean;
    severityThreshold?: 'low' | 'medium' | 'high' | 'critical';
  };
  context?: {
    projectType?: string;
    framework?: string;
    targetEnvironment?: string;
  };
}

export interface AnalysisResult {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startTime: string;
  endTime?: string;
  duration?: number;
  overallScore: number;
  results: AnalyzerResult[];
  metrics: AnalysisMetrics;
  recommendations: Recommendation[];
  summary: {
    totalIssues: number;
    criticalIssues: number;
    highIssues: number;
    mediumIssues: number;
    lowIssues: number;
  };
}

export interface AnalyzerResult {
  analyzerId: string;
  analyzerName: string;
  category: string;
  score: number;
  status: 'success' | 'failed' | 'skipped';
  issues: Issue[];
  metrics: Record<string, number>;
  executionTime: number;
}

export interface Issue {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  line: number;
  column: number;
  endLine?: number;
  endColumn?: number;
  rule: string;
  category: string;
  fixable: boolean;
  suggestion?: string;
  examples?: {
    good: string;
    bad: string;
  };
}

export interface AnalysisMetrics {
  codeQuality: number;
  maintainability: number;
  security: number;
  performance: number;
  complexity: {
    cyclomatic: number;
    cognitive: number;
    halstead: number;
  };
  coverage: {
    lines: number;
    functions: number;
    branches: number;
  };
  size: {
    lines: number;
    statements: number;
    functions: number;
    classes: number;
  };
}

export interface Recommendation {
  id: string;
  type: 'fix' | 'optimization' | 'refactor' | 'best_practice';
  priority: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  benefit: string;
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  relatedIssues: string[];
  steps: string[];
  codeExample?: {
    before: string;
    after: string;
  };
}

export interface AnalyzerConfig {
  analyzerId: string;
  enabled: boolean;
  config: Record<string, any>;
  rules?: {
    ruleId: string;
    enabled: boolean;
    severity?: 'low' | 'medium' | 'high' | 'critical';
    config?: Record<string, any>;
  }[];
}

/**
 * Code Analysis Service
 */
class AnalyzerService {
  /**
   * Get all available analyzer profiles
   */
  async getAnalyzers(): Promise<AnalyzerProfile[]> {
    try {
      const response = await apiClient.get<AnalyzerProfile[]>('/api/v1/analyzers');
      return response.data;
    } catch (error) {
      console.error('Error fetching analyzers:', error);
      // Return mock data for development
      return this.getMockAnalyzers();
    }
  }

  /**
   * Run code analysis
   */
  async analyzeCode(request: AnalysisRequest): Promise<AnalysisResult> {
    try {
      const response = await apiClient.post<AnalysisResult>('/api/v1/analyzers/analyze', request);
      return response.data;
    } catch (error) {
      console.error('Error analyzing code:', error);
      // Return mock data for development
      return this.getMockAnalysisResult(request);
    }
  }

  /**
   * Get analysis result by ID
   */
  async getAnalysisResult(analysisId: string): Promise<AnalysisResult> {
    try {
      const response = await apiClient.get<AnalysisResult>(`/api/v1/analyzers/results/${analysisId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching analysis result:', error);
      // Return mock data for development
      return this.getMockAnalysisResult();
    }
  }

  /**
   * Update analyzer configuration
   */
  async updateAnalyzerConfig(config: AnalyzerConfig): Promise<boolean> {
    try {
      await apiClient.put(`/api/v1/analyzers/${config.analyzerId}/config`, config);
      return true;
    } catch (error) {
      console.error('Error updating analyzer config:', error);
      return false;
    }
  }

  /**
   * Get analyzer configuration
   */
  async getAnalyzerConfig(analyzerId: string): Promise<AnalyzerConfig> {
    try {
      const response = await apiClient.get<AnalyzerConfig>(`/api/v1/analyzers/${analyzerId}/config`);
      return response.data;
    } catch (error) {
      console.error('Error fetching analyzer config:', error);
      // Return mock data for development
      return this.getMockAnalyzerConfig(analyzerId);
    }
  }

  // Mock data methods for development/fallback
  private getMockAnalyzers(): AnalyzerProfile[] {
    return [
      {
        id: 'eslint',
        name: 'ESLint',
        category: 'quality',
        description: 'JavaScript/TypeScript code quality analyzer',
        enabled: true,
        severity: 'medium',
        language: ['javascript', 'typescript'],
        config: { rules: 'recommended' },
        version: '8.0.0',
        lastUpdated: '2024-01-15T10:00:00Z'
      },
      {
        id: 'sonarjs',
        name: 'SonarJS',
        category: 'security',
        description: 'Security and code smell detection for JavaScript',
        enabled: true,
        severity: 'high',
        language: ['javascript', 'typescript'],
        config: { profile: 'recommended' },
        version: '4.0.0',
        lastUpdated: '2024-01-15T10:00:00Z'
      },
      {
        id: 'complexity',
        name: 'Complexity Analyzer',
        category: 'complexity',
        description: 'Cyclomatic and cognitive complexity analysis',
        enabled: true,
        severity: 'medium',
        language: ['javascript', 'typescript', 'python', 'java'],
        config: { threshold: 10 },
        version: '2.1.0',
        lastUpdated: '2024-01-15T10:00:00Z'
      }
    ];
  }

  private getMockAnalysisResult(request?: AnalysisRequest): AnalysisResult {
    return {
      id: 'analysis-123',
      status: 'completed',
      startTime: '2024-01-15T10:00:00Z',
      endTime: '2024-01-15T10:02:30Z',
      duration: 150000,
      overallScore: 78,
      results: [
        {
          analyzerId: 'eslint',
          analyzerName: 'ESLint',
          category: 'quality',
          score: 82,
          status: 'success',
          executionTime: 45000,
          issues: [
            {
              id: 'issue-1',
              type: 'no-unused-vars',
              severity: 'medium',
              title: 'Unused variable',
              description: 'Variable "data" is declared but never used',
              line: 15,
              column: 7,
              rule: 'no-unused-vars',
              category: 'quality',
              fixable: true,
              suggestion: 'Remove the unused variable or use it in your code'
            }
          ],
          metrics: { issues: 3, fixable: 2 }
        }
      ],
      metrics: {
        codeQuality: 78,
        maintainability: 82,
        security: 95,
        performance: 71,
        complexity: {
          cyclomatic: 8.5,
          cognitive: 12.3,
          halstead: 15.7
        },
        coverage: {
          lines: 85.3,
          functions: 92.1,
          branches: 78.9
        },
        size: {
          lines: 450,
          statements: 320,
          functions: 28,
          classes: 5
        }
      },
      recommendations: [
        {
          id: 'rec-1',
          type: 'optimization',
          priority: 'medium',
          title: 'Reduce function complexity',
          description: 'Several functions have high cyclomatic complexity',
          benefit: 'Improved maintainability and testability',
          effort: 'medium',
          impact: 'high',
          relatedIssues: ['issue-1'],
          steps: [
            'Extract complex logic into smaller functions',
            'Use early returns to reduce nesting',
            'Consider using strategy pattern for complex conditionals'
          ]
        }
      ],
      summary: {
        totalIssues: 12,
        criticalIssues: 0,
        highIssues: 2,
        mediumIssues: 7,
        lowIssues: 3
      }
    };
  }

  private getMockAnalyzerConfig(analyzerId: string): AnalyzerConfig {
    return {
      analyzerId,
      enabled: true,
      config: {
        rules: 'recommended',
        maxComplexity: 10,
        ignorePatterns: ['*.test.js', '*.spec.js']
      },
      rules: [
        {
          ruleId: 'no-unused-vars',
          enabled: true,
          severity: 'medium'
        },
        {
          ruleId: 'complexity',
          enabled: true,
          severity: 'high',
          config: { max: 10 }
        }
      ]
    };
  }
}

// Export singleton instance
export const analyzerService = new AnalyzerService();
export default analyzerService;