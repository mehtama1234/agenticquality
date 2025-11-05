import { AnalyzerType, AnalyzerStats, Issue } from '../types/analyzer.types';

export const mockAnalyzers: AnalyzerType[] = [
  // Security & Risk (5 analyzers)
  {
    id: 'security-analyzer',
    name: 'Security Analyzer',
    description: 'SQL injection, XSS, hardcoded secrets',
    category: 'security',
    status: 'active',
    score: 85,
    issuesFound: 234,
    lastRun: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 minutes ago
    metrics: {
      critical: 3,
      high: 12,
      medium: 45,
      low: 174
    },
    trend: 'up',
    confidence: 94,
    filesScanned: 1247,
    duration: '2.3s'
  },
  {
    id: 'memory-leak-detector',
    name: 'Memory Leak Detector',
    description: 'Resource management analysis',
    category: 'security',
    status: 'active',
    score: 92,
    issuesFound: 156,
    lastRun: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    metrics: {
      critical: 1,
      high: 8,
      medium: 23,
      low: 124
    },
    trend: 'up',
    confidence: 89,
    filesScanned: 892,
    duration: '1.8s'
  },
  {
    id: 'error-handling-analyzer',
    name: 'Error Handling Analyzer',
    description: 'Exception handling quality',
    category: 'security',
    status: 'processing',
    score: 78,
    issuesFound: 298,
    lastRun: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    metrics: {
      critical: 5,
      high: 18,
      medium: 67,
      low: 208
    },
    trend: 'stable',
    confidence: 87,
    filesScanned: 654,
    duration: '3.1s'
  },
  {
    id: 'dependency-security',
    name: 'Dependency Security',
    description: 'Vulnerable packages detection',
    category: 'security',
    status: 'active',
    score: 88,
    issuesFound: 89,
    lastRun: new Date(Date.now() - 1000 * 60 * 32).toISOString(),
    metrics: {
      critical: 2,
      high: 6,
      medium: 15,
      low: 66
    },
    trend: 'up',
    confidence: 96,
    filesScanned: 234,
    duration: '0.9s'
  },
  {
    id: 'type-safety-analyzer',
    name: 'Type Safety Analyzer',
    description: 'Type annotation coverage',
    category: 'security',
    status: 'active',
    score: 94,
    issuesFound: 123,
    lastRun: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    metrics: {
      critical: 0,
      high: 4,
      medium: 28,
      low: 91
    },
    trend: 'up',
    confidence: 91,
    filesScanned: 1456,
    duration: '1.4s'
  },

  // Code Quality (6 analyzers)
  {
    id: 'complexity-analyzer',
    name: 'Complexity Analyzer',
    description: 'Cyclomatic/cognitive complexity',
    category: 'quality',
    status: 'processing',
    score: 76,
    issuesFound: 445,
    lastRun: new Date(Date.now() - 1000 * 60 * 1).toISOString(),
    metrics: {
      critical: 8,
      high: 23,
      medium: 89,
      low: 325
    },
    trend: 'down',
    confidence: 85,
    filesScanned: 987,
    duration: '4.2s'
  },
  {
    id: 'dead-code-detector',
    name: 'Dead Code Detector',
    description: 'Unused code identification',
    category: 'quality',
    status: 'active',
    score: 89,
    issuesFound: 167,
    lastRun: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    metrics: {
      critical: 0,
      high: 5,
      medium: 34,
      low: 128
    },
    trend: 'up',
    confidence: 93,
    filesScanned: 723,
    duration: '2.1s'
  },
  {
    id: 'code-duplication',
    name: 'Code Duplication',
    description: 'Copy-paste pattern detection',
    category: 'quality',
    status: 'active',
    score: 82,
    issuesFound: 234,
    lastRun: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    metrics: {
      critical: 2,
      high: 12,
      medium: 56,
      low: 164
    },
    trend: 'stable',
    confidence: 88,
    filesScanned: 1123,
    duration: '3.5s'
  },
  {
    id: 'naming-convention',
    name: 'Naming Convention',
    description: 'Naming standards compliance',
    category: 'quality',
    status: 'active',
    score: 91,
    issuesFound: 98,
    lastRun: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    metrics: {
      critical: 0,
      high: 3,
      medium: 18,
      low: 77
    },
    trend: 'up',
    confidence: 92,
    filesScanned: 1567,
    duration: '1.2s'
  },
  {
    id: 'documentation-analyzer',
    name: 'Documentation Analyzer',
    description: 'Doc coverage & quality',
    category: 'quality',
    status: 'processing',
    score: 73,
    issuesFound: 378,
    lastRun: new Date(Date.now() - 1000 * 30).toISOString(),
    metrics: {
      critical: 0,
      high: 8,
      medium: 87,
      low: 283
    },
    trend: 'up',
    confidence: 79,
    filesScanned: 1234,
    duration: '2.8s'
  },
  {
    id: 'logging-standards',
    name: 'Logging Standards',
    description: 'Logging best practices',
    category: 'quality',
    status: 'active',
    score: 87,
    issuesFound: 145,
    lastRun: new Date(Date.now() - 1000 * 60 * 7).toISOString(),
    metrics: {
      critical: 1,
      high: 6,
      medium: 29,
      low: 109
    },
    trend: 'stable',
    confidence: 90,
    filesScanned: 456,
    duration: '1.6s'
  },

  // Performance (4 analyzers)
  {
    id: 'performance-analyzer',
    name: 'Performance Analyzer',
    description: 'Bottlenecks & inefficiencies',
    category: 'performance',
    status: 'active',
    score: 84,
    issuesFound: 189,
    lastRun: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
    metrics: {
      critical: 3,
      high: 11,
      medium: 42,
      low: 133
    },
    trend: 'up',
    confidence: 86,
    filesScanned: 789,
    duration: '3.7s'
  },
  {
    id: 'bundle-size-analyzer',
    name: 'Bundle Size Analyzer',
    description: 'JavaScript optimization',
    category: 'performance',
    status: 'processing',
    score: 79,
    issuesFound: 267,
    lastRun: new Date(Date.now() - 1000 * 45).toISOString(),
    metrics: {
      critical: 4,
      high: 15,
      medium: 58,
      low: 190
    },
    trend: 'down',
    confidence: 82,
    filesScanned: 345,
    duration: '2.4s'
  },
  {
    id: 'database-query-optimizer',
    name: 'Database Query Optimizer',
    description: 'N+1 queries, SQL issues',
    category: 'performance',
    status: 'active',
    score: 86,
    issuesFound: 67,
    lastRun: new Date(Date.now() - 1000 * 60 * 41).toISOString(),
    metrics: {
      critical: 2,
      high: 8,
      medium: 19,
      low: 38
    },
    trend: 'up',
    confidence: 91,
    filesScanned: 123,
    duration: '1.9s'
  },
  {
    id: 'css-optimization',
    name: 'CSS Optimization',
    description: 'Unused CSS detection',
    category: 'performance',
    status: 'active',
    score: 90,
    issuesFound: 89,
    lastRun: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
    metrics: {
      critical: 0,
      high: 3,
      medium: 21,
      low: 65
    },
    trend: 'stable',
    confidence: 88,
    filesScanned: 234,
    duration: '1.1s'
  },

  // Architecture (2 analyzers)
  {
    id: 'api-design-analyzer',
    name: 'API Design Analyzer',
    description: 'RESTful best practices',
    category: 'architecture',
    status: 'idle',
    score: 88,
    issuesFound: 45,
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    metrics: {
      critical: 1,
      high: 4,
      medium: 12,
      low: 28
    },
    trend: 'up',
    confidence: 89,
    filesScanned: 67,
    duration: '0.8s'
  },
  {
    id: 'async-pattern-analyzer',
    name: 'Async Pattern Analyzer',
    description: 'Async/await patterns',
    category: 'architecture',
    status: 'idle',
    score: 92,
    issuesFound: 34,
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 1.5).toISOString(),
    metrics: {
      critical: 0,
      high: 2,
      medium: 8,
      low: 24
    },
    trend: 'stable',
    confidence: 94,
    filesScanned: 156,
    duration: '1.3s'
  },

  // Testing (1 analyzer)
  {
    id: 'test-coverage-analyzer',
    name: 'Test Coverage Analyzer',
    description: 'Test completeness analysis',
    category: 'testing',
    status: 'processing',
    score: 75,
    issuesFound: 456,
    lastRun: new Date(Date.now() - 1000 * 20).toISOString(),
    metrics: {
      critical: 6,
      high: 28,
      medium: 98,
      low: 324
    },
    trend: 'up',
    confidence: 77,
    filesScanned: 892,
    duration: '4.8s'
  },

  // Web Standards (4 analyzers)
  {
    id: 'react-best-practices',
    name: 'React Best Practices',
    description: 'React pattern compliance',
    category: 'standards',
    status: 'active',
    score: 89,
    issuesFound: 178,
    lastRun: new Date(Date.now() - 1000 * 60 * 9).toISOString(),
    metrics: {
      critical: 1,
      high: 7,
      medium: 38,
      low: 132
    },
    trend: 'up',
    confidence: 91,
    filesScanned: 567,
    duration: '2.2s'
  },
  {
    id: 'accessibility-analyzer',
    name: 'Accessibility Analyzer',
    description: 'WCAG compliance checker',
    category: 'standards',
    status: 'active',
    score: 81,
    issuesFound: 234,
    lastRun: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
    metrics: {
      critical: 3,
      high: 14,
      medium: 52,
      low: 165
    },
    trend: 'stable',
    confidence: 84,
    filesScanned: 345,
    duration: '3.1s'
  },
  {
    id: 'seo-analyzer',
    name: 'SEO Analyzer',
    description: 'Meta tags & structured data',
    category: 'standards',
    status: 'idle',
    score: 93,
    issuesFound: 23,
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    metrics: {
      critical: 0,
      high: 1,
      medium: 5,
      low: 17
    },
    trend: 'up',
    confidence: 96,
    filesScanned: 89,
    duration: '0.6s'
  },
  {
    id: 'i18n-analyzer',
    name: 'i18n Analyzer',
    description: 'Internationalization issues',
    category: 'standards',
    status: 'idle',
    score: 87,
    issuesFound: 67,
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    metrics: {
      critical: 0,
      high: 3,
      medium: 15,
      low: 49
    },
    trend: 'stable',
    confidence: 88,
    filesScanned: 234,
    duration: '1.7s'
  }
];

export const mockAnalyzerStats: AnalyzerStats = {
  totalAnalyzers: mockAnalyzers.length,
  activeAnalyzers: mockAnalyzers.filter(a => a.status === 'active').length,
  processingAnalyzers: mockAnalyzers.filter(a => a.status === 'processing').length,
  idleAnalyzers: mockAnalyzers.filter(a => a.status === 'idle').length,
  errorAnalyzers: mockAnalyzers.filter(a => a.status === 'error').length,
  totalIssues: mockAnalyzers.reduce((sum, a) => sum + a.issuesFound, 0),
  criticalIssues: mockAnalyzers.reduce((sum, a) => sum + a.metrics.critical, 0),
  averageQuality: Math.round(mockAnalyzers.reduce((sum, a) => sum + a.score, 0) / mockAnalyzers.length)
};

export const mockIssues: Issue[] = [
  {
    id: 'issue-001',
    severity: 'critical',
    title: 'SQL Injection Vulnerability',
    description: 'User input is directly concatenated into SQL query without sanitization',
    file: 'src/api/users.ts',
    line: 42,
    column: 15,
    suggestion: 'Use parameterized queries or prepared statements',
    category: 'security',
    fixable: true,
    aiModel: 'GPT-4'
  },
  {
    id: 'issue-002',
    severity: 'high',
    title: 'Hardcoded API Key',
    description: 'API key is hardcoded in source code',
    file: 'src/config/api.ts',
    line: 8,
    column: 25,
    suggestion: 'Move API key to environment variables',
    category: 'security',
    fixable: true,
    aiModel: 'Claude'
  },
  {
    id: 'issue-003',
    severity: 'medium',
    title: 'Unused Import',
    description: 'React import is unused in this file',
    file: 'src/components/Button.tsx',
    line: 1,
    column: 1,
    suggestion: 'Remove unused import to reduce bundle size',
    category: 'quality',
    fixable: true,
    aiModel: 'GPT-4'
  },
  {
    id: 'issue-004',
    severity: 'low',
    title: 'Missing PropTypes',
    description: 'Component props are not validated',
    file: 'src/components/Card.tsx',
    line: 12,
    suggestion: 'Add TypeScript interfaces or PropTypes validation',
    category: 'quality',
    fixable: false,
    aiModel: 'Gemini'
  }
];