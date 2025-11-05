import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  User,
  Target,
  TrendingUp,
  TrendingDown,
  Award,
  BookOpen,
  CheckCircle,
  Clock,
  Eye,
  MessageSquare,
  Lightbulb,
  Star,
  ArrowRight,
  AlertCircle,
  Activity,
  Brain,
  Zap,
  FileCheck,
  Users,
  Calendar,
  Timer,
  BarChart3,
  ThumbsUp,
  ThumbsDown,
  Flag
} from "lucide-react";

// Dr. Chen's 7-minute practitioner dashboard
export function QualityDashboardPractitioner() {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'today' | 'week' | 'month'>('today');
  const [showPersonalInsights, setShowPersonalInsights] = useState(true);

  // Personal quality metrics for the practitioner
  const personalMetrics = {
    accuracy: {
      current: 97.8,
      target: 95.0,
      weeklyTrend: +1.4,
      rank: 2, // out of team
      improvements: 12 // corrections this week
    },
    productivity: {
      casesCompleted: 52,
      dailyTarget: 45,
      avgTimePerCase: 6.2, // minutes
      efficiencyScore: 94.3
    },
    expertise: {
      level: 'Expert',
      domainRating: 4.8, // out of 5
      mentoringSessions: 3,
      knowledgeContributions: 8
    },
    impact: {
      feedbackProvided: 23,
      aiImprovements: 8,
      similarCasesAffected: 156,
      platformContribution: 1.7 // percentage points
    }
  };

  // Current work queue and priorities
  const workQueue = [
    {
      id: 'case-001',
      type: 'Complex Case',
      title: 'Cardiac MRI with Suspected Cardiomyopathy',
      priority: 'high',
      confidence: 73.2,
      timeEstimate: '12 min',
      requiredExpertise: 'Cardiology',
      aiPreAnnotation: true,
      flaggedReason: 'Low AI confidence - requires expert review'
    },
    {
      id: 'case-002',
      type: 'Teaching Case',
      title: 'Chest X-ray - Motion Artifact vs Pneumonia',
      priority: 'medium',
      confidence: 68.7,
      timeEstimate: '8 min',
      requiredExpertise: 'Radiology',
      aiPreAnnotation: true,
      flaggedReason: 'AI misclassification pattern - teaching opportunity'
    },
    {
      id: 'case-003',
      type: 'Quality Review',
      title: 'Batch Review - Pneumonia Detection',
      priority: 'medium',
      confidence: 94.1,
      timeEstimate: '15 min',
      requiredExpertise: 'General',
      aiPreAnnotation: true,
      flaggedReason: 'Random quality assurance sample'
    },
    {
      id: 'case-004',
      type: 'Escalation',
      title: 'Pediatric Chest X-ray Analysis',
      priority: 'high',
      confidence: 45.3,
      timeEstimate: '10 min',
      requiredExpertise: 'Pediatric Radiology',
      aiPreAnnotation: false,
      flaggedReason: 'Escalated from junior annotator - uncertainty'
    }
  ];

  // Learning and improvement tracking
  const learningMetrics = [
    {
      category: 'AI Feedback Impact',
      value: '+1.7%',
      description: 'Platform accuracy improvement from your feedback',
      trend: 'up',
      details: '23 feedback items processed this week',
      recognition: 'Top contributor this month'
    },
    {
      category: 'Knowledge Sharing',
      value: '8',
      description: 'Teaching moments created',
      trend: 'up',
      details: 'Edge cases documented for AI training',
      recognition: 'Expert mentor badge earned'
    },
    {
      category: 'Skill Development',
      value: '94.3%',
      description: 'Personal accuracy score',
      trend: 'up',
      details: 'Consistent improvement over 6 weeks',
      recognition: 'Exceeding expert-level targets'
    },
    {
      category: 'Efficiency Gains',
      value: '6.2 min',
      description: 'Average time per complex case',
      trend: 'down',
      details: '18% faster than team average',
      recognition: 'Efficiency leader in department'
    }
  ];

  // Recent feedback and corrections
  const recentActivity = [
    {
      id: 'activity-001',
      type: 'teaching_correction',
      timestamp: '15 min ago',
      case: 'Chest X-ray #2847',
      action: 'Corrected AI misclassification',
      description: 'Motion artifact incorrectly identified as pneumonia',
      impact: '47 similar cases will be reviewed',
      feedback: 'Excellent teaching example - clear explanation provided'
    },
    {
      id: 'activity-002',
      type: 'quality_review',
      timestamp: '32 min ago',
      case: 'Cardiac MRI Batch #156',
      action: 'Completed quality review',
      description: 'Validated 15 automated annotations',
      impact: '98.7% accuracy confirmed',
      feedback: 'Thorough review with detailed comments'
    },
    {
      id: 'activity-003',
      type: 'mentoring',
      timestamp: '1 hour ago',
      case: 'Training Session with Alex',
      action: 'Provided guidance on edge cases',
      description: 'Helped junior annotator with complex pathology cases',
      impact: 'Alex accuracy improved from 89% to 91%',
      feedback: 'Effective mentoring session'
    }
  ];

  const getPriorityClasses = (priority: string) => {
    switch (priority) {
      case 'high':
        return {
          cardClass: 'glass-accent-error',
          badgeStyle: {
            background: 'var(--destructive-subtle)',
            color: 'var(--destructive)',
            border: '1px solid var(--destructive)'
          }
        };
      case 'medium':
        return {
          cardClass: 'glass-accent-warning',
          badgeStyle: {
            background: 'var(--warning-subtle)',
            color: 'var(--warning)',
            border: '1px solid var(--warning)'
          }
        };
      case 'low':
        return {
          cardClass: 'glass-accent-active',
          badgeStyle: {
            background: 'var(--success-subtle)',
            color: 'var(--success)',
            border: '1px solid var(--success)'
          }
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          badgeStyle: {
            background: 'var(--muted)',
            color: 'var(--muted-foreground)',
            border: '1px solid var(--border)'
          }
        };
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'teaching_correction': return <BookOpen className="w-4 h-4" />;
      case 'quality_review': return <CheckCircle className="w-4 h-4" />;
      case 'mentoring': return <Users className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Practitioner Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading-section" style={{ color: 'var(--primary)' }}>
            Practitioner Quality Dashboard
          </h2>
          <p className="text-muted-foreground">
            Personal metrics • Work queue • Learning impact • Contributions
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['today', 'week', 'month'] as const).map((range) => (
              <Button
                key={range}
                size="sm"
                variant={selectedTimeframe === range ? "default" : "ghost"}
                onClick={() => setSelectedTimeframe(range)}
                className={`text-xs instant-feedback ${selectedTimeframe === range ? 'button-primary-sophisticated' : ''}`}
              >
                {range === 'today' ? 'Today' : range === 'week' ? 'This Week' : 'This Month'}
              </Button>
            ))}
          </div>
          
          <Badge className="flex items-center gap-2" style={{
            background: 'var(--success-subtle)',
            color: 'var(--success)',
            border: '1px solid var(--success)',
            padding: '8px 16px',
            borderRadius: 'var(--radius-xl)'
          }}>
            <User className="w-4 h-4" />
            Dr. Chen - Expert Level
          </Badge>
        </div>
      </div>

      {/* Personal Quality Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-gradient-confidence-high hover-sophisticated">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="icon-container icon-container-md icon-confidence-high">
                <Target className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-xs text-success font-medium">+{personalMetrics.accuracy.weeklyTrend}%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="metric-success text-3xl font-bold">{personalMetrics.accuracy.current}%</div>
              <div className="text-sm font-medium">Personal Accuracy</div>
              <div className="text-xs text-muted-foreground">Target: {personalMetrics.accuracy.target}%</div>
              <div className="text-xs">
                <span className="font-medium">Rank #{personalMetrics.accuracy.rank}</span> in team
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-gradient-primary hover-sophisticated">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="icon-container icon-container-md" style={{
                background: 'var(--info-subtle)',
                color: 'var(--info)',
                border: '1px solid var(--info)'
              }}>
                <FileCheck className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-xs text-success font-medium">Above target</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="metric-primary text-3xl font-bold">{personalMetrics.productivity.casesCompleted}</div>
              <div className="text-sm font-medium">Cases Completed</div>
              <div className="text-xs text-muted-foreground">Target: {personalMetrics.productivity.dailyTarget} today</div>
              <div className="text-xs">
                Avg: <span className="font-medium">{personalMetrics.productivity.avgTimePerCase} min</span> per case
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-gradient-insight hover-sophisticated">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="icon-container icon-container-md" style={{
                background: 'var(--insight-subtle)',
                color: 'var(--insight)',
                border: '1px solid var(--insight)'
              }}>
                <Brain className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-warning" />
                <span className="text-xs text-warning font-medium">{personalMetrics.expertise.domainRating}/5</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="metric-insight text-2xl font-bold">{personalMetrics.expertise.level}</div>
              <div className="text-sm font-medium">Expertise Level</div>
              <div className="text-xs text-muted-foreground">
                {personalMetrics.expertise.mentoringSessions} mentoring sessions
              </div>
              <div className="text-xs">
                <span className="font-medium">{personalMetrics.expertise.knowledgeContributions}</span> knowledge contributions
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-gradient-confidence-medium hover-sophisticated">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="icon-container icon-container-md" style={{
                background: 'var(--pattern-rlhf-subtle)',
                color: 'var(--pattern-rlhf)',
                border: '1px solid var(--pattern-rlhf)'
              }}>
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-xs text-success font-medium">+{personalMetrics.impact.platformContribution}%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="metric-warning text-3xl font-bold">{personalMetrics.impact.feedbackProvided}</div>
              <div className="text-sm font-medium">Feedback Given</div>
              <div className="text-xs text-muted-foreground">
                {personalMetrics.impact.aiImprovements} AI improvements
              </div>
              <div className="text-xs">
                <span className="font-medium">{personalMetrics.impact.similarCasesAffected}</span> cases affected
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Work Queue - Priority Focus */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-heading-subsection flex items-center gap-2">
            <div className="icon-container icon-container-sm" style={{
              background: 'var(--warning-subtle)',
              color: 'var(--warning)',
              border: '1px solid var(--warning)'
            }}>
              <Clock className="w-5 h-5" />
            </div>
            Priority Work Queue
          </h3>
          <div className="flex items-center gap-2">
            <Badge className="text-xs" style={{
              background: 'var(--destructive-subtle)',
              color: 'var(--destructive)',
              border: '1px solid var(--destructive)'
            }}>
              2 High Priority
            </Badge>
            <Button size="sm" variant="outline" className="instant-feedback">
              <Eye className="w-4 h-4 mr-2" />
              View All
            </Button>
          </div>
        </div>

        <div className="space-y-3 stagger-children">
          {workQueue.map((item, index) => {
            const priorityClasses = getPriorityClasses(item.priority);
            
            return (
              <Card 
                key={item.id}
                className={`${priorityClasses.cardClass} hover-sophisticated cursor-pointer`}
                style={{ '--index': index } as any}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="icon-container icon-container-md" style={{
                        background: item.aiPreAnnotation ? 'var(--info-subtle)' : 'var(--warning-subtle)',
                        color: item.aiPreAnnotation ? 'var(--info)' : 'var(--warning)',
                        border: `1px solid ${item.aiPreAnnotation ? 'var(--info)' : 'var(--warning)'}`
                      }}>
                        {item.type === 'Complex Case' && <Brain className="w-5 h-5" />}
                        {item.type === 'Teaching Case' && <BookOpen className="w-5 h-5" />}
                        {item.type === 'Quality Review' && <CheckCircle className="w-5 h-5" />}
                        {item.type === 'Escalation' && <AlertCircle className="w-5 h-5" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-lg font-medium">{item.title}</h4>
                          <Badge style={priorityClasses.badgeStyle} className="text-xs">
                            {item.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.type} • {item.requiredExpertise}</p>
                        <p className="text-xs text-muted-foreground mt-1">{item.flaggedReason}</p>
                      </div>
                    </div>
                    
                    <div className="text-right text-sm">
                      <div className="font-medium">{item.timeEstimate}</div>
                      <div className="text-xs text-muted-foreground">Est. time</div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    {/* AI Confidence Indicator */}
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>AI Confidence</span>
                        <span style={{ 
                          color: item.confidence >= 80 ? 'var(--confidence-high)' : 
                                 item.confidence >= 60 ? 'var(--confidence-medium)' : 'var(--confidence-low)'
                        }}>
                          {item.confidence}%
                        </span>
                      </div>
                      <div className="confidence-bar-sophisticated h-2">
                        <div 
                          className="confidence-fill-sophisticated"
                          style={{ 
                            width: `${item.confidence}%`,
                            background: item.confidence >= 80 ? 'var(--confidence-high)' : 
                                       item.confidence >= 60 ? 'var(--confidence-medium)' : 'var(--confidence-low)'
                          }}
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 button-primary-sophisticated">
                        <ArrowRight className="w-4 h-4 mr-2" />
                        Start Review
                      </Button>
                      {item.type === 'Teaching Case' && (
                        <Button size="sm" variant="outline" className="instant-feedback">
                          <Lightbulb className="w-4 h-4" />
                        </Button>
                      )}
                      <Button size="sm" variant="outline" className="instant-feedback">
                        <Flag className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Learning Impact & Recognition */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-morphism-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-subsection">
              <div className="icon-container icon-container-sm" style={{
                background: 'var(--pattern-rlhf-subtle)',
                color: 'var(--pattern-rlhf)',
                border: '1px solid var(--pattern-rlhf)'
              }}>
                <TrendingUp className="w-5 h-5" />
              </div>
              Learning Impact Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {learningMetrics.map((metric, index) => (
              <div key={metric.category} className="bg-subtle-neutral p-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium">{metric.category}</h4>
                  <div className="flex items-center gap-1">
                    {metric.trend === 'up' && <TrendingUp className="w-4 h-4 text-success" />}
                    {metric.trend === 'down' && <TrendingDown className="w-4 h-4 text-success" />}
                    <span className="metric-primary text-lg">{metric.value}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{metric.description}</p>
                <p className="text-xs text-muted-foreground">{metric.details}</p>
                <div className="mt-2">
                  <Badge className="text-xs" style={{
                    background: 'var(--success-subtle)',
                    color: 'var(--success)',
                    border: '1px solid var(--success)'
                  }}>
                    <Award className="w-3 h-3 mr-1" />
                    {metric.recognition}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-morphism-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-subsection">
              <div className="icon-container icon-container-sm" style={{
                background: 'var(--info-subtle)',
                color: 'var(--info)',
                border: '1px solid var(--info)'
              }}>
                <Activity className="w-5 h-5" />
              </div>
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={activity.id} className="pattern-frequency-container hover-sophisticated">
                <div className="flex items-start gap-3">
                  <div className="icon-container icon-container-sm" style={{
                    background: activity.type === 'teaching_correction' ? 'var(--pattern-rlhf-subtle)' :
                               activity.type === 'quality_review' ? 'var(--success-subtle)' : 'var(--info-subtle)',
                    color: activity.type === 'teaching_correction' ? 'var(--pattern-rlhf)' :
                           activity.type === 'quality_review' ? 'var(--success)' : 'var(--info)',
                    border: `1px solid ${activity.type === 'teaching_correction' ? 'var(--pattern-rlhf)' :
                                        activity.type === 'quality_review' ? 'var(--success)' : 'var(--info)'}`
                  }}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">{activity.action}</h4>
                      <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{activity.case}</p>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                    <div className="mt-2 space-y-1">
                      <div className="text-xs">
                        <span className="font-medium">Impact:</span> {activity.impact}
                      </div>
                      <div className="text-xs text-success">
                        <span className="font-medium">Feedback:</span> {activity.feedback}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="glass-gradient-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-subsection text-white">
            <Zap className="w-5 h-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <ArrowRight className="w-4 h-4 mr-2" />
              Start Next Case
            </Button>
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <BookOpen className="w-4 h-4 mr-2" />
              Teaching Mode
            </Button>
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <MessageSquare className="w-4 h-4 mr-2" />
              Give Feedback
            </Button>
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}