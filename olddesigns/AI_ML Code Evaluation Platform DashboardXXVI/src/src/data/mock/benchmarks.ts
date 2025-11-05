import { BenchmarkType, BenchmarkCategory, CompanyBenchmark, BenchmarkData } from '../types/benchmark.types';

export const mockBenchmarks: BenchmarkType[] = [
  {
    id: 'humaneval',
    name: 'HumanEval',
    description: 'Standard Python coding tasks',
    totalTasks: 164,
    category: 'coding',
    difficulty: 'medium',
    results: {
      'GPT-4': {
        score: 82.5,
        passed: 135,
        failed: 29,
        accuracy: 82.3,
        avgTime: 3.2,
        confidence: 94,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() // 1 day ago
      },
      'Claude': {
        score: 79.8,
        passed: 131,
        failed: 33,
        accuracy: 79.9,
        avgTime: 2.8,
        confidence: 91,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Gemini': {
        score: 75.3,
        passed: 123,
        failed: 41,
        accuracy: 75.0,
        avgTime: 4.1,
        confidence: 87,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'LLaMA 2': {
        score: 69.2,
        passed: 113,
        failed: 51,
        accuracy: 68.9,
        avgTime: 5.7,
        confidence: 82,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      }
    },
    language: 'Python'
  },
  {
    id: 'mbpp',
    name: 'MBPP',
    description: 'Basic Python programming problems',
    totalTasks: 974,
    category: 'coding',
    difficulty: 'easy',
    results: {
      'GPT-4': {
        score: 76.2,
        passed: 742,
        failed: 232,
        accuracy: 76.2,
        avgTime: 2.1,
        confidence: 89,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Claude': {
        score: 73.5,
        passed: 716,
        failed: 258,
        accuracy: 73.5,
        avgTime: 1.9,
        confidence: 86,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Gemini': {
        score: 69.8,
        passed: 679,
        failed: 295,
        accuracy: 69.7,
        avgTime: 2.8,
        confidence: 83,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'LLaMA 2': {
        score: 64.3,
        passed: 626,
        failed: 348,
        accuracy: 64.3,
        avgTime: 3.4,
        confidence: 78,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      }
    },
    language: 'Python'
  },
  {
    id: 'codecontests',
    name: 'CodeContests',
    description: 'Competitive programming challenges',
    totalTasks: 165,
    category: 'reasoning',
    difficulty: 'hard',
    results: {
      'GPT-4': {
        score: 34.1,
        passed: 56,
        failed: 109,
        accuracy: 34.0,
        avgTime: 8.7,
        confidence: 76,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Claude': {
        score: 29.7,
        passed: 49,
        failed: 116,
        accuracy: 29.7,
        avgTime: 7.3,
        confidence: 72,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Gemini': {
        score: 25.4,
        passed: 42,
        failed: 123,
        accuracy: 25.5,
        avgTime: 9.2,
        confidence: 68,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'LLaMA 2': {
        score: 18.8,
        passed: 31,
        failed: 134,
        accuracy: 18.8,
        avgTime: 11.4,
        confidence: 61,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      }
    },
    language: 'Multi'
  },
  {
    id: 'math-benchmark',
    name: 'GSM8K Math',
    description: 'Grade school math word problems',
    totalTasks: 1319,
    category: 'math',
    difficulty: 'medium',
    results: {
      'GPT-4': {
        score: 92.0,
        passed: 1213,
        failed: 106,
        accuracy: 92.0,
        avgTime: 4.5,
        confidence: 95,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Claude': {
        score: 88.5,
        passed: 1167,
        failed: 152,
        accuracy: 88.5,
        avgTime: 3.8,
        confidence: 92,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Gemini': {
        score: 84.7,
        passed: 1117,
        failed: 202,
        accuracy: 84.7,
        avgTime: 5.1,
        confidence: 89,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'LLaMA 2': {
        score: 76.2,
        passed: 1005,
        failed: 314,
        accuracy: 76.2,
        avgTime: 6.7,
        confidence: 84,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      }
    }
  },
  {
    id: 'security-benchmark',
    name: 'SecurityEval',
    description: 'Security vulnerability detection',
    totalTasks: 89,
    category: 'security',
    difficulty: 'expert',
    results: {
      'GPT-4': {
        score: 71.9,
        passed: 64,
        failed: 25,
        accuracy: 71.9,
        avgTime: 6.8,
        confidence: 88,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Claude': {
        score: 78.7,
        passed: 70,
        failed: 19,
        accuracy: 78.7,
        avgTime: 5.4,
        confidence: 91,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'Gemini': {
        score: 65.2,
        passed: 58,
        failed: 31,
        accuracy: 65.2,
        avgTime: 7.9,
        confidence: 82,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      },
      'LLaMA 2': {
        score: 52.8,
        passed: 47,
        failed: 42,
        accuracy: 52.8,
        avgTime: 9.3,
        confidence: 76,
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      }
    }
  }
];

export const mockBenchmarkCategories: BenchmarkCategory[] = [
  {
    name: 'Overall Code Quality',
    yourScore: 78.5,
    industryAverage: 72.3,
    topPerformers: 85.7,
    percentile: 68,
    trend: 'up',
    improvement: 5.2
  },
  {
    name: 'Security Practices',
    yourScore: 82.1,
    industryAverage: 75.8,
    topPerformers: 91.2,
    percentile: 72,
    trend: 'up',
    improvement: 8.3
  },
  {
    name: 'Development Velocity',
    yourScore: 69.4,
    industryAverage: 71.6,
    topPerformers: 84.3,
    percentile: 45,
    trend: 'down',
    improvement: -2.1
  },
  {
    name: 'Test Coverage',
    yourScore: 84.7,
    industryAverage: 68.9,
    topPerformers: 92.1,
    percentile: 78,
    trend: 'up',
    improvement: 12.4
  },
  {
    name: 'Documentation Quality',
    yourScore: 73.2,
    industryAverage: 69.4,
    topPerformers: 88.6,
    percentile: 62,
    trend: 'stable',
    improvement: 0.8
  },
  {
    name: 'Performance Optimization',
    yourScore: 76.8,
    industryAverage: 74.1,
    topPerformers: 89.3,
    percentile: 65,
    trend: 'up',
    improvement: 4.7
  }
];

export const mockCompanyBenchmarks: CompanyBenchmark[] = [
  {
    company: 'Your Company',
    industry: 'Technology',
    size: 'Mid-size (100-500)',
    score: 78.5,
    rank: 1,
    isAnonymized: false
  },
  {
    company: 'Tech Corp A',
    industry: 'Technology',
    size: 'Mid-size (100-500)',
    score: 82.3,
    rank: 2,
    isAnonymized: true
  },
  {
    company: 'Software Inc B',
    industry: 'Technology',
    size: 'Mid-size (100-500)',
    score: 79.7,
    rank: 3,
    isAnonymized: true
  },
  {
    company: 'Dev Company C',
    industry: 'Technology',
    size: 'Mid-size (100-500)',
    score: 77.2,
    rank: 4,
    isAnonymized: true
  },
  {
    company: 'Code Solutions D',
    industry: 'Technology',
    size: 'Mid-size (100-500)',
    score: 75.8,
    rank: 5,
    isAnonymized: true
  }
];

export const mockBenchmarkChartData: BenchmarkData[] = [
  {
    category: 'Code Quality',
    yourCompany: 78.5,
    industryAvg: 72.3,
    topTier: 85.7
  },
  {
    category: 'Security',
    yourCompany: 82.1,
    industryAvg: 75.8,
    topTier: 91.2
  },
  {
    category: 'Velocity',
    yourCompany: 69.4,
    industryAvg: 71.6,
    topTier: 84.3
  },
  {
    category: 'Testing',
    yourCompany: 84.7,
    industryAvg: 68.9,
    topTier: 92.1
  },
  {
    category: 'Documentation',
    yourCompany: 73.2,
    industryAvg: 69.4,
    topTier: 88.6
  },
  {
    category: 'Performance',
    yourCompany: 76.8,
    industryAvg: 74.1,
    topTier: 89.3
  }
];