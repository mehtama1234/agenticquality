import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Users, 
  TrendingUp, 
  AlertTriangle,
  UserCheck,
  Award,
  AlertCircle,
  ArrowRight,
  Eye,
  BookOpen,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Activity,
  Zap
} from "lucide-react";

// Manager Marcus's focused view - team performance and alerts
export function QualityDashboardManager() {
  const [expandedTeamMember, setExpandedTeamMember] = useState<string | null>(null);
  const [activeIssues, setActiveIssues] = useState<'all' | 'critical' | 'warning'>('all');

  // Team performance data (Marcus's focus)
  const teamPerformance = [
    {
      id: "jane-smith",
      name: "Jane Smith",
      role: "Junior Annotator",
      accuracy: 91.2,
      target: 95.0,
      trend: "-2.3%",
      status: "needs_attention",
      tasksCompleted: 47,
      dailyTarget: 50,
      expertiseArea: "General Medical",
      lastActive: "2 min ago",
      mentorAssigned: "Dr. Chen",
      interventionScheduled: true
    },
    {
      id: "tom-wilson",
      name: "Tom Wilson", 
      role: "Expert Annotator",
      accuracy: 97.8,
      target: 95.0,
      trend: "+1.4%",
      status: "excellent",
      tasksCompleted: 52,
      dailyTarget: 45,
      expertiseArea: "Chest X-rays",
      lastActive: "1 min ago",
      mentorAssigned: null,
      interventionScheduled: false
    },
    {
      id: "sarah-johnson",
      name: "Dr. Sarah Johnson",
      role: "Domain Expert",
      accuracy: 99.1,
      target: 98.0,
      trend: "+0.7%",
      status: "exceptional",
      tasksCompleted: 38,
      dailyTarget: 35,
      expertiseArea: "Cardiology",
      lastActive: "5 min ago",
      mentorAssigned: null,
      interventionScheduled: false
    },
    {
      id: "mike-chang",
      name: "Mike Chang",
      role: "Intermediate Annotator", 
      accuracy: 94.6,
      target: 93.0,
      trend: "+3.2%",
      status: "improving",
      tasksCompleted: 43,
      dailyTarget: 48,
      expertiseArea: "Pathology",
      lastActive: "8 min ago",
      mentorAssigned: "Dr. Johnson",
      interventionScheduled: false
    }
  ];

  // Active quality issues (Marcus's priority alerts)
  const qualityIssues = [
    {
      id: "issue-001",
      severity: "critical",
      title: "Jane's Accuracy Below Threshold",
      description: "Chest X-ray annotations dropping below 95% target",
      affectedCases: 23,
      timeDetected: "15 min ago",
      assignedTo: "Marcus Thompson",
      action: "Schedule 1:1 training session",
      category: "Individual Performance",
      estimatedResolution: "2 hours",
      businessImpact: "Medium"
    },
    {
      id: "issue-002", 
      severity: "warning",
      title: "Cardiology Queue Backlog",
      description: "48 cases pending expert review, SLA at risk",
      affectedCases: 48,
      timeDetected: "32 min ago",
      assignedTo: "Dr. Sarah Johnson",
      action: "Assign additional reviewer",
      category: "Workflow Efficiency",
      estimatedResolution: "4 hours",
      businessImpact: "High"
    },
    {
      id: "issue-003",
      severity: "warning", 
      title: "AI Confidence Drift Detected",
      description: "Model confidence decreasing for pneumonia detection",
      affectedCases: 156,
      timeDetected: "1 hour ago",
      assignedTo: "AI Quality Team",
      action: "Review training data patterns",
      category: "AI Performance",
      estimatedResolution: "24 hours",
      businessImpact: "Medium"
    }
  ];

  // Team insights
  const teamInsights = [
    {
      type: "team_performance",
      title: "Team Average Accuracy",
      value: "95.7%",
      description: "Above target this week",
      trend: "up",
      details: "3 of 4 team members exceeding targets"
    },
    {
      type: "productivity",
      title: "Daily Task Completion",
      value: "104%",
      description: "Ahead of daily targets",
      trend: "up",
      details: "Strong performance across all skill levels"
    },
    {
      type: "intervention_success",
      title: "Training Success Rate",
      value: "87%",
      description: "Improvement after mentoring",
      trend: "up",
      details: "Mike's progress with Dr. Johnson showing results"
    }
  ];

  const getStatusClasses = (status: string) => {
    switch (status) {
      case 'exceptional':
      case 'excellent':
        return {
          cardClass: 'glass-gradient-confidence-high',
          iconClass: 'icon-confidence-high icon-container icon-container-md',
          badgeStyle: {
            background: 'var(--confidence-high-subtle)',
            color: 'var(--confidence-high)',
            border: '1px solid var(--confidence-high)'
          }
        };
      case 'improving':
        return {
          cardClass: 'glass-gradient-confidence-medium',
          iconClass: 'icon-confidence-medium icon-container icon-container-md',
          badgeStyle: {
            background: 'var(--confidence-medium-subtle)',
            color: 'var(--confidence-medium)', 
            border: '1px solid var(--confidence-medium)'
          }
        };
      case 'needs_attention':
        return {
          cardClass: 'glass-gradient-confidence-low pulse-warning',
          iconClass: 'icon-confidence-low icon-container icon-container-md',
          badgeStyle: {
            background: 'var(--confidence-low-subtle)',
            color: 'var(--confidence-low)',
            border: '1px solid var(--confidence-low)'
          }
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          iconClass: 'icon-container icon-container-md',
          badgeStyle: {
            background: 'var(--muted)',
            color: 'var(--muted-foreground)',
            border: '1px solid var(--border)'
          }
        };
    }
  };

  const getSeverityClasses = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          cardClass: 'glass-accent-error pulse-critical',
          iconClass: 'icon-confidence-low icon-container icon-container-sm',
          badgeClass: 'status-high-priority'
        };
      case 'warning':
        return {
          cardClass: 'glass-accent-warning',
          iconClass: 'icon-confidence-medium icon-container icon-container-sm',
          badgeClass: 'status-badge-review'
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          iconClass: 'icon-container icon-container-sm',
          badgeClass: 'status-badge-completed'
        };
    }
  };

  const filteredIssues = qualityIssues.filter(issue => 
    activeIssues === 'all' || issue.severity === activeIssues
  );

  return (
    <div className="space-y-6">
      {/* Manager Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {teamInsights.map((insight, index) => (
          <Card key={insight.type} className="glass-morphism-card hover-sophisticated" style={{ '--index': index } as any}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="icon-container icon-container-sm" style={{ background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
                  {insight.type === 'team_performance' && <Users className="w-4 h-4" />}
                  {insight.type === 'productivity' && <TrendingUp className="w-4 h-4" />}
                  {insight.type === 'intervention_success' && <Award className="w-4 h-4" />}
                </div>
                <CardTitle className="text-base">{insight.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-2">
                <div className="metric-primary text-3xl font-bold">{insight.value}</div>
                <p className="text-sm font-medium">{insight.description}</p>
                <p className="text-xs text-muted-foreground">{insight.details}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Team Performance Matrix */}
      <div className="space-y-4">
        <h3 className="text-heading-subsection flex items-center gap-2">
          <div className="icon-container icon-container-sm" style={{ background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
            <Users className="w-5 h-5" />
          </div>
          Team Performance Matrix
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 stagger-children">
          {teamPerformance.map((member, index) => {
            const statusClasses = getStatusClasses(member.status);
            const isExpanded = expandedTeamMember === member.id;
            const accuracyProgress = (member.accuracy / member.target) * 100;
            const taskProgress = (member.tasksCompleted / member.dailyTarget) * 100;
            
            return (
              <Card 
                key={member.id}
                className={`${statusClasses.cardClass} hover-sophisticated cursor-pointer transition-all duration-300`}
                style={{ '--index': index } as any}
                onClick={() => setExpandedTeamMember(isExpanded ? null : member.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={statusClasses.iconClass}>
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{member.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge style={statusClasses.badgeStyle} className="text-xs font-medium">
                        {member.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Key Metrics Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-subtle-neutral p-3 text-center">
                      <div className={`${member.status === 'excellent' || member.status === 'exceptional' ? 'metric-success' : 
                                        member.status === 'improving' ? 'metric-warning' : 'text-destructive'} text-2xl font-bold`}>
                        {member.accuracy}%
                      </div>
                      <div className="text-xs text-muted-foreground">Accuracy</div>
                      <div className="text-xs" style={{ color: member.trend.startsWith('+') ? 'var(--trend-up)' : 'var(--trend-down)' }}>
                        {member.trend} today
                      </div>
                    </div>
                    
                    <div className="bg-subtle-info p-3 text-center">
                      <div className="metric-primary text-2xl font-bold">
                        {member.tasksCompleted}
                      </div>
                      <div className="text-xs text-muted-foreground">Tasks Done</div>
                      <div className="text-xs text-muted-foreground">
                        Target: {member.dailyTarget}
                      </div>
                    </div>
                  </div>

                  {/* Progress Indicators */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Accuracy Progress</span>
                        <span style={{ color: accuracyProgress >= 100 ? 'var(--confidence-high)' : 'var(--warning)' }}>
                          {accuracyProgress.toFixed(1)}%
                        </span>
                      </div>
                      <div className="confidence-bar-sophisticated h-2">
                        <div 
                          className="confidence-fill-sophisticated"
                          style={{ 
                            width: `${Math.min(accuracyProgress, 100)}%`,
                            background: accuracyProgress >= 100 ? 'var(--confidence-high)' : 'var(--warning)'
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Daily Tasks</span>
                        <span style={{ color: taskProgress >= 100 ? 'var(--confidence-high)' : 'var(--info)' }}>
                          {taskProgress.toFixed(0)}%
                        </span>
                      </div>
                      <div className="confidence-bar-sophisticated h-2">
                        <div 
                          className="confidence-fill-sophisticated"
                          style={{ 
                            width: `${Math.min(taskProgress, 100)}%`,
                            background: taskProgress >= 100 ? 'var(--confidence-high)' : 'var(--info)'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t pt-4 space-y-3 animate-in slide-in-from-top-1">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-muted-foreground">Expertise:</span>
                          <div className="font-medium">{member.expertiseArea}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Last Active:</span>
                          <div className="font-medium">{member.lastActive}</div>
                        </div>
                      </div>

                      {member.mentorAssigned && (
                        <div className="flex items-center gap-2 p-2 bg-subtle-info">
                          <BookOpen className="w-4 h-4 text-info" />
                          <span className="text-sm">Mentored by <strong>{member.mentorAssigned}</strong></span>
                        </div>
                      )}

                      {member.interventionScheduled && (
                        <div className="flex items-center justify-between p-2 bg-subtle-warning">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-warning" />
                            <span className="text-sm font-medium">Training session scheduled</span>
                          </div>
                          <Button size="sm" variant="outline" className="text-xs">
                            View Details
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Active Issues Panel */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-heading-subsection flex items-center gap-2">
            <div className="icon-container icon-container-sm" style={{ background: 'var(--warning-subtle)', color: 'var(--warning)' }}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            Active Quality Issues
          </h3>
          
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['all', 'critical', 'warning'] as const).map((filter) => (
              <Button
                key={filter}
                size="sm"
                variant={activeIssues === filter ? "default" : "ghost"}
                onClick={() => setActiveIssues(filter)}
                className={`text-xs instant-feedback ${activeIssues === filter ? 'button-primary-sophisticated' : ''}`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
                {filter === 'critical' && (
                  <Badge className="ml-2 text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center" 
                        style={{ background: 'var(--destructive)', color: 'white' }}>
                    1
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-3 stagger-children">
          {filteredIssues.map((issue, index) => {
            const severityClasses = getSeverityClasses(issue.severity);
            
            return (
              <Card 
                key={issue.id}
                className={`${severityClasses.cardClass} hover-sophisticated`}
                style={{ '--index': index } as any}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={severityClasses.iconClass}>
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{issue.title}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{issue.description}</p>
                      </div>
                    </div>
                    
                    <div className={severityClasses.badgeClass}>
                      {issue.severity.toUpperCase()}
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Affected Cases:</span>
                      <div className="font-bold metric-primary">{issue.affectedCases}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Detected:</span>
                      <div className="font-medium">{issue.timeDetected}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Assigned to:</span>
                      <div className="font-medium">{issue.assignedTo}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ETA:</span>
                      <div className="font-medium">{issue.estimatedResolution}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 p-3 bg-subtle-neutral">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-info" />
                      <span className="text-sm font-medium">Next Action:</span>
                      <span className="text-sm">{issue.action}</span>
                    </div>
                    <Button size="sm" className="instant-feedback">
                      Take Action <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}