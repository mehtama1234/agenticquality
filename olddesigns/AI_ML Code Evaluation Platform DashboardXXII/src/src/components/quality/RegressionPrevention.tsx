import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Checkbox } from '../../components/ui/checkbox';
import { 
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  GitBranch,
  TestTube,
  Zap,
  Clock,
  TrendingDown
} from 'lucide-react';

interface QualityGate {
  id: string;
  name: string;
  description: string;
  type: 'performance' | 'security' | 'accessibility' | 'reliability' | 'coverage';
  status: 'passed' | 'failed' | 'warning' | 'pending';
  threshold: number;
  currentValue: number;
  unit: string;
  blocking: boolean;
  enabled: boolean;
}

interface TestSuggestion {
  id: string;
  title: string;
  description: string;
  type: 'unit' | 'integration' | 'e2e' | 'performance' | 'security';
  priority: 'high' | 'medium' | 'low';
  estimatedTime: string;
  coverage: string[];
}

interface BreakingChange {
  id: string;
  type: 'api' | 'ui' | 'behavior' | 'performance';
  severity: 'critical' | 'major' | 'minor';
  description: string;
  affectedComponents: string[];
  detectedAt: Date;
  confidence: number;
}

interface RollbackOption {
  id: string;
  version: string;
  deployedAt: Date;
  status: 'stable' | 'unstable' | 'unknown';
  changes: string[];
  rollbackTime: string;
}

interface RegressionPreventionProps {
  onConfigureGates?: () => void;
  onRunTests?: (type: string) => void;
  onInitiateRollback?: (version: string) => void;
  onViewReport?: () => void;
}

export function RegressionPrevention({
  onConfigureGates,
  onRunTests,
  onInitiateRollback,
  onViewReport
}: RegressionPreventionProps) {
  const [activeTab, setActiveTab] = useState<'gates' | 'tests' | 'changes' | 'rollback'>('gates');
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const qualityGates: QualityGate[] = [
    {
      id: 'response-time',
      name: 'Response Time',
      description: 'API endpoints must respond within threshold',
      type: 'performance',
      status: 'passed',
      threshold: 500,
      currentValue: 380,
      unit: 'ms',
      blocking: true,
      enabled: true
    },
    {
      id: 'error-rate',
      name: 'Error Rate',
      description: 'Error rate must stay below threshold',
      type: 'reliability',
      status: 'warning',
      threshold: 2,
      currentValue: 2.1,
      unit: '%',
      blocking: true,
      enabled: true
    },
    {
      id: 'security-score',
      name: 'Security Score',
      description: 'No critical security vulnerabilities',
      type: 'security',
      status: 'passed',
      threshold: 90,
      currentValue: 95,
      unit: '/100',
      blocking: true,
      enabled: true
    },
    {
      id: 'accessibility',
      name: 'Accessibility',
      description: 'WCAG 2.1 AA compliance',
      type: 'accessibility',
      status: 'failed',
      threshold: 95,
      currentValue: 78,
      unit: '/100',
      blocking: false,
      enabled: true
    },
    {
      id: 'test-coverage',
      name: 'Test Coverage',
      description: 'Minimum test coverage required',
      type: 'coverage',
      status: 'passed',
      threshold: 80,
      currentValue: 92,
      unit: '%',
      blocking: true,
      enabled: true
    }
  ];

  const testSuggestions: TestSuggestion[] = [
    {
      id: 'api-error-handling',
      title: 'API Error Handling Tests',
      description: 'Add tests for error scenarios in payment processing API',
      type: 'integration',
      priority: 'high',
      estimatedTime: '2 hours',
      coverage: ['payment-api', 'error-handling', 'user-flow']
    },
    {
      id: 'mobile-responsive',
      title: 'Mobile Responsive Tests',
      description: 'Ensure model comparison table works on mobile devices',
      type: 'e2e',
      priority: 'medium',
      estimatedTime: '3 hours',
      coverage: ['responsive-design', 'mobile-ui', 'table-component']
    },
    {
      id: 'performance-regression',
      title: 'Performance Regression Tests',
      description: 'Monitor dashboard load times under various conditions',
      type: 'performance',
      priority: 'high',
      estimatedTime: '1 hour',
      coverage: ['dashboard', 'load-performance', 'user-experience']
    },
    {
      id: 'accessibility-audit',
      title: 'Accessibility Audit Tests',
      description: 'Automated testing for keyboard navigation and screen readers',
      type: 'integration',
      priority: 'medium',
      estimatedTime: '4 hours',
      coverage: ['accessibility', 'keyboard-nav', 'screen-reader']
    }
  ];

  const breakingChanges: BreakingChange[] = [
    {
      id: 'api-response-format',
      type: 'api',
      severity: 'major',
      description: 'Analysis API response format changed, may break client integrations',
      affectedComponents: ['analysis-api', 'dashboard', 'results-viewer'],
      detectedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      confidence: 85
    },
    {
      id: 'button-style-change',
      type: 'ui',
      severity: 'minor',
      description: 'Primary button styling updated, may affect user muscle memory',
      affectedComponents: ['button-component', 'forms', 'modals'],
      detectedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      confidence: 92
    },
    {
      id: 'performance-degradation',
      type: 'performance',
      severity: 'critical',
      description: 'Dashboard load time increased by 40% after last deployment',
      affectedComponents: ['dashboard', 'chart-components', 'data-fetching'],
      detectedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      confidence: 98
    }
  ];

  const rollbackOptions: RollbackOption[] = [
    {
      id: 'v2.1.4',
      version: 'v2.1.4',
      deployedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      status: 'stable',
      changes: ['Bug fixes', 'Performance improvements', 'Security updates'],
      rollbackTime: '5 minutes'
    },
    {
      id: 'v2.1.3',
      version: 'v2.1.3',
      deployedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      status: 'stable',
      changes: ['New analytics features', 'UI improvements', 'API enhancements'],
      rollbackTime: '8 minutes'
    },
    {
      id: 'v2.1.2',
      version: 'v2.1.2',
      deployedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
      status: 'unknown',
      changes: ['Database migration', 'Breaking changes', 'New dependencies'],
      rollbackTime: '15 minutes'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'failed': return <XCircle className="h-4 w-4 text-destructive" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-warning" />;
      case 'pending': return <Clock className="h-4 w-4 text-muted-foreground" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-destructive';
      case 'major': return 'text-warning';
      case 'minor': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'unit': return '🧪';
      case 'integration': return '🔗';
      case 'e2e': return '🎭';
      case 'performance': return '⚡';
      case 'security': return '🔒';
      default: return '🧪';
    }
  };

  const passedGates = qualityGates.filter(gate => gate.status === 'passed').length;
  const failedGates = qualityGates.filter(gate => gate.status === 'failed').length;
  const warningGates = qualityGates.filter(gate => gate.status === 'warning').length;
  const criticalChanges = breakingChanges.filter(change => change.severity === 'critical').length;

  const formatTimeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Regression Prevention</CardTitle>
            {criticalChanges > 0 && (
              <Badge variant="destructive" className="text-xs">
                {criticalChanges} Critical
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={isMonitoring ? "default" : "outline"}
              size="sm"
              onClick={() => setIsMonitoring(!isMonitoring)}
              className="gap-2"
            >
              {isMonitoring ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isMonitoring ? 'Monitoring' : 'Paused'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onViewReport}
              className="gap-2"
            >
              <TrendingDown className="h-4 w-4" />
              Report
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-success">{passedGates}</div>
            <div className="text-xs text-muted-foreground">Gates Passed</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-destructive">{failedGates}</div>
            <div className="text-xs text-muted-foreground">Gates Failed</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-warning">{warningGates}</div>
            <div className="text-xs text-muted-foreground">Warnings</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-destructive">{criticalChanges}</div>
            <div className="text-xs text-muted-foreground">Critical Issues</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b">
          <button
            className={`px-4 py-2 text-sm border-b-2 transition-colors ${
              activeTab === 'gates' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('gates')}
          >
            Quality Gates
          </button>
          <button
            className={`px-4 py-2 text-sm border-b-2 transition-colors ${
              activeTab === 'tests' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('tests')}
          >
            Test Suggestions
          </button>
          <button
            className={`px-4 py-2 text-sm border-b-2 transition-colors ${
              activeTab === 'changes' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('changes')}
          >
            Breaking Changes
          </button>
          <button
            className={`px-4 py-2 text-sm border-b-2 transition-colors ${
              activeTab === 'rollback' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('rollback')}
          >
            Rollback Options
          </button>
        </div>

        {/* Quality Gates Tab */}
        {activeTab === 'gates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-foreground">Pre-deployment Quality Gates</h4>
              <Button variant="outline" size="sm" onClick={onConfigureGates}>
                Configure Gates
              </Button>
            </div>
            
            <div className="space-y-3">
              {qualityGates.map((gate) => (
                <div key={gate.id} className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(gate.status)}
                      <div>
                        <h5 className="text-sm font-medium text-foreground">{gate.name}</h5>
                        <p className="text-xs text-muted-foreground">{gate.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {gate.blocking && (
                        <Badge variant="outline" className="text-xs">
                          Blocking
                        </Badge>
                      )}
                      <Checkbox checked={gate.enabled} readOnly />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Current: {gate.currentValue}{gate.unit}</span>
                    <span>Threshold: {gate.threshold}{gate.unit}</span>
                    <span className={gate.currentValue <= gate.threshold || gate.type === 'coverage' || gate.type === 'security' ? 'text-success' : 'text-destructive'}>
                      {gate.type === 'performance' || gate.type === 'reliability' 
                        ? gate.currentValue <= gate.threshold ? 'Within limits' : 'Exceeds threshold'
                        : gate.currentValue >= gate.threshold ? 'Meets requirement' : 'Below threshold'
                      }
                    </span>
                  </div>

                  {gate.status !== 'passed' && (
                    <div className="mt-2 p-2 rounded border bg-muted/50">
                      <p className="text-xs text-muted-foreground">
                        {gate.status === 'failed' ? 'This gate is blocking deployment.' : 'Warning: Monitor this metric closely.'}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Test Suggestions Tab */}
        {activeTab === 'tests' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-foreground">Automated Testing Suggestions</h4>
              <Button variant="outline" size="sm" onClick={() => onRunTests?.('all')}>
                Run All Tests
              </Button>
            </div>
            
            <div className="space-y-3">
              {testSuggestions.map((suggestion) => (
                <div key={suggestion.id} className="p-4 rounded-lg border">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start gap-3">
                      <div className="text-lg">{getTypeIcon(suggestion.type)}</div>
                      <div>
                        <h5 className="text-sm font-medium text-foreground">{suggestion.title}</h5>
                        <p className="text-xs text-muted-foreground mb-2">{suggestion.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Type: {suggestion.type}</span>
                          <span>Time: {suggestion.estimatedTime}</span>
                          <Badge 
                            variant={suggestion.priority === 'high' ? 'destructive' : suggestion.priority === 'medium' ? 'warning' : 'secondary'}
                            className="text-xs"
                          >
                            {suggestion.priority}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => onRunTests?.(suggestion.type)}
                      className="gap-2"
                    >
                      <TestTube className="h-3 w-3" />
                      Implement
                    </Button>
                  </div>
                  
                  <div className="mt-3">
                    <div className="text-xs text-muted-foreground mb-1">Coverage areas:</div>
                    <div className="flex flex-wrap gap-1">
                      {suggestion.coverage.map((area) => (
                        <Badge key={area} variant="outline" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Breaking Changes Tab */}
        {activeTab === 'changes' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground">Breaking Change Detection</h4>
            
            <div className="space-y-3">
              {breakingChanges.map((change) => (
                <div key={change.id} className="p-4 rounded-lg border">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge 
                          variant={change.severity === 'critical' ? 'destructive' : change.severity === 'major' ? 'warning' : 'secondary'}
                          className="text-xs"
                        >
                          {change.severity}
                        </Badge>
                        <span className="text-xs text-muted-foreground capitalize">
                          {change.type} change
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatTimeAgo(change.detectedAt)}
                        </span>
                      </div>
                      <h5 className="text-sm font-medium text-foreground mb-1">
                        {change.description}
                      </h5>
                      <div className="text-xs text-muted-foreground">
                        Confidence: {change.confidence}%
                      </div>
                    </div>
                    {change.severity === 'critical' && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onInitiateRollback?.('latest')}
                        className="gap-2"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Rollback
                      </Button>
                    )}
                  </div>
                  
                  <div className="mt-3">
                    <div className="text-xs text-muted-foreground mb-1">Affected components:</div>
                    <div className="flex flex-wrap gap-1">
                      {change.affectedComponents.map((component) => (
                        <Badge key={component} variant="outline" className="text-xs">
                          {component}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rollback Options Tab */}
        {activeTab === 'rollback' && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground">Rollback Mechanisms</h4>
            
            <div className="space-y-3">
              {rollbackOptions.map((option) => (
                <div key={option.id} className="p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <GitBranch className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <h5 className="text-sm font-medium text-foreground">{option.version}</h5>
                        <p className="text-xs text-muted-foreground">
                          Deployed {formatTimeAgo(option.deployedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={option.status === 'stable' ? 'default' : option.status === 'unstable' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {option.status}
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onInitiateRollback?.(option.version)}
                        disabled={option.status === 'unstable'}
                        className="gap-2"
                      >
                        <ArrowLeft className="h-3 w-3" />
                        Rollback ({option.rollbackTime})
                      </Button>
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    <div className="mb-1">Changes in this version:</div>
                    <ul className="list-disc list-inside space-y-1">
                      {option.changes.map((change, index) => (
                        <li key={index}>{change}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Global Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="text-xs text-muted-foreground">
            {isMonitoring ? 'Actively monitoring for regressions' : 'Monitoring paused'}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              {showAdvanced ? 'Simple View' : 'Advanced'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}