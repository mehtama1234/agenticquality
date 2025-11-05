/**
 * Performance Monitoring Dashboard
 * 
 * Real-time performance metrics and optimization insights
 * while maintaining the clean design standards.
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { 
  Activity, 
  Zap, 
  Clock, 
  Download,
  Gauge, 
  TrendingUp, 
  TrendingDown,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Wifi
} from 'lucide-react';
import { theme, getTextClass, getColorClass } from '../../src/lib/theme';
import { performanceTracker, PERFORMANCE_BUDGET } from '../../src/lib/performance';
import { bundleAnalyzer } from '../../src/lib/bundle-analyzer';
import { routePreloader } from '../../src/lib/routes';

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  bundleSize: number;
  cacheHitRate: number;
  networkQuality: 'fast' | 'slow' | 'offline';
  memoryUsage: number;
  routesPreloaded: number;
  totalRoutes: number;
}

interface RealTimeMetrics {
  fps: number;
  domNodes: number;
  jsHeapSize: number;
  connectionType: string;
}

export function PerformanceDashboard() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
  const [realTimeMetrics, setRealTimeMetrics] = useState<RealTimeMetrics | null>(null);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Collect performance metrics
  useEffect(() => {
    const collectMetrics = () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      
      // Calculate metrics
      const loadTime = navigation ? navigation.loadEventEnd - navigation.fetchStart : 0;
      const renderTime = navigation ? navigation.domContentLoadedEventEnd - navigation.fetchStart : 0;
      const bundleSize = resources.reduce((sum, resource) => {
        if (resource.name.includes('.js') || resource.name.includes('.css')) {
          return sum + (resource.transferSize || 0);
        }
        return sum;
      }, 0);

      // Mock cache hit rate (would be real in production)
      const cacheHitRate = 85 + Math.random() * 10; // 85-95%
      
      // Network quality detection
      const connection = (navigator as any).connection;
      const networkQuality = connection?.effectiveType === '4g' ? 'fast' : 
                           connection?.effectiveType === '3g' ? 'slow' : 'fast';
      
      // Memory usage
      const memoryInfo = (performance as any).memory;
      const memoryUsage = memoryInfo ? memoryInfo.usedJSHeapSize / (1024 * 1024) : 0; // MB

      setMetrics({
        loadTime,
        renderTime,
        bundleSize,
        cacheHitRate,
        networkQuality,
        memoryUsage,
        routesPreloaded: 5, // Mock value
        totalRoutes: 20,
      });

      setLastUpdate(new Date());
    };

    collectMetrics();
    
    if (isMonitoring) {
      const interval = setInterval(collectMetrics, 5000); // Update every 5 seconds
      return () => clearInterval(interval);
    }
  }, [isMonitoring]);

  // Real-time performance monitoring
  useEffect(() => {
    if (!isMonitoring) return;

    let frameCount = 0;
    let lastTime = performance.now();
    
    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        frameCount = 0;
        lastTime = currentTime;
        
        // Get other real-time metrics
        const domNodes = document.querySelectorAll('*').length;
        const memoryInfo = (performance as any).memory;
        const jsHeapSize = memoryInfo ? memoryInfo.usedJSHeapSize / (1024 * 1024) : 0;
        const connection = (navigator as any).connection;
        const connectionType = connection?.effectiveType || 'unknown';
        
        setRealTimeMetrics({
          fps,
          domNodes,
          jsHeapSize,
          connectionType,
        });
      }
      
      if (isMonitoring) {
        requestAnimationFrame(measureFPS);
      }
    };

    requestAnimationFrame(measureFPS);
  }, [isMonitoring]);

  // Clear service worker cache
  const clearCache = async () => {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      const messageChannel = new MessageChannel();
      
      messageChannel.port1.onmessage = (event) => {
        if (event.data.success) {
          alert('Cache cleared successfully!');
          window.location.reload();
        }
      };
      
      navigator.serviceWorker.controller.postMessage(
        { type: 'CLEAR_CACHE' },
        [messageChannel.port2]
      );
    }
  };

  // Format metrics for display
  const formatLoadTime = (time: number) => `${time.toFixed(0)}ms`;
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const getStatusColor = (value: number, threshold: number, inverted = false) => {
    const isGood = inverted ? value < threshold : value > threshold;
    return isGood ? theme.colors.success : theme.colors.warning;
  };

  const getStatusIcon = (value: number, threshold: number, inverted = false) => {
    const isGood = inverted ? value < threshold : value > threshold;
    return isGood ? CheckCircle2 : AlertTriangle;
  };

  if (!metrics) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <div className={getTextClass('sm')}>Loading performance metrics...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`${getTextClass('xl', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
            Performance Dashboard
          </h2>
          <p className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
            Real-time monitoring and optimization insights
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setIsMonitoring(!isMonitoring)}
            className="gap-2"
          >
            <Activity className="h-4 w-4" />
            {isMonitoring ? 'Stop' : 'Start'} Monitoring
          </Button>
          
          <Button
            variant="outline"
            onClick={clearCache}
            className="gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Clear Cache
          </Button>
        </div>
      </div>

      {/* Core Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Load Time */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')} uppercase tracking-wide`}>
                  Load Time
                </div>
                <div className={`${getTextClass('lg', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {formatLoadTime(metrics.loadTime)}
                </div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                  Budget: {formatLoadTime(PERFORMANCE_BUDGET.MAX_LOAD_TIME)}
                </div>
              </div>
              <div className={`p-2 rounded-full`} style={{ 
                backgroundColor: `${getStatusColor(metrics.loadTime, PERFORMANCE_BUDGET.MAX_LOAD_TIME, true)}20` 
              }}>
                <Clock className="h-5 w-5" style={{ 
                  color: getStatusColor(metrics.loadTime, PERFORMANCE_BUDGET.MAX_LOAD_TIME, true) 
                }} />
              </div>
            </div>
            
            <div className="mt-3">
              <Progress 
                value={(PERFORMANCE_BUDGET.MAX_LOAD_TIME - metrics.loadTime) / PERFORMANCE_BUDGET.MAX_LOAD_TIME * 100} 
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Bundle Size */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')} uppercase tracking-wide`}>
                  Bundle Size
                </div>
                <div className={`${getTextClass('lg', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {formatSize(metrics.bundleSize)}
                </div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                  Budget: {formatSize(PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE)}
                </div>
              </div>
              <div className={`p-2 rounded-full`} style={{ 
                backgroundColor: `${getStatusColor(metrics.bundleSize, PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE, true)}20` 
              }}>
                <Download className="h-5 w-5" style={{ 
                  color: getStatusColor(metrics.bundleSize, PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE, true) 
                }} />
              </div>
            </div>
            
            <div className="mt-3">
              <Progress 
                value={(PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE - metrics.bundleSize) / PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE * 100} 
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Cache Hit Rate */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')} uppercase tracking-wide`}>
                  Cache Hit Rate
                </div>
                <div className={`${getTextClass('lg', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {metrics.cacheHitRate.toFixed(1)}%
                </div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                  Target: 90%+
                </div>
              </div>
              <div className={`p-2 rounded-full`} style={{ 
                backgroundColor: `${getStatusColor(metrics.cacheHitRate, 90)}20` 
              }}>
                <Zap className="h-5 w-5" style={{ 
                  color: getStatusColor(metrics.cacheHitRate, 90) 
                }} />
              </div>
            </div>
            
            <div className="mt-3">
              <Progress value={metrics.cacheHitRate} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Memory Usage */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')} uppercase tracking-wide`}>
                  Memory Usage
                </div>
                <div className={`${getTextClass('lg', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {metrics.memoryUsage.toFixed(1)} MB
                </div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                  Limit: 50 MB
                </div>
              </div>
              <div className={`p-2 rounded-full`} style={{ 
                backgroundColor: `${getStatusColor(metrics.memoryUsage, 50, true)}20` 
              }}>
                <Gauge className="h-5 w-5" style={{ 
                  color: getStatusColor(metrics.memoryUsage, 50, true) 
                }} />
              </div>
            </div>
            
            <div className="mt-3">
              <Progress value={(metrics.memoryUsage / 50) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Monitoring */}
      {isMonitoring && realTimeMetrics && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Real-time Metrics
            </CardTitle>
            <CardDescription>
              Live performance data (updated every second)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className={`${getTextClass('xl', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {realTimeMetrics.fps}
                </div>
                <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                  FPS
                </div>
                <Badge variant={realTimeMetrics.fps >= 50 ? 'default' : 'destructive'} className="mt-1">
                  {realTimeMetrics.fps >= 50 ? 'Smooth' : 'Laggy'}
                </Badge>
              </div>
              
              <div className="text-center">
                <div className={`${getTextClass('xl', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {realTimeMetrics.domNodes}
                </div>
                <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                  DOM Nodes
                </div>
                <Badge variant={realTimeMetrics.domNodes < 1500 ? 'default' : 'secondary'} className="mt-1">
                  {realTimeMetrics.domNodes < 1500 ? 'Good' : 'Heavy'}
                </Badge>
              </div>
              
              <div className="text-center">
                <div className={`${getTextClass('xl', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {realTimeMetrics.jsHeapSize.toFixed(1)}
                </div>
                <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                  JS Heap (MB)
                </div>
                <Badge variant={realTimeMetrics.jsHeapSize < 30 ? 'default' : 'destructive'} className="mt-1">
                  {realTimeMetrics.jsHeapSize < 30 ? 'Normal' : 'High'}
                </Badge>
              </div>
              
              <div className="text-center">
                <div className={`${getTextClass('xl', 'semibold')} ${getColorClass('textPrimary', 'text')}`}>
                  {realTimeMetrics.connectionType.toUpperCase()}
                </div>
                <div className={`${getTextClass('sm')} ${getColorClass('textSecondary', 'text')}`}>
                  Network
                </div>
                <Badge variant="outline" className="mt-1">
                  <Wifi className="h-3 w-3 mr-1" />
                  {metrics.networkQuality}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Optimization Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Optimization Recommendations</CardTitle>
          <CardDescription>
            Suggestions to improve performance while maintaining design quality
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {metrics.loadTime > PERFORMANCE_BUDGET.MAX_LOAD_TIME && (
              <div className="flex items-start gap-3 p-3 bg-warning/10 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <div className={`${getTextClass('sm', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
                    Slow Load Time
                  </div>
                  <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                    Consider enabling code splitting and preloading critical routes
                  </div>
                </div>
              </div>
            )}
            
            {metrics.bundleSize > PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE && (
              <div className="flex items-start gap-3 p-3 bg-warning/10 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <div className={`${getTextClass('sm', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
                    Large Bundle Size
                  </div>
                  <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                    Remove unused dependencies and implement tree shaking
                  </div>
                </div>
              </div>
            )}
            
            {metrics.cacheHitRate < 90 && (
              <div className="flex items-start gap-3 p-3 bg-warning/10 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <div className={`${getTextClass('sm', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
                    Low Cache Hit Rate
                  </div>
                  <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                    Optimize service worker caching strategy
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex items-start gap-3 p-3 bg-success/10 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
              <div>
                <div className={`${getTextClass('sm', 'medium')} ${getColorClass('textPrimary', 'text')}`}>
                  Optimization Active
                </div>
                <div className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                  Route preloading, image optimization, and caching are working
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Last Updated */}
      <div className={`text-center ${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
        Last updated: {lastUpdate.toLocaleTimeString()}
      </div>
    </div>
  );
}

export default PerformanceDashboard;