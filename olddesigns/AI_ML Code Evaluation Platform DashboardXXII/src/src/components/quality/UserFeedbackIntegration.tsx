import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Textarea } from '../../components/ui/textarea';
import { 
  MessageSquare,
  Star,
  TrendingUp,
  TrendingDown,
  Clock,
  User,
  Reply,
  Eye,
  ThumbsUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface UserFeedback {
  id: string;
  message: string;
  rating: number;
  status: 'investigating' | 'in-progress' | 'resolved' | 'wont-fix';
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: 'performance' | 'usability' | 'bug' | 'feature' | 'clarity';
  user: {
    name: string;
    role: string;
    avatar?: string;
  };
  submittedAt: Date;
  eta?: string;
  upvotes: number;
  responses: number;
  tags: string[];
}

interface NPSData {
  score: number;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
  responses: number;
  breakdown: {
    promoters: number;
    passives: number;
    detractors: number;
  };
}

interface UserFeedbackIntegrationProps {
  onViewAllFeedback?: () => void;
  onRespondToFeedback?: (feedbackId: string) => void;
  onTrackNPS?: () => void;
  onUpdateStatus?: (feedbackId: string, status: string) => void;
}

export function UserFeedbackIntegration({
  onViewAllFeedback,
  onRespondToFeedback,
  onTrackNPS,
  onUpdateStatus
}: UserFeedbackIntegrationProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showResponseModal, setShowResponseModal] = useState<string | null>(null);
  const [responseText, setResponseText] = useState('');

  const recentFeedback: UserFeedback[] = [
    {
      id: 'fb-1',
      message: 'Dashboard loads slowly, especially the code analysis section. Takes 8-10 seconds on first load.',
      rating: 3,
      status: 'investigating',
      priority: 'high',
      category: 'performance',
      user: {
        name: 'Sarah Chen',
        role: 'Senior Developer',
        avatar: 'SC'
      },
      submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      eta: '2 days',
      upvotes: 12,
      responses: 3,
      tags: ['dashboard', 'performance', 'code-analysis']
    },
    {
      id: 'fb-2',
      message: 'Error messages are unclear. When analysis fails, I get "Something went wrong" instead of specific guidance.',
      rating: 2,
      status: 'in-progress',
      priority: 'medium',
      category: 'clarity',
      user: {
        name: 'Mike Rodriguez',
        role: 'Junior Developer',
        avatar: 'MR'
      },
      submittedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      eta: '1 week',
      upvotes: 8,
      responses: 1,
      tags: ['error-messages', 'ux', 'clarity']
    },
    {
      id: 'fb-3',
      message: 'Model comparison table is hard to read on mobile. Text overlaps and buttons are too small.',
      rating: 2,
      status: 'investigating',
      priority: 'medium',
      category: 'usability',
      user: {
        name: 'Alex Thompson',
        role: 'Product Manager',
        avatar: 'AT'
      },
      submittedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      eta: '3 days',
      upvotes: 5,
      responses: 0,
      tags: ['mobile', 'table', 'responsive']
    },
    {
      id: 'fb-4',
      message: 'Love the new auto-fix suggestions! Saved me hours of debugging. Great feature.',
      rating: 5,
      status: 'resolved',
      priority: 'low',
      category: 'feature',
      user: {
        name: 'Emma Johnson',
        role: 'Tech Lead',
        avatar: 'EJ'
      },
      submittedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      upvotes: 24,
      responses: 2,
      tags: ['auto-fix', 'suggestions', 'positive']
    },
    {
      id: 'fb-5',
      message: 'Keyboard navigation doesn\'t work in the pattern explorer. Can\'t use tab to navigate between items.',
      rating: 1,
      status: 'in-progress',
      priority: 'critical',
      category: 'accessibility',
      user: {
        name: 'David Kim',
        role: 'Accessibility Specialist',
        avatar: 'DK'
      },
      submittedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      eta: '1 day',
      upvotes: 15,
      responses: 4,
      tags: ['accessibility', 'keyboard', 'navigation']
    }
  ];

  const npsData: NPSData = {
    score: 67,
    trend: 'up',
    changePercent: 8,
    responses: 156,
    breakdown: {
      promoters: 94,
      passives: 41,
      detractors: 21
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'investigating': return 'warning';
      case 'in-progress': return 'default';
      case 'resolved': return 'success';
      case 'wont-fix': return 'secondary';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-destructive';
      case 'high': return 'text-warning';
      case 'medium': return 'text-primary';
      case 'low': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < rating 
            ? 'fill-warning text-warning' 
            : 'text-muted-foreground'
        }`}
      />
    ));
  };

  const formatTimeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const filteredFeedback = recentFeedback.filter(feedback => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'high-priority') return ['high', 'critical'].includes(feedback.priority);
    if (selectedFilter === 'unresolved') return !['resolved', 'wont-fix'].includes(feedback.status);
    return feedback.category === selectedFilter;
  });

  const criticalCount = recentFeedback.filter(f => f.priority === 'critical').length;
  const unresolvedCount = recentFeedback.filter(f => !['resolved', 'wont-fix'].includes(f.status)).length;
  const averageRating = recentFeedback.reduce((sum, f) => sum + f.rating, 0) / recentFeedback.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">User Feedback</CardTitle>
            {criticalCount > 0 && (
              <Badge variant="destructive" className="text-xs">
                {criticalCount} Critical
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <select 
              className="text-sm border rounded-md px-2 py-1"
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
            >
              <option value="all">All Feedback</option>
              <option value="high-priority">High Priority</option>
              <option value="unresolved">Unresolved</option>
              <option value="performance">Performance</option>
              <option value="usability">Usability</option>
              <option value="bug">Bugs</option>
              <option value="clarity">Clarity</option>
            </select>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-destructive">{criticalCount}</div>
            <div className="text-xs text-muted-foreground">Critical Issues</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-warning">{unresolvedCount}</div>
            <div className="text-xs text-muted-foreground">Unresolved</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-primary">{averageRating.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground">Avg Rating</div>
          </div>
          <div className="text-center p-3 rounded-lg border">
            <div className="text-lg font-medium text-success">{npsData.score}</div>
            <div className="text-xs text-muted-foreground">NPS Score</div>
          </div>
        </div>

        {/* NPS Summary */}
        <div className="p-4 rounded-lg border bg-gradient-to-r from-success/5 to-primary/5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-foreground">Net Promoter Score</h4>
            <div className="flex items-center gap-2">
              {npsData.trend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-success" />
              ) : (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
              <span className={`text-sm font-medium ${
                npsData.trend === 'up' ? 'text-success' : 'text-destructive'
              }`}>
                {npsData.trend === 'up' ? '+' : ''}{npsData.changePercent}%
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-3">
            <div className={`text-2xl font-medium ${
              npsData.score >= 70 ? 'text-success' :
              npsData.score >= 50 ? 'text-warning' :
              'text-destructive'
            }`}>
              {npsData.score}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span>Detractors</span>
                <span>Passives</span>
                <span>Promoters</span>
              </div>
              <div className="flex rounded-full overflow-hidden h-2">
                <div 
                  className="bg-destructive"
                  style={{ width: `${(npsData.breakdown.detractors / npsData.responses) * 100}%` }}
                />
                <div 
                  className="bg-warning"
                  style={{ width: `${(npsData.breakdown.passives / npsData.responses) * 100}%` }}
                />
                <div 
                  className="bg-success"
                  style={{ width: `${(npsData.breakdown.promoters / npsData.responses) * 100}%` }}
                />
              </div>
            </div>
          </div>
          
          <div className="text-xs text-muted-foreground">
            Based on {npsData.responses} responses in the last 30 days
          </div>
        </div>

        {/* Recent Feedback */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">
            Recent Feedback ({filteredFeedback.length}):
          </h4>
          <div className="space-y-3">
            {filteredFeedback.map((feedback) => (
              <div
                key={feedback.id}
                className="p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                        {feedback.user.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-foreground">
                            {feedback.user.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {feedback.user.role}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTimeAgo(feedback.submittedAt)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {getRatingStars(feedback.rating)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={getStatusColor(feedback.status) as any}
                        className="text-xs"
                      >
                        {feedback.status.replace('-', ' ')}
                      </Badge>
                      <span className={`text-xs font-medium ${getPriorityColor(feedback.priority)}`}>
                        {feedback.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Feedback Content */}
                  <div className="text-sm text-foreground">
                    "{feedback.message}"
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {feedback.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Status Info */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      {feedback.status !== 'resolved' && feedback.eta && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>ETA: {feedback.eta}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3" />
                        <span>{feedback.upvotes} upvotes</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Reply className="h-3 w-3" />
                        <span>{feedback.responses} responses</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowResponseModal(feedback.id)}
                        className="h-6 px-2 text-xs"
                      >
                        <Reply className="h-3 w-3 mr-1" />
                        Respond
                      </Button>
                      {feedback.status !== 'resolved' && (
                        <select
                          className="text-xs border rounded px-1 py-0.5 h-6"
                          value={feedback.status}
                          onChange={(e) => onUpdateStatus?.(feedback.id, e.target.value)}
                        >
                          <option value="investigating">Investigating</option>
                          <option value="in-progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="wont-fix">Won't Fix</option>
                        </select>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={onViewAllFeedback}
            className="gap-2"
          >
            <Eye className="h-4 w-4" />
            View All
          </Button>
          <Button
            variant="outline"
            onClick={onTrackNPS}
            className="gap-2"
          >
            <TrendingUp className="h-4 w-4" />
            Track NPS
          </Button>
          <div className="ml-auto text-xs text-muted-foreground">
            Updated 5 minutes ago
          </div>
        </div>
      </CardContent>

      {/* Response Modal */}
      {showResponseModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-foreground mb-4">
              Respond to Feedback
            </h3>
            <Textarea
              placeholder="Type your response..."
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              className="mb-4"
              rows={4}
            />
            <div className="flex items-center gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowResponseModal(null);
                  setResponseText('');
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  onRespondToFeedback?.(showResponseModal);
                  setShowResponseModal(null);
                  setResponseText('');
                }}
                disabled={!responseText.trim()}
              >
                Send Response
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}