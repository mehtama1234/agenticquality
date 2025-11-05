import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Hexagon,
  Shield, 
  Zap, 
  Bug, 
  FileCheck2,
  BarChart3,
  Target,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

export default function SixDAnalysis() {
  const [activeAnalysis, setActiveAnalysis] = useState<string | null>(null);

  const dimensions = [
    {
      id: 'correctness',
      name: 'Correctness',
      icon: CheckCircle2,
      score: 92,
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Code functions as intended without bugs',
      issues: 3,
      status: 'excellent'
    },
    {
      id: 'performance',
      name: 'Performance',
      icon: Zap,
      score: 78,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Efficiency and speed of code execution',
      issues: 7,
      status: 'good'
    },
    {
      id: 'security',
      name: 'Security',
      icon: Shield,
      score: 85,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Protection against vulnerabilities',
      issues: 4,
      status: 'good'
    },
    {
      id: 'maintainability',
      name: 'Maintainability',
      icon: FileCheck2,
      score: 89,
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Ease of updating and modifying code',
      issues: 2,
      status: 'excellent'
    },
    {
      id: 'readability',
      name: 'Readability',
      icon: Target,
      score: 94,
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Clarity and understandability of code',
      issues: 1,
      status: 'excellent'
    },
    {
      id: 'scalability',
      name: 'Scalability',
      icon: TrendingUp,
      score: 73,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Ability to handle increased load',
      issues: 8,
      status: 'needs-improvement'
    }
  ];

  const overallScore = Math.round(dimensions.reduce((sum, dim) => sum + dim.score, 0) / dimensions.length);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { variant: 'default' as const, label: 'Excellent' };
    if (score >= 75) return { variant: 'secondary' as const, label: 'Good' };
    return { variant: 'destructive' as const, label: 'Needs Work' };
  };

  const runDimensionAnalysis = (dimensionId: string) => {
    setActiveAnalysis(dimensionId);
    setTimeout(() => {
      setActiveAnalysis(null);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Hexagon className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-medium text-foreground">6D Code Analysis</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Comprehensive evaluation across six critical dimensions of code quality
            </p>
          </div>
        </div>
      </div>

      {/* Overall Score Card */}
      <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overall Code Quality Score</p>
              <div className="flex items-center gap-3 mt-2">
                <span className={`text-3xl font-medium ${getScoreColor(overallScore)}`}>
                  {overallScore}
                </span>
                <div>
                  <Badge {...getScoreBadge(overallScore)}>
                    {getScoreBadge(overallScore).label}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    Based on 6 quality dimensions
                  </p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total Issues</p>
              <p className="text-2xl font-medium">
                {dimensions.reduce((sum, dim) => sum + dim.issues, 0)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="dimensions">Dimensions</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Dimension Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dimensions.map((dimension) => (
              <Card key={dimension.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${dimension.bgColor}`}>
                          <dimension.icon className={`h-5 w-5 ${dimension.color}`} />
                        </div>
                        <div>
                          <p className="font-medium">{dimension.name}</p>
                          <Badge 
                            variant={dimension.status === 'excellent' ? 'default' : 
                                    dimension.status === 'good' ? 'secondary' : 'destructive'}
                            className="text-xs mt-1"
                          >
                            {dimension.status === 'needs-improvement' ? 'Needs Work' : 
                             dimension.status.charAt(0).toUpperCase() + dimension.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => runDimensionAnalysis(dimension.id)}
                        disabled={activeAnalysis === dimension.id}
                        className="gap-2"
                      >
                        {activeAnalysis === dimension.id ? (
                          <RefreshCw className="h-4 w-4 animate-spin" />
                        ) : (
                          'Analyze'
                        )}
                      </Button>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Score</span>
                        <span className={`font-medium ${getScoreColor(dimension.score)}`}>
                          {dimension.score}/100
                        </span>
                      </div>
                      <Progress value={dimension.score} className="h-2" />
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {dimension.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Issues</span>
                        <span className={`text-sm font-medium ${
                          dimension.issues === 0 ? 'text-success' :
                          dimension.issues <= 3 ? 'text-warning' : 'text-destructive'
                        }`}>
                          {dimension.issues}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dimensions" className="space-y-6">
          {dimensions.map((dimension) => (
            <Card key={dimension.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <dimension.icon className={`h-5 w-5 ${dimension.color}`} />
                  {dimension.name}
                  <Badge 
                    variant={dimension.status === 'excellent' ? 'default' : 
                            dimension.status === 'good' ? 'secondary' : 'destructive'}
                  >
                    Score: {dimension.score}/100
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {dimension.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium mb-2">Current Score</p>
                      <div className="flex items-center gap-2">
                        <Progress value={dimension.score} className="h-2 flex-1" />
                        <span className={`text-sm font-medium ${getScoreColor(dimension.score)}`}>
                          {dimension.score}%
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Issues Found</p>
                      <p className="text-lg font-medium">{dimension.issues}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Status</p>
                      <Badge 
                        variant={dimension.status === 'excellent' ? 'default' : 
                                dimension.status === 'good' ? 'secondary' : 'destructive'}
                      >
                        {dimension.status === 'needs-improvement' ? 'Needs Work' : 
                         dimension.status.charAt(0).toUpperCase() + dimension.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Priority Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  dimension: 'Scalability',
                  priority: 'High',
                  title: 'Optimize database queries for better performance at scale',
                  impact: 'Will improve scalability score by ~15 points',
                  effort: 'Medium'
                },
                {
                  dimension: 'Performance',
                  priority: 'High',
                  title: 'Implement caching layer for frequently accessed data',
                  impact: 'Will improve performance score by ~12 points',
                  effort: 'High'
                },
                {
                  dimension: 'Security',
                  priority: 'Medium',
                  title: 'Add input validation for user-facing endpoints',
                  impact: 'Will improve security score by ~8 points',
                  effort: 'Low'
                },
                {
                  dimension: 'Correctness',
                  priority: 'Medium',
                  title: 'Add unit tests for edge cases in payment processing',
                  impact: 'Will improve correctness score by ~6 points',
                  effort: 'Medium'
                }
              ].map((rec, index) => (
                <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {rec.dimension}
                      </Badge>
                      <Badge 
                        variant={rec.priority === 'High' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {rec.priority} Priority
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {rec.effort} Effort
                      </Badge>
                    </div>
                    <p className="font-medium">{rec.title}</p>
                    <p className="text-sm text-muted-foreground">{rec.impact}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Apply Fix
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}