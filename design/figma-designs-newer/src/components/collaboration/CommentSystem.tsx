import React, { useState, useEffect, useCallback } from 'react';
import { MessageCircle, Reply, MoreHorizontal, Check, X, Heart, ThumbsUp, Smile } from 'lucide-react';
import { useSocket } from '../../hooks/useSocket';
import { formatDistanceToNow } from 'date-fns';

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  elementId?: string;
  position?: { x: number; y: number };
  parentId?: string;
  reactions: CommentReaction[];
  status: 'active' | 'resolved' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  replies?: Comment[];
}

export interface CommentReaction {
  userId: string;
  userName: string;
  type: '👍' | '👎' | '❤️' | '😂' | '😮' | '😢' | '😡';
  createdAt: Date;
}

interface CommentThreadProps {
  elementId: string;
  position: { x: number; y: number };
  roomId: string;
  onClose?: () => void;
}

// Mock comments data for development
const mockComments: Comment[] = [
  {
    id: 'comment-1',
    userId: 'user-456',
    userName: 'Sarah Chen',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
    content: 'This workflow step needs clarification. What happens when the API call fails?',
    elementId: 'node-1',
    position: { x: 100, y: 200 },
    reactions: [
      { userId: 'user-789', userName: 'Mike Johnson', type: '👍', createdAt: new Date() }
    ],
    status: 'active',
    createdAt: new Date(Date.now() - 3600000), // 1 hour ago
    updatedAt: new Date(Date.now() - 3600000),
    replies: [
      {
        id: 'comment-1-reply-1',
        userId: 'user-123',
        userName: 'Demo User',
        content: 'Good point! We should add error handling and retry logic.',
        parentId: 'comment-1',
        reactions: [],
        status: 'active',
        createdAt: new Date(Date.now() - 1800000), // 30 min ago
        updatedAt: new Date(Date.now() - 1800000)
      }
    ]
  }
];

export const CommentThread: React.FC<CommentThreadProps> = ({ 
  elementId, 
  position, 
  roomId,
  onClose 
}) => {
  const [comments, setComments] = useState<Comment[]>(mockComments.filter(c => c.elementId === elementId));
  const [isOpen, setIsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const { socket, user } = useSocket();

  const unreadCount = comments.filter(c => c.status === 'active').length;

  useEffect(() => {
    if (!socket) return;

    // Listen for comment events
    socket.on('comment-created', (comment: Comment) => {
      if (comment.elementId === elementId) {
        setComments(prev => [...prev, comment]);
      }
    });

    socket.on('comment-updated', (comment: Comment) => {
      setComments(prev => 
        prev.map(c => c.id === comment.id ? comment : c)
      );
    });

    socket.on('comment-reaction-added', (data: { commentId: string; reaction: CommentReaction }) => {
      setComments(prev =>
        prev.map(c => 
          c.id === data.commentId 
            ? { ...c, reactions: [...c.reactions, data.reaction] }
            : c
        )
      );
    });

    return () => {
      socket.off('comment-created');
      socket.off('comment-updated');
      socket.off('comment-reaction-added');
    };
  }, [socket, elementId]);

  const addComment = useCallback(() => {
    if (!newComment.trim() || !socket || !user) return;

    const comment: Omit<Comment, 'id' | 'createdAt' | 'updatedAt'> = {
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      content: newComment,
      elementId,
      position,
      reactions: [],
      status: 'active',
    };

    socket.emit('comment-create', { roomId, comment });
    setNewComment('');
  }, [newComment, socket, user, elementId, position, roomId]);

  const addReply = useCallback((parentId: string) => {
    if (!replyText.trim() || !socket || !user) return;

    const reply: Omit<Comment, 'id' | 'createdAt' | 'updatedAt'> = {
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      content: replyText,
      parentId,
      reactions: [],
      status: 'active',
    };

    socket.emit('comment-create', { roomId, comment: reply });
    setReplyText('');
    setReplyingTo(null);
  }, [replyText, socket, user, roomId]);

  const addReaction = useCallback((commentId: string, reactionType: CommentReaction['type']) => {
    if (!socket || !user) return;

    socket.emit('comment-reaction-add', {
      roomId,
      commentId,
      reaction: {
        userId: user.id,
        userName: user.name,
        type: reactionType,
        createdAt: new Date()
      }
    });
  }, [socket, user, roomId]);

  const resolveComment = useCallback((commentId: string) => {
    if (!socket) return;

    socket.emit('comment-resolve', { roomId, commentId });
  }, [socket, roomId]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (onClose && !isOpen) {
      // Don't close the parent when opening
    }
  };

  return (
    <div 
      className="comment-thread absolute z-50" 
      style={{ 
        left: position.x, 
        top: position.y,
        transform: 'translate(-50%, -100%)',
      }}
    >
      {/* Comment Trigger Button */}
      <button 
        className={`comment-trigger w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-110 ${
          unreadCount > 0 ? 'bg-blue-500 animate-pulse' : 'bg-gray-600'
        }`}
        onClick={handleToggle}
      >
        <MessageCircle size={16} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Comment Panel */}
      {isOpen && (
        <div className="comment-panel absolute bottom-10 left-1/2 transform -translate-x-1/2 w-80 bg-white rounded-lg shadow-xl border backdrop-blur-sm bg-white/95 max-h-96 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b bg-gray-50/80">
            <h3 className="font-medium text-gray-900">Comments</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
          </div>
          
          {/* Comments List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {comments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No comments yet</p>
            ) : (
              comments.map(comment => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  onReply={(commentId) => setReplyingTo(commentId)}
                  onReaction={addReaction}
                  onResolve={resolveComment}
                  replyingTo={replyingTo}
                  replyText={replyText}
                  onReplyTextChange={setReplyText}
                  onSubmitReply={addReply}
                  onCancelReply={() => setReplyingTo(null)}
                />
              ))
            )}
          </div>
          
          {/* New Comment Input */}
          <div className="border-t p-3 bg-gray-50/50">
            <div className="flex space-x-2">
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  rows={2}
                  className="w-full px-3 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end mt-2">
              <button 
                onClick={addComment} 
                disabled={!newComment.trim()}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Comment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface CommentItemProps {
  comment: Comment;
  onReply: (commentId: string) => void;
  onReaction: (commentId: string, reaction: CommentReaction['type']) => void;
  onResolve: (commentId: string) => void;
  replyingTo: string | null;
  replyText: string;
  onReplyTextChange: (text: string) => void;
  onSubmitReply: (parentId: string) => void;
  onCancelReply: () => void;
}

const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  onReply,
  onReaction,
  onResolve,
  replyingTo,
  replyText,
  onReplyTextChange,
  onSubmitReply,
  onCancelReply
}) => {
  const [showReactions, setShowReactions] = useState(false);

  const reactionTypes: CommentReaction['type'][] = ['👍', '👎', '❤️', '😂', '😮'];

  const groupedReactions = comment.reactions.reduce((acc, reaction) => {
    acc[reaction.type] = (acc[reaction.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className={`comment-item space-y-2 ${comment.status === 'resolved' ? 'opacity-60' : ''}`}>
      {/* Main Comment */}
      <div className="flex space-x-2">
        <div className="flex-shrink-0">
          <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
            {comment.userAvatar ? (
              <img 
                src={comment.userAvatar} 
                alt={comment.userName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs font-medium text-gray-600">
                {comment.userName.charAt(0)}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <span className="font-medium text-gray-900">{comment.userName}</span>
            <span>{formatDistanceToNow(comment.createdAt)} ago</span>
            {comment.status === 'resolved' && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-green-100 text-green-800">
                <Check size={10} className="mr-0.5" />
                Resolved
              </span>
            )}
          </div>
          
          <div className="mt-1 text-sm text-gray-900">{comment.content}</div>
          
          {/* Reactions */}
          {Object.keys(groupedReactions).length > 0 && (
            <div className="flex items-center space-x-1 mt-2">
              {Object.entries(groupedReactions).map(([reaction, count]) => (
                <button
                  key={reaction}
                  onClick={() => onReaction(comment.id, reaction as CommentReaction['type'])}
                  className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-gray-100 hover:bg-gray-200 text-xs"
                >
                  <span>{reaction}</span>
                  <span className="ml-1 text-gray-600">{count}</span>
                </button>
              ))}
            </div>
          )}
          
          {/* Actions */}
          <div className="flex items-center space-x-3 mt-2 text-xs">
            <button 
              onClick={() => onReply(comment.id)}
              className="text-gray-500 hover:text-gray-700 flex items-center space-x-1"
            >
              <Reply size={12} />
              <span>Reply</span>
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setShowReactions(!showReactions)}
                className="text-gray-500 hover:text-gray-700 flex items-center space-x-1"
              >
                <Smile size={12} />
                <span>React</span>
              </button>
              
              {showReactions && (
                <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg p-1 flex space-x-1 z-10">
                  {reactionTypes.map(reaction => (
                    <button
                      key={reaction}
                      onClick={() => {
                        onReaction(comment.id, reaction);
                        setShowReactions(false);
                      }}
                      className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 rounded"
                    >
                      {reaction}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {comment.status !== 'resolved' && (
              <button 
                onClick={() => onResolve(comment.id)}
                className="text-gray-500 hover:text-green-600 flex items-center space-x-1"
              >
                <Check size={12} />
                <span>Resolve</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Reply Input */}
      {replyingTo === comment.id && (
        <div className="ml-8 space-y-2">
          <textarea
            value={replyText}
            onChange={(e) => onReplyTextChange(e.target.value)}
            placeholder="Write a reply..."
            rows={2}
            className="w-full px-3 py-2 border rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <div className="flex justify-end space-x-2">
            <button 
              onClick={onCancelReply}
              className="px-3 py-1 text-gray-600 hover:text-gray-800 text-sm"
            >
              Cancel
            </button>
            <button 
              onClick={() => onSubmitReply(comment.id)}
              disabled={!replyText.trim()}
              className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 disabled:opacity-50"
            >
              Reply
            </button>
          </div>
        </div>
      )}

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="ml-8 space-y-2 pl-3 border-l border-gray-200">
          {comment.replies.map(reply => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onReply={onReply}
              onReaction={onReaction}
              onResolve={onResolve}
              replyingTo={replyingTo}
              replyText={replyText}
              onReplyTextChange={onReplyTextChange}
              onSubmitReply={onSubmitReply}
              onCancelReply={onCancelReply}
            />
          ))}
        </div>
      )}
    </div>
  );
};