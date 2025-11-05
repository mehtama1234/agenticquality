import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  BarChart3, 
  Download, 
  Wrench, 
  TrendingUp, 
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  Info,
  XCircle,
  Shield,
  Zap,
  Code,
  TestTube,
  Building,
  Globe
} from 'lucide-react';

interface AnalysisIssue {
  id: string;
  line: number;
  column?: number;
  severity: 'critical' | 'warning' | 'info' | 'success';
  category: string;
  analyzer: string;
  title: string;
  message: string;
  suggestions: string[];
  codeExample?: string;
  documentation?: string;
  canAutoFix: boolean;
}

interface AnalysisResult {
  analyzer: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  issues: AnalysisIssue[];
  metrics?: {
    linesAnalyzed: number;
    timeElapsed: number;
    coverage: number;
  };
}

interface AnalysisSummaryDashboardProps {
  results: AnalysisResult[];
  selectedAnalyzers: string[];
  onExportReport: () => void;
  onFixAllCritical: () => void;
}

const categoryIcons = {
  security: Shield,
  performance: Zap,
  'code-quality': Code,
  testing: TestTube,
  architecture: Building,
  'web-standards': Globe
};

export function AnalysisSummaryDashboard({
  results,
  selectedAnalyzers,
  onExportReport,
  onFixAllCritical
}: AnalysisSummaryDashboardProps) {
  // Calculate summary statistics
  const totalIssues = results.reduce((sum, result) => sum + result.issues.length, 0);
  const criticalIssues = results.reduce((sum, result) => 
    sum + result.issues.filter(issue => issue.severity === 'critical').length, 0
  );
  const warningIssues = results.reduce((sum, result) => 
    sum + result.issues.filter(issue => issue.severity === 'warning').length, 0
  );
  const infoIssues = results.reduce((sum, result) => 
    sum + result.issues.filter(issue => issue.severity === 'info').length, 0
  );
  const fixableIssues = results.reduce((sum, result) => 
    sum + result.issues.filter(issue => issue.canAutoFix).length, 0
  );

  const totalLinesAnalyzed = results.reduce((sum, result) => 
    sum + (result.metrics?.linesAnalyzed || 0), 0
  );
  const avgCoverage = results.length > 0 
    ? results.reduce((sum, result) => sum + (result.metrics?.coverage || 0), 0) / results.length
    : 0;
  const totalTimeElapsed = results.reduce((sum, result) => 
    sum + (result.metrics?.timeElapsed || 0), 0
  );

  // Group issues by category
  const issuesByCategory = results.reduce((acc, result) => {
    result.issues.forEach(issue => {
      if (!acc[issue.category]) {
        acc[issue.category] = [];
      }
      acc[issue.category].push(issue);
    });
    return acc;
  }, {} as Record<string, AnalysisIssue[]>);

  // Top issues by frequency
  const issueFrequency = results.reduce((acc, result) => {
    result.issues.forEach(issue => {
      const key = issue.title;
      acc[key] = (acc[key] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const topIssues = Object.entries(issueFrequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  if (results.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg text-foreground mb-2">No Analysis Results</h3>
          <p className="text-sm text-muted-foreground">
            Run some analyzers to see summary statistics here
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg text-foreground">Analysis Summary</h2>
          <p className="text-sm text-muted-foreground">
            Overview of {results.length} analyzer results
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={onExportReport}
            className="gap-2"
            size="sm"
          >
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          {criticalIssues > 0 && (
            <Button
              onClick={onFixAllCritical}
              className="gap-2"
              size="sm"
            >
              <Wrench className="h-4 w-4" />
              Fix All Critical
            </Button>
          )}
        </div>
      </div>

      {/* Main Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-destructive/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <XCircle className="h-8 w-8 text-destructive" />
              <div>
                <div className="text-2xl font-bold text-destructive">{criticalIssues}</div>
                <div className="text-sm text-muted-foreground">Critical Issues</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-warning/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-warning" />
              <div>
                <div className="text-2xl font-bold text-warning">{warningIssues}</div>
                <div className="text-sm text-muted-foreground">Warnings</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Info className="h-8 w-8 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">{infoIssues}</div>
                <div className="text-sm text-muted-foreground">Info</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-success/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-success" />
              <div>
                <div className="text-2xl font-bold text-success">{selectedAnalyzers.length - totalIssues}</div>
                <div className="text-sm text-muted-foreground">Passed</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analysis Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Code Coverage</span>
                <span className="text-sm font-medium">{avgCoverage.toFixed(1)}%</span>
              </div>
              <Progress value={avgCoverage} className="h-2" />
              <div className="text-xs text-muted-foreground">
                {totalLinesAnalyzed.toLocaleString()} lines analyzed
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold">{(totalTimeElapsed / 1000).toFixed(1)}s</div>
              <div className="text-sm text-muted-foreground">Total analysis time</div>
              <div className="text-xs text-muted-foreground">
                Avg: {(totalTimeElapsed / results.length / 1000).toFixed(1)}s per analyzer
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Quick Fixes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-success">{fixableIssues}</div>
              <div className="text-sm text-muted-foreground">Auto-fixable issues</div>
              <div className="text-xs text-muted-foreground">
                {totalIssues > 0 ? Math.round((fixableIssues / totalIssues) * 100) : 0}% of all issues
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Issues by Category */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Issues by Category
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(issuesByCategory).map(([category, issues]) => {
              const CategoryIcon = categoryIcons[category as keyof typeof categoryIcons] || Code;
              const criticalCount = issues.filter(i => i.severity === 'critical').length;
              const warningCount = issues.filter(i => i.severity === 'warning').length;
              
              return (
                <div key={category} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <CategoryIcon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium capitalize">{category.replace('-', ' ')}</div>
                      <div className="text-sm text-muted-foreground">
                        {issues.length} issue{issues.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {criticalCount > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {criticalCount} critical
                      </Badge>
                    )}
                    {warningCount > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {warningCount} warning
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Issues */}
      {topIssues.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Most Common Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topIssues.map(([title, count], index) => (
                <div key={title} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{title}</div>
                      <div className="text-sm text-muted-foreground">
                        Found {count} time{count !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {count}x
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}