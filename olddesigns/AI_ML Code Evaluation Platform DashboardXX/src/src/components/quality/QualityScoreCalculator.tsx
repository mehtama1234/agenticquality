import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Slider } from '../../components/ui/slider';
import { 
  Calculator,
  Target,
  TrendingUp,
  TrendingDown,
  Info,
  Settings,
  RefreshCw,
  Lightbulb,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface QualityMetric {
  id: string;
  name: string;
  category: 'reliability' | 'performance' | 'ux' | 'security';
  weight: number;
  currentValue: number;
  targetValue: number;
  maxValue: number;
  unit: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
}

interface ScoreBreakdown {
  reliability: number;
  performance: number;
  ux: number;
  security: number;
  overall: number;
}

interface GapAnalysis {
  metric: string;
  currentScore: number;
  targetScore: number;
  gap: number;
  priority: 'high' | 'medium' | 'low';
  recommendations: string[];
}

interface QualityScoreCalculatorProps {
  onConfigureWeights?: () => void;
  onViewRecommendations?: (analysis: GapAnalysis[]) => void;
  onSetTargets?: () => void;
}

export function QualityScoreCalculator({
  onConfigureWeights,
  onViewRecommendations,
  onSetTargets
}: QualityScoreCalculatorProps) {
  const [metrics, setMetrics] = useState<QualityMetric[]>([
    {
      id: 'uptime',
      name: 'System Uptime',
      category: 'reliability',
      weight: 25,
      currentValue: 99.7,
      targetValue: 99.9,
      maxValue: 100,
      unit: '%',
      description: 'Percentage of time the system is operational',
      impact: 'high'
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      category: 'reliability',
      weight: 20,
      currentValue: 2.1,
      targetValue: 1.0,
      maxValue: 5,
      unit: '%',
      description: 'Percentage of requests that result in errors',
      impact: 'high'
    },
    {
      id: 'response-time',
      name: 'Response Time',
      category: 'performance',
      weight: 20,
      currentValue: 1.2,
      targetValue: 0.8,
      maxValue: 3,
      unit: 's',
      description: 'Average API response time',
      impact: 'high'
    },
    {
      id: 'page-load',
      name: 'Page Load Speed',
      category: 'performance',
      weight: 15,
      currentValue: 2.8,
      targetValue: 2.0,
      maxValue: 5,
      unit: 's',
      description: 'Time to first meaningful paint',
      impact: 'medium'
    },
    {
      id: 'user-satisfaction',
      name: 'User Satisfaction',
      category: 'ux',
      weight: 15,
      currentValue: 4.3,
      targetValue: 4.7,
      maxValue: 5,
      unit: '/5',
      description: 'Average user rating from feedback',
      impact: 'medium'
    },
    {
      id: 'accessibility',
      name: 'Accessibility Score',
      category: 'ux',
      weight: 10,
      currentValue: 78,
      targetValue: 95,
      maxValue: 100,
      unit: '/100',
      description: 'WCAG 2.1 AA compliance score',
      impact: 'medium'
    },
    {
      id: 'security',
      name: 'Security Score',
      category: 'security',
      weight: 15,
      currentValue: 92,
      targetValue: 98,
      maxValue: 100,
      unit: '/100',
      description: 'Security vulnerabilities and compliance',
      impact: 'high'
    }
  ]);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [scoreHistory, setScoreHistory] = useState<number[]>([85, 87, 89, 87, 92]);

  // Calculate scores
  const calculateScore = (metric: QualityMetric): number => {
    const { currentValue, maxValue, category } = metric;
    
    // For metrics where lower is better (like error rate, response time)
    const lowerIsBetter = ['error-rate', 'response-time', 'page-load'].includes(metric.id);
    
    if (lowerIsBetter) {
      // Invert the score for "lower is better" metrics
      const normalizedValue = Math.max(0, maxValue - currentValue) / maxValue;
      return Math.min(100, normalizedValue * 100);
    } else {
      // Normal calculation for "higher is better" metrics
      return Math.min(100, (currentValue / maxValue) * 100);
    }
  };

  const calculateCategoryScore = (category: string): number => {
    const categoryMetrics = metrics.filter(m => m.category === category);
    const totalWeight = categoryMetrics.reduce((sum, m) => sum + m.weight, 0);
    
    if (totalWeight === 0) return 0;
    
    const weightedSum = categoryMetrics.reduce((sum, metric) => {
      return sum + (calculateScore(metric) * metric.weight);
    }, 0);
    
    return weightedSum / totalWeight;
  };

  const calculateOverallScore = (): number => {
    const categoryWeights = {
      reliability: 0.4,
      performance: 0.3,
      ux: 0.2,
      security: 0.1
    };
    
    const scores = {
      reliability: calculateCategoryScore('reliability'),
      performance: calculateCategoryScore('performance'),
      ux: calculateCategoryScore('ux'),
      security: calculateCategoryScore('security')
    };
    
    return Object.entries(scores).reduce((sum, [category, score]) => {
      return sum + (score * categoryWeights[category as keyof typeof categoryWeights]);
    }, 0);
  };

  const getScoreBreakdown = (): ScoreBreakdown => {
    return {
      reliability: calculateCategoryScore('reliability'),
      performance: calculateCategoryScore('performance'),
      ux: calculateCategoryScore('ux'),
      security: calculateCategoryScore('security'),
      overall: calculateOverallScore()
    };
  };

  const getGapAnalysis = (): GapAnalysis[] => {
    return metrics.map(metric => {
      const currentScore = calculateScore(metric);
      const targetScore = (metric.targetValue / metric.maxValue) * 100;
      const gap = targetScore - currentScore;
      
      return {
        metric: metric.name,
        currentScore,
        targetScore,
        gap,
        priority: gap > 20 ? 'high' : gap > 10 ? 'medium' : 'low',
        recommendations: getRecommendations(metric, gap)
      };
    });
  };

  const getRecommendations = (metric: QualityMetric, gap: number): string[] => {
    const recommendations: Record<string, string[]> = {
      'uptime': [
        'Implement redundancy and failover systems',
        'Set up proactive monitoring and alerting',
        'Conduct regular infrastructure health checks'
      ],
      'error-rate': [
        'Add comprehensive error handling',
        'Implement retry logic for transient failures',
        'Improve input validation and sanitization'
      ],
      'response-time': [
        'Optimize database queries',
        'Implement caching strategies',
        'Use CDN for static assets'
      ],
      'page-load': [
        'Optimize image sizes and formats',
        'Implement lazy loading',
        'Minimize JavaScript bundle size'
      ],
      'user-satisfaction': [
        'Improve error message clarity',
        'Enhance UI/UX based on user feedback',
        'Conduct user experience testing'
      ],
      'accessibility': [
        'Add missing ARIA labels',
        'Improve keyboard navigation',
        'Ensure proper color contrast ratios'
      ],
      'security': [
        'Update dependencies with security patches',
        'Implement additional security headers',
        'Conduct security audits'
      ]
    };
    
    return recommendations[metric.id] || ['Monitor and optimize this metric'];
  };

  const scoreBreakdown = getScoreBreakdown();
  const gapAnalysis = getGapAnalysis();
  const overallScore = scoreBreakdown.overall;
  const targetScore = 95; // Example target
  const scoreGap = targetScore - overallScore;

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-destructive';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'reliability': return '🛡️';
      case 'performance': return '⚡';
      case 'ux': return '👤';
      case 'security': return '🔒';
      default: return '📊';
    }
  };

  const updateMetricWeight = (metricId: string, newWeight: number) => {
    setMetrics(prev => prev.map(metric => 
      metric.id === metricId 
        ? { ...metric, weight: newWeight }
        : metric
    ));
  };

  const trend = scoreHistory[scoreHistory.length - 1] > scoreHistory[scoreHistory.length - 2] ? 'up' : 'down';
  const trendPercent = Math.abs(
    ((scoreHistory[scoreHistory.length - 1] - scoreHistory[scoreHistory.length - 2]) / scoreHistory[scoreHistory.length - 2]) * 100
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Quality Score Calculator</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="gap-2"
            >
              <Settings className="h-4 w-4" />
              {showAdvanced ? 'Simple' : 'Advanced'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setScoreHistory([...scoreHistory, overallScore])}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Recalculate
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Score Display */}
        <div className="text-center p-6 rounded-lg border bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="text-center">
              <div className={`text-4xl font-medium ${getScoreColor(overallScore)}`}>
                {overallScore.toFixed(1)}
              </div>
              <div className="text-sm text-muted-foreground">Current Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-medium text-muted-foreground">
                {targetScore}
              </div>
              <div className="text-sm text-muted-foreground">Target Score</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Progress to Target</span>
              <span>{Math.min(100, (overallScore / targetScore) * 100).toFixed(1)}%</span>
            </div>
            <Progress value={Math.min(100, (overallScore / targetScore) * 100)} className="h-3" />
          </div>
          
          <div className="flex items-center justify-center gap-2 mt-4">
            {trend === 'up' ? (
              <TrendingUp className="h-4 w-4 text-success" />
            ) : (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}
            <span className={`text-sm ${trend === 'up' ? 'text-success' : 'text-destructive'}`}>
              {trend === 'up' ? '+' : ''}{trendPercent.toFixed(1)}% from last check
            </span>
          </div>
        </div>

        {/* Category Breakdown */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Category Breakdown</h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(scoreBreakdown).filter(([key]) => key !== 'overall').map(([category, score]) => (
              <div key={category} className="text-center p-3 rounded-lg border">
                <div className="text-lg mb-1">
                  {getCategoryIcon(category)}
                </div>
                <div className={`text-lg font-medium ${getScoreColor(score)}`}>
                  {score.toFixed(1)}
                </div>
                <div className="text-xs text-muted-foreground capitalize">
                  {category}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Score Formula */}
        <div className="p-4 rounded-lg border bg-muted/20">
          <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
            <Info className="h-4 w-4" />
            Quality Score Formula
          </h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <div>Quality Score = (Reliability × 0.4) + (Performance × 0.3) + (UX × 0.2) + (Security × 0.1)</div>
            <div className="mt-2 text-xs">
              <strong>Current Score:</strong> ({scoreBreakdown.reliability.toFixed(1)} × 0.4) + 
              ({scoreBreakdown.performance.toFixed(1)} × 0.3) + 
              ({scoreBreakdown.ux.toFixed(1)} × 0.2) + 
              ({scoreBreakdown.security.toFixed(1)} × 0.1) = {overallScore.toFixed(1)}
            </div>
          </div>
        </div>

        {/* Gap Analysis */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <Target className="h-4 w-4" />
            Gap Analysis
          </h4>
          <div className="space-y-3">
            {gapAnalysis
              .filter(gap => gap.gap > 5) // Only show significant gaps
              .sort((a, b) => b.gap - a.gap)
              .slice(0, 3)
              .map((gap, index) => (
                <div key={index} className="p-3 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{gap.metric}</span>
                    <Badge 
                      variant={gap.priority === 'high' ? 'destructive' : gap.priority === 'medium' ? 'warning' : 'secondary'}
                      className="text-xs"
                    >
                      {gap.priority} priority
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                    <span>Current: {gap.currentScore.toFixed(1)}</span>
                    <span>Target: {gap.targetScore.toFixed(1)}</span>
                    <span className="text-destructive">Gap: -{gap.gap.toFixed(1)}</span>
                  </div>
                  <div className="space-y-1">
                    {gap.recommendations.slice(0, 2).map((rec, recIndex) => (
                      <div key={recIndex} className="text-xs text-muted-foreground flex items-start gap-1">
                        <Lightbulb className="h-3 w-3 text-warning mt-0.5 flex-shrink-0" />
                        {rec}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Advanced Configuration */}
        {showAdvanced && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground">Metric Weights Configuration</h4>
            <div className="space-y-3">
              {metrics.map((metric) => (
                <div key={metric.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{metric.name}</span>
                    <span className="text-sm text-muted-foreground">{metric.weight}%</span>
                  </div>
                  <Slider
                    value={[metric.weight]}
                    onValueChange={(value) => updateMetricWeight(metric.id, value[0])}
                    max={50}
                    min={5}
                    step={5}
                    className="flex-1"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={onSetTargets}
              className="gap-2"
              size="sm"
            >
              <Target className="h-4 w-4" />
              Set Goals
            </Button>
            <Button
              variant="outline"
              onClick={onConfigureWeights}
              className="gap-2"
              size="sm"
            >
              <Settings className="h-4 w-4" />
              Configure
            </Button>
          </div>
          
          <Button
            onClick={() => onViewRecommendations?.(gapAnalysis)}
            className="gap-2"
            size="sm"
          >
            <Lightbulb className="h-4 w-4" />
            View Recommendations
          </Button>
        </div>

        {/* Score History Trend */}
        <div className="p-4 rounded-lg border">
          <h4 className="text-sm font-medium text-foreground mb-3">Score History</h4>
          <div className="flex items-end gap-2 h-16">
            {scoreHistory.map((score, index) => (
              <div
                key={index}
                className="flex-1 bg-primary/20 rounded-t"
                style={{ height: `${(score / 100) * 100}%` }}
                title={`Score: ${score.toFixed(1)}`}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>5 checks ago</span>
            <span>Latest</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}