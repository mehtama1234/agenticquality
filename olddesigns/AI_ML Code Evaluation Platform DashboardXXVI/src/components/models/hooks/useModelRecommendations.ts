import { useState, useEffect } from 'react';

export interface ModelRecommendation {
  model: string;
  reason: string;
  confidence: number;
  metrics: Record<string, number>;
  timestamp: string;
  source: 'preset' | 'decision_tree';
  path?: string[];
}

export const useModelRecommendations = () => {
  const [recentRecommendations, setRecentRecommendations] = useState<ModelRecommendation[]>([]);

  // Load recent recommendations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('modelGPS.recent');
    if (saved) {
      try {
        setRecentRecommendations(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load recent recommendations:', error);
      }
    }
  }, []);

  const saveRecommendation = (recommendation: ModelRecommendation) => {
    const newRecommendations = [
      recommendation,
      ...recentRecommendations.filter(r => r.model !== recommendation.model)
    ].slice(0, 5);
    
    setRecentRecommendations(newRecommendations);
    localStorage.setItem('modelGPS.recent', JSON.stringify(newRecommendations));
  };

  const clearRecommendations = () => {
    setRecentRecommendations([]);
    localStorage.removeItem('modelGPS.recent');
  };

  return {
    recentRecommendations,
    saveRecommendation,
    clearRecommendations
  };
};