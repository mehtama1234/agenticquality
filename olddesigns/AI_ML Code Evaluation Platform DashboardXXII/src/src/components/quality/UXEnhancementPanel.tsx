import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Eye,
  Accessibility,
  Smartphone,
  Monitor,
  Clock,
  AlertTriangle,
  CheckCircle,
  Loader,
  MousePointer,
  Keyboard,
  Volume2,
  Palette,
  Wrench,
  Star,
  MessageSquare
} from 'lucide-react';

interface QualityIssue {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  fixTime: string;
  autoFixable: boolean;
  priority: number;
}

interface SystemHealth {
  uxIssues: {
    total: number;
    critical: number;
    fixable: number;
  };
}

interface AccessibilityAudit {
  category: string;
  score: number;
  issues: number;
  icon: React.ComponentType<{ className?: string }>;
  recommendations: string[];
}

interface LoadingStateAudit {
  component: string;
  hasLoadingState: boolean;
  hasErrorState: boolean;
  hasEmptyState: boolean;
  userFeedback: 'good' | 'poor' | 'missing';
}

interface UXEnhancementPanelProps {
  issues: QualityIssue[];
  systemHealth: SystemHealth;
  onFixIssue: (issueId: string) => void;
}

export function UXEnhancementPanel({
  issues,
  systemHealth,
  onFixIssue
}: UXEnhancementPanelProps) {
  const [accessibilityAudits] = useState<AccessibilityAudit[]>([
    {
      category: 'Keyboard Navigation',
      score: 65,
      issues: 8,
      icon: Keyboard,
      recommendations: [
        'Add focus indicators to custom dropdowns',
        'Implement arrow key navigation in lists',
        'Add skip links for main content areas'
      ]
    },
    {
      category: 'Screen Reader',
      score: 82,
      issues: 4,
      icon: Volume2,
      recommendations: [
        'Add ARIA labels to icon buttons',
        'Improve heading structure hierarchy',
        'Add live region announcements'
      ]
    },
    {
      category: 'Color Contrast',
      score: 91,
      issues: 2,
      icon: Palette,
      recommendations: [
        'Increase contrast for disabled button text',
        'Improve warning message visibility'
      ]
    },
    {
      category: 'Touch Targets',
      score: 75,
      issues: 6,
      icon: MousePointer,
      recommendations: [
        'Increase minimum touch target size to 44px',
        'Add spacing between adjacent buttons',
        'Improve mobile table interactions'
      ]
    }
  ]);

  const [loadingStateAudits] = useState<LoadingStateAudit[]>([
    {
      component: 'Model Comparison Table',
      hasLoadingState: false,
      hasErrorState: false,
      hasEmptyState: true,
      userFeedback: 'poor'
    },
    {
      component: 'Analysis Progress Bar',
      hasLoadingState: true,
      hasErrorState: true,
      hasEmptyState: true,
      userFeedback: 'good'
    },
    {
      component: 'Cost Dashboard Charts',
      hasLoadingState: true,
      hasErrorState: false,
      hasEmptyState: true,
      userFeedback: 'missing'
    },
    {
      component: 'Pattern Detection Grid',
      hasLoadingState: false,
      hasErrorState: true,
      hasEmptyState: false,
      userFeedback: 'poor'
    },
    {
      component: 'Benchmark Results',
      hasLoadingState: true,
      hasErrorState: true,
      hasEmptyState: true,
      userFeedback: 'good'
    }
  ]);

  const [responsiveIssues] = useState([
    {
      breakpoint: 'Mobile (320px)',
      issues: ['Text overflow in model cards', 'Button stacking problems'],
      severity: 'high'
    },
    {
      breakpoint: 'Tablet (768px)',
      issues: ['Chart legend cut off', 'Navigation menu collapse'],
      severity: 'medium'
    },
    {
      breakpoint: 'Desktop (1200px+)',
      issues: ['Excessive whitespace in sidebar'],
      severity: 'low'
    }
  ]);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getProgressColor = (score: number) => {
    if (score >= 90) return 'bg-success';
    if (score >= 70) return 'bg-warning';
    return 'bg-destructive';
  };

  const getFeedbackIcon = (feedback: string) => {
    switch (feedback) {
      case 'good':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'poor':
        return <AlertTriangle className="h-4 w-4 text-warning" />;
      case 'missing':
        return <MessageSquare className="h-4 w-4 text-muted-foreground" />;
      default:
        return null;
    }
  };

  const criticalIssues = issues.filter(issue => issue.severity === 'critical').length;
  const accessibilityIssues = issues.filter(issue => issue.category === 'accessibility').length;

  const overallAccessibilityScore = Math.round(
    accessibilityAudits.reduce((sum, audit) => sum + audit.score, 0) / accessibilityAudits.length
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg text-foreground">User Experience</h2>
          <p className="text-sm text-muted-foreground">
            Improve loading states, error handling, and accessibility
          </p>
        </div>
        <div className="flex items-center gap-2">
          {criticalIssues > 0 && (
            <Badge variant="destructive" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              {criticalIssues} Critical
            </Badge>
          )}
          {accessibilityIssues > 0 && (
            <Badge variant="secondary" className="gap-1">
              <Accessibility className="h-3 w-3" />
              {accessibilityIssues} A11y Issues
            </Badge>
          )}
        </div>
      </div>

      {/* UX Score Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Accessibility className="h-5 w-5" />
              Accessibility Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className={`text-2xl ${getScoreColor(overallAccessibilityScore)}`}>
                {overallAccessibilityScore}%
              </div>
              <Progress 
                value={overallAccessibilityScore} 
                className="h-3 mt-2 mb-3" 
              />
              <div className="text-xs text-muted-foreground">
                {accessibilityAudits.reduce((sum, audit) => sum + audit.issues, 0)} issues found
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Loader className="h-5 w-5" />
              Loading States
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-2xl text-warning">
                {loadingStateAudits.filter(audit => audit.hasLoadingState).length}/
                {loadingStateAudits.length}
              </div>
              <Progress 
                value={(loadingStateAudits.filter(audit => audit.hasLoadingState).length / loadingStateAudits.length) * 100} 
                className="h-3 mt-2 mb-3" 
              />
              <div className="text-xs text-muted-foreground">
                Components with loading states
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Smartphone className="h-5 w-5" />
              Mobile Experience
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-2xl text-warning">78%</div>
              <Progress value={78} className="h-3 mt-2 mb-3" />
              <div className="text-xs text-muted-foreground">
                {responsiveIssues.reduce((sum, item) => sum + item.issues.length, 0)} responsive issues
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accessibility Audit Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Accessibility className="h-5 w-5" />
            Accessibility Audit
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {accessibilityAudits.map((audit) => (
              <div
                key={audit.category}
                className="p-4 rounded-lg border"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <audit.icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <h4 className="text-sm font-medium text-foreground">
                        {audit.category}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {audit.issues} issues found
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg ${getScoreColor(audit.score)}`}>
                      {audit.score}%
                    </div>
                    <Progress 
                      value={audit.score} 
                      className="h-2 w-20" 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  {audit.recommendations.map((rec, index) => (
                    <div key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Loading State Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Loading State Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {loadingStateAudits.map((audit) => (
              <div
                key={audit.component}
                className="p-4 rounded-lg border"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-1">
                      {audit.component}
                    </h4>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1">
                        {audit.hasLoadingState ? (
                          <CheckCircle className="h-3 w-3 text-success" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 text-destructive" />
                        )}
                        <span>Loading</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {audit.hasErrorState ? (
                          <CheckCircle className="h-3 w-3 text-success" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 text-destructive" />
                        )}
                        <span>Error</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {audit.hasEmptyState ? (
                          <CheckCircle className="h-3 w-3 text-success" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 text-destructive" />
                        )}
                        <span>Empty</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {getFeedbackIcon(audit.userFeedback)}
                      <span className="text-xs text-muted-foreground capitalize">
                        {audit.userFeedback === 'missing' ? 'No Feedback' : `${audit.userFeedback} UX`}
                      </span>
                    </div>
                    <Button size="sm" className="gap-2">
                      <Wrench className="h-3 w-3" />
                      Fix
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Responsive Design Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Responsive Design
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {responsiveIssues.map((item) => (
              <div
                key={item.breakpoint}
                className={`p-4 rounded-lg border ${
                  item.severity === 'high' ? 'border-destructive/20 bg-destructive/5' :
                  item.severity === 'medium' ? 'border-warning/20 bg-warning/5' :
                  'border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">
                    {item.breakpoint}
                  </h4>
                  <Badge 
                    variant={
                      item.severity === 'high' ? 'destructive' :
                      item.severity === 'medium' ? 'secondary' : 'outline'
                    }
                    className="text-xs"
                  >
                    {item.severity}
                  </Badge>
                </div>
                <div className="space-y-1">
                  {item.issues.map((issue, index) => (
                    <div key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{issue}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* UX Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            User Experience Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          {issues.length > 0 ? (
            <div className="space-y-4">
              {issues.map((issue) => (
                <div
                  key={issue.id}
                  className="p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        issue.severity === 'critical' ? 'bg-destructive' :
                        issue.severity === 'high' ? 'bg-warning' :
                        'bg-primary'
                      }`} />
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          {issue.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mb-2">
                          {issue.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          <strong>Impact:</strong> {issue.impact}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">Fix Time</div>
                        <div className="text-sm text-foreground">{issue.fixTime}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={issue.severity === 'critical' ? 'destructive' : 'secondary'}
                          className="text-xs"
                        >
                          {issue.severity}
                        </Badge>
                        {issue.autoFixable && (
                          <Badge variant="outline" className="text-xs">
                            Auto-Fix
                          </Badge>
                        )}
                        <Button
                          size="sm"
                          onClick={() => onFixIssue(issue.id)}
                          className="gap-2"
                        >
                          <Wrench className="h-3 w-3" />
                          Fix Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Star className="h-12 w-12 mx-auto text-success mb-4" />
              <h3 className="text-lg text-foreground mb-2">Excellent User Experience</h3>
              <p className="text-sm text-muted-foreground">
                No UX issues detected. All components have proper states and accessibility features.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick UX Improvements */}
      <Card className="bg-muted/20">
        <CardContent className="p-6">
          <h3 className="text-base font-medium text-foreground mb-4">Quick UX Improvements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="gap-2 justify-start">
              <Loader className="h-4 w-4" />
              Add Loading States
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Keyboard className="h-4 w-4" />
              Fix Keyboard Navigation
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Palette className="h-4 w-4" />
              Improve Color Contrast
            </Button>
            <Button variant="outline" className="gap-2 justify-start">
              <Smartphone className="h-4 w-4" />
              Optimize Mobile Layout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}