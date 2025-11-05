export interface MetricType {
  id: string;
  name: string;
  value: number | string;
  unit?: string;
  trend: 'up' | 'down' | 'stable';
  change: number;
  changePercent: number;
  category: 'quality' | 'performance' | 'security' | 'productivity' | 'cost';
  target?: number;
  benchmark?: number;
  timestamp: string;
}

export interface AIModelPerformance {
  model: string;
  score: number;
  issues: number;
  trend: 'up' | 'down' | 'stable';
  color: string;
  totalAnalyzed: number;
  avgTime: string;
  strengths: string[];
  weaknesses: string[];
  accuracy: number;
  reliability: number;
}

export interface ProductivityMetric {
  label: string;
  value: string;
  baseline: string;
  trend: 'up' | 'down' | 'stable';
  improvement: number;
  period: string;
  category: 'speed' | 'quality' | 'efficiency' | 'satisfaction';
}

export interface PredictionData {
  week: string;
  predicted: number;
  actual?: number;
  confidence: number;
  category: string;
}

export interface QualityPrediction {
  title: string;
  prediction: string;
  confidence: 'high' | 'medium' | 'low';
  timeframe: string;
  factors: PredictionFactor[];
  recommendation?: string;
  riskLevel?: 'low' | 'medium' | 'high';
}

export interface PredictionFactor {
  factor: string;
  impact: number;
  confidence: 'high' | 'medium' | 'low';
  trend: 'positive' | 'negative' | 'neutral';
}

export interface CurationStage {
  number: string;
  title: string;
  status: 'pending' | 'running' | 'complete' | 'error';
  description: string;
  stats?: Record<string, number>;
  progress?: number;
  estimatedTime?: string;
  details?: string[];
}