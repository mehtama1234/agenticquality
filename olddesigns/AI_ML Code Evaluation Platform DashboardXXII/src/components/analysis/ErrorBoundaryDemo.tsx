import React from 'react';
import { ErrorBoundaryDemo as ErrorBoundaryDemoComponent } from '../common/ErrorBoundaryDemo';

/**
 * Error Boundary Demo - Wrapper component for error boundary testing
 * 
 * This dashboard provides error boundary testing including:
 * - Error boundary demonstration
 * - Error handling strategies
 * - Recovery mechanisms testing
 * - Error monitoring and logging
 */
export default function ErrorBoundaryDemo() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Error Boundaries</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Test and demonstrate error boundary functionality and recovery mechanisms
        </p>
      </div>
      
      <ErrorBoundaryDemoComponent />
    </div>
  );
}