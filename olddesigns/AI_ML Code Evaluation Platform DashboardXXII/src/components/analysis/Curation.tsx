import React from 'react';
import { TrainingDataCurationView } from '../../src/components/curation/TrainingDataCurationView';

/**
 * Training Data Curation Dashboard - Wrapper component for data curation
 * 
 * This dashboard manages the curation side of the dual-purpose platform:
 * - High-quality code identification for LLM training
 * - Data quality thresholds and configuration
 * - Curation pipeline management
 * - Training data preview and validation
 */
export default function Curation() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Training Data Curation</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Identify and curate high-quality code for training future LLMs
        </p>
      </div>
      
      <TrainingDataCurationView />
    </div>
  );
}