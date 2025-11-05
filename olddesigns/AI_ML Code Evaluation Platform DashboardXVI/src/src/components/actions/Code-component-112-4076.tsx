import React from 'react';
import { Button } from '../../../components/ui/button';

interface AnalysisActionsProps {
  onExport?: () => void;
  onStartAnalysis?: () => void;
  isAnalyzing?: boolean;
}

export function AnalysisActions({ 
  onExport, 
  onStartAnalysis, 
  isAnalyzing = false 
}: AnalysisActionsProps) {
  return (
    <div className="flex gap-2">
      <Button 
        size="sm" 
        variant="outline"
        className="border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F3F4F6]"
        onClick={onExport}
        disabled={isAnalyzing}
      >
        Export
      </Button>
      <Button 
        size="sm"
        className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
        onClick={onStartAnalysis}
        disabled={isAnalyzing}
      >
        {isAnalyzing ? 'Analyzing...' : 'Start Analysis'}
      </Button>
    </div>
  );
}

export default AnalysisActions;