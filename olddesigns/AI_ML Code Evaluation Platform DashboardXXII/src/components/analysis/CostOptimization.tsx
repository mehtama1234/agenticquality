import React from 'react';
import { CostOptimizationHub } from '../dashboard/CostOptimizationHub';

/**
 * Cost Optimization - Wrapper component for cost optimization
 * 
 * This dashboard provides cost optimization features including:
 * - Cost analysis and breakdown
 * - Optimization recommendations
 * - Budget management and alerts
 * - ROI analysis and tracking
 */
export default function CostOptimization() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Cost Optimizer</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Optimize costs through intelligent analysis and automated recommendations
        </p>
      </div>
      
      <CostOptimizationHub />
    </div>
  );
}