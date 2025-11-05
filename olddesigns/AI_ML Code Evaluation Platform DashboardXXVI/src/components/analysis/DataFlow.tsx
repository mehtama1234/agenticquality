import React from 'react';
import { DataFlowAnimation } from '../../src/components/visualizations/DataFlowAnimation';

/**
 * Data Flow - Wrapper component for data flow visualization
 * 
 * This dashboard provides data flow analysis including:
 * - Data pipeline visualization
 * - Flow optimization insights
 * - Bottleneck identification
 * - Real-time data stream monitoring
 */
export default function DataFlow() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Data Flow</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Visualize and optimize data flow through your AI processing pipeline
        </p>
      </div>
      
      <DataFlowAnimation />
    </div>
  );
}