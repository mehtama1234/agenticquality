/**
 * Cost Management API Service
 * Handles cost analysis, optimization, and alerts
 */

import { apiClient, type ApiResponse } from '../client';

// Types
export interface CostDashboardData {
  totalCost: number;
  dailyCost: number;
  monthlyCost: number;
  costTrend: {
    date: string;
    cost: number;
  }[];
  topExpensiveModels: {
    name: string;
    cost: number;
    percentage: number;
  }[];
  budgetUsage: {
    used: number;
    total: number;
    percentage: number;
  };
  projectedMonthlyCost: number;
}

export interface CostBreakdownRequest {
  timeRange: 'day' | 'week' | 'month' | 'quarter';
  models?: string[];
  projects?: string[];
  includeProjections?: boolean;
}

export interface CostBreakdownData {
  totalCost: number;
  breakdown: {
    category: string;
    cost: number;
    percentage: number;
    trend: 'up' | 'down' | 'stable';
  }[];
  timeSeriesData: {
    date: string;
    cost: number;
    category: string;
  }[];
  projections?: {
    nextPeriod: number;
    confidence: number;
    factors: string[];
  };
}

export interface OptimizationRequest {
  targetReduction: number; // percentage
  preservePerformance: boolean;
  models?: string[];
  timeframe: 'immediate' | 'short_term' | 'long_term';
}

export interface OptimizationRecommendation {
  id: string;
  type: 'model_switch' | 'usage_pattern' | 'caching' | 'batching';
  title: string;
  description: string;
  estimatedSavings: number;
  estimatedSavingsPercentage: number;
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  implementationSteps: string[];
  risks: string[];
  timeline: string;
}

export interface CostAlert {
  id: string;
  type: 'budget_exceeded' | 'unusual_spike' | 'projection_warning';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  threshold: number;
  currentValue: number;
  timestamp: string;
  acknowledged: boolean;
  actions: {
    label: string;
    action: string;
  }[];
}

export interface AlertsRequest {
  includeAcknowledged?: boolean;
  severity?: CostAlert['severity'][];
  limit?: number;
}

/**
 * Cost Management Service
 */
class CostService {
  /**
   * Get cost dashboard overview data
   */
  async getDashboard(): Promise<CostDashboardData> {
    try {
      const response = await apiClient.get<CostDashboardData>('/api/v1/costs/dashboard');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch cost dashboard data:', error);
      // Return mock data for development and offline mode
      return this.getMockDashboardData();
    }
  }

  /**
   * Get detailed cost breakdown
   */
  async getCostBreakdown(request: CostBreakdownRequest): Promise<CostBreakdownData> {
    try {
      const response = await apiClient.post<CostBreakdownData>('/api/v1/costs/breakdown', request);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch cost breakdown:', error);
      // Return mock data for development and offline mode
      return this.getMockBreakdownData(request);
    }
  }

  /**
   * Get optimization recommendations
   */
  async getOptimizationRecommendations(request: OptimizationRequest): Promise<OptimizationRecommendation[]> {
    try {
      const response = await apiClient.post<OptimizationRecommendation[]>('/api/v1/costs/optimize', request);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch optimization recommendations:', error);
      // Return mock data for development and offline mode
      return this.getMockOptimizationData();
    }
  }

  /**
   * Get cost alerts
   */
  async getCostAlerts(request: AlertsRequest = {}): Promise<CostAlert[]> {
    try {
      const response = await apiClient.post<CostAlert[]>('/api/v1/costs/alerts', request);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch cost alerts:', error);
      // Return mock data for development and offline mode
      return this.getMockAlertsData();
    }
  }

  /**
   * Acknowledge a cost alert
   */
  async acknowledgeAlert(alertId: string): Promise<boolean> {
    try {
      await apiClient.patch(`/api/v1/costs/alerts/${alertId}/acknowledge`);
      return true;
    } catch (error) {
      console.error('Failed to acknowledge alert:', error);
      return false;
    }
  }

  // Mock data methods for development/fallback
  private getMockDashboardData(): CostDashboardData {
    return {
      totalCost: 2847.32,
      dailyCost: 94.91,
      monthlyCost: 2847.32,
      costTrend: [
        { date: '2024-01-01', cost: 85.2 },
        { date: '2024-01-02', cost: 92.1 },
        { date: '2024-01-03', cost: 88.7 },
        { date: '2024-01-04', cost: 94.9 },
        { date: '2024-01-05', cost: 91.3 },
        { date: '2024-01-06', cost: 89.8 },
        { date: '2024-01-07', cost: 94.9 }
      ],
      topExpensiveModels: [
        { name: 'GPT-4', cost: 1124.45, percentage: 39.5 },
        { name: 'Claude-3', cost: 854.20, percentage: 30.0 },
        { name: 'GPT-3.5-Turbo', cost: 568.93, percentage: 20.0 },
        { name: 'Gemini Pro', cost: 299.74, percentage: 10.5 }
      ],
      budgetUsage: {
        used: 2847.32,
        total: 5000.00,
        percentage: 56.9
      },
      projectedMonthlyCost: 3245.78
    };
  }

  private getMockBreakdownData(request: CostBreakdownRequest): CostBreakdownData {
    return {
      totalCost: 2847.32,
      breakdown: [
        { category: 'Model Inference', cost: 1992.12, percentage: 70.0, trend: 'up' },
        { category: 'Data Processing', cost: 568.93, percentage: 20.0, trend: 'stable' },
        { category: 'Storage', cost: 142.37, percentage: 5.0, trend: 'down' },
        { category: 'Monitoring', cost: 85.42, percentage: 3.0, trend: 'stable' },
        { category: 'Infrastructure', cost: 58.48, percentage: 2.0, trend: 'stable' }
      ],
      timeSeriesData: [
        { date: '2024-01-01', cost: 85.2, category: 'Model Inference' },
        { date: '2024-01-02', cost: 92.1, category: 'Model Inference' },
        { date: '2024-01-03', cost: 88.7, category: 'Model Inference' }
      ],
      projections: request.includeProjections ? {
        nextPeriod: 3245.78,
        confidence: 0.87,
        factors: ['Increased usage', 'Model price changes', 'Seasonal trends']
      } : undefined
    };
  }

  private getMockOptimizationData(): OptimizationRecommendation[] {
    return [
      {
        id: 'opt-1',
        type: 'model_switch',
        title: 'Switch to GPT-3.5-Turbo for Simple Tasks',
        description: 'Use GPT-3.5-Turbo instead of GPT-4 for basic code analysis tasks',
        estimatedSavings: 450.25,
        estimatedSavingsPercentage: 15.8,
        effort: 'low',
        impact: 'high',
        implementationSteps: [
          'Identify tasks suitable for GPT-3.5-Turbo',
          'Update model selection logic',
          'Test performance on representative tasks',
          'Deploy changes with monitoring'
        ],
        risks: ['Potential quality degradation', 'Increased task completion time'],
        timeline: '1-2 weeks'
      },
      {
        id: 'opt-2',
        type: 'caching',
        title: 'Implement Response Caching',
        description: 'Cache frequently requested analysis results to reduce API calls',
        estimatedSavings: 284.73,
        estimatedSavingsPercentage: 10.0,
        effort: 'medium',
        impact: 'medium',
        implementationSteps: [
          'Design caching strategy',
          'Implement cache layer',
          'Set up cache invalidation rules',
          'Monitor cache hit rates'
        ],
        risks: ['Stale data concerns', 'Increased storage costs'],
        timeline: '2-3 weeks'
      }
    ];
  }

  private getMockAlertsData(): CostAlert[] {
    return [
      {
        id: 'alert-1',
        type: 'budget_exceeded',
        severity: 'high',
        title: 'Monthly Budget Exceeded',
        message: 'Your monthly budget of $5,000 has been exceeded by $847.32',
        threshold: 5000,
        currentValue: 5847.32,
        timestamp: new Date().toISOString(),
        acknowledged: false,
        actions: [
          { label: 'View Details', action: 'view_breakdown' },
          { label: 'Optimize Costs', action: 'optimize' }
        ]
      },
      {
        id: 'alert-2',
        type: 'unusual_spike',
        severity: 'medium',
        title: 'Unusual Cost Spike Detected',
        message: 'Daily costs increased by 45% compared to last week average',
        threshold: 65.0,
        currentValue: 94.91,
        timestamp: new Date().toISOString(),
        acknowledged: false,
        actions: [
          { label: 'Investigate', action: 'investigate_spike' },
          { label: 'Set Alert Rules', action: 'configure_alerts' }
        ]
      }
    ];
  }
}

// Export singleton instance
export const costService = new CostService();
export default costService;