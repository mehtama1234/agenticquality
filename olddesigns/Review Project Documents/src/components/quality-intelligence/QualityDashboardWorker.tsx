import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  User, 
  Target,
  CheckCircle2,
  Clock,
  TrendingUp,
  Award,
  BookOpen,
  AlertTriangle,
  Activity,
  Calendar,
  BarChart3,
  ArrowRight,
  Star,
  Zap,
  Timer,
  ThumbsUp,
  MessageSquare
} from "lucide-react";

// Jane Smith's personal worker dashboard
export function QualityDashboardWorker() {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'today' | 'week' | 'month'>('today');

  // Personal performance data for Jane
  const personalStats = {
    name: "Jane Smith",
    role: "Junior Annotator",
    currentAccuracy: 91.2,
    accuracyTarget: 95.0,
    accuracyTrend: "-2.3%",
    tasksCompletedToday: 47,
    dailyTarget: 50,
    weeklyCompleted: 198,
    weeklyTarget: 250,
    currentStreak: 3,
    bestStreak: 12,
    totalAnnotations: 2847,
    expertiseLevel: "Developing",
    nextLevelProgress: 68
  };

  // Daily tasks and goals
  const todaysTasks = [
    {
      id: "task-1",
      type: "annotation",
      title: "Chest X-ray Batch #247",
      description: "15 chest X-rays requiring pneumonia detection",
      priority: "high",
      estimatedTime: "45 min",
      progress: 100,
      status: "completed",
      accuracy: 89.2,
      completedAt: "2:15 PM"
    },
    {
      id: "task-2", 
      type: "annotation",
      title: "Cardiology Cases",
      description: "8 cardiac MRI scans for abnormality detection",
      priority: "medium",
      estimatedTime: "60 min",
      progress: 75,
      status: "in_progress",
      accuracy: null,
      completedAt: null
    },
    {
      id: "task-3",
      type: "review",
      title: "Quality Review Session",
      description: "Review feedback from yesterday's work",
      priority: "high",
      estimatedTime: "20 min",
      progress: 0,
      status: "pending",
      accuracy: null,
      completedAt: null
    },
    {
      id: "task-4",
      type: "training",
      title: "Advanced Pneumonia Patterns",
      description: "Training module on subtle pneumonia indicators",
      priority: "medium",
      estimatedTime: "30 min", 
      progress: 0,
      status: "scheduled",
      accuracy: null,
      completedAt: null,
      scheduledFor: "4:00 PM"
    }
  ];

  // Recent feedback and achievements
  const recentFeedback = [
    {
      id: "feedback-1",
      type: "positive",
      title: "Excellent Progress on Chest X-rays",
      description: "Your pneumonia detection accuracy improved by 3.2% this week",
      source: "Dr. Chen (Mentor)",
      timestamp: "2 hours ago",
      category: "Performance"
    },
    {
      id: "feedback-2",
      type: "constructive",
      title: "Focus Area: Edge Case Recognition",
      description: "Consider reviewing challenging cases with subtle findings",
      source: "Marcus Thompson (Manager)",
      timestamp: "1 day ago",
      category: "Development"
    },
    {
      id: "feedback-3",
      type: "achievement",
      title: "Consistency Milestone Reached",
      description: "Maintained &gt;90% accuracy for 3 consecutive days",
      source: "Quality System",
      timestamp: "1 day ago",
      category: "Achievement"
    }
  ];

  // Personal learning goals
  const learningGoals = [
    {
      id: "goal-1",
      title: "Achieve 95% Accuracy Target",
      description: "Improve chest X-ray annotation accuracy",
      currentValue: 91.2,
      targetValue: 95.0,
      progress: 82,
      deadline: "End of week",
      priority: "high",
      mentor: "Dr. Chen"
    },
    {
      id: "goal-2",
      title: "Complete Advanced Training",
      description: "Finish pneumonia detection specialist course",
      currentValue: 6,
      targetValue: 10,
      progress: 60,
      deadline: "End of month",
      priority: "medium",
      mentor: "Dr. Chen"
    },
    {
      id: "goal-3",
      title: "Increase Daily Throughput",
      description: "Consistently complete 50+ tasks per day",
      currentValue: 47,
      targetValue: 50,
      progress: 94,
      deadline: "This week",
      priority: "medium",
      mentor: null
    }
  ];

  const getTaskStatusClasses = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          cardClass: 'glass-gradient-confidence-high',
          badgeClass: 'status-completed',
          iconClass: 'icon-confidence-high icon-container icon-container-sm'
        };
      case 'in_progress':
        return {
          cardClass: 'glass-gradient-primary',
          badgeClass: 'status-automated',
          iconClass: 'bg-primary text-primary-foreground icon-container icon-container-sm'
        };
      case 'pending':
        return {
          cardClass: 'glass-gradient-confidence-medium',
          badgeClass: 'status-badge-review',
          iconClass: 'icon-confidence-medium icon-container icon-container-sm'
        };
      case 'scheduled':
        return {
          cardClass: 'glass-morphism-card',
          badgeClass: 'badge-secondary',
          iconClass: 'bg-muted text-muted-foreground icon-container icon-container-sm'
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          badgeClass: 'badge-secondary',
          iconClass: 'icon-container icon-container-sm'
        };
    }
  };

  const getFeedbackClasses = (type: string) => {
    switch (type) {
      case 'positive':
        return {
          cardClass: 'glass-accent-active',
          iconClass: 'icon-confidence-high icon-container icon-container-sm',
          icon: ThumbsUp
        };
      case 'constructive':
        return {
          cardClass: 'glass-accent-warning',
          iconClass: 'icon-confidence-medium icon-container icon-container-sm',
          icon: MessageSquare
        };
      case 'achievement':
        return {
          cardClass: 'glass-gradient-insight',
          iconClass: 'bg-insight text-insight-foreground icon-container icon-container-sm',
          icon: Award
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          iconClass: 'icon-container icon-container-sm',
          icon: MessageSquare
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Personal Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Today's Progress */}
        <Card className="glass-gradient-primary hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground icon-container icon-container-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <CardTitle className="text-base">Today's Progress</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="metric-primary text-3xl font-bold">{personalStats.tasksCompletedToday}</div>
              <div className="text-sm">of {personalStats.dailyTarget} tasks</div>
              <Progress value={(personalStats.tasksCompletedToday / personalStats.dailyTarget) * 100} className="mt-2" />
            </div>
          </CardContent>
        </Card>

        {/* Current Accuracy */}
        <Card className={`${personalStats.currentAccuracy >= personalStats.accuracyTarget ? 'glass-gradient-confidence-high' : 'glass-gradient-confidence-low'} hover-sophisticated`}>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className={`${personalStats.currentAccuracy >= personalStats.accuracyTarget ? 'icon-confidence-high' : 'icon-confidence-low'} icon-container icon-container-sm`}>
                <Target className="w-4 h-4" />
              </div>
              <CardTitle className="text-base">My Accuracy</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className={`text-3xl font-bold ${personalStats.currentAccuracy >= personalStats.accuracyTarget ? 'metric-success' : 'text-destructive'}`}>
                {personalStats.currentAccuracy}%
              </div>
              <div className="text-sm">Target: {personalStats.accuracyTarget}%</div>
              <div className="text-xs" style={{ color: personalStats.accuracyTrend.startsWith('+') ? 'var(--trend-up)' : 'var(--trend-down)' }}>
                {personalStats.accuracyTrend} today
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Current Streak */}
        <Card className="glass-gradient-insight hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-insight text-insight-foreground icon-container icon-container-sm">
                <Star className="w-4 h-4" />
              </div>
              <CardTitle className="text-base">Current Streak</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="metric-insight text-3xl font-bold">{personalStats.currentStreak}</div>
              <div className="text-sm">days &gt;90% accuracy</div>
              <div className="text-xs text-muted-foreground">Best: {personalStats.bestStreak} days</div>
            </div>
          </CardContent>
        </Card>

        {/* Expertise Level */}
        <Card className="glass-morphism-card hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-primary-subtle text-primary icon-container icon-container-sm">
                <TrendingUp className="w-4 h-4" />
              </div>
              <CardTitle className="text-base">Expertise Level</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="text-lg font-bold text-primary">{personalStats.expertiseLevel}</div>
              <div className="text-sm">Next level: {personalStats.nextLevelProgress}%</div>
              <Progress value={personalStats.nextLevelProgress} className="mt-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Tasks */}
      <div className="space-y-4">
        <h3 className="text-heading-subsection flex items-center gap-2">
          <div className="icon-container icon-container-sm" style={{ background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
            <Calendar className="w-5 h-5" />
          </div>
          Today's Tasks
        </h3>

        <div className="grid gap-3">
          {todaysTasks.map((task, index) => {
            const statusClasses = getTaskStatusClasses(task.status);
            
            return (
              <Card key={task.id} className={`${statusClasses.cardClass} hover-sophisticated`} style={{ '--index': index } as any}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={statusClasses.iconClass}>
                        {task.type === 'annotation' && <Activity className="w-4 h-4" />}
                        {task.type === 'review' && <BarChart3 className="w-4 h-4" />}
                        {task.type === 'training' && <BookOpen className="w-4 h-4" />}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{task.title}</h4>
                          <Badge variant="outline" className={`text-xs ${task.priority === 'high' ? 'border-destructive text-destructive' : 'border-warning text-warning'}`}>
                            {task.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{task.description}</p>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Timer className="w-3 h-3" />
                            {task.estimatedTime}
                          </div>
                          {task.completedAt && (
                            <div className="flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Completed at {task.completedAt}
                            </div>
                          )}
                          {task.scheduledFor && (
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Scheduled for {task.scheduledFor}
                            </div>
                          )}
                        </div>

                        {task.progress > 0 && (
                          <div className="mt-3">
                            <div className="flex justify-between text-xs mb-1">
                              <span>Progress</span>
                              <span>{task.progress}%</span>
                            </div>
                            <Progress value={task.progress} className="h-1" />
                          </div>
                        )}

                        {task.accuracy && (
                          <div className="mt-2 p-2 bg-subtle-neutral rounded">
                            <div className="flex items-center justify-between text-sm">
                              <span>Accuracy:</span>
                              <span className={task.accuracy >= 90 ? 'text-confidence-high font-medium' : 'text-warning font-medium'}>
                                {task.accuracy}%
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className={statusClasses.badgeClass}>
                      {task.status.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Learning Goals */}
      <div className="space-y-4">
        <h3 className="text-heading-subsection flex items-center gap-2">
          <div className="icon-container icon-container-sm" style={{ background: 'var(--insight-subtle)', color: 'var(--insight)' }}>
            <Target className="w-5 h-5" />
          </div>
          My Learning Goals
        </h3>

        <div className="grid gap-4">
          {learningGoals.map((goal, index) => (
            <Card key={goal.id} className="glass-morphism-card hover-sophisticated" style={{ '--index': index } as any}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{goal.title}</h4>
                      <Badge variant="outline" className={`text-xs ${goal.priority === 'high' ? 'border-destructive text-destructive' : 'border-warning text-warning'}`}>
                        {goal.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{goal.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{goal.progress}%</div>
                    <div className="text-xs text-muted-foreground">Complete</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress: {goal.currentValue} / {goal.targetValue}</span>
                    <span className="text-muted-foreground">Due: {goal.deadline}</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                  
                  {goal.mentor && (
                    <div className="flex items-center gap-2 mt-2 p-2 bg-subtle-info">
                      <BookOpen className="w-3 h-3 text-info" />
                      <span className="text-xs">Mentored by <strong>{goal.mentor}</strong></span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Feedback */}
      <div className="space-y-4">
        <h3 className="text-heading-subsection flex items-center gap-2">
          <div className="icon-container icon-container-sm" style={{ background: 'var(--info-subtle)', color: 'var(--info)' }}>
            <MessageSquare className="w-5 h-5" />
          </div>
          Recent Feedback & Achievements
        </h3>

        <div className="space-y-3">
          {recentFeedback.map((feedback, index) => {
            const feedbackClasses = getFeedbackClasses(feedback.type);
            const Icon = feedbackClasses.icon;
            
            return (
              <Card key={feedback.id} className={`${feedbackClasses.cardClass} hover-sophisticated`} style={{ '--index': index } as any}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={feedbackClasses.iconClass}>
                      <Icon className="w-4 h-4" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{feedback.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {feedback.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{feedback.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>From: {feedback.source}</span>
                        <span>{feedback.timestamp}</span>
                      </div>
                    </div>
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