import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Wifi,
  Zap,
  Eye,
  Wrench,
  TrendingUp,
  Shield,
  Database,
  Gauge,
  RefreshCw,
  ExternalLink,
  Target,
  Lightbulb,
  BarChart3,
  Settings,
  FileText,
  Calendar,
  HelpCircle,
  Download
} from 'lucide-react';

import { SystemReliabilityPanel } from './SystemReliabilityPanel';
import { PerformanceOptimizationPanel } from './PerformanceOptimizationPanel';
import { UXEnhancementPanel } from './UXEnhancementPanel';
import { QualityMetricsOverview } from './QualityMetricsOverview';
import { FixPriorityQueue } from './FixPriorityQueue';
import { RealTimeIssueMonitor } from './RealTimeIssueMonitor';
import { AutomatedFixSuggestions } from './AutomatedFixSuggestions';
import { QualityMetricsVisualization } from './QualityMetricsVisualization';

interface QualityIssue {
  id: string;
  category: 'reliability' | 'performance' | 'ux' | 'accessibility';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  fixTime: string;
  autoFixable: boolean;
  priority: number;
}

interface SystemHealth {
  overallScore: number;
  endpoints: {
    total: number;
    working: number;
    failing: number;
    slow: number;
  };
  websockets: {
    total: number;
    connected: number;
    disconnected: number;
  };
  performance: {
    score: number;
    slowEndpoints: number;
    avgResponseTime: number;
  };
  uxIssues: {
    total: number;
    critical: number;
    fixable: number;
  };
}

interface QualityHealthDashboardProps {
  onNavigateToFix?: (issueId: string) => void;
  onRunDiagnostics?: () => void;
  className?: string;
}

export default function QualityHealthDashboard({
  onNavigateToFix,
  onRunDiagnostics,
  className = ''
}: QualityHealthDashboardProps) {
  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    overallScore: 92,
    endpoints: { total: 32, working: 30, failing: 0, slow: 2 },
    websockets: { total: 3, connected: 3, disconnected: 0 },
    performance: { score: 85, slowEndpoints: 2, avgResponseTime: 1.2 },
    uxIssues: { total: 5, critical: 1, fixable: 4 }
  });

  const [qualityIssues, setQualityIssues] = useState<QualityIssue[]>([
    {
      id: 'endpoint-timeout',
      category: 'reliability',
      severity: 'high',
      title: 'Analysis Endpoint Timeouts',
      description: '/api/v1/analyze endpoint experiencing 15% timeout rate',
      impact: 'Users see "Request timeout" errors during analysis',
      fixTime: '30 min',
      autoFixable: true,
      priority: 95
    },
    {
      id: 'websocket-reconnect',
      category: 'reliability', 
      severity: 'medium',
      title: 'WebSocket Reconnection Delay',
      description: 'Real-time updates pause for 3-5 seconds during reconnection',
      impact: 'Live progress tracking appears frozen',
      fixTime: '45 min',
      autoFixable: false,
      priority: 80
    },
    {
      id: 'slow-dashboard',
      category: 'performance',
      severity: 'medium',
      title: 'Dashboard Loading Performance',
      description: 'Initial dashboard load takes 4.2 seconds average',
      impact: 'Users wait too long to see data',
      fixTime: '2 hours',
      autoFixable: true,
      priority: 75
    },
    {
      id: 'loading-states',
      category: 'ux',
      severity: 'high',
      title: 'Missing Loading Indicators',
      description: '12 UI components lack proper loading states',
      impact: 'Users unsure if actions are processing',
      fixTime: '1 hour',
      autoFixable: true,
      priority: 90
    },
    {
      id: 'keyboard-nav',
      category: 'accessibility',
      severity: 'critical',
      title: 'Keyboard Navigation Gaps',
      description: 'Model selection dropdown not keyboard accessible',
      impact: 'Screen reader users cannot select models',
      fixTime: '45 min',
      autoFixable: false,
      priority: 98
    }
  ]);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // New state for comprehensive handlers
  const [runningQualityCheck, setRunningQualityCheck] = useState(false);
  const [qualityResults, setQualityResults] = useState<any>(null);
  const [fixWizardOpen, setFixWizardOpen] = useState(false);
  const [qualityDetailsOpen, setQualityDetailsOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [qualitySettingsOpen, setQualitySettingsOpen] = useState(false);
  const [qualityHelpOpen, setQualityHelpOpen] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  // Comprehensive button handlers implementation
  const runQualityCheck = async () => {
    setRunningQualityCheck(true);
    setLiveMessage('Running comprehensive quality check...');
    
    try {
      // Mock API call to run quality analysis
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const results = {
        score: Math.floor(Math.random() * 20) + 80, // 80-100
        issues: qualityIssues.length,
        fixes: Math.floor(Math.random() * 5) + 2,
        performance: Math.floor(Math.random() * 15) + 85,
        security: Math.floor(Math.random() * 10) + 90,
        ux: Math.floor(Math.random() * 20) + 75,
        timestamp: new Date().toISOString(),
        details: {
          criticalIssues: qualityIssues.filter(i => i.severity === 'critical').length,
          fixableIssues: qualityIssues.filter(i => i.autoFixable).length,
          estimatedFixTime: qualityIssues.reduce((sum, issue) => {
            const time = parseInt(issue.fixTime.split(' ')[0]) || 30;
            return sum + time;
          }, 0)
        }
      };
      
      setQualityResults(results);
      setLiveMessage(`Quality check complete: Score ${results.score}/100`);
      
      // Update system health based on results
      setSystemHealth(prev => ({
        ...prev,
        overallScore: results.score,
        performance: {
          ...prev.performance,
          score: results.performance
        }
      }));
      
    } catch (error) {
      console.error('Quality check failed:', error);
      setLiveMessage('Quality check failed - please try again');
    } finally {
      setRunningQualityCheck(false);
    }
  };

  const openFixWizard = () => {
    const criticalIssues = qualityIssues.filter(i => i.severity === 'critical');
    if (criticalIssues.length === 0) {
      setLiveMessage('No critical issues found to fix');
      return;
    }
    
    setFixWizardOpen(true);
    setLiveMessage(`Opening fix wizard for ${criticalIssues.length} critical issues`);
  };

  const openQualityDetails = () => {
    if (!qualityResults) {
      setLiveMessage('Run quality check first to view details');
      return;
    }
    
    setQualityDetailsOpen(true);
    setLiveMessage('Opening detailed quality analysis');
  };

  const exportQualityReport = () => {
    const reportData = {
      qualityScore: qualityResults?.score || systemHealth.overallScore,
      issues: qualityIssues,
      systemHealth: systemHealth,
      timestamp: new Date().toISOString(),
      summary: {
        totalIssues: qualityIssues.length,
        criticalIssues: qualityIssues.filter(i => i.severity === 'critical').length,
        autoFixableIssues: qualityIssues.filter(i => i.autoFixable).length,
        estimatedFixTime: qualityIssues.reduce((sum, issue) => {
          const time = parseInt(issue.fixTime.split(' ')[0]) || 30;
          return sum + time;
        }, 0)
      }
    };
    
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `quality-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setLiveMessage('Quality report exported successfully');
  };

  const openScheduleModal = () => {
    setScheduleModalOpen(true);
    setLiveMessage('Opening quality check scheduler');
  };

  const openQualitySettings = () => {
    setQualitySettingsOpen(true);
    setLiveMessage('Opening quality monitoring settings');
  };

  const refreshQualityData = async () => {
    setIsRefreshing(true);
    setLiveMessage('Refreshing quality data...');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate slight improvements after refresh
      setSystemHealth(prev => ({
        ...prev,
        overallScore: Math.min(100, prev.overallScore + Math.random() * 2),
        performance: {
          ...prev.performance,
          avgResponseTime: Math.max(0.8, prev.performance.avgResponseTime - 0.1)
        }
      }));
      
      setLiveMessage('Quality data refreshed successfully');
    } catch (error) {
      console.error('Refresh failed:', error);
      setLiveMessage('Failed to refresh data - please try again');
    } finally {
      setIsRefreshing(false);
    }
  };

  const openQualityHelp = () => {
    setQualityHelpOpen(true);
    setLiveMessage('Opening quality monitoring help');
  };

  const handleFixIssue = (issueId: string) => {
    onNavigateToFix?.(issueId);
    console.log('Navigating to fix issue:', issueId);
  };

  const handleFixAllCritical = () => {
    const criticalIssues = qualityIssues.filter(issue => issue.severity === 'critical');
    console.log('Fixing all critical issues:', criticalIssues.map(i => i.id));
    // Remove critical issues from list
    setQualityIssues(prev => prev.filter(issue => issue.severity !== 'critical'));
  };

  const getHealthColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-destructive';
  };

  const getHealthStatus = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Poor';
  };

  const criticalIssues = qualityIssues.filter(issue => issue.severity === 'critical').length;
  const highIssues = qualityIssues.filter(issue => issue.severity === 'high').length;
  const fixableIssues = qualityIssues.filter(issue => issue.autoFixable).length;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl text-foreground">System Health</h1>
          <p className="text-sm text-muted-foreground">
            Monitor and fix quality issues across your AI evaluation platform
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={refreshQualityData}
            disabled={isRefreshing}
            className="gap-2"
            size="sm"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            variant="outline"
            onClick={runQualityCheck}
            disabled={runningQualityCheck}
            className="gap-2"
            size="sm"
          >
            <Activity className={`h-4 w-4 ${runningQualityCheck ? 'animate-spin' : ''}`} />
            {runningQualityCheck ? 'Running...' : 'Run Quality Check'}
          </Button>
          <Button
            onClick={openFixWizard}
            className="gap-2"
            size="sm"
          >
            <Wrench className="h-4 w-4" />
            Fix Issues
          </Button>
        </div>
      </div>

      {/* Overall Health Score */}
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-full bg-primary text-primary-foreground">
                <Activity className="h-8 w-8" />
              </div>
              <div>
                <div className={`text-2xl ${getHealthColor(systemHealth.overallScore)}`}>
                  {systemHealth.overallScore}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Overall Health: {getHealthStatus(systemHealth.overallScore)}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={openQualityDetails}
                className="gap-2"
                size="sm"
              >
                <Eye className="h-4 w-4" />
                View Details
              </Button>
              <Button
                variant="outline"
                onClick={exportQualityReport}
                className="gap-2"
                size="sm"
              >
                <Download className="h-4 w-4" />
                Export Report
              </Button>
              <Button
                variant="outline"
                onClick={openScheduleModal}
                className="gap-2"
                size="sm"
              >
                <Calendar className="h-4 w-4" />
                Schedule Checks
              </Button>
              <Button
                variant="outline"
                onClick={openQualitySettings}
                className="gap-2"
                size="sm"
              >
                <Settings className="h-4 w-4" />
                Settings
              </Button>
              <Button
                variant="outline"
                onClick={openQualityHelp}
                className="gap-2"
                size="sm"
              >
                <HelpCircle className="h-4 w-4" />
                Help
              </Button>
              {criticalIssues > 0 && (
                <Button
                  onClick={handleFixAllCritical}
                  className="gap-2 bg-destructive hover:bg-destructive/90"
                >
                  <Wrench className="h-4 w-4" />
                  Fix Critical ({criticalIssues})
                </Button>
              )}
            </div>
          </div>
          
          <Progress value={systemHealth.overallScore} className="h-3 mb-4" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span className="text-sm">
                Endpoints: {systemHealth.endpoints.working}/{systemHealth.endpoints.total}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4 text-success" />
              <span className="text-sm">
                WebSockets: {systemHealth.websockets.connected}/{systemHealth.websockets.total}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className={`h-4 w-4 ${systemHealth.performance.slowEndpoints > 0 ? 'text-warning' : 'text-success'}`} />
              <span className="text-sm">
                Performance: {systemHealth.performance.slowEndpoints} slow
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className={`h-4 w-4 ${systemHealth.uxIssues.critical > 0 ? 'text-destructive' : 'text-success'}`} />
              <span className="text-sm">
                UX Issues: {systemHealth.uxIssues.total} found
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <div>
                <div className="text-lg text-destructive">{criticalIssues}</div>
                <div className="text-xs text-muted-foreground">Critical Issues</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              <div>
                <div className="text-lg text-warning">{highIssues}</div>
                <div className="text-xs text-muted-foreground">High Priority</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-success" />
              <div>
                <div className="text-lg text-success">{fixableIssues}</div>
                <div className="text-xs text-muted-foreground">Auto-Fixable</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <div>
                <div className="text-lg text-primary">
                  {systemHealth.performance.avgResponseTime}s
                </div>
                <div className="text-xs text-muted-foreground">Avg Response</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-6 w-full">
          <TabsTrigger value="overview" className="gap-2">
            <Gauge className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="priority" className="gap-2">
            <Target className="h-4 w-4" />
            Priority
          </TabsTrigger>
          <TabsTrigger value="live" className="gap-2">
            <Activity className="h-4 w-4" />
            Live Issues
          </TabsTrigger>
          <TabsTrigger value="suggestions" className="gap-2">
            <Lightbulb className="h-4 w-4" />
            Suggestions
          </TabsTrigger>
          <TabsTrigger value="metrics" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            Metrics
          </TabsTrigger>
          <TabsTrigger value="detailed" className="gap-2">
            <Settings className="h-4 w-4" />
            Detailed
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <QualityMetricsOverview 
            systemHealth={systemHealth}
            qualityIssues={qualityIssues}
            onFixIssue={handleFixIssue}
          />
        </TabsContent>

        <TabsContent value="priority" className="space-y-6">
          <FixPriorityQueue 
            onFixNow={(fixId) => {
              console.log('Fixing issue:', fixId);
              handleFixIssue(fixId);
            }}
            onScheduleFix={(fixId) => {
              console.log('Scheduling fix for:', fixId);
            }}
            onAutoSchedule={(fixIds) => {
              console.log('Auto-scheduling fixes:', fixIds);
            }}
            onBulkAction={(action, fixIds) => {
              console.log('Bulk action:', action, fixIds);
            }}
          />
        </TabsContent>

        <TabsContent value="live" className="space-y-6">
          <RealTimeIssueMonitor 
            onConfigureAlerts={() => {
              console.log('Configuring alerts...');
            }}
            onViewTrends={() => {
              console.log('Viewing trends...');
            }}
            onViewDetails={(issueId) => {
              console.log('Viewing details for issue:', issueId);
            }}
          />
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-6">
          <AutomatedFixSuggestions 
            onImplementFix={(suggestionId) => {
              console.log('Implementing fix suggestion:', suggestionId);
            }}
            onLearnMore={(suggestionId) => {
              console.log('Learning more about:', suggestionId);
            }}
            onGenerateMore={() => {
              console.log('Generating more suggestions...');
            }}
            onConfigureRules={() => {
              console.log('Configuring custom rules...');
            }}
          />
        </TabsContent>

        <TabsContent value="metrics" className="space-y-6">
          <QualityMetricsVisualization 
            onExportReport={() => {
              console.log('Exporting quality report...');
            }}
            onSetGoals={() => {
              console.log('Setting quality goals...');
            }}
            onConfigureMetrics={() => {
              console.log('Configuring metrics...');
            }}
          />
        </TabsContent>

        <TabsContent value="detailed" className="space-y-6">
          <SystemReliabilityPanel 
            issues={qualityIssues.filter(issue => issue.category === 'reliability')}
            systemHealth={systemHealth}
            onFixIssue={handleFixIssue}
          />
        </TabsContent>
      </Tabs>

      {/* Priority Issues List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Priority Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {qualityIssues
              .sort((a, b) => b.priority - a.priority)
              .slice(0, 5)
              .map((issue) => (
                <div
                  key={issue.id}
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      issue.severity === 'critical' ? 'bg-destructive' :
                      issue.severity === 'high' ? 'bg-warning' :
                      issue.severity === 'medium' ? 'bg-primary' :
                      'bg-muted-foreground'
                    }`} />
                    <div>
                      <h4 className="text-sm font-medium text-foreground">{issue.title}</h4>
                      <p className="text-xs text-muted-foreground mb-1">{issue.description}</p>
                      <p className="text-xs text-muted-foreground">Impact: {issue.impact}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Fix Time</div>
                      <div className="text-sm text-foreground">{issue.fixTime}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {issue.autoFixable && (
                        <Badge variant="secondary" className="text-xs">
                          Auto-Fix
                        </Badge>
                      )}
                      <Button
                        size="sm"
                        onClick={() => handleFixIssue(issue.id)}
                        className="gap-2"
                      >
                        <Wrench className="h-3 w-3" />
                        Fix Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}