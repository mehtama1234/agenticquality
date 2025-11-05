import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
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
  AlertCircle,
  Heart,
  Settings,
  ChevronDown,
  RefreshCw,
  ThumbsUp
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { toast } from 'sonner';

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
  likes?: number;
  userLiked?: boolean;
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
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'most-liked'>('newest');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);

  // Add likes to existing comments
  useState(() => {
    const commentsWithLikes = mockComments.map(comment => ({
      ...comment,
      likes: Math.floor(Math.random() * 10) + 1,
      userLiked: Math.random() > 0.7,
      replies: comment.replies.map(reply => ({
        ...reply,
        likes: Math.floor(Math.random() * 5),
        userLiked: Math.random() > 0.8
      }))
    }));
    setComments(commentsWithLikes);
  });

  // New button handlers for CommentsSystem
  const submitComment = async () => {
    if (!newComment.trim()) {
      toast.error('Please enter a comment');
      return;
    }
    
    setSubmittingComment(true);
    try {
      const mentions = newComment.match(/@(\w+)/g)?.map(m => m.slice(1)) || [];
      
      const comment: Comment = {
        id: `comment-${Date.now()}`,
        author: {
          name: 'You',
          role: 'Current User'
        },
        content: newComment,
        timestamp: 'just now',
        mentions,
        replies: [],
        isResolved: false,
        likes: 0,
        userLiked: false
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setComments(prev => [comment, ...prev]);
      setNewComment('');
      toast.success('Comment added successfully');
      console.log('Comment submitted:', comment);
    } catch (error) {
      console.error('Comment submission failed:', error);
      toast.error('Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const editComment = async (commentId: string) => {
    const comment = comments.find(c => c.id === commentId);
    if (comment) {
      setEditingCommentId(commentId);
      setEditContent(comment.content);
      toast.success('Editing comment');
    }
  };

  const saveEditComment = async (commentId: string) => {
    if (!editContent.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setComments(comments.map(comment => {
        if (comment.id === commentId) {
          return { ...comment, content: editContent, isEdited: true };
        }
        return {
          ...comment,
          replies: comment.replies.map(reply => 
            reply.id === commentId 
              ? { ...reply, content: editContent, isEdited: true }
              : reply
          )
        };
      }));
      
      setEditingCommentId(null);
      setEditContent('');
      toast.success('Comment updated');
    } catch (error) {
      console.error('Comment edit failed:', error);
      toast.error('Failed to update comment');
    }
  };

  const deleteComment = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setComments(comments.filter(c => c.id !== commentId).map(comment => ({
        ...comment,
        replies: comment.replies.filter(r => r.id !== commentId)
      })));
      
      toast.success('Comment deleted');
      console.log('Comment deleted:', commentId);
    } catch (error) {
      console.error('Comment deletion failed:', error);
      toast.error('Failed to delete comment');
    }
  };

  const toggleCommentLike = async (commentId: string) => {
    try {
      // Optimistic update
      setComments(comments.map(comment => {
        if (comment.id === commentId) {
          const newUserLiked = !comment.userLiked;
          return {
            ...comment,
            userLiked: newUserLiked,
            likes: newUserLiked 
              ? (comment.likes || 0) + 1 
              : Math.max(0, (comment.likes || 0) - 1)
          };
        }
        return {
          ...comment,
          replies: comment.replies.map(reply => {
            if (reply.id === commentId) {
              const newUserLiked = !reply.userLiked;
              return {
                ...reply,
                userLiked: newUserLiked,
                likes: newUserLiked 
                  ? (reply.likes || 0) + 1 
                  : Math.max(0, (reply.likes || 0) - 1)
              };
            }
            return reply;
          })
        };
      }));

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const comment = comments.find(c => c.id === commentId) || 
                     comments.flatMap(c => c.replies).find(r => r.id === commentId);
      const action = comment?.userLiked ? 'liked' : 'unliked';
      toast.success(`Comment ${action}`);
      
      console.log('Comment like toggled:', commentId);
    } catch (error) {
      console.error('Comment like failed:', error);
      toast.error('Failed to update like');
    }
  };

  const flagComment = async (commentId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Comment flagged for review');
      console.log('Comment flagged:', commentId);
      // TODO: Handle flagged comment state
    } catch (error) {
      console.error('Comment flagging failed:', error);
      toast.error('Failed to flag comment');
    }
  };

  const setCommentSort = (sortType: 'newest' | 'oldest' | 'most-liked') => {
    setSortBy(sortType);
    
    let sorted = [...comments];
    switch(sortType) {
      case 'oldest':
        sorted = sorted.reverse();
        break;
      case 'most-liked':
        sorted = sorted.sort((a, b) => (b.likes || 0) - (a.likes || 0));
        break;
      case 'newest':
      default:
        // Already in newest order
        break;
    }
    
    setComments(sorted);
    toast.success(`Comments sorted by ${sortType.replace('-', ' ')}`);
    console.log('Comments sorted by:', sortType);
  };

  const loadMoreComments = async () => {
    if (!hasMore || loading) return;
    
    setLoading(true);
    try {
      // Simulate API call for more comments
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const moreComments: Comment[] = Array.from({ length: 3 }, (_, index) => ({
        id: `loaded-${page}-${index}`,
        author: {
          name: `User ${page}-${index}`,
          role: 'Team Member'
        },
        content: `This is a comment loaded from page ${page}. Great insights shared here!`,
        timestamp: `${page + index + 5} hours ago`,
        mentions: [],
        replies: [],
        isResolved: Math.random() > 0.5,
        likes: Math.floor(Math.random() * 5),
        userLiked: false
      }));
      
      setComments(prev => [...prev, ...moreComments]);
      setPage(prev => prev + 1);
      
      // Simulate end of data
      if (page >= 2) {
        setHasMore(false);
      }
      
      toast.success(`Loaded ${moreComments.length} more comments`);
      console.log('More comments loaded');
    } catch (error) {
      console.error('Load more comments failed:', error);
      toast.error('Failed to load more comments');
    } finally {
      setLoading(false);
    }
  };

  const openCommentSettings = () => {
    toast.success('Opening comment settings');
    console.log('Comment settings requested');
    // TODO: Open comment settings modal
  };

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
            {comment.likes && comment.likes > 0 && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Heart className="h-3 w-3" />
                {comment.likes}
              </span>
            )}
          </div>
          
          {editingCommentId === comment.id ? (
            <div className="space-y-2">
              <Textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="min-h-[60px] text-sm"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={() => saveEditComment(comment.id)} className="text-sm">
                  Save
                </Button>
                <Button variant="outline" size="sm" onClick={() => setEditingCommentId(null)} className="text-sm">
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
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
          )}

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => toggleCommentLike(comment.id)}
              className={`h-7 text-xs gap-1 ${comment.userLiked ? 'text-red-500' : ''}`}
            >
              <ThumbsUp className={`h-3 w-3 ${comment.userLiked ? 'fill-current' : ''}`} />
              {comment.likes || 0}
            </Button>
            
            {!isReply && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                className="h-7 text-xs"
              >
                <Reply className="h-3 w-3 mr-1" />
                Reply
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
                    Resolved
                  </>
                ) : (
                  <>
                    <Check className="h-3 w-3 mr-1" />
                    Resolve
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
                <DropdownMenuItem 
                  className="text-sm"
                  onClick={() => editComment(comment.id)}
                >
                  <Edit className="h-3 w-3 mr-2" />
                  Edit Comment
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="text-red-600 text-sm"
                  onClick={() => deleteComment(comment.id)}
                >
                  <Trash2 className="h-3 w-3 mr-2" />
                  Delete Comment
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="text-sm"
                  onClick={() => flagComment(comment.id)}
                >
                  <Flag className="h-3 w-3 mr-2" />
                  Flag Inappropriate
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
                  Cancel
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
          <Button onClick={submitComment} disabled={!newComment.trim()} className="text-sm">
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

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center">
          <Button size="sm" onClick={loadMoreComments} className="text-sm">
            Load More Comments
          </Button>
        </div>
      )}

      {/* Sorting Options */}
      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={openCommentSettings}
          className="text-sm"
        >
          <Settings className="h-3 w-3 mr-1" />
          Settings
        </Button>
        <Select
          value={sortBy}
          onValueChange={setCommentSort}
          className="w-32"
        >
          <SelectTrigger className="text-sm">
            <ChevronDown className="h-3 w-3" />
          </SelectTrigger>
          <SelectContent className="text-sm">
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
            <SelectItem value="most-liked">Most Liked</SelectItem>
          </SelectContent>
        </Select>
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