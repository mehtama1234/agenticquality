import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Checkbox } from '../../components/ui/checkbox';
import { 
  Target,
  Clock,
  Users,
  Zap,
  Calendar,
  CheckSquare,
  MoreVertical,
  ArrowUp,
  ArrowRight,
  Wrench,
  X,
  Settings,
  AlertTriangle
} from 'lucide-react';

interface PriorityFix {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  impact: string;
  effort: string;
  effortHours: number;
  category: 'reliability' | 'performance' | 'ux' | 'accessibility';
  description: string;
  affectedUsers: number;
  estimatedCompletion: string;
  autoFixable: boolean;
  dependencies: string[];
}

interface FixPriorityQueueProps {
  onFixNow?: (fixId: string) => void;
  onScheduleFix?: (fixId: string) => void;
  onAutoSchedule?: (fixIds: string[]) => void;
  onBulkAction?: (action: string, fixIds: string[]) => void;
}

export function FixPriorityQueue({
  onFixNow,
  onScheduleFix,
  onAutoSchedule,
  onBulkAction
}: FixPriorityQueueProps) {
  const [selectedFixes, setSelectedFixes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'priority' | 'effort' | 'impact'>('priority');
  
  // New state for comprehensive handlers
  const [fixingIssue, setFixingIssue] = useState<string | null>(null);
  const [schedulingFix, setSchedulingFix] = useState<string | null>(null);
  const [bulkActionsModalOpen, setBulkActionsModalOpen] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  const priorityFixes: PriorityFix[] = [
    {
      id: 'ws-reconnect',
      title: 'WebSocket reconnection delay',
      severity: 'high',
      impact: 'Real-time features interrupted',
      effort: '2 hours',
      effortHours: 2,
      category: 'reliability',
      description: 'Users experience 3-5 second delays when WebSocket connections drop',
      affectedUsers: 1200,
      estimatedCompletion: 'Today',
      autoFixable: false,
      dependencies: []
    },
    {
      id: 'error-messages',
      title: 'Error message clarity',
      severity: 'medium',
      impact: 'User confusion during failures',
      effort: '4 hours',
      effortHours: 4,
      category: 'ux',
      description: 'Generic error messages make it difficult for users to understand issues',
      affectedUsers: 800,
      estimatedCompletion: 'Tomorrow',
      autoFixable: true,
      dependencies: []
    },
    {
      id: 'api-timeout',
      title: 'Analysis API timeout handling',
      severity: 'critical',
      impact: 'Analysis requests fail silently',
      effort: '3 hours',
      effortHours: 3,
      category: 'reliability',
      description: 'Long-running analysis requests timeout without proper retry logic',
      affectedUsers: 2100,
      estimatedCompletion: 'Today',
      autoFixable: true,
      dependencies: []
    },
    {
      id: 'keyboard-nav',
      title: 'Keyboard navigation gaps',
      severity: 'critical',
      impact: 'Screen reader users blocked',
      effort: '6 hours',
      effortHours: 6,
      category: 'accessibility',
      description: 'Key interface elements not accessible via keyboard navigation',
      affectedUsers: 150,
      estimatedCompletion: 'This week',
      autoFixable: false,
      dependencies: ['error-messages']
    },
    {
      id: 'loading-states',
      title: 'Missing loading indicators',
      severity: 'medium',
      impact: 'Users unsure of system status',
      effort: '1 hour',
      effortHours: 1,
      category: 'ux',
      description: '12 UI components lack proper loading state feedback',
      affectedUsers: 3500,
      estimatedCompletion: 'Today',
      autoFixable: true,
      dependencies: []
    },
    {
      id: 'cache-optimization',
      title: 'API response caching',
      severity: 'medium',
      impact: 'Slow dashboard performance',
      effort: '5 hours',
      effortHours: 5,
      category: 'performance',
      description: 'Repeated API calls slow down dashboard load times',
      affectedUsers: 2800,
      estimatedCompletion: 'This week',
      autoFixable: true,
      dependencies: []
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'reliability': return '🛡️';
      case 'performance': return '⚡';
      case 'ux': return '👤';
      case 'accessibility': return '♿';
      default: return '🔧';
    }
  };

  const sortedFixes = [...priorityFixes].sort((a, b) => {
    switch (sortBy) {
      case 'effort':
        return a.effortHours - b.effortHours;
      case 'impact':
        return b.affectedUsers - a.affectedUsers;
      case 'priority':
      default:
        const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        return severityOrder[b.severity] - severityOrder[a.severity];
    }
  });

  const handleSelectFix = (fixId: string) => {
    setSelectedFixes(prev => 
      prev.includes(fixId) 
        ? prev.filter(id => id !== fixId)
        : [...prev, fixId]
    );
  };

  const handleSelectAll = () => {
    setSelectedFixes(
      selectedFixes.length === priorityFixes.length 
        ? [] 
        : priorityFixes.map(fix => fix.id)
    );
  };

  const criticalCount = priorityFixes.filter(fix => fix.severity === 'critical').length;
  const autoFixableCount = priorityFixes.filter(fix => fix.autoFixable).length;
  const totalEffort = selectedFixes.reduce((sum, fixId) => {
    const fix = priorityFixes.find(f => f.id === fixId);
    return sum + (fix?.effortHours || 0);
  }, 0);

  // Enhanced button handlers
  const startFix = async (issueId: string) => {
    setFixingIssue(issueId);
    setLiveMessage(`Starting fix for issue: ${issueId}`);
    
    try {
      // Mock API call to start fixing issue
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update issue status to show it's being fixed
      const fixedIssue = priorityFixes.find(fix => fix.id === issueId);
      if (fixedIssue) {
        setLiveMessage(`Fix started for: ${fixedIssue.title}`);
        
        // Simulate progress tracking
        setTimeout(() => {
          setLiveMessage(`Fix in progress: ${Math.floor(Math.random() * 40) + 20}% complete`);
        }, 3000);
      }
      
      onFixNow?.(issueId);
    } catch (error) {
      console.error('Fix start failed:', error);
      setLiveMessage('Failed to start fix - please try again');
    } finally {
      setFixingIssue(null);
    }
  };

  const scheduleFixFor = async (issueId: string, time?: string) => {
    setSchedulingFix(issueId);
    const scheduledTime = time || 'next available slot';
    setLiveMessage(`Scheduling fix for: ${scheduledTime}`);
    
    try {
      // Mock API call to schedule fix
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const fixToSchedule = priorityFixes.find(fix => fix.id === issueId);
      if (fixToSchedule) {
        setLiveMessage(`Scheduled: ${fixToSchedule.title} for ${scheduledTime}`);
      }
      
      onScheduleFix?.(issueId);
    } catch (error) {
      console.error('Fix scheduling failed:', error);
      setLiveMessage('Failed to schedule fix - please try again');
    } finally {
      setSchedulingFix(null);
    }
  };

  const dismissIssue = async (issueId: string) => {
    setLiveMessage('Dismissing issue...');
    
    try {
      // Mock API call to dismiss issue
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const dismissedIssue = priorityFixes.find(fix => fix.id === issueId);
      if (dismissedIssue) {
        setLiveMessage(`Dismissed: ${dismissedIssue.title}`);
      }
      
      // Remove from selected fixes if it was selected
      setSelectedFixes(prev => prev.filter(id => id !== issueId));
    } catch (error) {
      console.error('Issue dismissal failed:', error);
      setLiveMessage('Failed to dismiss issue - please try again');
    }
  };

  const openBulkActionsModal = () => {
    if (selectedFixes.length === 0) {
      setLiveMessage('Select issues first to perform bulk actions');
      return;
    }
    
    setBulkActionsModalOpen(true);
    setLiveMessage(`Opening bulk actions for ${selectedFixes.length} issues`);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Priority Fixes</CardTitle>
            {criticalCount > 0 && (
              <Badge variant="destructive" className="text-xs">
                {criticalCount} Critical
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <select 
              className="text-sm border rounded-md px-2 py-1"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="priority">Priority</option>
              <option value="effort">Effort</option>
              <option value="impact">Impact</option>
            </select>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {/* Toggle view */}}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Selection Controls */}
        <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
          <div className="flex items-center gap-4">
            <Checkbox
              checked={selectedFixes.length === priorityFixes.length}
              onCheckedChange={handleSelectAll}
              ref={(el) => {
                if (el) el.indeterminate = selectedFixes.length > 0 && selectedFixes.length < priorityFixes.length;
              }}
            />
            <span className="text-sm text-muted-foreground">
              {selectedFixes.length > 0 
                ? `${selectedFixes.length} selected (${totalEffort}h effort)`
                : 'Select fixes to schedule'
              }
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAutoSchedule?.(selectedFixes)}
              disabled={selectedFixes.length === 0}
              className="gap-2"
            >
              <Calendar className="h-3 w-3" />
              Auto-Schedule
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={openBulkActionsModal}
              disabled={selectedFixes.length === 0}
              className="gap-2"
            >
              <CheckSquare className="h-3 w-3" />
              Bulk Actions
            </Button>
          </div>
        </div>

        {/* Priority Fixes List */}
        <div className="space-y-3">
          {sortedFixes.map((fix) => (
            <div
              key={fix.id}
              className={`p-4 rounded-lg border transition-colors ${
                selectedFixes.includes(fix.id) 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:bg-muted/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={selectedFixes.includes(fix.id)}
                  onCheckedChange={() => handleSelectFix(fix.id)}
                  className="mt-1"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{getSeverityIcon(fix.severity)}</span>
                    <Badge 
                      variant={getSeverityColor(fix.severity) as any}
                      className="text-xs uppercase tracking-wide"
                    >
                      {fix.severity}
                    </Badge>
                    <h4 className="text-sm font-medium text-foreground">{fix.title}</h4>
                    <span className="text-sm">{getCategoryIcon(fix.category)}</span>
                    {fix.autoFixable && (
                      <Badge variant="outline" className="text-xs gap-1">
                        <Zap className="h-3 w-3" />
                        Auto-Fix
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-xs text-muted-foreground">{fix.description}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <ArrowUp className="h-3 w-3" />
                      <span>Impact: {fix.impact}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>Effort: {fix.effort}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{fix.affectedUsers.toLocaleString()} users</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{fix.estimatedCompletion}</span>
                    </div>
                  </div>

                  {fix.dependencies.length > 0 && (
                    <div className="text-xs text-muted-foreground">
                      <span>Depends on: </span>
                      {fix.dependencies.map((dep, index) => (
                        <Badge key={dep} variant="outline" className="text-xs mr-1">
                          {dep}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => startFix(fix.id)}
                    disabled={fixingIssue === fix.id}
                    className="gap-2"
                  >
                    <Wrench className="h-3 w-3" />
                    {fixingIssue === fix.id ? 'Fixing...' : 'Fix Now'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => scheduleFixFor(fix.id)}
                    disabled={schedulingFix === fix.id}
                    className="gap-2"
                  >
                    <Calendar className="h-3 w-3" />
                    {schedulingFix === fix.id ? 'Scheduling...' : 'Schedule'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => dismissIssue(fix.id)}
                    className="gap-2 text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <div className="text-lg font-medium text-destructive">{criticalCount}</div>
            <div className="text-xs text-muted-foreground">Critical Issues</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-success">{autoFixableCount}</div>
            <div className="text-xs text-muted-foreground">Auto-Fixable</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-medium text-primary">
              {priorityFixes.reduce((sum, fix) => sum + fix.effortHours, 0)}h
            </div>
            <div className="text-xs text-muted-foreground">Total Effort</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}