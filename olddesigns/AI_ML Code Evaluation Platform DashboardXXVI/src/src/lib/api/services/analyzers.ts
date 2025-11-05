// API service for analyzer management
export interface Analyzer {
  id: string;
  name: string;
  type: 'linting' | 'quality' | 'formatting' | 'type-checking' | 'testing' | 'performance';
  status: 'active' | 'inactive' | 'warning' | 'error';
  description: string;
  issues: number;
  trend: 'up' | 'down' | 'stable';
  lastRun: string;
  configuration: Record<string, any>;
  metrics: {
    coverage?: number;
    complexity?: number;
    maintainability?: number;
    performance?: number;
  };
}

export interface AnalyzerRun {
  id: string;
  analyzerId: string;
  status: 'running' | 'completed' | 'failed';
  startTime: string;
  endTime?: string;
  results: AnalyzerResult[];
}

export interface AnalyzerResult {
  id: string;
  type: 'error' | 'warning' | 'info';
  severity: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  file: string;
  line?: number;
  column?: number;
  rule?: string;
  fixable: boolean;
}

class AnalyzerService {
  private baseUrl = 'http://localhost:47890/api/analyzers';

  async getAnalyzers(): Promise<Analyzer[]> {
    try {
      const response = await fetch(`${this.baseUrl}`);
      if (!response.ok) throw new Error('Failed to fetch analyzers');
      return await response.json();
    } catch (error) {
      console.error('Error fetching analyzers:', error);
      // Return mock data as fallback
      return this.getMockAnalyzers();
    }
  }

  async getAnalyzer(id: string): Promise<Analyzer | null> {
    try {
      const response = await fetch(`${this.baseUrl}/${id}`);
      if (!response.ok) throw new Error('Failed to fetch analyzer');
      return await response.json();
    } catch (error) {
      console.error('Error fetching analyzer:', error);
      return this.getMockAnalyzers().find(a => a.id === id) || null;
    }
  }

  async updateAnalyzer(id: string, updates: Partial<Analyzer>): Promise<Analyzer> {
    try {
      const response = await fetch(`${this.baseUrl}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (!response.ok) throw new Error('Failed to update analyzer');
      return await response.json();
    } catch (error) {
      console.error('Error updating analyzer:', error);
      throw error;
    }
  }

  async runAnalyzer(id: string): Promise<AnalyzerRun> {
    try {
      const response = await fetch(`${this.baseUrl}/${id}/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('Failed to run analyzer');
      return await response.json();
    } catch (error) {
      console.error('Error running analyzer:', error);
      throw error;
    }
  }

  async stopAnalyzer(id: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/${id}/stop`, {
        method: 'POST'
      });
      if (!response.ok) throw new Error('Failed to stop analyzer');
    } catch (error) {
      console.error('Error stopping analyzer:', error);
      throw error;
    }
  }

  async getAnalyzerResults(analyzerId: string, limit = 50): Promise<AnalyzerResult[]> {
    try {
      const response = await fetch(`${this.baseUrl}/${analyzerId}/results?limit=${limit}`);
      if (!response.ok) throw new Error('Failed to fetch analyzer results');
      return await response.json();
    } catch (error) {
      console.error('Error fetching analyzer results:', error);
      return this.getMockResults();
    }
  }

  async getAnalyzerRuns(analyzerId?: string): Promise<AnalyzerRun[]> {
    try {
      const url = analyzerId 
        ? `${this.baseUrl}/${analyzerId}/runs`
        : `${this.baseUrl}/runs`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch analyzer runs');
      return await response.json();
    } catch (error) {
      console.error('Error fetching analyzer runs:', error);
      return this.getMockRuns();
    }
  }

  // Mock data for fallback when API is unavailable
  private getMockAnalyzers(): Analyzer[] {
    return [
      {
        id: 'eslint',
        name: 'ESLint',
        type: 'linting',
        status: 'active',
        description: 'JavaScript/TypeScript code linting',
        issues: 12,
        trend: 'down',
        lastRun: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
        configuration: {
          rules: ['no-unused-vars', 'no-console'],
          severity: 'error'
        },
        metrics: {
          coverage: 85,
          complexity: 2.3
        }
      },
      {
        id: 'sonarqube',
        name: 'SonarQube',
        type: 'quality',
        status: 'active',
        description: 'Code quality and security analysis',
        issues: 5,
        trend: 'stable',
        lastRun: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        configuration: {
          qualityGate: 'default',
          coverage: { threshold: 80 }
        },
        metrics: {
          maintainability: 87,
          coverage: 92
        }
      },
      {
        id: 'prettier',
        name: 'Prettier',
        type: 'formatting',
        status: 'active',
        description: 'Code formatting and style consistency',
        issues: 0,
        trend: 'stable',
        lastRun: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
        configuration: {
          tabWidth: 2,
          singleQuote: true
        },
        metrics: {}
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        type: 'type-checking',
        status: 'warning',
        description: 'Static type checking for JavaScript',
        issues: 3,
        trend: 'up',
        lastRun: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        configuration: {
          strict: true,
          noImplicitAny: true
        },
        metrics: {
          coverage: 95
        }
      },
      {
        id: 'jest',
        name: 'Jest Coverage',
        type: 'testing',
        status: 'active',
        description: 'Test coverage analysis',
        issues: 2,
        trend: 'down',
        lastRun: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        configuration: {
          threshold: { global: 80 }
        },
        metrics: {
          coverage: 78
        }
      },
      {
        id: 'lighthouse',
        name: 'Lighthouse',
        type: 'performance',
        status: 'inactive',
        description: 'Web performance and accessibility audits',
        issues: 8,
        trend: 'stable',
        lastRun: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        configuration: {
          categories: ['performance', 'accessibility', 'seo']
        },
        metrics: {
          performance: 85
        }
      }
    ];
  }

  private getMockResults(): AnalyzerResult[] {
    return [
      {
        id: 'result-1',
        type: 'warning',
        severity: 'medium',
        message: 'Unused variable detected',
        file: 'src/components/Dashboard.tsx',
        line: 45,
        column: 10,
        rule: 'no-unused-vars',
        fixable: true
      },
      {
        id: 'result-2',
        type: 'error',
        severity: 'high',
        message: 'Potential security vulnerability',
        file: 'src/api/auth.ts',
        line: 23,
        rule: 'security/detect-sql-injection',
        fixable: false
      },
      {
        id: 'result-3',
        type: 'info',
        severity: 'low',
        message: 'Consider using const instead of let',
        file: 'src/utils/helpers.ts',
        line: 12,
        column: 5,
        rule: 'prefer-const',
        fixable: true
      }
    ];
  }

  private getMockRuns(): AnalyzerRun[] {
    return [
      {
        id: 'run-1',
        analyzerId: 'eslint',
        status: 'completed',
        startTime: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        endTime: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
        results: this.getMockResults()
      },
      {
        id: 'run-2',
        analyzerId: 'sonarqube',
        status: 'running',
        startTime: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        results: []
      }
    ];
  }
}

export const analyzerService = new AnalyzerService();