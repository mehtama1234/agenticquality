import React from 'react';
import { SixDDeepDive } from './SixDDeepDive';

/**
 * 6D Analysis - Wrapper component for six-dimensional code analysis
 * 
 * This dashboard provides comprehensive 6D analysis including:
 * - Multi-dimensional code quality assessment
 * - Deep dive analysis across six key dimensions
 * - Interactive visualization and insights
 * - Quality improvement recommendations
 */
export default function SixDAnalysis() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">6D Analysis</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Comprehensive six-dimensional analysis of code quality and performance
        </p>
      </div>
      
      <SixDDeepDive />
    </div>
  );
}