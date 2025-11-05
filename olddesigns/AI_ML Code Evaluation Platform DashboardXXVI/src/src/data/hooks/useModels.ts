import { useState, useEffect } from 'react';

// Mock models data
const mockModelsData = [
  {
    id: 'gpt-4',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    score: 92,
    reliability: 94.2,
    accuracy: 96.8,
    avgTime: '2.8s',
    color: '#00D9FF',
    totalAnalyzed: 1247,
    issues: 234,
    strengths: ['Complex reasoning', 'Code generation', 'Multi-modal'],
    weaknesses: ['Higher cost', 'Rate limits'],
    status: 'active'
  },
  {
    id: 'claude-3',
    name: 'Claude-3 Sonnet',
    provider: 'Anthropic',
    score: 89,
    reliability: 91.8,
    accuracy: 94.2,
    avgTime: '2.1s',
    color: '#8B5CF6',
    totalAnalyzed: 1156,
    issues: 189,
    strengths: ['Helpful responses', 'Safety', 'Long context'],
    weaknesses: ['Newer ecosystem', 'Limited tools'],
    status: 'active'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    score: 84,
    reliability: 88.6,
    accuracy: 91.7,
    avgTime: '1.4s',
    color: '#10B981',
    totalAnalyzed: 1089,
    issues: 267,
    strengths: ['Very fast', 'Cost effective', 'Google integration'],
    weaknesses: ['Inconsistent quality', 'Limited features'],
    status: 'active'
  },
  {
    id: 'gpt-3.5',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    score: 81,
    reliability: 87.4,
    accuracy: 89.4,
    avgTime: '1.8s',
    color: '#F59E0B',
    totalAnalyzed: 967,
    issues: 298,
    strengths: ['Fast', 'Reliable', 'Good value'],
    weaknesses: ['Limited reasoning', 'Context length'],
    status: 'active'
  }
];

interface UseModelsReturn {
  data: typeof mockModelsData;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useModels(): UseModelsReturn {
  const [data, setData] = useState<typeof mockModelsData>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);
    
    // Simulate API call with realistic delay
    setTimeout(() => {
      try {
        setData(mockModelsData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load models data');
        setLoading(false);
      }
    }, Math.random() * 400 + 200); // 200-600ms delay
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
}

// Hook for single model
export function useModel(modelId: string) {
  const { data, loading, error } = useModels();
  const model = data.find(m => m.id === modelId);
  
  return {
    model,
    loading,
    error,
    notFound: !loading && !model
  };
}

// Hook for models by provider
export function useModelsByProvider(provider?: string) {
  const { data, loading, error } = useModels();
  
  const filteredData = provider 
    ? data.filter(m => m.provider.toLowerCase() === provider.toLowerCase())
    : data;
    
  return {
    data: filteredData,
    loading,
    error,
    count: filteredData.length
  };
}