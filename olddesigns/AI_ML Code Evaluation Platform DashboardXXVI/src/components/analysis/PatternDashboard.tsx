import React from 'react';
import { PatternDashboard as PatternDashboardComponent } from '../../src/components/patterns/PatternDashboard';

/**
 * Pattern Dashboard - Wrapper component for pattern analysis
 * 
 * This dashboard provides comprehensive pattern analysis including:
 * - Code pattern recognition and analysis
 * - Pattern library and templates
 * - Best practice recommendations
 * - Pattern-based optimization suggestions
 */
export default function PatternDashboard() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Patterns</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Discover, analyze, and apply code patterns for better development practices
        </p>
      </div>
      
      <PatternDashboardComponent />
    </div>
  );
}