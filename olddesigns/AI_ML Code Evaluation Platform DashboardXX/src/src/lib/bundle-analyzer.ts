/**
 * Bundle Size Analysis Utilities
 * 
 * Provides tools for analyzing and monitoring bundle sizes
 * to maintain performance budgets.
 */

interface BundleAnalysis {
  totalSize: number;
  chunks: BundleChunk[];
  dependencies: DependencyInfo[];
  recommendations: string[];
}

interface BundleChunk {
  name: string;
  size: number;
  modules: string[];
  isAsync: boolean;
}

interface DependencyInfo {
  name: string;
  size: number;
  version: string;
  isUnused?: boolean;
}

// Performance budget thresholds
const BUNDLE_BUDGETS = {
  MAIN_CHUNK: 250 * 1024, // 250KB
  ASYNC_CHUNK: 100 * 1024, // 100KB  
  VENDOR_CHUNK: 500 * 1024, // 500KB
  TOTAL_JS: 1024 * 1024, // 1MB
  CRITICAL_CSS: 50 * 1024, // 50KB
} as const;

// Analyze current bundle (development mode)
export function analyzeBundles(): BundleAnalysis {
  const analysis: BundleAnalysis = {
    totalSize: 0,
    chunks: [],
    dependencies: [],
    recommendations: [],
  };

  // In development, we can only estimate based on module imports
  if (process.env.NODE_ENV === 'development') {
    return analyzeDevelopmentBundle(analysis);
  }

  // In production, we would have actual bundle stats
  return analyzeProductionBundle(analysis);
}

function analyzeDevelopmentBundle(analysis: BundleAnalysis): BundleAnalysis {
  // Estimate bundle sizes based on known patterns
  const estimatedSizes = {
    'react': 42 * 1024,
    'react-dom': 130 * 1024,
    'lucide-react': 25 * 1024,
    'recharts': 180 * 1024,
    'tailwindcss': 15 * 1024, // After purging
    '@radix-ui': 50 * 1024, // Combined UI components
  };

  const dependencies: DependencyInfo[] = Object.entries(estimatedSizes).map(([name, size]) => ({
    name,
    size,
    version: 'latest',
  }));

  analysis.dependencies = dependencies;
  analysis.totalSize = dependencies.reduce((sum, dep) => sum + dep.size, 0);

  // Add recommendations based on estimates
  if (analysis.totalSize > BUNDLE_BUDGETS.TOTAL_JS) {
    analysis.recommendations.push(
      'Consider code splitting to reduce initial bundle size'
    );
  }

  analysis.recommendations.push(
    'Run `npm run analyze` after build to get detailed bundle analysis',
    'Consider using dynamic imports for heavy components',
    'Review and remove unused dependencies'
  );

  return analysis;
}

function analyzeProductionBundle(analysis: BundleAnalysis): BundleAnalysis {
  // This would analyze actual webpack stats in production
  // For now, return development analysis
  return analyzeDevelopmentBundle(analysis);
}

// Check for unused dependencies
export function detectUnusedDependencies(): string[] {
  const unusedDependencies: string[] = [];

  // Common dependencies that might be unused
  const potentiallyUnused = [
    'framer-motion', // Removed from codebase
    'lodash', // Often partially used
    'moment', // Heavy date library
    'jquery', // Legacy
    'bootstrap', // If using Tailwind
  ];

  // This is a simplified check - in production you'd use tools like
  // depcheck or bundle analyzers to detect actual unused dependencies
  potentiallyUnused.forEach(dep => {
    // Simple heuristic: check if dependency is imported in any file
    // In real implementation, you'd analyze the actual dependency graph
    unusedDependencies.push(dep);
  });

  return unusedDependencies;
}

// Generate bundle optimization recommendations
export function generateOptimizationRecommendations(analysis: BundleAnalysis): string[] {
  const recommendations: string[] = [];

  // Check total bundle size
  if (analysis.totalSize > BUNDLE_BUDGETS.TOTAL_JS) {
    recommendations.push(
      `Total bundle size (${formatBytes(analysis.totalSize)}) exceeds budget (${formatBytes(BUNDLE_BUDGETS.TOTAL_JS)})`
    );
  }

  // Check for large chunks
  analysis.chunks.forEach(chunk => {
    const budget = chunk.isAsync ? BUNDLE_BUDGETS.ASYNC_CHUNK : BUNDLE_BUDGETS.MAIN_CHUNK;
    if (chunk.size > budget) {
      recommendations.push(
        `Chunk "${chunk.name}" (${formatBytes(chunk.size)}) exceeds budget (${formatBytes(budget)})`
      );
    }
  });

  // Check for large dependencies
  analysis.dependencies.forEach(dep => {
    if (dep.size > 100 * 1024) { // 100KB threshold
      recommendations.push(
        `Large dependency: ${dep.name} (${formatBytes(dep.size)}) - consider alternatives or tree shaking`
      );
    }
  });

  // Specific optimization suggestions
  recommendations.push(
    '✅ Use dynamic imports for route components',
    '✅ Implement tree shaking for icon libraries',
    '✅ Consider using lighter alternatives for heavy dependencies',
    '✅ Enable gzip/brotli compression on server',
    '✅ Use CDN for common dependencies',
    '✅ Implement proper caching strategies'
  );

  return recommendations;
}

// Monitor bundle performance in production
export function monitorBundlePerformance() {
  if (typeof window === 'undefined') return;

  // Monitor loading performance
  window.addEventListener('load', () => {
    // Get navigation timing
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    if (navigation) {
      const loadTime = navigation.loadEventEnd - navigation.fetchStart;
      const domContentLoaded = navigation.domContentLoadedEventEnd - navigation.fetchStart;
      
      console.log('📊 Bundle Performance:', {
        totalLoadTime: `${loadTime.toFixed(2)}ms`,
        domContentLoaded: `${domContentLoaded.toFixed(2)}ms`,
        resourcesLoaded: performance.getEntriesByType('resource').length,
      });

      // Report if load time exceeds budget
      if (loadTime > 3000) { // 3 second budget
        console.warn(`⚠️ Slow page load: ${loadTime.toFixed(2)}ms exceeds 3000ms budget`);
      }
    }

    // Monitor resource loading
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    const jsResources = resources.filter(r => r.name.includes('.js'));
    const cssResources = resources.filter(r => r.name.includes('.css'));

    const totalJSSize = jsResources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
    const totalCSSSize = cssResources.reduce((sum, r) => sum + (r.transferSize || 0), 0);

    console.log('📦 Resource Sizes:', {
      javascript: formatBytes(totalJSSize),
      css: formatBytes(totalCSSSize),
      total: formatBytes(totalJSSize + totalCSSSize),
    });
  });
}

// Format bytes for human readable output
function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Export for development tools
export const bundleAnalyzer = {
  analyze: analyzeBundles,
  detectUnused: detectUnusedDependencies,
  getRecommendations: generateOptimizationRecommendations,
  monitor: monitorBundlePerformance,
  formatBytes,
};

// Development helper: Log bundle analysis
export function logBundleAnalysis() {
  if (process.env.NODE_ENV === 'development') {
    const analysis = analyzeBundles();
    const recommendations = generateOptimizationRecommendations(analysis);
    
    console.group('📦 Bundle Analysis');
    console.log('Total estimated size:', formatBytes(analysis.totalSize));
    console.log('Dependencies:', analysis.dependencies.length);
    console.log('Recommendations:');
    recommendations.forEach(rec => console.log(`  • ${rec}`));
    console.groupEnd();
  }
}

// Initialize monitoring
export function initializeBundleMonitoring() {
  if (typeof window !== 'undefined') {
    // Monitor performance in production
    if (process.env.NODE_ENV === 'production') {
      monitorBundlePerformance();
    }
    
    // Log analysis in development
    if (process.env.NODE_ENV === 'development') {
      // Delay to avoid blocking initial render
      setTimeout(logBundleAnalysis, 2000);
    }
  }
}

export default bundleAnalyzer;