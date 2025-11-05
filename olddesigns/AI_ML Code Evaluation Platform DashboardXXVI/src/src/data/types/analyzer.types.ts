export interface AnalyzerType {
  id: string;
  name: string;
  description: string;
  category: 'security' | 'performance' | 'quality' | 'testing' | 'architecture' | 'standards';
  status: 'active' | 'idle' | 'processing' | 'error';
  score: number;
  issuesFound: number;
  lastRun: string;
  metrics: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  trend?: 'up' | 'down' | 'stable';
  confidence?: number;
  filesScanned?: number;
  duration?: string;
}

export interface AnalyzerResult {
  analyzerId: string;
  timestamp: string;
  duration: number;
  filesScanned: number;
  issues: Issue[];
  patterns: PatternMatch[];
  qualityScore: number;
}

export interface Issue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  file: string;
  line: number;
  column?: number;
  suggestion: string;
  category: string;
  fixable: boolean;
  aiModel?: string;
}

export interface PatternMatch {
  id: string;
  patternName: string;
  confidence: number;
  occurrences: number;
  files: string[];
  severity: 'high' | 'medium' | 'low';
}

export interface AnalyzerStats {
  totalAnalyzers: number;
  activeAnalyzers: number;
  processingAnalyzers: number;
  idleAnalyzers: number;
  errorAnalyzers: number;
  totalIssues: number;
  criticalIssues: number;
  averageQuality: number;
}