import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Code2, 
  Shield, 
  Zap, 
  Bug, 
  CheckCircle2, 
  AlertTriangle, 
  FileText,
  Target,
  BarChart3,
  RefreshCw,
  Play
} from 'lucide-react';

export default function CodeAnalysisPanel() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    // Simulate analysis progress
    const interval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const analysisResults = [
    {
      category: 'Security',
      icon: Shield,
      issues: 3,
      severity: 'high',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10'
    },
    {
      category: 'Performance',
      icon: Zap,
      issues: 7,
      severity: 'medium',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      category: 'Quality',
      icon: Target,
      issues: 12,
      severity: 'low',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted/10'
    },
    {
      category: 'Bugs',
      icon: Bug,
      issues: 2,
      severity: 'high',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10'
    }
  ];

  const codeMetrics = [
    { label: 'Lines of Code', value: '12,847', change: '+156' },
    { label: 'Test Coverage', value: '87%', change: '+2%' },
    { label: 'Code Quality Score', value: '8.2/10', change: '+0.3' },
    { label: 'Technical Debt', value: '23 hrs', change: '-2 hrs' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-medium text-foreground">CodeLens Analysis Panel</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Real-time code analysis with AI-powered insights and recommendations
            </p>
          </div>
          <Button 
            onClick={runAnalysis} 
            disabled={isAnalyzing}
            className="gap-2"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Run Analysis
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Analysis in Progress</p>
                <p className="text-sm text-muted-foreground">{analysisProgress}%</p>
              </div>
              <Progress value={analysisProgress} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Scanning codebase for issues, patterns, and optimization opportunities...
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="issues">Issues</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Analysis Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {analysisResults.map((result) => (
              <Card key={result.category}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${result.bgColor}`}>
                      <result.icon className={`h-5 w-5 ${result.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{result.category}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-lg font-medium">{result.issues}</p>
                        <Badge 
                          variant={result.severity === 'high' ? 'destructive' : 
                                  result.severity === 'medium' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {result.severity}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Code Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Code Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {codeMetrics.map((metric) => (
                  <div key={metric.label} className="space-y-2">
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="text-lg font-medium">{metric.value}</p>
                    <p className="text-xs text-success">{metric.change}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="issues" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Critical Issues</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  type: 'Security',
                  title: 'Potential SQL injection vulnerability',
                  file: 'database/query.js:127',
                  severity: 'high'
                },
                {
                  type: 'Performance',
                  title: 'Inefficient database query in user dashboard',
                  file: 'dashboard/users.js:45',
                  severity: 'medium'
                },
                {
                  type: 'Bug',
                  title: 'Null reference exception possible',
                  file: 'utils/helpers.js:89',
                  severity: 'high'
                }
              ].map((issue, index) => (
                <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {issue.type}
                      </Badge>
                      <Badge 
                        variant={issue.severity === 'high' ? 'destructive' : 'default'}
                        className="text-xs"
                      >
                        {issue.severity}
                      </Badge>
                    </div>
                    <p className="font-medium">{issue.title}</p>
                    <p className="text-sm text-muted-foreground">{issue.file}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Fix
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Code Quality Distribution</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Excellent</span>
                      <span className="text-sm">45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Good</span>
                      <span className="text-sm">35%</span>
                    </div>
                    <Progress value={35} className="h-2" />
                  </div>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Needs Improvement</span>
                      <span className="text-sm">20%</span>
                    </div>
                    <Progress value={20} className="h-2" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Analysis Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: 'Security Audit Report',
                    date: '2024-01-15',
                    type: 'Security',
                    status: 'completed'
                  },
                  {
                    name: 'Performance Analysis',
                    date: '2024-01-14',
                    type: 'Performance',
                    status: 'completed'
                  },
                  {
                    name: 'Code Quality Assessment',
                    date: '2024-01-13',
                    type: 'Quality',
                    status: 'completed'
                  }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium">{report.name}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {report.type}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{report.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <Button variant="outline" size="sm">
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}