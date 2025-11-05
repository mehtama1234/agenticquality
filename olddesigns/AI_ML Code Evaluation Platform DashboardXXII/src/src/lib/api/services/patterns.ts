/**
 * Pattern Service - API integration for SetupAgentPlus patterns
 * Handles 2,236 patterns with advanced search and analytics
 */

import { apiClient, ApiResponse } from '../client';

// Types for pattern data
export interface Pattern {
  id: string;
  name: string;
  category: string;
  description: string;
  confidence: number;
  repository: string;
  language: string;
  framework?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  frequency: number;
  examples: {
    vulnerable?: string;
    secure?: string;
  };
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface PatternCategory {
  name: string;
  count: number;
  description: string;
  risk_level: string;
}

export interface PatternStatistics {
  total_patterns: number;
  categories: PatternCategory[];
  confidence_distribution: {
    range: string;
    count: number;
  }[];
  repository_coverage: {
    repository: string;
    pattern_count: number;
    coverage_percentage: number;
  }[];
  language_distribution: {
    language: string;
    count: number;
    percentage: number;
  }[];
  severity_breakdown: {
    severity: string;
    count: number;
    percentage: number;
  }[];
}

export interface PatternSearchFilters {
  category?: string;
  confidence_min?: number;
  confidence_max?: number;
  repository?: string;
  language?: string;
  framework?: string;
  severity?: string;
  tags?: string[];
  search_query?: string;
  limit?: number;
  offset?: number;
}

export interface PatternSearchResponse {
  patterns: Pattern[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
  filters_applied: PatternSearchFilters;
}

export interface PatternSuggestion {
  pattern_id: string;
  suggestion_type: 'improvement' | 'alternative' | 'mitigation';
  title: string;
  description: string;
  confidence: number;
  implementation: string;
  benefit: string;
}

export interface SimilarPattern {
  pattern: Pattern;
  similarity_score: number;
  similarity_reasons: string[];
}

export interface PatternSuggestionsRequest {
  code_snippet: string;
  language: string;
  context?: string;
  max_suggestions?: number;
}

// Pattern service implementation
class PatternService {
  
  /**
   * Search patterns with advanced filtering
   */
  async searchPatterns(filters: PatternSearchFilters = {}): Promise<PatternSearchResponse> {
    try {
      const queryParams = new URLSearchParams();
      
      // Build query parameters
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => queryParams.append(key, v.toString()));
          } else {
            queryParams.append(key, value.toString());
          }
        }
      });

      const response = await apiClient.get<PatternSearchResponse>(
        `/api/v1/patterns/search?${queryParams.toString()}`
      );

      return response.data;
    } catch (error) {
      console.error('Failed to search patterns:', error);
      
      // Mock fallback data for development
      return this.getMockSearchResponse(filters);
    }
  }

  /**
   * Get pattern categories with counts
   */
  async getCategories(): Promise<PatternCategory[]> {
    try {
      const response = await apiClient.get<PatternCategory[]>('/api/v1/patterns/categories');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch pattern categories:', error);
      
      // Mock fallback data
      return [
        { name: 'Security Vulnerabilities', count: 342, description: 'Patterns that expose security risks', risk_level: 'critical' },
        { name: 'Performance Issues', count: 456, description: 'Code patterns affecting performance', risk_level: 'high' },
        { name: 'Framework Compatibility', count: 289, description: 'Framework-specific compatibility issues', risk_level: 'medium' },
        { name: 'Type Safety', count: 198, description: 'Type-related issues and violations', risk_level: 'medium' },
        { name: 'API Integration', count: 312, description: 'API usage and integration patterns', risk_level: 'low' },
        { name: 'Memory Management', count: 267, description: 'Memory leaks and optimization issues', risk_level: 'high' },
        { name: 'Error Handling', count: 372, description: 'Exception and error handling patterns', risk_level: 'medium' }
      ];
    }
  }

  /**
   * Get comprehensive pattern statistics
   */
  async getStatistics(): Promise<PatternStatistics> {
    try {
      const response = await apiClient.get<PatternStatistics>('/api/v1/patterns/statistics');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch pattern statistics:', error);
      
      // Mock fallback data
      return {
        total_patterns: 2236,
        categories: await this.getCategories(),
        confidence_distribution: [
          { range: '0-20%', count: 89 },
          { range: '21-40%', count: 234 },
          { range: '41-60%', count: 567 },
          { range: '61-80%', count: 892 },
          { range: '81-100%', count: 454 }
        ],
        repository_coverage: [
          { repository: 'facebook/react', pattern_count: 145, coverage_percentage: 6.5 },
          { repository: 'microsoft/TypeScript', pattern_count: 132, coverage_percentage: 5.9 },
          { repository: 'nodejs/node', pattern_count: 118, coverage_percentage: 5.3 },
          { repository: 'django/django', pattern_count: 97, coverage_percentage: 4.3 },
          { repository: 'kubernetes/kubernetes', pattern_count: 89, coverage_percentage: 4.0 }
        ],
        language_distribution: [
          { language: 'JavaScript', count: 678, percentage: 30.3 },
          { language: 'TypeScript', count: 456, percentage: 20.4 },
          { language: 'Python', count: 398, percentage: 17.8 },
          { language: 'Java', count: 289, percentage: 12.9 },
          { language: 'Go', count: 198, percentage: 8.9 },
          { language: 'Rust', count: 145, percentage: 6.5 },
          { language: 'Other', count: 72, percentage: 3.2 }
        ],
        severity_breakdown: [
          { severity: 'critical', count: 156, percentage: 7.0 },
          { severity: 'high', count: 445, percentage: 19.9 },
          { severity: 'medium', count: 892, percentage: 39.9 },
          { severity: 'low', count: 743, percentage: 33.2 }
        ]
      };
    }
  }

  /**
   * Get code suggestions based on patterns
   */
  async getSuggestions(request: PatternSuggestionsRequest): Promise<PatternSuggestion[]> {
    try {
      const response = await apiClient.post<PatternSuggestion[]>(
        '/api/v1/patterns/suggestions',
        request
      );
      return response.data;
    } catch (error) {
      console.error('Failed to get pattern suggestions:', error);
      
      // Mock fallback data
      return [
        {
          pattern_id: 'p-001',
          suggestion_type: 'improvement',
          title: 'Add Error Handling',
          description: 'This code lacks proper error handling which could lead to unhandled exceptions',
          confidence: 0.87,
          implementation: 'Wrap async operations in try-catch blocks',
          benefit: 'Prevents application crashes and improves user experience'
        },
        {
          pattern_id: 'p-002',
          suggestion_type: 'mitigation',
          title: 'Use Parameterized Queries',
          description: 'SQL concatenation detected - potential injection vulnerability',
          confidence: 0.94,
          implementation: 'Replace string concatenation with parameterized queries',
          benefit: 'Prevents SQL injection attacks and improves security'
        }
      ];
    }
  }

  /**
   * Get similar patterns for recommendation
   */
  async getSimilarPatterns(patternId: string, limit: number = 5): Promise<SimilarPattern[]> {
    try {
      const response = await apiClient.get<SimilarPattern[]>(
        `/api/v1/patterns/${patternId}/similar?limit=${limit}`
      );
      return response.data;
    } catch (error) {
      console.error('Failed to get similar patterns:', error);
      return [];
    }
  }

  /**
   * Mock search response for development
   */
  private getMockSearchResponse(filters: PatternSearchFilters): PatternSearchResponse {
    const mockPatterns: Pattern[] = [
      {
        id: 'p-001',
        name: 'SQL Injection via String Concatenation',
        category: 'Security Vulnerabilities',
        description: 'Direct string concatenation in SQL queries without parameterization',
        confidence: 0.94,
        repository: 'django/django',
        language: 'Python',
        framework: 'Django',
        severity: 'critical',
        frequency: 1247,
        examples: {
          vulnerable: 'query = f"SELECT * FROM users WHERE id = {user_id}"',
          secure: 'query = "SELECT * FROM users WHERE id = %s"; cursor.execute(query, (user_id,))'
        },
        tags: ['sql-injection', 'security', 'database'],
        created_at: '2024-01-15T10:30:00Z',
        updated_at: '2024-01-20T14:22:00Z'
      },
      {
        id: 'p-002',
        name: 'Async/Await Pattern Failures',
        category: 'Performance Issues',
        description: 'Missing error handling in async operations',
        confidence: 0.76,
        repository: 'microsoft/vscode',
        language: 'TypeScript',
        framework: 'Node.js',
        severity: 'high',
        frequency: 892,
        examples: {
          vulnerable: 'const result = await api_call(item); // No error handling',
          secure: 'try { const result = await api_call(item); } catch (e) { logger.error(e); }'
        },
        tags: ['async', 'error-handling', 'performance'],
        created_at: '2024-01-10T08:15:00Z',
        updated_at: '2024-01-18T16:45:00Z'
      }
    ];

    return {
      patterns: mockPatterns,
      total: 2236,
      page: 1,
      per_page: 20,
      total_pages: 112,
      filters_applied: filters
    };
  }
}

// Export singleton instance
export const patternService = new PatternService();

// Export types for component usage
export type {
  Pattern,
  PatternCategory,
  PatternStatistics,
  PatternSearchFilters,
  PatternSearchResponse,
  PatternSuggestion,
  SimilarPattern,
  PatternSuggestionsRequest
};