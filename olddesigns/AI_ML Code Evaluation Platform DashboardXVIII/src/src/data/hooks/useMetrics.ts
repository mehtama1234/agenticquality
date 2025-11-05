import { useState, useEffect } from 'react';
import { 
  mockAIModelPerformance,
  mockProductivityMetrics,
  mockPredictionData,
  mockQualityPredictions,
  mockCurationStages,
  mockTimeSeriesData
} from '../mock/metrics';
import { 
  AIModelPerformance, 
  ProductivityMetric, 
  PredictionData, 
  QualityPrediction,
  CurationStage
} from '../types/metrics.types';

interface UseMetricsReturn {
  aiModels: AIModelPerformance[];
  productivityMetrics: ProductivityMetric[];
  predictionData: PredictionData[];
  qualityPredictions: QualityPrediction[];
  curationStages: CurationStage[];
  timeSeriesData: typeof mockTimeSeriesData;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useMetrics(): UseMetricsReturn {
  const [aiModels, setAIModels] = useState<AIModelPerformance[]>([]);
  const [productivityMetrics, setProductivityMetrics] = useState<ProductivityMetric[]>([]);
  const [predictionData, setPredictionData] = useState<PredictionData[]>([]);
  const [qualityPredictions, setQualityPredictions] = useState<QualityPrediction[]>([]);
  const [curationStages, setCurationStages] = useState<CurationStage[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState(mockTimeSeriesData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    
    // Simulate API call with realistic delay
    setTimeout(() => {
      try {
        setAIModels(mockAIModelPerformance);
        setProductivityMetrics(mockProductivityMetrics);
        setPredictionData(mockPredictionData);
        setQualityPredictions(mockQualityPredictions);
        setCurationStages(mockCurationStages);
        setTimeSeriesData(mockTimeSeriesData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load metrics data');
        setLoading(false);
      }
    }, Math.random() * 400 + 200); // 200-600ms delay
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    aiModels,
    productivityMetrics,
    predictionData,
    qualityPredictions,
    curationStages,
    timeSeriesData,
    loading,
    error,
    refetch: fetchData
  };
}

// Hook for AI model performance
export function useAIModelPerformance(sortBy: 'score' | 'issues' | 'trend' = 'score') {
  const { aiModels, loading, error } = useMetrics();
  
  const sortedModels = [...aiModels].sort((a, b) => {
    switch (sortBy) {
      case 'score':
        return b.score - a.score;
      case 'issues':
        return a.issues - b.issues; // Lower issues is better
      case 'trend':
        const trendOrder = { up: 3, stable: 2, down: 1 };
        return trendOrder[b.trend] - trendOrder[a.trend];
      default:
        return 0;
    }
  });
  
  return {
    models: sortedModels,
    loading,
    error,
    topPerformer: sortedModels[0],
    averageScore: aiModels.reduce((sum, m) => sum + m.score, 0) / aiModels.length,
    totalIssues: aiModels.reduce((sum, m) => sum + m.issues, 0)
  };
}

// Hook for productivity metrics
export function useProductivityMetrics(category?: ProductivityMetric['category']) {
  const { productivityMetrics, loading, error } = useMetrics();
  
  const filteredMetrics = category 
    ? productivityMetrics.filter(m => m.category === category)
    : productivityMetrics;
    
  return {
    metrics: filteredMetrics,
    loading,
    error,
    averageImprovement: filteredMetrics.reduce((sum, m) => sum + m.improvement, 0) / filteredMetrics.length
  };
}

// Hook for quality predictions
export function usePredictiveQuality(timeframe: 'week' | 'month' | 'quarter' = 'week') {
  const { qualityPredictions, predictionData, loading, error } = useMetrics();
  
  // Filter predictions by timeframe (mock filtering)
  const filteredPredictions = qualityPredictions.filter(p => {
    if (timeframe === 'week') return p.timeframe.includes('week') || p.timeframe.includes('days');
    if (timeframe === 'month') return p.timeframe.includes('30 days') || p.timeframe.includes('month');
    return p.timeframe.includes('quarter') || p.timeframe.includes('months');
  });
  
  // Calculate accuracy for completed predictions
  const completedPredictions = predictionData.filter(d => d.actual !== undefined);
  const averageAccuracy = completedPredictions.length > 0 
    ? completedPredictions.reduce((sum, d) => 
        sum + (100 - Math.abs(d.predicted - (d.actual || 0))), 0
      ) / completedPredictions.length 
    : 0;
  
  return {
    predictions: filteredPredictions,
    predictionData,
    loading,
    error,
    accuracy: averageAccuracy,
    highRiskPredictions: filteredPredictions.filter(p => p.riskLevel === 'high').length
  };
}

// Hook for curation pipeline
export function useCurationPipeline() {
  const { curationStages, loading, error } = useMetrics();
  
  const completedStages = curationStages.filter(s => s.status === 'complete').length;
  const runningStages = curationStages.filter(s => s.status === 'running').length;
  const errorStages = curationStages.filter(s => s.status === 'error').length;
  const overallProgress = (completedStages / curationStages.length) * 100;
  
  return {
    stages: curationStages,
    loading,
    error,
    progress: overallProgress,
    completed: completedStages,
    running: runningStages,
    errors: errorStages,
    isComplete: completedStages === curationStages.length
  };
}