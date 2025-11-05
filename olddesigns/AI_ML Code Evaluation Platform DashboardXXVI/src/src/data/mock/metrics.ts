import { 
  AIModelPerformance, 
  ProductivityMetric, 
  PredictionData, 
  QualityPrediction, 
  CurationStage 
} from '../types/metrics.types';

export const mockAIModelPerformance: AIModelPerformance[] = [
  {
    model: 'GPT-4',
    score: 82.5,
    issues: 234,
    trend: 'up',
    color: '#0066CC',
    totalAnalyzed: 1247,
    avgTime: '3.2s',
    strengths: ['Complex reasoning', 'Code documentation', 'Error handling'],
    weaknesses: ['Performance optimization', 'Memory usage'],
    accuracy: 89.3,
    reliability: 94.7
  },
  {
    model: 'Claude',
    score: 85.3,
    issues: 189,
    trend: 'up',
    color: '#22C55E',
    totalAnalyzed: 1156,
    avgTime: '2.8s',
    strengths: ['Security patterns', 'Code structure', 'Type safety'],
    weaknesses: ['Bundle optimization', 'Async patterns'],
    accuracy: 91.8,
    reliability: 96.2
  },
  {
    model: 'Gemini Pro',
    score: 78.9,
    issues: 267,
    trend: 'down',
    color: '#F59E0B',
    totalAnalyzed: 1089,
    avgTime: '4.1s',
    strengths: ['Testing coverage', 'API design', 'Documentation'],
    weaknesses: ['Security vulnerabilities', 'Complexity management'],
    accuracy: 85.4,
    reliability: 88.9
  },
  {
    model: 'LLaMA 2',
    score: 76.4,
    issues: 298,
    trend: 'stable',
    color: '#71717A',
    totalAnalyzed: 967,
    avgTime: '5.2s',
    strengths: ['Naming conventions', 'Code duplication detection'],
    weaknesses: ['Advanced patterns', 'Performance analysis', 'Security'],
    accuracy: 82.1,
    reliability: 85.6
  }
];

export const mockProductivityMetrics: ProductivityMetric[] = [
  {
    label: 'Code Quality Improvement',
    value: '+32%',
    baseline: 'vs manual coding',
    trend: 'up',
    improvement: 32,
    period: 'Last 30 days',
    category: 'quality'
  },
  {
    label: 'Development Speed',
    value: '2.5x',
    baseline: 'faster delivery',
    trend: 'up',
    improvement: 150,
    period: 'Average boost',
    category: 'speed'
  },
  {
    label: 'Bug Reduction',
    value: '-45%',
    baseline: 'fewer issues',
    trend: 'up',
    improvement: 45,
    period: 'Post-deployment',
    category: 'quality'
  },
  {
    label: 'Code Review Time',
    value: '-38%',
    baseline: 'faster reviews',
    trend: 'up',
    improvement: 38,
    period: 'Per PR review',
    category: 'efficiency'
  },
  {
    label: 'Developer Satisfaction',
    value: '94%',
    baseline: 'team happiness',
    trend: 'up',
    improvement: 15,
    period: 'Latest survey',
    category: 'satisfaction'
  },
  {
    label: 'Learning Curve',
    value: '-60%',
    baseline: 'time to productivity',
    trend: 'up',
    improvement: 60,
    period: 'New team members',
    category: 'efficiency'
  }
];

export const mockPredictionData: PredictionData[] = [
  {
    week: 'Week 1',
    predicted: 78.5,
    actual: 79.2,
    confidence: 3.2,
    category: 'quality'
  },
  {
    week: 'Week 2', 
    predicted: 80.1,
    actual: 78.9,
    confidence: 2.8,
    category: 'quality'
  },
  {
    week: 'Week 3',
    predicted: 81.3,
    actual: 82.1,
    confidence: 3.5,
    category: 'quality'
  },
  {
    week: 'Week 4',
    predicted: 82.7,
    confidence: 4.1,
    category: 'quality'
  },
  {
    week: 'Week 5',
    predicted: 84.2,
    confidence: 4.8,
    category: 'quality'
  },
  {
    week: 'Week 6',
    predicted: 85.1,
    confidence: 5.2,
    category: 'quality'
  }
];

export const mockQualityPredictions: QualityPrediction[] = [
  {
    title: 'Next Sprint Quality',
    prediction: '81.2%',
    confidence: 'high',
    timeframe: 'Next 2 weeks',
    riskLevel: 'low',
    factors: [
      { factor: 'Current trend', impact: 2.3, confidence: 'high', trend: 'positive' },
      { factor: 'Pattern improvements', impact: 1.8, confidence: 'high', trend: 'positive' },
      { factor: 'Team experience', impact: 0.5, confidence: 'medium', trend: 'positive' },
      { factor: 'Code complexity', impact: -0.3, confidence: 'medium', trend: 'negative' }
    ],
    recommendation: 'Maintain current development practices. Focus on reducing complexity in auth module.'
  },
  {
    title: 'Bug Risk Areas',
    prediction: '3 modules',
    confidence: 'medium',
    timeframe: 'Next deployment',
    riskLevel: 'medium',
    factors: [
      { factor: 'Complex logic in auth module', impact: -3.2, confidence: 'high', trend: 'negative' },
      { factor: 'New API endpoints', impact: -2.1, confidence: 'medium', trend: 'negative' },
      { factor: 'Database migrations', impact: -1.5, confidence: 'medium', trend: 'negative' },
      { factor: 'Test coverage increase', impact: 1.8, confidence: 'high', trend: 'positive' }
    ],
    recommendation: 'Increase testing for auth module and new API endpoints. Review database migration scripts.'
  },
  {
    title: 'Performance Degradation',
    prediction: '15% slower',
    confidence: 'medium',
    timeframe: 'Without optimization',
    riskLevel: 'high',
    factors: [
      { factor: 'Bundle size growth', impact: -8.2, confidence: 'high', trend: 'negative' },
      { factor: 'Increased API calls', impact: -4.3, confidence: 'medium', trend: 'negative' },
      { factor: 'Memory usage patterns', impact: -2.8, confidence: 'medium', trend: 'negative' },
      { factor: 'Caching improvements', impact: 3.1, confidence: 'low', trend: 'positive' }
    ],
    recommendation: 'Implement code splitting and optimize API call patterns. Consider lazy loading strategies.'
  },
  {
    title: 'Security Vulnerability Risk',
    prediction: '2 high-risk',
    confidence: 'low',
    timeframe: 'Next 30 days',
    riskLevel: 'medium',
    factors: [
      { factor: 'Dependency updates pending', impact: -4.5, confidence: 'high', trend: 'negative' },
      { factor: 'Input validation gaps', impact: -2.7, confidence: 'medium', trend: 'negative' },
      { factor: 'Security scanner improvements', impact: 2.3, confidence: 'medium', trend: 'positive' },
      { factor: 'Code review coverage', impact: 1.9, confidence: 'high', trend: 'positive' }
    ],
    recommendation: 'Update dependencies immediately. Implement comprehensive input validation.'
  }
];

export const mockCurationStages: CurationStage[] = [
  {
    number: '1',
    title: 'Source Collection',
    status: 'complete',
    description: 'Gathering code from repositories',
    stats: { 
      repos: 1234, 
      files: 45678,
      totalSize: 2.3,
      languages: 12
    },
    progress: 100,
    details: [
      'GitHub repositories scanned',
      'Open source projects indexed',
      'Internal codebases included',
      'Language detection completed'
    ]
  },
  {
    number: '2',
    title: 'Quality Filtering',
    status: 'running',
    description: 'Running 22 analyzers on collected code',
    stats: { 
      analyzed: 23456, 
      remaining: 22222,
      passed: 15234,
      filtered: 8222
    },
    progress: 52,
    estimatedTime: '2h 15m',
    details: [
      'Security analysis: 78% complete',
      'Code quality check: 65% complete',
      'Performance analysis: 45% complete',
      'Best practices validation: 52% complete'
    ]
  },
  {
    number: '3',
    title: 'Pattern Extraction',
    status: 'pending',
    description: 'Identifying best practices and anti-patterns',
    stats: { 
      patterns: 0, 
      categories: 0,
      examples: 0,
      confidence: 0
    },
    details: [
      'Awaiting quality filtering completion',
      'Pattern recognition models ready',
      'Classification algorithms loaded'
    ]
  },
  {
    number: '4',
    title: 'Dataset Creation',
    status: 'pending',
    description: 'Building final training dataset',
    stats: { 
      samples: 0, 
      validation: 0,
      test: 0,
      metadata: 0
    },
    details: [
      'Dataset split configuration ready',
      'Metadata schema defined',
      'Quality thresholds set'
    ]
  }
];

// Time-series data for analytics
export const mockTimeSeriesData = {
  qualityTrend: [
    { timestamp: '2024-01-01', value: 75.2, label: 'Jan' },
    { timestamp: '2024-02-01', value: 76.8, label: 'Feb' },
    { timestamp: '2024-03-01', value: 78.1, label: 'Mar' },
    { timestamp: '2024-04-01', value: 79.5, label: 'Apr' },
    { timestamp: '2024-05-01', value: 81.2, label: 'May' },
    { timestamp: '2024-06-01', value: 82.7, label: 'Jun' }
  ],
  issueTrend: [
    { timestamp: '2024-01-01', value: 1245, label: 'Jan' },
    { timestamp: '2024-02-01', value: 1156, label: 'Feb' },
    { timestamp: '2024-03-01', value: 1089, label: 'Mar' },
    { timestamp: '2024-04-01', value: 987, label: 'Apr' },
    { timestamp: '2024-05-01', value: 892, label: 'May' },
    { timestamp: '2024-06-01', value: 823, label: 'Jun' }
  ],
  performanceTrend: [
    { timestamp: '2024-01-01', value: 2.8, label: 'Jan' },
    { timestamp: '2024-02-01', value: 2.6, label: 'Feb' },
    { timestamp: '2024-03-01', value: 2.4, label: 'Mar' },
    { timestamp: '2024-04-01', value: 2.2, label: 'Apr' },
    { timestamp: '2024-05-01', value: 2.1, label: 'May' },
    { timestamp: '2024-06-01', value: 1.9, label: 'Jun' }
  ]
};