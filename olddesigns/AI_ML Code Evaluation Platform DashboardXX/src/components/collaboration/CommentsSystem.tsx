import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { 
  MessageCircle, 
  Reply, 
  Check, 
  X, 
  MoreHorizontal, 
  Edit, 
  Trash2,
  Flag,
  AtSign,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

interface Comment {
  id: string;
  author: {
    name: string;
    avatar?: string;
    role: string;
  };
  content: string;
  timestamp: string;
  mentions: string[];
  replies: Comment[];
  isResolved?: boolean;
  isEdited?: boolean;
}

interface CommentsSystemProps {
  resourceId: string;
  resourceType: 'insight' | 'pattern' | 'result' | 'analysis';
  title?: string;
  isOpen?: boolean;
  onClose?: () => void;
  onToggle?: () => void;
}

const mockComments: Comment[] = [
  {
    id: '1',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      role: 'ML Engineer'
    },
    content: 'This security pattern is particularly concerning. @alex @mike we should prioritize this in the next sprint. The vulnerability could lead to data exposure.',
    timestamp: '2 hours ago',
    mentions: ['alex', 'mike'],
    replies: [
      {
        id: '1-1',
        author: {
          name: 'Alex Rodriguez',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
          role: 'Security Lead'
        },
        content: 'Agreed, Sarah. I\'ll create a security audit ticket for this. The pattern seems to appear in multiple codebases.',
        timestamp: '1 hour ago',
        mentions: [],
        replies: []
      }
    ],
    isResolved: false
  },
  {
    id: '2',
    author: {
      name: 'Mike Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
      role: 'Tech Lead'
    },
    content: 'Performance improvements here look great! The optimization suggestions are spot on.',
    timestamp: '4 hours ago',
    mentions: [],
    replies: [],
    isResolved: true
  }
];

export function CommentsSystem({ resourceId, resourceType, title, isOpen = false, onClose, onToggle }: CommentsSystemProps) {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [showResolved, setShowResolved] = useState(false);

  const unresolved = comments.filter(c => !c.isResolved);
  const resolved = comments.filter(c => c.isResolved);

  const addComment = () => {
    if (!newComment.trim()) return;

    const mentions = newComment.match(/@(\w+)/g)?.map(m => m.slice(1)) || [];
    
    const comment: Comment = {
      id: Date.now().toString(),
      author: {
        name: 'You',
        role: 'Current User'
      },
      content: newComment,
      timestamp: 'just now',
      mentions,
      replies: [],
      isResolved: false
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  const addReply = (parentId: string) => {
    if (!replyContent.trim()) return;

    const mentions = replyContent.match(/@(\w+)/g)?.map(m => m.slice(1)) || [];

    const reply: Comment = {
      id: `${parentId}-${Date.now()}`,
      author: {
        name: 'You',
        role: 'Current User'
      },
      content: replyContent,
      timestamp: 'just now',
      mentions,
      replies: []
    };

    setComments(comments.map(comment => 
      comment.id === parentId 
        ? { ...comment, replies: [...comment.replies, reply] }
        : comment
    ));
    
    setReplyContent('');
    setReplyingTo(null);
  };

  const toggleResolve = (commentId: string) => {
    setComments(comments.map(comment =>
      comment.id === commentId
        ? { ...comment, isResolved: !comment.isResolved }
        : comment
    ));
  };

  const renderComment = (comment: Comment, isReply = false) => (
    <div key={comment.id} className={`space-y-3 ${isReply ? 'ml-8 border-l-2 border-muted pl-4' : ''}`}>
      <div className="flex items-start gap-3">
        <Avatar className="h-8 w-8">
          <AvatarImage src={comment.author.avatar} />
          <AvatarFallback>{comment.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{comment.author.name}</span>
            <Badge variant="outline" className="text-xs">{comment.author.role}</Badge>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {comment.timestamp}
            </span>
            {comment.isEdited && (
              <Badge variant="outline" className="text-xs">Edited</Badge>
            )}
          </div>
          
          <div className="text-sm">
            {comment.content.split(/(@\w+)/).map((part, i) => 
              part.startsWith('@') ? (
                <span key={i} className="text-primary font-medium bg-primary/10 px-1 rounded">
                  {part}
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            {!isReply && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                className="h-7 text-xs"
              >
                <Reply className="h-3 w-3 mr-1" />
                Add Reply
              </Button>
            )}
            
            {!isReply && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => toggleResolve(comment.id)}
                className={`h-7 text-xs ${comment.isResolved ? 'text-green-600' : ''}`}
              >
                {comment.isResolved ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Mark Unresolved
                  </>
                ) : (
                  <>
                    <Check className="h-3 w-3 mr-1" />
                    Mark Resolved
                  </>
                )}
              </Button>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="text-sm">
                  <Edit className="h-3 w-3 mr-2" />
                  Edit Comment
                </DropdownMenuItem>
                <DropdownMenuItem className="text-red-600 text-sm">
                  <Trash2 className="h-3 w-3 mr-2" />
                  Delete Comment
                </DropdownMenuItem>
                <DropdownMenuItem className="text-sm">
                  <Flag className="h-3 w-3 mr-2" />
                  Report Comment
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Reply Form */}
          {replyingTo === comment.id && (
            <div className="space-y-2 mt-3">
              <Textarea
                placeholder="Write a reply... Use @username to mention"
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="min-h-[80px] text-sm"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={() => addReply(comment.id)} className="text-sm">
                  Post Reply
                </Button>
                <Button variant="outline" size="sm" onClick={() => setReplyingTo(null)} className="text-sm">
                  Cancel Reply
                </Button>
              </div>
            </div>
          )}

          {/* Replies */}
          {comment.replies.length > 0 && (
            <div className="mt-4 space-y-4">
              {comment.replies.map(reply => renderComment(reply, true))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (!isOpen && onToggle) {
    return (
      <Button 
        variant="outline" 
        size="sm"
        onClick={onToggle}
        className="gap-2 text-sm"
      >
        <MessageCircle className="h-4 w-4" />
        Show Comments ({comments.length})
      </Button>
    );
  }

  const commentsContent = (
    <div className="space-y-6">
      {/* New Comment Form */}
      <div className="space-y-3">
        <Textarea
          placeholder="Add a comment... Use @username to mention team members"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="min-h-[100px] text-sm"
        />
        <div className="flex justify-between items-center">
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <AtSign className="h-3 w-3" />
            Use @username to mention team members
          </div>
          <Button onClick={addComment} disabled={!newComment.trim()} className="text-sm">
            Post Comment
          </Button>
        </div>
      </div>

      <Separator />

      {/* Comments Filter */}
      <div className="flex items-center gap-2">
        <Button 
          variant={!showResolved ? "default" : "outline"} 
          size="sm"
          onClick={() => setShowResolved(false)}
          className="text-sm"
        >
          <AlertCircle className="h-3 w-3 mr-1" />
          Show Unresolved ({unresolved.length})
        </Button>
        <Button 
          variant={showResolved ? "default" : "outline"} 
          size="sm"
          onClick={() => setShowResolved(true)}
          className="text-sm"
        >
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Show Resolved ({resolved.length})
        </Button>
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {(showResolved ? resolved : unresolved).map(comment => renderComment(comment))}
        
        {(showResolved ? resolved : unresolved).length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm">No {showResolved ? 'resolved' : 'unresolved'} comments yet</p>
            <p className="text-xs">
              {showResolved 
                ? 'Resolved discussions will appear here' 
                : 'Start a discussion by adding a comment above'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );

  // If used as modal (with onClose)
  if (onClose) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg">
              <MessageCircle className="h-5 w-5" />
              Comments
              {title && <span className="text-muted-foreground font-normal text-base">• {title}</span>}
            </DialogTitle>
            <DialogDescription className="text-sm">
              {unresolved.length} unresolved • {resolved.length} resolved
            </DialogDescription>
          </DialogHeader>
          {commentsContent}
        </DialogContent>
      </Dialog>
    );
  }

  // If used as embedded component
  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageCircle className="h-5 w-5" />
              Comments
              {title && <span className="text-base text-muted-foreground">on {title}</span>}
            </CardTitle>
            <CardDescription className="text-sm">
              {unresolved.length} unresolved • {resolved.length} resolved
            </CardDescription>
          </div>
          {onToggle && (
            <Button variant="ghost" size="sm" onClick={onToggle} className="text-sm">
              <X className="h-4 w-4" />
              Hide Comments
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {commentsContent}
      </CardContent>
    </Card>
  );
}