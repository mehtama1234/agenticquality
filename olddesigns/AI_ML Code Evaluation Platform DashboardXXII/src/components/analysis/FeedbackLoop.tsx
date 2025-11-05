import React from 'react';
import { FeedbackLoopDashboard } from '../../src/components/feedback/FeedbackLoopDashboard';

/**
 * Feedback Loop Dashboard - Wrapper component for AI improvement cycles
 * 
 * This dashboard manages continuous improvement feedback systems:
 * - AI model feedback collection and analysis
 * - Performance improvement tracking
 * - Learning loop optimization
 * - Feedback-driven model enhancement
 */
export default function FeedbackLoop() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-xl font-medium text-foreground">Feedback Loop</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Continuous improvement cycles and feedback-driven AI enhancement
        </p>
      </div>
      
      <FeedbackLoopDashboard />
    </div>
  );
}