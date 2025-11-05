import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Shield, 
  Zap, 
  Code, 
  TestTube, 
  Building, 
  Globe,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Target,
  Clock,
  Wrench,
  Eye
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

interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  analyzers: Array<{
    id: string;
    name: string;
    implemented: boolean;
  }>;
}

interface CategorySpecificWidgetsProps {
  categories: Record<string, Category>;
  results: AnalysisResult[];
  selectedAnalyzers: string[];
}

export function CategorySpecificWidgets({
  categories,
  results,
  selectedAnalyzers
}: CategorySpecificWidgetsProps) {
  // Group results by category
  const resultsByCategory = results.reduce((acc, result) => {
    result.issues.forEach(issue => {
      if (!acc[issue.category]) {
        acc[issue.category] = [];
      }
      acc[issue.category].push(issue);
    });
    return acc;
  }, {} as Record<string, AnalysisIssue[]>);

  // Calculate category-specific metrics
  const getCategoryMetrics = (categoryId: string) => {
    const issues = resultsByCategory[categoryId] || [];
    const critical = issues.filter(i => i.severity === 'critical').length;
    const warning = issues.filter(i => i.severity === 'warning').length;
    const info = issues.filter(i => i.severity === 'info').length;
    const fixable = issues.filter(i => i.canAutoFix).length;
    
    return { total: issues.length, critical, warning, info, fixable };
  };

  const renderSecurityWidget = () => {
    const metrics = getCategoryMetrics('security');
    const securityScore = Math.max(0, 10 - (metrics.critical * 2) - metrics.warning);
    
    return (
      <Card className="border-destructive/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-destructive" />
            Security Score: {securityScore.toFixed(1)}/10
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">Vulnerabilities Found:</div>
            {metrics.total > 0 ? (
              <div className="space-y-1">
                {metrics.critical > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-destructive">• Critical vulnerabilities</span>
                    <Badge variant="destructive">{metrics.critical}</Badge>
                  </div>
                )}
                {metrics.warning > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-warning">• Security warnings</span>
                    <Badge variant="secondary">{metrics.warning}</Badge>
                  </div>
                )}
                {metrics.info > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">• Security recommendations</span>
                    <Badge variant="outline">{metrics.info}</Badge>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle className="h-4 w-4" />
                No security issues detected
              </div>
            )}
          </div>
          
          {metrics.fixable > 0 && (
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Quick Fixes Available:</span>
                <span className="text-sm font-medium">{metrics.fixable}/{metrics.total}</span>
              </div>
              <Button className="w-full gap-2" size="sm">
                <Wrench className="h-4 w-4" />
                Apply Security Fixes
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderPerformanceWidget = () => {
    const metrics = getCategoryMetrics('performance');
    const performanceScore = Math.max(0, 10 - (metrics.critical * 1.5) - (metrics.warning * 0.5));
    const estimatedImprovement = metrics.total > 0 ? Math.min(80, metrics.total * 15) : 0;
    
    return (
      <Card className="border-warning/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-warning" />
            Performance Score: {performanceScore.toFixed(1)}/10
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">Issues Found:</div>
            {metrics.total > 0 ? (
              <div className="space-y-1">
                {metrics.critical > 0 && (
                  <div className="text-sm text-destructive">
                    • Critical performance bottlenecks ({metrics.critical})
                  </div>
                )}
                {metrics.warning > 0 && (
                  <div className="text-sm text-warning">
                    • Performance warnings ({metrics.warning})
                  </div>
                )}
                {metrics.info > 0 && (
                  <div className="text-sm text-muted-foreground">
                    • Optimization opportunities ({metrics.info})
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle className="h-4 w-4" />
                No performance issues detected
              </div>
            )}
          </div>

          {estimatedImprovement > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Estimated Speed Improvement:</span>
                <span className="text-sm font-medium text-success">{estimatedImprovement}%</span>
              </div>
              <Progress value={estimatedImprovement} className="h-2" />
            </div>
          )}
          
          {metrics.total > 0 && (
            <Button className="w-full gap-2" size="sm">
              <Target className="h-4 w-4" />
              Optimize Code
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderCodeQualityWidget = () => {
    const metrics = getCategoryMetrics('code-quality');
    const qualityScore = Math.max(0, 10 - (metrics.critical * 1) - (metrics.warning * 0.3));
    const maintainability = qualityScore > 8 ? 'Excellent' : qualityScore > 6 ? 'Good' : qualityScore > 4 ? 'Fair' : 'Poor';
    
    return (
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="h-5 w-5 text-primary" />
            Quality Score: {qualityScore.toFixed(1)}/10
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">Areas for Improvement:</div>
            {metrics.total > 0 ? (
              <div className="space-y-1">
                {metrics.critical > 0 && (
                  <div className="text-sm text-destructive">
                    • Code complexity issues ({metrics.critical})
                  </div>
                )}
                {metrics.warning > 0 && (
                  <div className="text-sm text-warning">
                    • Code quality warnings ({metrics.warning})
                  </div>
                )}
                {metrics.info > 0 && (
                  <div className="text-sm text-muted-foreground">
                    • Improvement suggestions ({metrics.info})
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle className="h-4 w-4" />
                Code quality looks great!
              </div>
            )}
          </div>

          <div className="flex items-center justify-between py-2 border-t border-border">
            <span className="text-sm">Maintainability:</span>
            <Badge 
              variant={maintainability === 'Excellent' || maintainability === 'Good' ? 'default' : 'secondary'}
              className="text-xs"
            >
              {maintainability}
            </Badge>
          </div>
          
          {metrics.total > 0 && (
            <Button className="w-full gap-2" size="sm">
              <Code className="h-4 w-4" />
              Refactor Suggestions
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderTestingWidget = () => {
    const metrics = getCategoryMetrics('testing');
    const testScore = Math.max(0, 10 - (metrics.critical * 2) - (metrics.warning * 0.5));
    
    return (
      <Card className="border-success/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TestTube className="h-5 w-5 text-success" />
            Test Score: {testScore.toFixed(1)}/10
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">Testing Issues:</div>
            {metrics.total > 0 ? (
              <div className="space-y-1">
                {metrics.critical > 0 && (
                  <div className="text-sm text-destructive">
                    • Missing critical tests ({metrics.critical})
                  </div>
                )}
                {metrics.warning > 0 && (
                  <div className="text-sm text-warning">
                    • Test quality issues ({metrics.warning})
                  </div>
                )}
                {metrics.info > 0 && (
                  <div className="text-sm text-muted-foreground">
                    • Test improvements ({metrics.info})
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle className="h-4 w-4" />
                Test coverage looks good
              </div>
            )}
          </div>
          
          {metrics.total > 0 && (
            <Button className="w-full gap-2" size="sm">
              <TestTube className="h-4 w-4" />
              Improve Tests
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderArchitectureWidget = () => {
    const metrics = getCategoryMetrics('architecture');
    const archScore = Math.max(0, 10 - (metrics.critical * 1.5) - (metrics.warning * 0.5));
    
    return (
      <Card className="border-secondary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-secondary-foreground" />
            Architecture Score: {archScore.toFixed(1)}/10
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">Architecture Issues:</div>
            {metrics.total > 0 ? (
              <div className="space-y-1">
                {metrics.critical > 0 && (
                  <div className="text-sm text-destructive">
                    • Critical architecture flaws ({metrics.critical})
                  </div>
                )}
                {metrics.warning > 0 && (
                  <div className="text-sm text-warning">
                    • Design improvements needed ({metrics.warning})
                  </div>
                )}
                {metrics.info > 0 && (
                  <div className="text-sm text-muted-foreground">
                    • Architecture suggestions ({metrics.info})
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle className="h-4 w-4" />
                Architecture is well-structured
              </div>
            )}
          </div>
          
          {metrics.total > 0 && (
            <Button className="w-full gap-2" size="sm">
              <Building className="h-4 w-4" />
              Review Architecture
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderWebStandardsWidget = () => {
    const metrics = getCategoryMetrics('web-standards');
    const accessibilityScore = Math.max(0, 10 - (metrics.critical * 2) - metrics.warning);
    
    return (
      <Card className="border-accent/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-accent" />
            Accessibility Score: {accessibilityScore.toFixed(1)}/10
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">Accessibility Issues:</div>
            {metrics.total > 0 ? (
              <div className="space-y-1">
                {metrics.critical > 0 && (
                  <div className="text-sm text-destructive">
                    • Critical accessibility barriers ({metrics.critical})
                  </div>
                )}
                {metrics.warning > 0 && (
                  <div className="text-sm text-warning">
                    • Accessibility warnings ({metrics.warning})
                  </div>
                )}
                {metrics.info > 0 && (
                  <div className="text-sm text-muted-foreground">
                    • Accessibility improvements ({metrics.info})
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle className="h-4 w-4" />
                Good accessibility compliance
              </div>
            )}
          </div>
          
          {metrics.total > 0 && (
            <Button className="w-full gap-2" size="sm">
              <Eye className="h-4 w-4" />
              Fix Accessibility
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg text-foreground">Category Analysis</h2>
        <p className="text-sm text-muted-foreground">
          Detailed insights for each analyzer category
        </p>
      </div>

      {/* Category Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {renderSecurityWidget()}
        {renderPerformanceWidget()}
        {renderCodeQualityWidget()}
        {renderTestingWidget()}
        {renderArchitectureWidget()}
        {renderWebStandardsWidget()}
      </div>

      {/* Overall Summary */}
      <Card className="bg-muted/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Overall Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {Object.entries(categories).map(([categoryId, category]) => {
              const metrics = getCategoryMetrics(categoryId);
              const CategoryIcon = category.icon;
              const hasIssues = metrics.total > 0;
              
              return (
                <div key={categoryId} className="text-center p-3 rounded-lg border">
                  <CategoryIcon className={`h-6 w-6 mx-auto mb-2 ${
                    hasIssues ? 'text-warning' : 'text-success'
                  }`} />
                  <div className="text-sm font-medium capitalize">
                    {category.name.replace('-', ' ')}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {hasIssues ? `${metrics.total} issues` : 'Passed'}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}