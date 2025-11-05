import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { 
  Activity, 
  Share, 
  MessageCircle, 
  Target, 
  Zap, 
  Brain, 
  CheckCircle2,
  Users,
  Eye,
  Download,
  AlertTriangle,
  TrendingUp,
  Clock,
  Filter,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface ActivityItem {
  id: string;
  type: 'share' | 'comment' | 'pattern' | 'experiment' | 'analysis' | 'evaluation' | 'discovery';
  user: {
    name: string;
    avatar?: string;
    role: string;
  };
  action: string;
  target: string;
  timestamp: string;
  metadata?: {
    score?: number;
    category?: string;
    severity?: 'low' | 'medium' | 'high' | 'critical';
    participants?: number;
    status?: 'completed' | 'in-progress' | 'failed';
  };
}

const mockActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'pattern',
    user: {
      name: 'AI System',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ai',
      role: 'Pattern Engine'
    },
    action: 'discovered new security pattern',
    target: 'SQL Injection Vulnerability in User Input',
    timestamp: '5 minutes ago',
    metadata: {
      category: 'Security',
      severity: 'critical'
    }
  },
  {
    id: '2',
    type: 'experiment',
    user: {
      name: 'Sarah Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      role: 'ML Engineer'
    },
    action: 'completed A/B test',
    target: 'GPT-4 vs Claude-3 Performance Comparison',
    timestamp: '23 minutes ago',
    metadata: {
      status: 'completed',
      participants: 2,
      score: 87.5
    }
  },
  {
    id: '3',
    type: 'share',
    user: {
      name: 'Alex Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      role: 'Security Lead'
    },
    action: 'shared analysis results',
    target: '6D Security Assessment - Q4 Review',
    timestamp: '1 hour ago',
    metadata: {
      participants: 5
    }
  },
  {
    id: '4',
    type: 'comment',
    user: {
      name: 'Mike Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
      role: 'Tech Lead'
    },
    action: 'commented on pattern',
    target: 'Performance Optimization Opportunities',
    timestamp: '2 hours ago',
    metadata: {
      category: 'Performance'
    }
  },
  {
    id: '5',
    type: 'evaluation',
    user: {
      name: 'Lisa Park',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa',
      role: 'Data Scientist'
    },
    action: 'completed evaluation',
    target: 'Multi-model Code Quality Assessment',
    timestamp: '3 hours ago',
    metadata: {
      status: 'completed',
      score: 92.3
    }
  },
  {
    id: '6',
    type: 'discovery',
    user: {
      name: 'AI System',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=discovery',
      role: 'Intelligence Engine'
    },
    action: 'identified performance bottleneck',
    target: 'Database Query Optimization Patterns',
    timestamp: '4 hours ago',
    metadata: {
      category: 'Performance',
      severity: 'medium'
    }
  },
  {
    id: '7',
    type: 'analysis',
    user: {
      name: 'Tom Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tom',
      role: 'DevOps Engineer'
    },
    action: 'ran 6D analysis',
    target: 'Infrastructure Code Review',
    timestamp: '5 hours ago',
    metadata: {
      score: 78.9
    }
  }
];

interface ActivityFeedProps {
  limit?: number;
  showFilters?: boolean;
}

export function ActivityFeed({ limit, showFilters = true }: ActivityFeedProps) {
  const [activities] = useState<ActivityItem[]>(mockActivities);
  const [filter, setFilter] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'share': return <Share className="h-4 w-4 text-blue-600" />;
      case 'comment': return <MessageCircle className="h-4 w-4 text-green-600" />;
      case 'pattern': return <Brain className="h-4 w-4 text-purple-600" />;
      case 'experiment': return <Zap className="h-4 w-4 text-orange-600" />;
      case 'analysis': return <Target className="h-4 w-4 text-blue-600" />;
      case 'evaluation': return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'discovery': return <TrendingUp className="h-4 w-4 text-red-600" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getSeverityBadge = (severity?: string) => {
    if (!severity) return null;
    
    const variants = {
      low: 'bg-green-100 text-green-800 dark:bg-green-900/20',
      medium: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20',
      high: 'bg-red-100 text-red-800 dark:bg-red-900/20',
      critical: 'bg-red-200 text-red-900 dark:bg-red-900/40'
    };

    return (
      <Badge className={variants[severity as keyof typeof variants]}>
        {severity.charAt(0).toUpperCase() + severity.slice(1)}
      </Badge>
    );
  };

  const getStatusBadge = (status?: string) => {
    if (!status) return null;

    const variants = {
      completed: 'bg-green-100 text-green-800 dark:bg-green-900/20',
      'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20',
      failed: 'bg-red-100 text-red-800 dark:bg-red-900/20'
    };

    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
      </Badge>
    );
  };

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    return activity.type === filter;
  });

  const displayedActivities = limit ? filteredActivities.slice(0, limit) : filteredActivities;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Team Activity
            </CardTitle>
            <CardDescription>
              Recent actions and discoveries by your team
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {showFilters && (
          <div className="flex items-center gap-3 pt-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activities</SelectItem>
                <SelectItem value="pattern">Pattern Discoveries</SelectItem>
                <SelectItem value="experiment">Experiments</SelectItem>
                <SelectItem value="analysis">Analyses</SelectItem>
                <SelectItem value="share">Shared Content</SelectItem>
                <SelectItem value="comment">Comments</SelectItem>
                <SelectItem value="evaluation">Evaluations</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {displayedActivities.map((activity, index) => (
            <div key={activity.id}>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {getActivityIcon(activity.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={activity.user.avatar} />
                      <AvatarFallback className="text-xs">
                        {activity.user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-sm">{activity.user.name}</span>
                    <Badge variant="outline" className="text-xs">{activity.user.role}</Badge>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-sm">
                      <span className="text-muted-foreground">{activity.action}</span>
                      <span className="mx-1">•</span>
                      <button className="text-primary hover:underline font-medium">
                        {activity.target}
                      </button>
                    </p>
                    
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {activity.timestamp}
                      
                      {activity.metadata?.score && (
                        <>
                          <Separator orientation="vertical" className="h-3" />
                          <span>Score: {activity.metadata.score}%</span>
                        </>
                      )}
                      
                      {activity.metadata?.participants && (
                        <>
                          <Separator orientation="vertical" className="h-3" />
                          <Users className="h-3 w-3" />
                          <span>{activity.metadata.participants} people</span>
                        </>
                      )}
                    </div>
                    
                    {(activity.metadata?.severity || activity.metadata?.status || activity.metadata?.category) && (
                      <div className="flex items-center gap-2 mt-2">
                        {activity.metadata.severity && getSeverityBadge(activity.metadata.severity)}
                        {activity.metadata.status && getStatusBadge(activity.metadata.status)}
                        {activity.metadata.category && (
                          <Badge variant="outline" className="text-xs">
                            {activity.metadata.category}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
              
              {index < displayedActivities.length - 1 && (
                <Separator className="mt-4" />
              )}
            </div>
          ))}

          {displayedActivities.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No recent activity</p>
              <p className="text-sm">Team activities will appear here</p>
            </div>
          )}

          {limit && filteredActivities.length > limit && (
            <div className="pt-4 border-t">
              <Button variant="outline" className="w-full">
                View All Activities ({filteredActivities.length - limit} more)
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}