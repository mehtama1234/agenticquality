import React from 'react';
import { AICodeAssessmentView } from '../../src/components/assessment/AICodeAssessmentView';

/**
 * AI Code Assessment Dashboard - Wrapper component for code assessment
 * 
 * This dashboard handles the assessment side of the dual-purpose platform:
 * - AI-generated code quality evaluation
 * - Assessment metrics and scoring
 * - Code review and validation workflows
 * - Performance and reliability assessment
 */
export default function Assessment() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">AI Code Assessment</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Evaluate and assess the quality of AI-generated code
        </p>
      </div>
      
      <AICodeAssessmentView />
    </div>
  );
}