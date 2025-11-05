import { useState } from 'react';

export interface ABTestConfig {
  name: string;
  modelA: string;
  modelB: string;
  sampleSize: number;
  selectedDimensions: string[];
  budgetLimit: number;
}

export interface ABTest {
  id: string;
  name: string;
  modelA: { id: string; name: string };
  modelB: { id: string; name: string };
  status: 'running' | 'paused' | 'completed';
  progress: number;
  sampleSize: number;
  completedSamples: number;
  dimensions: string[];
  startedAt: string;
  estimatedCompletion: string;
  budget: number;
  spentBudget: number;
  interimResults?: {
    modelA: Record<string, number> & { overallScore: number };
    modelB: Record<string, number> & { overallScore: number };
    confidenceInterval: number;
  };
  finalResults?: {
    modelA: Record<string, number> & { overallScore: number };
    modelB: Record<string, number> & { overallScore: number };
    confidenceInterval: number;
    statisticalSignificance: boolean;
    winner: 'modelA' | 'modelB';
  };
}

// Mock active A/B tests
const initialABTests: ABTest[] = [
  {
    id: 'test-001',
    name: 'GPT-4 vs Claude-3 Opus Security Analysis',
    modelA: { id: 'gpt-4', name: 'GPT-4' },
    modelB: { id: 'claude-3-opus', name: 'Claude-3 Opus' },
    status: 'running',
    progress: 67,
    sampleSize: 500,
    completedSamples: 335,
    dimensions: ['correctness', 'security', 'maintainability'],
    startedAt: '2 hours ago',
    estimatedCompletion: '4 hours',
    budget: 50,
    spentBudget: 32.5,
    interimResults: {
      modelA: { correctness: 87.2, security: 82.1, maintainability: 85.3, overallScore: 84.9 },
      modelB: { correctness: 89.1, security: 91.5, maintainability: 87.8, overallScore: 89.5 },
      confidenceInterval: 95.2
    }
  },
  {
    id: 'test-002',
    name: 'Cost-Performance Tradeoff Study',
    modelA: { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' },
    modelB: { id: 'gemini-pro', name: 'Gemini Pro' },
    status: 'paused',
    progress: 23,
    sampleSize: 1000,
    completedSamples: 230,
    dimensions: ['performance', 'cost'],
    startedAt: '1 day ago',
    estimatedCompletion: '8 hours',
    budget: 25,
    spentBudget: 8.3,
    interimResults: {
      modelA: { performance: 75.8, cost: 68.2, overallScore: 72.0 },
      modelB: { performance: 79.9, cost: 95.1, overallScore: 87.5 },
      confidenceInterval: 78.4
    }
  },
  {
    id: 'test-003',
    name: 'Comprehensive 6D Analysis',
    modelA: { id: 'claude-3-sonnet', name: 'Claude-3 Sonnet' },
    modelB: { id: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
    status: 'completed',
    progress: 100,
    sampleSize: 200,
    completedSamples: 200,
    dimensions: ['correctness', 'security', 'performance', 'maintainability', 'cost', 'scalability'],
    startedAt: '3 days ago',
    estimatedCompletion: 'Completed',
    budget: 75,
    spentBudget: 73.8,
    finalResults: {
      modelA: { correctness: 84.7, security: 89.2, performance: 80.1, maintainability: 88.4, cost: 82.5, scalability: 85.9, overallScore: 85.1 },
      modelB: { correctness: 89.1, security: 85.3, performance: 83.8, maintainability: 86.7, cost: 65.2, scalability: 87.2, overallScore: 82.9 },
      confidenceInterval: 99.1,
      statisticalSignificance: true,
      winner: 'modelA'
    }
  }
];

export const useABTesting = () => {
  const [abTests, setAbTests] = useState<ABTest[]>(initialABTests);
  const [abTestConfig, setAbTestConfig] = useState<ABTestConfig>({
    name: '',
    modelA: '',
    modelB: '',
    sampleSize: 100,
    selectedDimensions: ['correctness', 'security'],
    budgetLimit: 50
  });

  const createTest = (config: ABTestConfig) => {
    const newTest: ABTest = {
      id: `test-${Date.now()}`,
      name: config.name,
      modelA: { id: config.modelA, name: config.modelA },
      modelB: { id: config.modelB, name: config.modelB },
      status: 'running',
      progress: 0,
      sampleSize: config.sampleSize,
      completedSamples: 0,
      dimensions: config.selectedDimensions,
      startedAt: 'Just now',
      estimatedCompletion: `${Math.ceil(config.sampleSize / 10)} hours`,
      budget: config.budgetLimit,
      spentBudget: 0
    };
    
    setAbTests(prev => [newTest, ...prev]);
    
    // Reset config
    setAbTestConfig({
      name: '',
      modelA: '',
      modelB: '',
      sampleSize: 100,
      selectedDimensions: ['correctness', 'security'],
      budgetLimit: 50
    });
    
    return newTest.id;
  };

  const pauseTest = (testId: string) => {
    setAbTests(prev => prev.map(test => 
      test.id === testId ? { ...test, status: 'paused' as const } : test
    ));
  };

  const resumeTest = (testId: string) => {
    setAbTests(prev => prev.map(test => 
      test.id === testId ? { ...test, status: 'running' as const } : test
    ));
  };

  const stopTest = (testId: string) => {
    setAbTests(prev => prev.map(test => 
      test.id === testId ? { ...test, status: 'completed' as const, progress: 100 } : test
    ));
  };

  const deleteTest = (testId: string) => {
    setAbTests(prev => prev.filter(test => test.id !== testId));
  };

  return {
    abTests,
    abTestConfig,
    setAbTestConfig,
    createTest,
    pauseTest,
    resumeTest,
    stopTest,
    deleteTest
  };
};