import React, { useState } from 'react';
import { Card } from '../../../components/ui/card';
import { AnalysisActions } from '../actions/AnalysisActions';
import { QualityScoreCircle } from '../quality/QualityScoreCircle';
import { IssueSummaryCard } from '../issues/IssueSummaryCard';
import { AIModelBadge } from '../badges/AIModelBadge';
import { AnalyzerGrid } from '../analyzer/AnalyzerGrid';
import { DualModeToggle } from '../controls/DualModeToggle';

interface Analyzer {
  id: string;
  name: string;
  description: string;
  score: string | number;
}

interface AnalyzerDashboardProps {
  analyzers?: Analyzer[];
  overallScore?: number;
  issuesCritical?: number;
  issuesHigh?: number;
  issuesMedium?: number;
  aiModels?: string[];
  onExport?: () => void;
  onStartAnalysis?: () => void;
}

export function AnalyzerDashboard({
  analyzers = [],
  overallScore = 87,
  issuesCritical = 3,
  issuesHigh = 12,
  issuesMedium = 25,
  aiModels = ['GPT-4', 'Claude'],
  onExport,
  onStartAnalysis
}: AnalyzerDashboardProps) {
  const [mode, setMode] = useState<'assess' | 'curate'>('assess');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Sample analyzers if none provided
  const defaultAnalyzers: Analyzer[] = [
    { id: '1', name: 'Security Scan', description: 'Checks for security vulnerabilities', score: '94' },
    { id: '2', name: 'Performance', description: 'Code efficiency analysis', score: '87' },
    { id: '3', name: 'Quality', description: 'Code quality metrics', score: '91' },
    { id: '4', name: 'Dependencies', description: 'Package vulnerability scan', score: '89' },
    { id: '5', name: 'Documentation', description: 'Code documentation coverage', score: '76' },
    { id: '6', name: 'Testing', description: 'Test coverage analysis', score: '82' }
  ];

  const displayAnalyzers = analyzers.length > 0 ? analyzers : defaultAnalyzers;

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false);
      onStartAnalysis?.();
    }, 3000);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-medium text-[#1A1A1A]">
            Code Quality Analysis
          </h1>
          <DualModeToggle mode={mode} setMode={setMode} disabled={isAnalyzing} />
        </div>
        <AnalysisActions 
          onExport={onExport}
          onStartAnalysis={handleStartAnalysis}
          isAnalyzing={isAnalyzing}
        />
      </div>
      
      {/* Mode Description */}
      <div className="bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg p-4">
        <p className="text-sm text-[#6B7280]">
          {mode === 'assess' 
            ? 'Evaluate code quality, security, and performance across multiple AI models and frameworks.'
            : 'Organize and refine training data, annotations, and model evaluation datasets.'
          }
        </p>
      </div>
      
      {/* Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <QualityScoreCircle score={overallScore} label="Overall Score" />
        <IssueSummaryCard 
          critical={issuesCritical} 
          high={issuesHigh} 
          medium={issuesMedium} 
        />
        <Card className="border-[#E5E7EB] p-4">
          <h3 className="text-sm font-medium text-[#6B7280] mb-3">AI Models</h3>
          <div className="space-y-2">
            {aiModels.map((model, index) => (
              <AIModelBadge key={index} modelName={model} />
            ))}
          </div>
          {aiModels.length === 0 && (
            <p className="text-xs text-[#6B7280]">No models configured</p>
          )}
        </Card>
      </div>
      
      {/* Analyzer Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-[#1A1A1A]">
            {displayAnalyzers.length} Analyzer{displayAnalyzers.length !== 1 ? 's' : ''}
          </h2>
          {isAnalyzing && (
            <div className="flex items-center gap-2 text-sm text-[#0066CC]">
              <div className="w-3 h-3 border-2 border-[#0066CC] border-t-transparent rounded-full animate-spin" />
              Running analysis...
            </div>
          )}
        </div>
        <AnalyzerGrid analyzers={displayAnalyzers} />
      </div>

      {/* Analysis Status */}
      {isAnalyzing && (
        <div className="bg-[#0066CC]/5 border border-[#0066CC]/20 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-[#0066CC] border-t-transparent rounded-full animate-spin" />
            <div>
              <h3 className="text-sm font-medium text-[#1A1A1A]">Analysis in Progress</h3>
              <p className="text-xs text-[#6B7280]">
                Running {mode === 'assess' ? 'code assessment' : 'data curation'} across {displayAnalyzers.length} analyzers...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AnalyzerDashboard;