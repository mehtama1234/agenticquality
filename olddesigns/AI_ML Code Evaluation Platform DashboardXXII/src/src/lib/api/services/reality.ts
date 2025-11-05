/**
 * Reality Check API Service
 * Handles reality score analysis, coverage gaps, and improvement planning
 */

import { apiClient, type ApiResponse } from '../client';

// Types
export interface RealityCheckRequest {
  codebase?: {
    languages: string[];
    size: 'small' | 'medium' | 'large' | 'enterprise';
    complexity: 'simple' | 'medium' | 'complex';
    domain: string;
  };
  currentPractices?: {
    testingApproach: string[];
    codeReviewProcess: string;
    deploymentFrequency: string;
    monitoringLevel: string;
  };
  goals?: {
    qualityTargets: string[];
    performanceTargets: string[];
    timelineExpectations: string;
  };
  context?: {
    teamSize: number;
    experienceLevel: 'junior' | 'mixed' | 'senior';
    budget: 'limited' | 'moderate' | 'flexible';
  };
}

export interface RealityScore {
  overall: number;           // 0-100
  categories: {
    codeQuality: number;     // 0-100
    testCoverage: number;    // 0-100
    performance: number;     // 0-100
    security: number;        // 0-100
    maintainability: number; // 0-100
    documentation: number;   // 0-100
  };
  trend: 'improving' | 'stable' | 'declining';
  industryComparison: {
    percentile: number;      // 0-100 (percentile in industry)
    category: 'below_average' | 'average' | 'above_average' | 'excellent';
  };
  confidence: number;        // 0-1
}

export interface CoverageGap {
  category: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  impact: string;
  currentCoverage: number;   // 0-100
  targetCoverage: number;    // 0-100
  effort: 'low' | 'medium' | 'high';
  priority: number;          // 1-10
  dependencies: string[];
  examples: string[];
}

export interface ImprovementAction {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  timeline: string;
  prerequisites: string[];
  steps: {
    title: string;
    description: string;
    estimatedTime: string;
    resources: string[];
  }[];
  successMetrics: string[];
  risks: string[];
  benefits: string[];
}

export interface ImprovementPlan {
  timeframe: string;
  phases: {
    name: string;
    duration: string;
    actions: ImprovementAction[];
    milestones: string[];
    expectedImpact: {
      scoreImprovement: number;
      category: string;
    }[];
  }[];
  totalEffort: string;
  expectedROI: {
    timeToValue: string;
    qualityImprovement: number;
    productivityGain: number;
    riskReduction: number;
  };
  alternativeApproaches: {
    name: string;
    description: string;
    tradeoffs: string[];
  }[];
}

export interface RealityCheckResult {
  score: RealityScore;
  gaps: CoverageGap[];
  plan: ImprovementPlan;
  insights: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  benchmarks: {
    industry: string;
    similar_companies: {
      name: string;
      score: number;
      size: string;
    }[];
  };
}

/**
 * Reality Check Service
 */
class RealityService {
  /**
   * Perform comprehensive reality check analysis
   */
  async performRealityCheck(request: RealityCheckRequest): Promise<RealityCheckResult> {
    try {
      const response = await apiClient.post<RealityCheckResult>('/api/v1/reality/check', request);
      return response.data;
    } catch (error) {
      console.error('Failed to perform reality check:', error);
      // Return mock data for development and offline mode
      return this.getMockRealityCheckResult(request);
    }
  }

  /**
   * Analyze coverage gaps in detail
   */
  async analyzeCoverageGaps(request: RealityCheckRequest): Promise<CoverageGap[]> {
    try {
      const response = await apiClient.post<CoverageGap[]>('/api/v1/reality/coverage-gaps', request);
      return response.data;
    } catch (error) {
      console.error('Failed to analyze coverage gaps:', error);
      // Return mock data for development and offline mode
      return this.getMockCoverageGaps();
    }
  }

  /**
   * Generate detailed improvement plan
   */
  async generateImprovementPlan(request: RealityCheckRequest & { 
    targetScore?: number;
    focusAreas?: string[];
    timeline?: string;
  }): Promise<ImprovementPlan> {
    try {
      const response = await apiClient.post<ImprovementPlan>('/api/v1/reality/improvement-plan', request);
      return response.data;
    } catch (error) {
      console.error('Failed to generate improvement plan:', error);
      // Return mock data for development and offline mode
      return this.getMockImprovementPlan();
    }
  }

  /**
   * Get reality score only (quick check)
   */
  async getQuickScore(request: Pick<RealityCheckRequest, 'codebase' | 'currentPractices'>): Promise<RealityScore> {
    try {
      const response = await apiClient.post<RealityScore>('/api/v1/reality/quick-score', request);
      return response.data;
    } catch (error) {
      console.error('Failed to get quick score:', error);
      // Return mock data for development and offline mode
      return this.getMockRealityScore();
    }
  }

  /**
   * Get industry benchmarks
   */
  async getIndustryBenchmarks(industry: string, companySize: string): Promise<{
    average: RealityScore;
    top10Percent: RealityScore;
    trends: {
      category: string;
      yearOverYear: number;
      direction: 'up' | 'down' | 'stable';
    }[];
  }> {
    try {
      const response = await apiClient.get(`/api/v1/reality/benchmarks?industry=${industry}&size=${companySize}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch industry benchmarks:', error);
      // Return mock data for development and offline mode
      return this.getMockBenchmarks();
    }
  }

  // Mock data methods for development/fallback
  private getMockRealityCheckResult(request: RealityCheckRequest): RealityCheckResult {
    return {
      score: this.getMockRealityScore(),
      gaps: this.getMockCoverageGaps(),
      plan: this.getMockImprovementPlan(),
      insights: {
        strengths: [
          'Strong code review process',
          'Good deployment automation',
          'Active monitoring and alerting'
        ],
        weaknesses: [
          'Limited test coverage',
          'Inconsistent documentation',
          'Security testing gaps'
        ],
        opportunities: [
          'Implement automated testing pipeline',
          'Establish coding standards',
          'Improve error handling practices'
        ],
        threats: [
          'Technical debt accumulation',
          'Knowledge silos in team',
          'Outdated dependencies'
        ]
      },
      benchmarks: {
        industry: 'Software Development',
        similar_companies: [
          { name: 'Company A', score: 78, size: 'medium' },
          { name: 'Company B', score: 82, size: 'medium' },
          { name: 'Company C', score: 71, size: 'large' }
        ]
      }
    };
  }

  private getMockRealityScore(): RealityScore {
    return {
      overall: 73,
      categories: {
        codeQuality: 78,
        testCoverage: 65,
        performance: 82,
        security: 69,
        maintainability: 74,
        documentation: 58
      },
      trend: 'improving',
      industryComparison: {
        percentile: 72,
        category: 'above_average'
      },
      confidence: 0.87
    };
  }

  private getMockCoverageGaps(): CoverageGap[] {
    return [
      {
        category: 'Test Coverage',
        severity: 'high',
        title: 'Low Unit Test Coverage',
        description: 'Unit test coverage is below industry standards',
        impact: 'Increased risk of bugs in production',
        currentCoverage: 45,
        targetCoverage: 80,
        effort: 'high',
        priority: 8,
        dependencies: ['Testing framework setup', 'CI/CD integration'],
        examples: [
          'Core business logic functions lack tests',
          'Edge cases not covered',
          'Integration points untested'
        ]
      },
      {
        category: 'Documentation',
        severity: 'medium',
        title: 'API Documentation Gaps',
        description: 'Many API endpoints lack proper documentation',
        impact: 'Slower onboarding and integration',
        currentCoverage: 30,
        targetCoverage: 90,
        effort: 'medium',
        priority: 6,
        dependencies: ['Documentation tooling', 'Process definition'],
        examples: [
          'Missing request/response examples',
          'Outdated endpoint descriptions',
          'No error handling documentation'
        ]
      },
      {
        category: 'Security',
        severity: 'critical',
        title: 'Security Testing Absent',
        description: 'No automated security testing in pipeline',
        impact: 'High risk of security vulnerabilities',
        currentCoverage: 15,
        targetCoverage: 75,
        effort: 'medium',
        priority: 9,
        dependencies: ['Security tools integration', 'Team training'],
        examples: [
          'No SAST/DAST scanning',
          'Dependency vulnerability checking missing',
          'Authentication/authorization gaps'
        ]
      }
    ];
  }

  private getMockImprovementPlan(): ImprovementPlan {
    return {
      timeframe: '6 months',
      phases: [
        {
          name: 'Foundation (Months 1-2)',
          duration: '2 months',
          actions: [
            {
              id: 'action-1',
              title: 'Setup Testing Infrastructure',
              description: 'Establish comprehensive testing framework and CI/CD integration',
              category: 'Testing',
              priority: 'high',
              effort: 'high',
              impact: 'high',
              timeline: '4-6 weeks',
              prerequisites: ['Team training on testing best practices'],
              steps: [
                {
                  title: 'Choose testing framework',
                  description: 'Evaluate and select appropriate testing tools',
                  estimatedTime: '1 week',
                  resources: ['Senior developer', 'DevOps engineer']
                },
                {
                  title: 'Setup CI/CD integration',
                  description: 'Integrate testing into deployment pipeline',
                  estimatedTime: '2 weeks',
                  resources: ['DevOps engineer', 'Platform team']
                }
              ],
              successMetrics: [
                'Test coverage increased to 60%',
                'Automated test execution in CI/CD',
                'Test results visible to all team members'
              ],
              risks: [
                'Initial slowdown in development velocity',
                'Learning curve for team members'
              ],
              benefits: [
                'Reduced bug count in production',
                'Faster feature development',
                'Increased developer confidence'
              ]
            }
          ],
          milestones: [
            'Testing framework deployed',
            'First set of tests written',
            'CI/CD integration complete'
          ],
          expectedImpact: [
            { scoreImprovement: 15, category: 'testCoverage' },
            { scoreImprovement: 8, category: 'codeQuality' }
          ]
        },
        {
          name: 'Enhancement (Months 3-4)',
          duration: '2 months',
          actions: [
            {
              id: 'action-2',
              title: 'Implement Security Scanning',
              description: 'Add automated security testing to development workflow',
              category: 'Security',
              priority: 'critical',
              effort: 'medium',
              impact: 'high',
              timeline: '3-4 weeks',
              prerequisites: ['Security tools evaluation'],
              steps: [
                {
                  title: 'Integrate SAST tools',
                  description: 'Setup static application security testing',
                  estimatedTime: '2 weeks',
                  resources: ['Security engineer', 'DevOps engineer']
                }
              ],
              successMetrics: [
                'Security scanning in CI/CD',
                'Zero high-severity vulnerabilities',
                'Regular security reports'
              ],
              risks: [
                'False positives slowing development',
                'Tool integration complexity'
              ],
              benefits: [
                'Early vulnerability detection',
                'Compliance improvement',
                'Reduced security incidents'
              ]
            }
          ],
          milestones: [
            'Security tools integrated',
            'Security baseline established',
            'Team trained on security practices'
          ],
          expectedImpact: [
            { scoreImprovement: 20, category: 'security' },
            { scoreImprovement: 5, category: 'overall' }
          ]
        }
      ],
      totalEffort: '3-4 person-months',
      expectedROI: {
        timeToValue: '2-3 months',
        qualityImprovement: 25,
        productivityGain: 15,
        riskReduction: 40
      },
      alternativeApproaches: [
        {
          name: 'Gradual Implementation',
          description: 'Implement improvements gradually over 12 months',
          tradeoffs: [
            'Lower immediate impact',
            'Less disruption to current workflow',
            'Extended timeline to see benefits'
          ]
        },
        {
          name: 'External Consultation',
          description: 'Hire external consultants for faster implementation',
          tradeoffs: [
            'Higher upfront cost',
            'Faster implementation',
            'Knowledge transfer challenges'
          ]
        }
      ]
    };
  }

  private getMockBenchmarks() {
    return {
      average: {
        overall: 67,
        categories: {
          codeQuality: 70,
          testCoverage: 58,
          performance: 72,
          security: 64,
          maintainability: 69,
          documentation: 52
        },
        trend: 'stable' as const,
        industryComparison: {
          percentile: 50,
          category: 'average' as const
        },
        confidence: 0.95
      },
      top10Percent: {
        overall: 88,
        categories: {
          codeQuality: 92,
          testCoverage: 85,
          performance: 90,
          security: 87,
          maintainability: 89,
          documentation: 82
        },
        trend: 'improving' as const,
        industryComparison: {
          percentile: 95,
          category: 'excellent' as const
        },
        confidence: 0.92
      },
      trends: [
        { category: 'testCoverage', yearOverYear: 8, direction: 'up' as const },
        { category: 'security', yearOverYear: 12, direction: 'up' as const },
        { category: 'documentation', yearOverYear: -2, direction: 'down' as const }
      ]
    };
  }
}

// Export singleton instance
export const realityService = new RealityService();
export default realityService;