import React, { useState, useEffect } from 'react';
import { Bell, Edit3, MessageCircle, CheckCircle, Zap, Info, Users, Eye, EyeOff, Filter } from 'lucide-react';
import { useSocket } from '../../hooks/useSocket';
import { formatDistanceToNow } from 'date-fns';

export interface ActivityEvent {
  id: string;
  type: 'workflow-update' | 'comment-added' | 'review-submitted' | 'agent-deployed' | 'user-joined' | 'user-left' | 'selection-changed';
  userId: string;
  userName: string;
  userAvatar?: string;
  description: string;
  metadata: Record<string, any>;
  roomId: string;
  timestamp: Date;
  priority: 'low' | 'medium' | 'high';
}

interface ActivityFeedProps {
  roomId: string;
  className?: string;
  maxEvents?: number;
}

// Mock activity data for development
const generateMockActivities = (): ActivityEvent[] => [
  {
    id: 'activity-1',
    type: 'workflow-update',
    userId: 'user-456',
    userName: 'Sarah Chen',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
    description: 'updated the data processing node',
    metadata: { nodeId: 'node-123', changes: ['input validation', 'error handling'] },
    roomId: 'room-1',
    timestamp: new Date(Date.now() - 300000), // 5 min ago
    priority: 'medium'
  },
  {
    id: 'activity-2',
    type: 'comment-added',
    userId: 'user-789',
    userName: 'Mike Johnson',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    description: 'added a comment on the API integration step',
    metadata: { commentId: 'comment-123', elementId: 'node-456' },
    roomId: 'room-1',
    timestamp: new Date(Date.now() - 600000), // 10 min ago
    priority: 'low'
  },
  {
    id: 'activity-3',
    type: 'review-submitted',
    userId: 'user-101',
    userName: 'Alex Rodriguez',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
    description: 'submitted technical review with 3 recommendations',
    metadata: { reviewId: 'review-123', recommendations: 3, status: 'needs-changes' },
    roomId: 'room-1',
    timestamp: new Date(Date.now() - 1800000), // 30 min ago
    priority: 'high'
  },
  {
    id: 'activity-4',
    type: 'user-joined',
    userId: 'user-202',
    userName: 'Emma Wilson',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
    description: 'joined the collaboration session',
    metadata: { role: 'naive-user' },
    roomId: 'room-1',
    timestamp: new Date(Date.now() - 3600000), // 1 hour ago
    priority: 'low'
  }
];

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ 
  roomId, 
  className = '',
  maxEvents = 50 
}) => {
  const [activities, setActivities] = useState<ActivityEvent[]>(generateMockActivities());
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const { socket } = useSocket();

  const unreadCount = activities.filter(a => 
    Date.now() - a.timestamp.getTime() < 3600000 // Last hour
  ).length;

  useEffect(() => {
    if (!socket) return;

    socket.on('activity-event', (event: ActivityEvent) => {
      if (event.roomId === roomId) {
        setActivities(prev => [event, ...prev.slice(0, maxEvents - 1)]);
      }
    });

    return () => {
      socket.off('activity-event');
    };
  }, [socket, roomId, maxEvents]);

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(a => a.priority === filter);

  const getActivityIcon = (type: ActivityEvent['type'], priority: string) => {
    const iconColor = priority === 'high' ? 'text-red-500' : 
                     priority === 'medium' ? 'text-yellow-500' : 'text-gray-500';
    
    switch (type) {
      case 'workflow-update': return <Edit3 size={14} className={iconColor} />;
      case 'comment-added': return <MessageCircle size={14} className={iconColor} />;
      case 'review-submitted': return <CheckCircle size={14} className={iconColor} />;
      case 'agent-deployed': return <Zap size={14} className={iconColor} />;
      case 'user-joined': return <Users size={14} className={iconColor} />;
      case 'user-left': return <Users size={14} className={iconColor} />;
      case 'selection-changed': return <Eye size={14} className={iconColor} />;
      default: return <Info size={14} className={iconColor} />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 border-red-200';
      case 'medium': return 'bg-yellow-100 border-yellow-200';
      case 'low': return 'bg-gray-100 border-gray-200';
      default: return 'bg-gray-100 border-gray-200';
    }
  };

  return (
    <div className={`activity-feed relative ${className}`}>
      {/* Activity Toggle Button */}
      <button
        className="activity-toggle flex items-center space-x-2 px-3 py-2 bg-white/80 backdrop-blur-sm rounded-lg border border-white/20 shadow-lg hover:bg-white/90 transition-all"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell size={16} className="text-gray-600" />
        <span className="text-sm font-medium">Activity</span>
        {unreadCount > 0 && (
          <span className="w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Activity Panel */}
      {isOpen && (
        <div className="activity-panel absolute top-full right-0 mt-2 w-80 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl border border-white/20 max-h-96 overflow-hidden flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200/50">
            <h3 className="font-medium text-gray-900">Recent Activity</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-1 rounded hover:bg-gray-100 ${showFilters ? 'bg-gray-100' : ''}`}
              >
                <Filter size={14} className="text-gray-500" />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <EyeOff size={14} className="text-gray-500" />
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          {showFilters && (
            <div className="p-3 border-b border-gray-200/50 bg-gray-50/50">
              <div className="flex space-x-2">
                {(['all', 'high', 'medium', 'low'] as const).map(filterOption => (
                  <button
                    key={filterOption}
                    onClick={() => setFilter(filterOption)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      filter === filterOption
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {filterOption === 'all' ? 'All' : `${filterOption.charAt(0).toUpperCase() + filterOption.slice(1)} Priority`}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Activity List */}
          <div className="flex-1 overflow-y-auto">
            {filteredActivities.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <Bell size={24} className="mx-auto mb-2 opacity-50" />
                <p>No activity to show</p>
              </div>
            ) : (
              <div className="p-2">
                {filteredActivities.map(activity => (
                  <ActivityItem key={activity.id} activity={activity} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

interface ActivityItemProps {
  activity: ActivityEvent;
}

const ActivityItem: React.FC<ActivityItemProps> = ({ activity }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatMetadata = (metadata: Record<string, any>) => {
    const entries = Object.entries(metadata);
    if (entries.length === 0) return null;

    return (
      <div className="mt-2 space-y-1">
        {entries.map(([key, value]) => (
          <div key={key} className="flex justify-between text-xs">
            <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1').toLowerCase()}:</span>
            <span className="text-gray-700 font-medium">
              {Array.isArray(value) ? value.join(', ') : String(value)}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const isRecent = Date.now() - activity.timestamp.getTime() < 300000; // 5 minutes

  return (
    <div 
      className={`activity-item p-3 rounded-lg border mb-2 transition-all cursor-pointer hover:shadow-sm ${
        getPriorityColor(activity.priority)
      } ${isRecent ? 'ring-2 ring-blue-200' : ''}`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-start space-x-3">
        {/* Activity Icon */}
        <div className="flex-shrink-0 mt-0.5">
          {getActivityIcon(activity.type, activity.priority)}
        </div>

        {/* User Avatar */}
        <div className="flex-shrink-0">
          <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
            {activity.userAvatar ? (
              <img 
                src={activity.userAvatar} 
                alt={activity.userName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs font-medium text-gray-600">
                {activity.userName.charAt(0)}
              </div>
            )}
          </div>
        </div>
        
        {/* Activity Content */}
        <div className="flex-1 min-w-0">
          <div className="text-sm">
            <span className="font-medium text-gray-900">{activity.userName}</span>
            <span className="text-gray-700 ml-1">{activity.description}</span>
          </div>
          
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-gray-500">
              {formatDistanceToNow(activity.timestamp)} ago
            </span>
            {activity.priority === 'high' && (
              <span className="text-xs px-1.5 py-0.5 bg-red-100 text-red-700 rounded-full">
                High Priority
              </span>
            )}
          </div>

          {/* Expanded Metadata */}
          {isExpanded && Object.keys(activity.metadata).length > 0 && (
            <div className="mt-3 pt-2 border-t border-gray-200/50">
              {formatMetadata(activity.metadata)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-red-50 border-red-200';
    case 'medium': return 'bg-yellow-50 border-yellow-200';
    case 'low': return 'bg-gray-50 border-gray-200';
    default: return 'bg-gray-50 border-gray-200';
  }
};

// Real-time notification component
export const NotificationToast: React.FC<{
  activity: ActivityEvent;
  onDismiss: () => void;
}> = ({ activity, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="notification-toast fixed top-4 right-4 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-50 animate-in slide-in-from-right">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {getActivityIcon(activity.type, activity.priority)}
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-900">
            New Activity
          </div>
          <div className="text-sm text-gray-700 mt-1">
            <span className="font-medium">{activity.userName}</span> {activity.description}
          </div>
        </div>
        <button 
          onClick={onDismiss}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600"
        >
          <EyeOff size={14} />
        </button>
      </div>
    </div>
  );
};

const getActivityIcon = (type: ActivityEvent['type'], priority: string) => {
  const iconColor = priority === 'high' ? 'text-red-500' : 
                   priority === 'medium' ? 'text-yellow-500' : 'text-gray-500';
  
  switch (type) {
    case 'workflow-update': return <Edit3 size={14} className={iconColor} />;
    case 'comment-added': return <MessageCircle size={14} className={iconColor} />;
    case 'review-submitted': return <CheckCircle size={14} className={iconColor} />;
    case 'agent-deployed': return <Zap size={14} className={iconColor} />;
    case 'user-joined': return <Users size={14} className={iconColor} />;
    case 'user-left': return <Users size={14} className={iconColor} />;
    case 'selection-changed': return <Eye size={14} className={iconColor} />;
    default: return <Info size={14} className={iconColor} />;
  }
};