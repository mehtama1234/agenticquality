import React from 'react';
import { SystemArchitectureDiagram } from '../../src/components/architecture/SystemArchitectureDiagram';

/**
 * System Architecture - Wrapper component for architecture visualization
 * 
 * This dashboard provides system architecture insights including:
 * - System component visualization
 * - Architecture pattern analysis
 * - Dependency mapping and flow
 * - Performance bottleneck identification
 */
export default function SystemArchitecture() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">System Architecture</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Visualize and analyze system architecture, dependencies, and data flow
        </p>
      </div>
      
      <SystemArchitectureDiagram />
    </div>
  );
}