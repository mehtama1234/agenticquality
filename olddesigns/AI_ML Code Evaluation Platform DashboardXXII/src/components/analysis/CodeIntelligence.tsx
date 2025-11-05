import React from 'react';
import { CodeIntelligenceDashboard } from '../../src/components/code-intelligence/CodeIntelligenceDashboard';

/**
 * Code Intelligence Dashboard - Wrapper component for advanced code analysis
 * 
 * This dashboard provides intelligent code analysis capabilities:
 * - Advanced code pattern recognition
 * - Intelligent code suggestions and insights
 * - Code complexity and quality metrics
 * - Smart code optimization recommendations
 */
export default function CodeIntelligence() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Code Intelligence</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Advanced code analysis and intelligent insights for better development
        </p>
      </div>
      
      <CodeIntelligenceDashboard />
    </div>
  );
}