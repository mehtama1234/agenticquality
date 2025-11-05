import { PatternType, PatternStats, PatternCategory } from '../types/pattern.types';

export const mockPatterns: PatternType[] = [
  // Best Practices
  {
    id: 'pattern-001',
    name: 'Error Boundary Implementation',
    description: 'Proper React error boundary usage for component isolation',
    category: 'best-practice',
    severity: 'high',
    frequency: 847,
    impact: 'high',
    examples: [
      'class ErrorBoundary extends React.Component',
      'componentDidCatch implementation',
      'Fallback UI rendering'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Implement error boundaries in all major component trees',
    trend: 'increasing',
    confidence: 94,
    detectionRate: 89,
    falsePositiveRate: 3
  },
  {
    id: 'pattern-002',
    name: 'Async/Await Pattern',
    description: 'Modern async handling with proper error management',
    category: 'best-practice',
    severity: 'high',
    frequency: 1234,
    impact: 'high',
    examples: [
      'try { const result = await fetch() } catch (error) {}',
      'Promise.all() for parallel operations',
      'Proper error handling in async functions'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Always use try-catch blocks with async/await',
    trend: 'stable',
    confidence: 96,
    detectionRate: 92,
    falsePositiveRate: 2
  },
  {
    id: 'pattern-003',
    name: 'Custom Hook Composition',
    description: 'Reusable logic extraction using React hooks',
    category: 'best-practice',
    severity: 'medium',
    frequency: 567,
    impact: 'medium',
    examples: [
      'useLocalStorage custom hook',
      'useApi data fetching hook',
      'useDebounce performance hook'
    ],
    affectedModels: ['GPT-4', 'Claude'],
    recommendation: 'Extract reusable logic into custom hooks',
    trend: 'increasing',
    confidence: 88,
    detectionRate: 85,
    falsePositiveRate: 5
  },
  {
    id: 'pattern-004',
    name: 'Type Guard Functions',
    description: 'TypeScript type narrowing for safer code',
    category: 'best-practice',
    severity: 'medium',
    frequency: 389,
    impact: 'medium',
    examples: [
      'function isString(value: unknown): value is string',
      'Array.isArray() type checking',
      'instanceof type guards'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Use type guards for runtime type safety',
    trend: 'increasing',
    confidence: 91,
    detectionRate: 87,
    falsePositiveRate: 4
  },

  // Anti-Patterns
  {
    id: 'pattern-005',
    name: 'Direct DOM Manipulation',
    description: 'Bypassing React for DOM updates causing state issues',
    category: 'anti-pattern',
    severity: 'high',
    frequency: 234,
    impact: 'high',
    examples: [
      'document.getElementById().innerHTML = ""',
      'jQuery DOM manipulation in React',
      'Direct element.style modifications'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Use React state and refs instead of direct DOM manipulation',
    trend: 'decreasing',
    confidence: 95,
    detectionRate: 93,
    falsePositiveRate: 2
  },
  {
    id: 'pattern-006',
    name: 'Inline Object Creation',
    description: 'Creating objects in render causing unnecessary re-renders',
    category: 'anti-pattern',
    severity: 'medium',
    frequency: 456,
    impact: 'medium',
    examples: [
      'style={{marginTop: 10}} in JSX',
      'onClick={() => {}} anonymous functions',
      'Array.map(() => ({key: value}))'
    ],
    affectedModels: ['GPT-4', 'Claude'],
    recommendation: 'Move object creation outside render or use useMemo',
    trend: 'decreasing',
    confidence: 87,
    detectionRate: 81,
    falsePositiveRate: 8
  },
  {
    id: 'pattern-007',
    name: 'Nested Ternary Operators',
    description: 'Complex conditional rendering reducing readability',
    category: 'anti-pattern',
    severity: 'low',
    frequency: 178,
    impact: 'low',
    examples: [
      'condition ? (nested ? a : b) : (other ? c : d)',
      'Multiple nested conditional renders',
      'Complex inline logic expressions'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Extract complex conditions into separate functions or components',
    trend: 'stable',
    confidence: 82,
    detectionRate: 76,
    falsePositiveRate: 12
  },

  // Emergings Patterns
  {
    id: 'pattern-008',
    name: 'Server Components Usage',
    description: 'Next.js 13+ server components for better performance',
    category: 'emerging',
    severity: 'high',
    frequency: 123,
    impact: 'high',
    examples: [
      'async function ServerComponent()',
      'Server-side data fetching',
      'Zero client-side JavaScript'
    ],
    affectedModels: ['GPT-4', 'Claude'],
    recommendation: 'Use server components for data-heavy pages',
    trend: 'increasing',
    confidence: 78,
    detectionRate: 71,
    falsePositiveRate: 15
  },
  {
    id: 'pattern-009',
    name: 'Suspense Boundaries',
    description: 'React 18 concurrent features for loading states',
    category: 'emerging',
    severity: 'medium',
    frequency: 89,
    impact: 'medium',
    examples: [
      '<Suspense fallback={<Loading />}>',
      'lazy(() => import()) dynamic imports',
      'Concurrent rendering optimizations'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Implement Suspense for better loading experiences',
    trend: 'increasing',
    confidence: 85,
    detectionRate: 79,
    falsePositiveRate: 9
  },
  {
    id: 'pattern-010',
    name: 'Micro-Frontends',
    description: 'Module federation for large-scale applications',
    category: 'emerging',
    severity: 'high',
    frequency: 45,
    impact: 'high',
    examples: [
      'Webpack Module Federation',
      'Independent deployment units',
      'Cross-team development isolation'
    ],
    affectedModels: ['GPT-4'],
    recommendation: 'Consider micro-frontends for large teams and complex applications',
    trend: 'increasing',
    confidence: 72,
    detectionRate: 65,
    falsePositiveRate: 18
  },

  // Deprecated Patterns
  {
    id: 'pattern-011',
    name: 'Class Components',
    description: 'Legacy React class components being replaced by hooks',
    category: 'deprecated',
    severity: 'medium',
    frequency: 567,
    impact: 'medium',
    examples: [
      'class Component extends React.Component',
      'componentDidMount lifecycle',
      'this.setState() usage'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Migrate to functional components with hooks',
    trend: 'decreasing',
    confidence: 97,
    detectionRate: 94,
    falsePositiveRate: 1
  },
  {
    id: 'pattern-012',
    name: 'PropTypes Usage',
    description: 'Runtime type checking replaced by TypeScript',
    category: 'deprecated',
    severity: 'low',
    frequency: 234,
    impact: 'low',
    examples: [
      'Component.propTypes = { ... }',
      'PropTypes.string.isRequired',
      'Runtime prop validation'
    ],
    affectedModels: ['GPT-4', 'Claude'],
    recommendation: 'Replace PropTypes with TypeScript interfaces',
    trend: 'decreasing',
    confidence: 93,
    detectionRate: 89,
    falsePositiveRate: 3
  },

  // Security Patterns
  {
    id: 'pattern-013',
    name: 'Input Sanitization',
    description: 'Proper user input cleaning and validation',
    category: 'security',
    severity: 'critical',
    frequency: 678,
    impact: 'high',
    examples: [
      'DOMPurify.sanitize(userInput)',
      'Input validation schemas',
      'XSS prevention techniques'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Always sanitize user input before rendering',
    trend: 'increasing',
    confidence: 96,
    detectionRate: 91,
    falsePositiveRate: 2
  },
  {
    id: 'pattern-014',
    name: 'Environment Variables',
    description: 'Secure configuration management',
    category: 'security',
    severity: 'high',
    frequency: 445,
    impact: 'high',
    examples: [
      'process.env.API_KEY usage',
      '.env file configuration',
      'Runtime config validation'
    ],
    affectedModels: ['GPT-4', 'Claude'],
    recommendation: 'Store sensitive data in environment variables',
    trend: 'stable',
    confidence: 94,
    detectionRate: 88,
    falsePositiveRate: 4
  },

  // Performance Patterns
  {
    id: 'pattern-015',
    name: 'Code Splitting',
    description: 'Dynamic imports for better load performance',
    category: 'performance',
    severity: 'high',
    frequency: 323,
    impact: 'high',
    examples: [
      'React.lazy(() => import())',
      'Dynamic route imports',
      'Component-level splitting'
    ],
    affectedModels: ['GPT-4', 'Claude', 'Gemini'],
    recommendation: 'Implement code splitting for large applications',
    trend: 'increasing',
    confidence: 89,
    detectionRate: 84,
    falsePositiveRate: 6
  },
  {
    id: 'pattern-016',
    name: 'Memoization Usage',
    description: 'React.memo and useMemo for performance optimization',
    category: 'performance',
    severity: 'medium',
    frequency: 512,
    impact: 'medium',
    examples: [
      'React.memo(Component)',
      'useMemo(() => expensiveComputation, [deps])',
      'useCallback for stable references'
    ],
    affectedModels: ['GPT-4', 'Claude'],
    recommendation: 'Use memoization for expensive computations and renders',
    trend: 'stable',
    confidence: 86,
    detectionRate: 82,
    falsePositiveRate: 7
  }
];

export const mockPatternStats: PatternStats = {
  totalPatterns: mockPatterns.length,
  bestPractices: mockPatterns.filter(p => p.category === 'best-practice').length,
  antiPatterns: mockPatterns.filter(p => p.category === 'anti-pattern').length,
  emergingPatterns: mockPatterns.filter(p => p.category === 'emerging').length,
  deprecatedPatterns: mockPatterns.filter(p => p.category === 'deprecated').length,
  highImpactPatterns: mockPatterns.filter(p => p.impact === 'high').length,
  avgConfidence: Math.round(mockPatterns.reduce((sum, p) => sum + p.confidence, 0) / mockPatterns.length)
};

export const mockPatternCategories: PatternCategory[] = [
  {
    id: 'best-practices',
    name: 'Best Practices',
    description: 'Recommended coding patterns and practices',
    patterns: mockPatterns.filter(p => p.category === 'best-practice'),
    color: '#22C55E',
    icon: 'CheckCircle'
  },
  {
    id: 'anti-patterns',
    name: 'Anti-Patterns',
    description: 'Patterns to avoid in your codebase',
    patterns: mockPatterns.filter(p => p.category === 'anti-pattern'),
    color: '#DC2626',
    icon: 'XCircle'
  },
  {
    id: 'emerging',
    name: 'Emerging Patterns',
    description: 'New and trending development patterns',
    patterns: mockPatterns.filter(p => p.category === 'emerging'),
    color: '#0066CC',
    icon: 'Star'
  },
  {
    id: 'security',
    name: 'Security Patterns',
    description: 'Security-focused coding patterns',
    patterns: mockPatterns.filter(p => p.category === 'security'),
    color: '#F59E0B',
    icon: 'Shield'
  },
  {
    id: 'performance',
    name: 'Performance Patterns',
    description: 'Performance optimization patterns',
    patterns: mockPatterns.filter(p => p.category === 'performance'),
    color: '#8B5CF6',
    icon: 'Zap'
  },
  {
    id: 'deprecated',
    name: 'Deprecated Patterns',
    description: 'Legacy patterns being phased out',
    patterns: mockPatterns.filter(p => p.category === 'deprecated'),
    color: '#71717A',
    icon: 'Archive'
  }
];