/**
 * Route-based Code Splitting Configuration
 * 
 * Implements intelligent code splitting with preloading strategies
 * to optimize performance while maintaining clean design.
 */

import { lazy } from 'react';
import { preloadRoute } from './performance';

// Route configuration with performance priorities
export interface RouteConfig {
  path: string;
  component: () => Promise<{ default: React.ComponentType<any> }>;
  preload?: boolean;
  priority: 'critical' | 'high' | 'normal' | 'low';
  dependencies?: string[];
  estimatedSize?: number; // in KB
}

// Lazy-loaded components with optimized chunking
export const routes: Record<string, RouteConfig> = {
  // Critical routes - loaded immediately  
  overview: {
    path: '/',
    component: () => import('../../components/dashboard/Dashboard'),
    priority: 'critical',
    preload: true,
    estimatedSize: 45,
  },

  // High priority - preloaded on user interaction
  'task-selector': {
    path: '/tasks',
    component: () => import('../../components/analysis/TaskSelector'),
    priority: 'high',
    preload: true,
    estimatedSize: 35,
  },

  'model-selection-page': {
    path: '/models',
    component: () => import('../../components/models/ModelSelectionPage'),
    priority: 'high',
    preload: true,
    estimatedSize: 40,
  },

  // Normal priority - loaded on demand
  'cost-analysis': {
    path: '/costs',
    component: () => import('../../components/analysis/CostAnalysisPage'),
    priority: 'normal',
    estimatedSize: 30,
  },

  'error-analysis': {
    path: '/errors',
    component: () => import('../../components/analysis/ErrorAnalysisPage'),
    priority: 'normal',
    estimatedSize: 25,
  },

  'performance-monitor': {
    path: '/performance',
    component: () => import('../../components/monitoring/PerformanceMonitorPage'),
    priority: 'normal',
    estimatedSize: 35,
  },

  // Feature routes - lazy loaded
  'model-selection-hub': {
    path: '/models/hub',
    component: () => import('../../components/models/ModelSelectionHub'),
    priority: 'normal',
    estimatedSize: 30,
  },

  'cost-optimization': {
    path: '/optimization',
    component: () => import('../../components/dashboard/CostOptimizationHub'),
    priority: 'normal',
    estimatedSize: 28,
  },

  '6d-analysis': {
    path: '/analysis/6d',
    component: () => import('../../components/analysis/SixDDeepDive'),
    priority: 'normal',
    estimatedSize: 45,
  },

  'pattern-intelligence': {
    path: '/patterns',
    component: () => import('../../components/patterns/PatternExplorer'),
    priority: 'normal',
    estimatedSize: 38,
  },

  'model-intelligence': {
    path: '/models/compare',
    component: () => import('../../components/models/ModelManagement'),
    priority: 'normal',
    estimatedSize: 42,
  },

  // Advanced features - low priority
  'question-explorer': {
    path: '/questions',
    component: () => import('../../components/questions/RealWorldQuestionExplorer'),
    priority: 'low',
    estimatedSize: 50,
  },

  'pipeline-showcase': {
    path: '/pipeline',
    component: () => import('../../components/pipeline/IntelligentPipelineShowcase'),
    priority: 'low',
    estimatedSize: 55,
  },

  'deep-code-showcase': {
    path: '/code-analysis',
    component: () => import('../../components/analysis/DeepCodeShowcase'),
    priority: 'low',
    estimatedSize: 48,
  },

  'failure-analysis': {
    path: '/failures',
    component: () => import('../../components/analysis/FailureAnalysisSystem'),
    priority: 'low',
    estimatedSize: 52,
  },

  'model-gps': {
    path: '/navigation',
    component: () => import('../../components/navigation/ModelGPSNavigation'),
    priority: 'low',
    estimatedSize: 35,
  },

  'performance-observatory': {
    path: '/observatory',
    component: () => import('../../components/monitoring/PerformanceObservatory'),
    priority: 'low',
    estimatedSize: 45,
  },

  'reality-check': {
    path: '/reality',
    component: () => import('../../components/reality/RealityCheckDetails'),
    priority: 'low',
    estimatedSize: 30,
  },

  'advanced-viz': {
    path: '/visualizations',
    component: () => import('../../components/visualizations/AdvancedVisualizations'),
    priority: 'low',
    estimatedSize: 60,
  },

  // Settings and help - normal priority
  'settings-page': {
    path: '/settings',
    component: () => import('../../components/settings/SettingsPage'),
    priority: 'normal',
    estimatedSize: 25,
  },

  settings: {
    path: '/settings/advanced',
    component: () => import('../../components/settings/Settings'),
    priority: 'normal',
    estimatedSize: 20,
  },

  help: {
    path: '/help',
    component: () => import('../../components/help/HelpDocumentationPage'),
    priority: 'normal',
    estimatedSize: 35,
  },

  'notification-demo': {
    path: '/notifications',
    component: () => import('../../components/notifications/NotificationDemo'),
    priority: 'low',
    estimatedSize: 20,
  },

  // Design system documentation - low priority (internal use)
  'style-guide': {
    path: '/style-guide',
    component: () => import('../pages/StyleGuide'),
    priority: 'low',
    estimatedSize: 35,
  },
};

// Preloading strategies
export class RoutePreloader {
  private preloadedRoutes = new Set<string>();
  private preloadPromises = new Map<string, Promise<any>>();

  // Preload critical routes immediately
  preloadCriticalRoutes() {
    Object.entries(routes)
      .filter(([_, config]) => config.priority === 'critical' || config.preload)
      .forEach(([routeKey, config]) => {
        this.preloadRoute(routeKey);
      });
  }

  // Preload high priority routes on user interaction
  preloadHighPriorityRoutes() {
    Object.entries(routes)
      .filter(([_, config]) => config.priority === 'high')
      .forEach(([routeKey, config]) => {
        this.preloadRoute(routeKey);
      });
  }

  // Preload route on hover or focus
  preloadOnInteraction(routeKey: string) {
    if (this.preloadedRoutes.has(routeKey)) return;
    
    // Use requestIdleCallback for non-blocking preload
    const scheduler = window.requestIdleCallback || 
      ((cb: IdleRequestCallback) => setTimeout(cb, 1));
    
    scheduler(() => {
      this.preloadRoute(routeKey);
    });
  }

  // Preload based on network quality
  preloadAdaptive() {
    // Check network quality
    const connection = (navigator as any).connection;
    const effectiveType = connection?.effectiveType || '4g';
    
    if (effectiveType === '4g') {
      // Fast network: preload high priority routes
      this.preloadHighPriorityRoutes();
    } else if (effectiveType === '3g') {
      // Medium network: preload only critical
      this.preloadCriticalRoutes();
    }
    // Slow network: don't preload anything
  }

  private preloadRoute(routeKey: string) {
    if (this.preloadedRoutes.has(routeKey)) return;
    
    const route = routes[routeKey];
    if (!route) return;

    this.preloadedRoutes.add(routeKey);
    
    const preloadPromise = route.component().catch(err => {
      console.warn(`Failed to preload route ${routeKey}:`, err);
      this.preloadedRoutes.delete(routeKey);
    });
    
    this.preloadPromises.set(routeKey, preloadPromise);
  }

  // Get preload status
  isPreloaded(routeKey: string): boolean {
    return this.preloadedRoutes.has(routeKey);
  }

  // Wait for route to be loaded
  async waitForRoute(routeKey: string): Promise<void> {
    const promise = this.preloadPromises.get(routeKey);
    if (promise) {
      await promise;
    }
  }

  // Clear preloaded routes (for memory management)
  clearPreloadedRoutes() {
    this.preloadedRoutes.clear();
    this.preloadPromises.clear();
  }
}

// Global route preloader instance
export const routePreloader = new RoutePreloader();

// Bundle size monitoring
export function trackBundleSize(routeKey: string, actualSize?: number) {
  const route = routes[routeKey];
  if (!route) return;

  const estimatedSize = route.estimatedSize || 50;
  
  if (actualSize && actualSize > estimatedSize * 1.5) {
    console.warn(
      `⚠️ Route ${routeKey} bundle size (${actualSize}KB) exceeds estimate (${estimatedSize}KB)`
    );
  }
}

// Route-specific performance budgets
export const routePerformanceBudgets = {
  'overview': { maxLoadTime: 1000, maxBundleSize: 50 },
  'task-selector': { maxLoadTime: 1500, maxBundleSize: 40 },
  'model-selection-page': { maxLoadTime: 1500, maxBundleSize: 45 },
  'cost-analysis': { maxLoadTime: 2000, maxBundleSize: 35 },
  'error-analysis': { maxLoadTime: 2000, maxBundleSize: 30 },
  'performance-monitor': { maxLoadTime: 2000, maxBundleSize: 40 },
  // Add more as needed
} as const;

// Initialize preloading on app start
export function initializeRoutePreloading() {
  // Preload critical routes immediately
  routePreloader.preloadCriticalRoutes();
  
  // Set up adaptive preloading based on network
  if (typeof window !== 'undefined') {
    // Wait for initial page load, then start adaptive preloading
    window.addEventListener('load', () => {
      setTimeout(() => {
        routePreloader.preloadAdaptive();
      }, 1000);
    });
    
    // Preload on user interaction (mouse movement indicates engagement)
    let preloadTriggered = false;
    const triggerPreload = () => {
      if (!preloadTriggered) {
        preloadTriggered = true;
        routePreloader.preloadHighPriorityRoutes();
        document.removeEventListener('mousemove', triggerPreload);
        document.removeEventListener('touchstart', triggerPreload);
      }
    };
    
    document.addEventListener('mousemove', triggerPreload, { once: true });
    document.addEventListener('touchstart', triggerPreload, { once: true });
  }
}

export default routes;