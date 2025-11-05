export interface PatternType {
  id: string;
  name: string;
  description: string;
  category: 'best-practice' | 'anti-pattern' | 'emerging' | 'deprecated' | 'security' | 'performance';
  severity: 'critical' | 'high' | 'medium' | 'low';
  frequency: number;
  impact: 'high' | 'medium' | 'low';
  examples: string[];
  affectedModels: string[];
  recommendation: string;
  trend: 'increasing' | 'decreasing' | 'stable';
  confidence: number;
  detectionRate: number;
  falsePositiveRate: number;
}

export interface PatternOccurrence {
  id: string;
  patternId: string;
  file: string;
  line: number;
  column: number;
  context: string;
  confidence: number;
  aiModel: string;
  timestamp: string;
  resolved: boolean;
}

export interface PatternStats {
  totalPatterns: number;
  bestPractices: number;
  antiPatterns: number;
  emergingPatterns: number;
  deprecatedPatterns: number;
  highImpactPatterns: number;
  avgConfidence: number;
}

export interface PatternCategory {
  id: string;
  name: string;
  description: string;
  patterns: PatternType[];
  color: string;
  icon: string;
}