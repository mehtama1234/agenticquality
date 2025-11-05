import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Lightbulb,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  BookOpen,
  Settings,
  RefreshCw,
  Target,
  BarChart3
} from 'lucide-react';

interface FixSuggestion {
  id: string;
  title: string;
  description: string;
  basedOn: string;
  impact: {
    metric: string;
    improvement: number;
    unit: string;
  };
  confidence: 'high' | 'medium' | 'low';
  effort: 'low' | 'medium' | 'high';
  timeToImplement: string;
  affectedSystems: string[];
  prerequisites: string[];
  risks: string[];
  successRate: number;
  category: 'reliability' | 'performance' | 'ux' | 'cost';
}

interface AutomatedFixSuggestionsProps {
  onImplementFix?: (suggestionId: string) => void;
  onLearnMore?: (suggestionId: string) => void;
  onGenerateMore?: () => void;
  onConfigureRules?: () => void;
}

export function AutomatedFixSuggestions({
  onImplementFix,
  onLearnMore,
  onGenerateMore,
  onConfigureRules
}: AutomatedFixSuggestionsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'confidence' | 'impact' | 'effort'>('confidence');

  const suggestions: FixSuggestion[] = [
    {
      id: 'retry-logic',
      title: 'Add retry logic to API calls',
      description: 'Implement exponential backoff retry mechanism for failed API requests',
      basedOn: 'Analysis of timeout error patterns over last 7 days',
      impact: {
        metric: 'timeout errors',
        improvement: 78,
        unit: '% reduction'
      },
      confidence: 'high',
      effort: 'medium',
      timeToImplement: '4-6 hours',
      affectedSystems: ['API Gateway', 'Client Applications', 'Error Handling'],
      prerequisites: ['Error tracking system', 'API versioning'],
      risks: ['Increased request latency', 'Potential cascade failures'],
      successRate: 89,
      category: 'reliability'
    },
    {
      id: 'request-caching',
      title: 'Implement request caching',
      description: 'Cache frequently requested data to reduce API load and improve response times',
      basedOn: 'Repeated request patterns in dashboard usage analytics',
      impact: {
        metric: 'response time',
        improvement: 40,
        unit: '% faster'
      },
      confidence: 'medium',
      effort: 'medium',
      timeToImplement: '8-12 hours',
      affectedSystems: ['API Layer', 'Database', 'Frontend Cache'],
      prerequisites: ['Cache invalidation strategy', 'Redis setup'],
      risks: ['Stale data served', 'Cache invalidation complexity'],
      successRate: 76,
      category: 'performance'
    },
    {
      id: 'error-messages',
      title: 'Improve error message clarity',
      description: 'Replace generic error messages with specific, actionable guidance',
      basedOn: 'User support tickets and error reporting frequency',
      impact: {
        metric: 'user confusion',
        improvement: 65,
        unit: '% reduction'
      },
      confidence: 'high',
      effort: 'low',
      timeToImplement: '2-3 hours',
      affectedSystems: ['Frontend Components', 'API Responses', 'Validation'],
      prerequisites: ['Error message audit', 'UX review'],
      risks: ['Localization complexity', 'Message maintenance overhead'],
      successRate: 92,
      category: 'ux'
    },
    {
      id: 'connection-pooling',
      title: 'Optimize database connection pooling',
      description: 'Configure connection pool sizes based on actual usage patterns',
      basedOn: 'Database connection metrics and resource utilization',
      impact: {
        metric: 'database overhead',
        improvement: 25,
        unit: '% reduction'
      },
      confidence: 'medium',
      effort: 'low',
      timeToImplement: '1-2 hours',
      affectedSystems: ['Database Layer', 'API Services'],
      prerequisites: ['Database monitoring', 'Load testing'],
      risks: ['Connection exhaustion', 'Memory usage increase'],
      successRate: 82,
      category: 'performance'
    },
    {
      id: 'auto-scaling',
      title: 'Enable intelligent auto-scaling',
      description: 'Set up automatic scaling based on request patterns and resource usage',
      basedOn: 'Traffic patterns and resource utilization over 30 days',
      impact: {
        metric: 'infrastructure costs',
        improvement: 30,
        unit: '% savings'
      },
      confidence: 'high',
      effort: 'high',
      timeToImplement: '16-20 hours',
      affectedSystems: ['Infrastructure', 'Load Balancer', 'Monitoring'],
      prerequisites: ['Metrics collection', 'Cloud provider setup'],
      risks: ['Scaling delays', 'Cost spikes during errors'],
      successRate: 85,
      category: 'cost'
    },
    {
      id: 'loading-states',
      title: 'Add progressive loading indicators',
      description: 'Implement skeleton screens and progressive loading for better UX',
      basedOn: 'User interaction analytics and perceived performance metrics',
      impact: {
        metric: 'perceived performance',
        improvement: 45,
        unit: '% better'
      },
      confidence: 'medium',
      effort: 'medium',
      timeToImplement: '6-8 hours',
      affectedSystems: ['Frontend Components', 'State Management'],
      prerequisites: ['Component library update', 'Loading state design'],
      risks: ['Increased complexity', 'Maintenance overhead'],
      successRate: 79,
      category: 'ux'
    }
  ];

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high': return 'text-success';
      case 'medium': return 'text-warning';
      case 'low': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'low': return 'text-success';
      case 'medium': return 'text-warning';
      case 'high': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'reliability': return '🛡️';
      case 'performance': return '⚡';
      case 'ux': return '👤';
      case 'cost': return '💰';
      default: return '🔧';
    }
  };

  const filteredSuggestions = suggestions.filter(suggestion => 
    selectedCategory === 'all' || suggestion.category === selectedCategory
  );

  const sortedSuggestions = [...filteredSuggestions].sort((a, b) => {
    switch (sortBy) {
      case 'impact':
        return b.impact.improvement - a.impact.improvement;
      case 'effort':
        const effortOrder = { low: 1, medium: 2, high: 3 };
        return effortOrder[a.effort] - effortOrder[b.effort];
      case 'confidence':
      default:
        const confidenceOrder = { high: 3, medium: 2, low: 1 };
        return confidenceOrder[b.confidence] - confidenceOrder[a.confidence];
    }
  });

  const highConfidenceCount = suggestions.filter(s => s.confidence === 'high').length;
  const avgSuccessRate = Math.round(
    suggestions.reduce((sum, s) => sum + s.successRate, 0) / suggestions.length
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Smart Fix Recommendations</CardTitle>
            <Badge variant="secondary" className="text-xs">
              {highConfidenceCount} High Confidence
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <select 
              className="text-sm border rounded-md px-2 py-1"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="reliability">Reliability</option>
              <option value="performance">Performance</option>
              <option value="ux">User Experience</option>
              <option value="cost">Cost Optimization</option>
            </select>
            <select 
              className="text-sm border rounded-md px-2 py-1"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="confidence">Confidence</option>
              <option value="impact">Impact</option>
              <option value="effort">Effort</option>
            </select>
          </div>
        </div>
        <div className="text-sm text-muted-foreground">
          Based on error patterns and system analytics
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-primary">{suggestions.length}</div>
            <div className="text-xs text-muted-foreground">Total Suggestions</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-success">{avgSuccessRate}%</div>
            <div className="text-xs text-muted-foreground">Avg Success Rate</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-warning">
              {suggestions.reduce((sum, s) => sum + parseInt(s.timeToImplement), 0)}h
            </div>
            <div className="text-xs text-muted-foreground">Total Effort</div>
          </div>
        </div>

        {/* Suggestions List */}
        <div className="space-y-4">
          {sortedSuggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="p-4 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Lightbulb className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium text-foreground">{suggestion.title}</h4>
                        <span className="text-sm">{getCategoryIcon(suggestion.category)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {suggestion.description}
                      </p>
                      <p className="text-xs text-muted-foreground italic">
                        {suggestion.basedOn}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => onImplementFix?.(suggestion.id)}
                      className="gap-2"
                    >
                      <Zap className="h-3 w-3" />
                      Implement
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onLearnMore?.(suggestion.id)}
                      className="gap-2"
                    >
                      <BookOpen className="h-3 w-3" />
                      Learn More
                    </Button>
                  </div>
                </div>

                {/* Impact Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-3 bg-muted/20 rounded-lg">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <TrendingUp className="h-3 w-3 text-success" />
                      <span className="text-sm font-medium text-success">
                        {suggestion.impact.improvement}{suggestion.impact.unit}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Will fix: {suggestion.impact.metric}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-sm font-medium ${getConfidenceColor(suggestion.confidence)}`}>
                      {suggestion.confidence.charAt(0).toUpperCase() + suggestion.confidence.slice(1)}
                    </div>
                    <div className="text-xs text-muted-foreground">Confidence</div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-sm font-medium ${getEffortColor(suggestion.effort)}`}>
                      {suggestion.effort.charAt(0).toUpperCase() + suggestion.effort.slice(1)}
                    </div>
                    <div className="text-xs text-muted-foreground">Effort</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-sm font-medium text-primary">
                      {suggestion.timeToImplement}
                    </div>
                    <div className="text-xs text-muted-foreground">Time</div>
                  </div>
                </div>

                {/* Success Rate */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-medium">{suggestion.successRate}%</span>
                  </div>
                  <Progress value={suggestion.successRate} className="h-2" />
                </div>

                {/* Affected Systems */}
                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground">Affected Systems:</div>
                  <div className="flex flex-wrap gap-1">
                    {suggestion.affectedSystems.map((system) => (
                      <Badge key={system} variant="outline" className="text-xs">
                        {system}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Prerequisites and Risks */}
                {(suggestion.prerequisites.length > 0 || suggestion.risks.length > 0) && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                    {suggestion.prerequisites.length > 0 && (
                      <div>
                        <div className="text-muted-foreground mb-1">Prerequisites:</div>
                        <ul className="space-y-1">
                          {suggestion.prerequisites.map((prereq, index) => (
                            <li key={index} className="flex items-start gap-1">
                              <CheckCircle className="h-3 w-3 text-success mt-0.5 flex-shrink-0" />
                              <span>{prereq}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {suggestion.risks.length > 0 && (
                      <div>
                        <div className="text-muted-foreground mb-1">Risks:</div>
                        <ul className="space-y-1">
                          {suggestion.risks.map((risk, index) => (
                            <li key={index} className="flex items-start gap-1">
                              <AlertTriangle className="h-3 w-3 text-warning mt-0.5 flex-shrink-0" />
                              <span>{risk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={onGenerateMore}
            className="gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Generate More
          </Button>
          <Button
            variant="outline"
            onClick={onConfigureRules}
            className="gap-2"
          >
            <Settings className="h-4 w-4" />
            Custom Rules
          </Button>
          <div className="ml-auto text-xs text-muted-foreground">
            Suggestions updated every 6 hours
          </div>
        </div>
      </CardContent>
    </Card>
  );
}