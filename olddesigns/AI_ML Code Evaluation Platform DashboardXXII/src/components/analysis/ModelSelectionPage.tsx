import React from 'react';
import { ModelSelectionPage as ModelSelectionPageComponent } from '../../src/components/models/ModelSelectionPage';

/**
 * Model Selection Page - Wrapper component for model selection interface
 * 
 * This dashboard provides comprehensive model selection capabilities:
 * - Model catalog browsing and comparison
 * - Performance metrics and benchmarks
 * - Cost analysis and optimization
 * - Smart recommendations based on use case
 */
export default function ModelSelectionPage() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Model Selection</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Browse, compare, and select the best AI models for your specific use case
        </p>
      </div>
      
      <ModelSelectionPageComponent />
    </div>
  );
}