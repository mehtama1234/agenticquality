// CodeLens Analyzer Components
// Modular UI components for inline code analysis feedback

export { default as CodeLensAnalyzer, ANALYZER_CATEGORIES } from './CodeLensAnalyzer';
export { AnalyzerSelectionPanel } from './AnalyzerSelectionPanel';
export { InlineResultsWidget } from './InlineResultsWidget';
export { AnalysisSummaryDashboard } from './AnalysisSummaryDashboard';
export { CategorySpecificWidgets } from './CategorySpecificWidgets';
export { RealTimeAnalysisIndicator } from './RealTimeAnalysisIndicator';

// Type exports
export type {
  AnalysisStatus,
  IssueSeverity,
  AnalysisIssue,
  AnalysisResult,
  CodeLensAnalyzerProps
} from './CodeLensAnalyzer';