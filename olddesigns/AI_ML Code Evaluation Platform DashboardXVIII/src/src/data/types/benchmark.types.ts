export interface BenchmarkType {
  id: string;
  name: string;
  description: string;
  totalTasks: number;
  category: 'coding' | 'reasoning' | 'math' | 'security' | 'performance';
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  results: Record<string, BenchmarkResult>;
  industry?: string;
  language?: string;
  framework?: string;
}

export interface BenchmarkResult {
  score: number;
  passed: number;
  failed: number;
  accuracy: number;
  avgTime: number;
  confidence: number;
  lastRun: string;
}

export interface BenchmarkCategory {
  name: string;
  yourScore: number;
  industryAverage: number;
  topPerformers: number;
  percentile: number;
  trend: 'up' | 'down' | 'stable';
  improvement: number;
}

export interface CompanyBenchmark {
  company: string;
  industry: string;
  size: string;
  score: number;
  rank: number;
  isAnonymized: boolean;
}

export interface BenchmarkData {
  category: string;
  yourCompany: number;
  industryAvg: number;
  topTier: number;
}

export interface BenchmarkSuite {
  id: string;
  name: string;
  description: string;
  benchmarks: BenchmarkType[];
  overallScore: number;
  ranking: number;
  totalParticipants: number;
}