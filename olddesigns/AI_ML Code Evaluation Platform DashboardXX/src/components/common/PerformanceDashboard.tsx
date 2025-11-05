import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Activity, 
  Clock, 
  Database, 
  Gauge, 
  MemoryStick,
  Zap,
  TrendingUp,
  TrendingDown,
  RefreshCw
} from 'lucide-react';
import { PERFORMANCE_BUDGET, apiCache } from '../../src/lib/performance';
import { apiClient } from '../../src/lib/api/client';
import { usePerformanceAnalytics } from './SpecializedOptimizations';

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number[];
  memoryUsage: number;
  cacheHitRate: number;
  cacheSize: number;
  bundleSize: number;
  interactionDelay: number;
  fps: number;
}

export default function PerformanceDashboard() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  
  const { getMetrics } = usePerformanceAnalytics();

  const collectMetrics = useCallback(async () => {
    setLoading(true);
    
    try {
      // Collect basic performance metrics
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const loadTime = navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart;
      
      // Memory usage
      let memoryUsage = 0;
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        memoryUsage = memory.usedJSHeapSize;
      }
      
      // Cache statistics
      const cacheStats = apiClient.getCacheStats();
      
      // Get analytics metrics
      const analyticsMetrics = getMetrics();
      
      // Bundle size estimation (simplified)
      const bundleSize = document.documentElement.innerHTML.length;
      
      // FPS calculation (simplified - would need more sophisticated measurement)
      const fps = 60; // Placeholder - would implement actual FPS monitoring
      
      setMetrics({
        loadTime: loadTime || 0,
        renderTime: [analyticsMetrics.averageRenderTime],
        memoryUsage,
        cacheHitRate: cacheStats.hitRate,
        cacheSize: cacheStats.size,
        bundleSize,
        interactionDelay: 0, // Would measure actual interaction delays
        fps
      });
      
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Failed to collect performance metrics:', error);
    } finally {
      setLoading(false);
    }
  }, [getMetrics]);

  // Auto-refresh metrics every 30 seconds
  useEffect(() => {
    collectMetrics();
    const interval = setInterval(collectMetrics, 30000);
    return () => clearInterval(interval);
  }, [collectMetrics]);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBadgeVariant = (score: number): "default" | "secondary" | "destructive" | "outline" => {
    if (score >= 90) return 'default';
    if (score >= 70) return 'secondary';
    return 'destructive';
  };

  const calculateOverallScore = () => {
    if (!metrics) return 0;
    
    let score = 100;
    
    // Load time penalty
    if (metrics.loadTime > PERFORMANCE_BUDGET.MAX_LOAD_TIME) {
      score -= Math.min(30, (metrics.loadTime - PERFORMANCE_BUDGET.MAX_LOAD_TIME) / 100);
    }
    
    // Memory usage penalty
    if (metrics.memoryUsage > PERFORMANCE_BUDGET.MAX_MEMORY_USAGE) {
      score -= Math.min(25, (metrics.memoryUsage - PERFORMANCE_BUDGET.MAX_MEMORY_USAGE) / (1024 * 1024));
    }
    
    // Render time penalty
    const avgRenderTime = metrics.renderTime.reduce((sum, time) => sum + time, 0) / metrics.renderTime.length;
    if (avgRenderTime > PERFORMANCE_BUDGET.MAX_RENDER_TIME) {
      score -= Math.min(20, (avgRenderTime - PERFORMANCE_BUDGET.MAX_RENDER_TIME) * 2);
    }
    
    // Cache hit rate bonus/penalty
    if (metrics.cacheHitRate > 0.8) {
      score += 10;
    } else if (metrics.cacheHitRate < 0.3) {
      score -= 15;
    }
    
    return Math.max(0, Math.min(100, Math.round(score)));
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const formatTime = (ms: number) => {
    if (ms < 1000) return `${ms.toFixed(0)}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  if (!metrics) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-6">
          <div className="text-center">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Collecting performance metrics...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const overallScore = calculateOverallScore();

  return (
    <div className="space-y-6">
      {/* Overall Performance Score */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Performance Overview</CardTitle>
            <Button 
              onClick={collectMetrics} 
              disabled={loading}
              variant="outline" 
              size="sm"
            >
              {loading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              Refresh
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className={`text-3xl font-bold ${getScoreColor(overallScore)}`}>
                {overallScore}
              </div>
              <Badge variant={getScoreBadgeVariant(overallScore)} className="text-xs">
                Performance Score
              </Badge>
            </div>
            <div className="flex-1">
              <Progress value={overallScore} className="h-2" />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Load Time */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Load Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">
                  {formatTime(metrics.loadTime)}
                </span>
                {metrics.loadTime <= PERFORMANCE_BUDGET.MAX_LOAD_TIME ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                Target: {formatTime(PERFORMANCE_BUDGET.MAX_LOAD_TIME)}
              </div>
              <Progress 
                value={Math.min(100, (PERFORMANCE_BUDGET.MAX_LOAD_TIME / metrics.loadTime) * 100)} 
                className="h-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Memory Usage */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <MemoryStick className="h-4 w-4 text-accent" />
              Memory Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">
                  {formatBytes(metrics.memoryUsage)}
                </span>
                {metrics.memoryUsage <= PERFORMANCE_BUDGET.MAX_MEMORY_USAGE ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                Limit: {formatBytes(PERFORMANCE_BUDGET.MAX_MEMORY_USAGE)}
              </div>
              <Progress 
                value={Math.min(100, (metrics.memoryUsage / PERFORMANCE_BUDGET.MAX_MEMORY_USAGE) * 100)} 
                className="h-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Cache Performance */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Database className="h-4 w-4 text-warning" />
              Cache Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">
                  {(metrics.cacheHitRate * 100).toFixed(1)}%
                </span>
                {metrics.cacheHitRate > 0.7 ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-warning" />
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                {metrics.cacheSize} cached items
              </div>
              <Progress value={metrics.cacheHitRate * 100} className="h-1" />
            </div>
          </CardContent>
        </Card>

        {/* Render Performance */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Zap className="h-4 w-4 text-success" />
              Render Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">
                  {metrics.renderTime[0]?.toFixed(1) || 0}ms
                </span>
                {(metrics.renderTime[0] || 0) <= PERFORMANCE_BUDGET.MAX_RENDER_TIME ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                Target: {PERFORMANCE_BUDGET.MAX_RENDER_TIME}ms (60fps)
              </div>
              <Progress 
                value={Math.min(100, (PERFORMANCE_BUDGET.MAX_RENDER_TIME / (metrics.renderTime[0] || 1)) * 100)} 
                className="h-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Bundle Size */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              Bundle Size
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">
                  {formatBytes(metrics.bundleSize)}
                </span>
                {metrics.bundleSize <= PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-warning" />
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                Target: {formatBytes(PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE)}
              </div>
              <Progress 
                value={Math.min(100, (PERFORMANCE_BUDGET.MAX_BUNDLE_SIZE / metrics.bundleSize) * 100)} 
                className="h-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Frame Rate */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Gauge className="h-4 w-4 text-primary" />
              Frame Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">
                  {metrics.fps} FPS
                </span>
                {metrics.fps >= 55 ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-warning" />
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                Target: 60 FPS
              </div>
              <Progress value={(metrics.fps / 60) * 100} className="h-1" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Optimization Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Optimization Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {metrics.loadTime > PERFORMANCE_BUDGET.MAX_LOAD_TIME && (
              <div className="p-3 border-l-4 border-destructive bg-destructive/5">
                <p className="text-sm font-medium">Slow Load Time</p>
                <p className="text-xs text-muted-foreground">
                  Consider lazy loading non-critical components and implementing code splitting.
                </p>
              </div>
            )}
            
            {metrics.memoryUsage > PERFORMANCE_BUDGET.MAX_MEMORY_USAGE && (
              <div className="p-3 border-l-4 border-warning bg-warning/5">
                <p className="text-sm font-medium">High Memory Usage</p>
                <p className="text-xs text-muted-foreground">
                  Clean up unused variables and consider virtualizing large lists.
                </p>
              </div>
            )}
            
            {metrics.cacheHitRate < 0.5 && (
              <div className="p-3 border-l-4 border-warning bg-warning/5">
                <p className="text-sm font-medium">Low Cache Hit Rate</p>
                <p className="text-xs text-muted-foreground">
                  Increase cache TTL for frequently accessed data and implement better caching strategies.
                </p>
              </div>
            )}
            
            {overallScore >= 90 && (
              <div className="p-3 border-l-4 border-success bg-success/5">
                <p className="text-sm font-medium">Excellent Performance! 🎉</p>
                <p className="text-xs text-muted-foreground">
                  Your application is performing well within all performance budgets.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}