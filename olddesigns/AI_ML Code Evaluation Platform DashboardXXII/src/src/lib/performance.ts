/**
 * Performance Optimization Utilities
 * 
 * Provides tools for monitoring, optimizing, and analyzing application performance
 * while maintaining the clean design experience.
 */

// Performance monitoring and metrics
export interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  interactionTime: number;
  bundleSize?: number;
  memoryUsage?: number;
}

// Route-based code splitting configuration
export interface RouteConfig {
  path: string;
  component: () => Promise<{ default: React.ComponentType<any> }>;
  preload?: boolean;
  priority?: 'high' | 'normal' | 'low';
  dependencies?: string[];
}

// Performance budget thresholds - Updated for stricter requirements
export const PERFORMANCE_BUDGET = {
  MAX_LOAD_TIME: 3000, // 3 seconds as per requirement
  MAX_BUNDLE_SIZE: 250 * 1024, // 250KB per chunk
  MAX_IMAGE_SIZE: 100 * 1024, // 100KB per image
  MAX_RENDER_TIME: 16, // 60fps = 16ms per frame
  MAX_INTERACTION_DELAY: 100, // 100ms for interactions
  MAX_MEMORY_USAGE: 100 * 1024 * 1024, // 100MB memory limit
  SEARCH_DEBOUNCE_DELAY: 300, // 300ms for search responsiveness
  SCROLL_THROTTLE_DELAY: 16, // 16ms for smooth scrolling (60fps)
} as const;

// Enhanced API Response Cache
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
  hits: number;
}

class APIResponseCache {
  private cache = new Map<string, CacheEntry<any>>();
  private maxSize = 100; // Maximum cache entries
  private defaultTTL = 5 * 60 * 1000; // 5 minutes

  set<T>(key: string, data: T, ttl: number = this.defaultTTL): void {
    // Remove oldest entries if cache is full
    if (this.cache.size >= this.maxSize) {
      const oldestKey = Array.from(this.cache.keys())[0];
      this.cache.delete(oldestKey);
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
      hits: 0
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    // Increment hit count and update access time
    entry.hits++;
    entry.timestamp = Date.now();
    return entry.data;
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);
    if (!entry) return false;

    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  clear(): void {
    this.cache.clear();
  }

  getStats() {
    const entries = Array.from(this.cache.entries());
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      totalHits: entries.reduce((sum, [, entry]) => sum + entry.hits, 0),
      hitRate: entries.length > 0 ? 
        entries.reduce((sum, [, entry]) => sum + entry.hits, 0) / entries.length : 0
    };
  }
}

// Global API cache instance
export const apiCache = new APIResponseCache();

import React from 'react';

// Performance monitoring hook
export function usePerformanceMonitor(componentName: string) {
  React.useEffect(() => {
    const startTime = performance.now();
    
    // Monitor component mount time
    const mountTime = performance.now() - startTime;
    
    // Report if mount time exceeds budget
    if (mountTime > PERFORMANCE_BUDGET.MAX_RENDER_TIME) {
      console.warn(`⚠️ ${componentName} slow mount: ${mountTime.toFixed(2)}ms`);
    }
    
    // Monitor memory usage
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      if (memory.usedJSHeapSize > PERFORMANCE_BUDGET.MAX_MEMORY_USAGE) { // 100MB threshold
        console.warn(`⚠️ High memory usage: ${(memory.usedJSHeapSize / 1024 / 1024).toFixed(2)}MB`);
      }
    }
    
    return () => {
      const unmountTime = performance.now() - startTime;
      
      // Track component lifecycle performance
      if (process.env.NODE_ENV === 'development') {
        console.log(`📊 ${componentName} lifecycle: ${unmountTime.toFixed(2)}ms`);
      }
    };
  }, [componentName]);
}

// Preload critical routes
export function preloadRoute(routeImport: () => Promise<any>) {
  // Use requestIdleCallback if available, otherwise setTimeout
  const scheduler = window.requestIdleCallback || 
    ((cb: IdleRequestCallback) => setTimeout(cb, 1));
    
  scheduler(() => {
    routeImport().catch(err => {
      console.warn('Route preload failed:', err);
    });
  });
}

// Bundle size analyzer utility
export function analyzeBundleSize() {
  if (process.env.NODE_ENV === 'development') {
    import('./bundle-analyzer').then(({ analyzeBundles }) => {
      analyzeBundles();
    }).catch(() => {
      console.log('Bundle analyzer not available in this environment');
    });
  }
}

// Network-aware loading
export function getNetworkQualityHint(): 'fast' | 'slow' | 'offline' {
  if (!navigator.onLine) return 'offline';
  
  // Use Network Information API if available
  if ('connection' in navigator) {
    const connection = (navigator as any).connection;
    const effectiveType = connection.effectiveType;
    
    if (effectiveType === '4g') return 'fast';
    if (effectiveType === '3g' || effectiveType === '2g') return 'slow';
  }
  
  // Fallback: measure connection speed
  const connectionStart = performance.now();
  return fetch('/favicon.ico', { method: 'HEAD', cache: 'no-cache' })
    .then(() => {
      const connectionTime = performance.now() - connectionStart;
      return connectionTime < 100 ? 'fast' : 'slow';
    })
    .catch(() => 'slow');
}

// Image optimization utilities
export interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  quality?: number;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  className?: string;
}

// Intersection Observer for lazy loading
export function createIntersectionObserver(
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit
) {
  const defaultOptions: IntersectionObserverInit = {
    rootMargin: '50px 0px', // Start loading 50px before element is visible
    threshold: 0.1,
    ...options,
  };
  
  return new IntersectionObserver(callback, defaultOptions);
}

// Resource prioritization
export function prioritizeResource(url: string, type: 'script' | 'style' | 'font' | 'image') {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.href = url;
  link.as = type;
  
  if (type === 'font') {
    link.crossOrigin = 'anonymous';
  }
  
  document.head.appendChild(link);
}

// Performance metrics collection
export class PerformanceTracker {
  private metrics: Map<string, PerformanceMetrics> = new Map();
  
  startTracking(key: string) {
    const startTime = performance.now();
    
    return {
      end: () => {
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        this.metrics.set(key, {
          loadTime: duration,
          renderTime: duration,
          interactionTime: 0,
        });
        
        return duration;
      }
    };
  }
  
  getMetrics(key: string): PerformanceMetrics | undefined {
    return this.metrics.get(key);
  }
  
  getAllMetrics(): Map<string, PerformanceMetrics> {
    return new Map(this.metrics);
  }
  
  clearMetrics() {
    this.metrics.clear();
  }
  
  // Check if performance budgets are met
  checkBudgets(): { passed: boolean; violations: string[] } {
    const violations: string[] = [];
    
    this.metrics.forEach((metric, key) => {
      if (metric.loadTime > PERFORMANCE_BUDGET.MAX_LOAD_TIME) {
        violations.push(`${key}: Load time ${metric.loadTime}ms exceeds budget`);
      }
      
      if (metric.renderTime > PERFORMANCE_BUDGET.MAX_RENDER_TIME) {
        violations.push(`${key}: Render time ${metric.renderTime}ms exceeds budget`);
      }
    });
    
    return {
      passed: violations.length === 0,
      violations,
    };
  }
}

// Global performance tracker instance
export const performanceTracker = new PerformanceTracker();

// React performance utilities
export function withPerformanceTracking<P extends object>(
  Component: React.ComponentType<P>,
  componentName: string
) {
  return React.memo(React.forwardRef<any, P>((props, ref) => {
    usePerformanceMonitor(componentName);
    
    return React.createElement(Component, { ...props, ref });
  }));
}

// Critical resource loading
export function loadCriticalResources() {
  // Preload critical fonts
  prioritizeResource('/fonts/inter-var.woff2', 'font');
  
  // Preload critical images
  const criticalImages = [
    '/icons/favicon-32x32.png',
    '/images/logo.svg',
  ];
  
  criticalImages.forEach(url => {
    prioritizeResource(url, 'image');
  });
}

// Service Worker registration for caching
export function registerServiceWorker() {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('SW registered: ', registration);
        })
        .catch(registrationError => {
          console.log('SW registration failed: ', registrationError);
        });
    });
  }
}

// Memory management utilities
export function cleanupUnusedResources() {
  // Clean up blob URLs
  const blobUrls = new Set<string>();
  
  return {
    addBlobUrl: (url: string) => blobUrls.add(url),
    cleanup: () => {
      blobUrls.forEach(url => URL.revokeObjectURL(url));
      blobUrls.clear();
    }
  };
}

// Development-only bundle analysis
export async function analyzeBundleInDev() {
  if (process.env.NODE_ENV === 'development') {
    try {
      // Dynamic import to avoid including in production
      const { default: bundleAnalyzer } = await import('webpack-bundle-analyzer');
      
      console.log('📦 Bundle analysis available. Run: npm run analyze');
    } catch (error) {
      console.log('Bundle analyzer not installed. Install with: npm install --save-dev webpack-bundle-analyzer');
    }
  }
}