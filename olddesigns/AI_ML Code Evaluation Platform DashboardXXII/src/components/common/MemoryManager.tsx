import { useEffect, useRef, useCallback } from 'react';
import { PERFORMANCE_BUDGET, apiCache } from '../../src/lib/performance';

interface MemoryStats {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

// Memory management utilities
export class MemoryManager {
  private static instance: MemoryManager;
  private cleanupCallbacks: Set<() => void> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private warningThreshold = PERFORMANCE_BUDGET.MAX_MEMORY_USAGE * 0.8; // 80MB warning
  private criticalThreshold = PERFORMANCE_BUDGET.MAX_MEMORY_USAGE; // 100MB critical

  static getInstance(): MemoryManager {
    if (!MemoryManager.instance) {
      MemoryManager.instance = new MemoryManager();
    }
    return MemoryManager.instance;
  }

  initialize() {
    // Monitor memory usage every 10 seconds
    this.intervalId = setInterval(() => {
      this.checkMemoryUsage();
    }, 10000);

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
      this.performCleanup();
    });

    // Cleanup when page becomes hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.performCleanup();
      }
    });
  }

  registerCleanupCallback(callback: () => void): () => void {
    this.cleanupCallbacks.add(callback);
    return () => this.cleanupCallbacks.delete(callback);
  }

  private getMemoryStats(): MemoryStats | null {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return {
        usedJSHeapSize: memory.usedJSHeapSize,
        totalJSHeapSize: memory.totalJSHeapSize,
        jsHeapSizeLimit: memory.jsHeapSizeLimit
      };
    }
    return null;
  }

  private checkMemoryUsage() {
    const stats = this.getMemoryStats();
    if (!stats) return;

    const usedMB = stats.usedJSHeapSize / (1024 * 1024);

    if (usedMB > this.criticalThreshold / (1024 * 1024)) {
      console.error(`🚨 CRITICAL MEMORY: ${usedMB.toFixed(2)}MB - Forcing cleanup!`);
      this.performAggressiveCleanup();
    } else if (usedMB > this.warningThreshold / (1024 * 1024)) {
      console.warn(`⚠️ HIGH MEMORY: ${usedMB.toFixed(2)}MB - Initiating cleanup`);
      this.performCleanup();
    }
  }

  private performCleanup() {
    // Clear API cache
    apiCache.clear();

    // Run registered cleanup callbacks
    this.cleanupCallbacks.forEach(callback => {
      try {
        callback();
      } catch (error) {
        console.error('Cleanup callback failed:', error);
      }
    });

    // Clear old timers and intervals
    this.clearStaleTimers();

    // Force garbage collection if available
    if (window.gc) {
      window.gc();
    }
  }

  private performAggressiveCleanup() {
    this.performCleanup();

    // Clear all caches
    if ('caches' in window) {
      caches.keys().then(names => {
        names.forEach(name => caches.delete(name));
      });
    }

    // Clear localStorage of non-essential data
    const essentialKeys = ['theme', 'hasCompletedOnboarding'];
    const allKeys = Object.keys(localStorage);
    allKeys.forEach(key => {
      if (!essentialKeys.includes(key)) {
        localStorage.removeItem(key);
      }
    });

    // Clear session storage
    sessionStorage.clear();

    // Request browser to free memory
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        // Perform additional cleanup during idle time
        this.cleanupDOM();
      });
    }
  }

  private clearStaleTimers() {
    // This is a simplified version - in a real app you'd track timer IDs
    console.log('Clearing stale timers');
  }

  private cleanupDOM() {
    // Remove unused DOM elements
    const unusedElements = document.querySelectorAll('.cleanup-candidate');
    unusedElements.forEach(element => element.remove());

    // Clear blob URLs
    const blobUrls = document.querySelectorAll('[src^="blob:"]');
    blobUrls.forEach((element: any) => {
      if (element.src) {
        URL.revokeObjectURL(element.src);
      }
    });
  }

  destroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.cleanupCallbacks.clear();
  }
}

// Memory monitoring hook
export function useMemoryMonitor(componentName: string) {
  const cleanupRef = useRef<(() => void) | null>(null);
  const memoryManager = MemoryManager.getInstance();

  useEffect(() => {
    // Initialize memory manager
    memoryManager.initialize();

    // Register cleanup callback for this component
    const cleanup = () => {
      console.log(`Cleaning up ${componentName}`);
    };

    cleanupRef.current = memoryManager.registerCleanupCallback(cleanup);

    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
  }, [componentName, memoryManager]);

  const forceCleanup = useCallback(() => {
    memoryManager['performCleanup']();
  }, [memoryManager]);

  return { forceCleanup };
}

// Aggressive cleanup hook for high-memory components
export function useAggressiveCleanup() {
  const timersRef = useRef<Set<NodeJS.Timeout>>(new Set());
  const intervalsRef = useRef<Set<NodeJS.Timeout>>(new Set());
  const eventListenersRef = useRef<Array<{
    element: EventTarget;
    event: string;
    handler: EventListener;
  }>>([]);

  const registerTimer = useCallback((timer: NodeJS.Timeout) => {
    timersRef.current.add(timer);
    return () => {
      clearTimeout(timer);
      timersRef.current.delete(timer);
    };
  }, []);

  const registerInterval = useCallback((interval: NodeJS.Timeout) => {
    intervalsRef.current.add(interval);
    return () => {
      clearInterval(interval);
      intervalsRef.current.delete(interval);
    };
  }, []);

  const registerEventListener = useCallback((
    element: EventTarget,
    event: string,
    handler: EventListener,
    options?: boolean | AddEventListenerOptions
  ) => {
    element.addEventListener(event, handler, options);
    const registration = { element, event, handler };
    eventListenersRef.current.push(registration);

    return () => {
      element.removeEventListener(event, handler, options);
      const index = eventListenersRef.current.indexOf(registration);
      if (index > -1) {
        eventListenersRef.current.splice(index, 1);
      }
    };
  }, []);

  // Cleanup all registered resources
  useEffect(() => {
    return () => {
      // Clear all timers
      timersRef.current.forEach(timer => clearTimeout(timer));
      timersRef.current.clear();

      // Clear all intervals
      intervalsRef.current.forEach(interval => clearInterval(interval));
      intervalsRef.current.clear();

      // Remove all event listeners
      eventListenersRef.current.forEach(({ element, event, handler }) => {
        element.removeEventListener(event, handler);
      });
      eventListenersRef.current = [];
    };
  }, []);

  return {
    registerTimer,
    registerInterval,
    registerEventListener
  };
}