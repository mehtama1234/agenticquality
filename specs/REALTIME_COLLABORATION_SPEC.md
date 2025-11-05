# Real-time Collaboration Features Specification

## Overview

The AI Agent Factory requires sophisticated real-time collaboration capabilities to enable seamless interaction between naive users, technical reviewers, and system administrators. This specification defines the WebSocket-based architecture, event systems, and UI components that enable multiple stakeholders to work together effectively on agent development and review processes.

## WebSocket Architecture

### Connection Management

```typescript
// Core socket connection setup
interface SocketConnection {
  userId: string;
  userRole: UserRole;
  sessionId: string;
  workspaceId?: string;
  capabilities: CollaborationCapability[];
  connectionTimestamp: Date;
}

interface CollaborationCapability {
  feature: 'live-cursors' | 'real-time-editing' | 'voice-chat' | 'screen-share' | 'annotations';
  permission: 'read' | 'write' | 'admin';
}

// Socket provider with reconnection logic
export const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('connecting');
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;

    const newSocket = io(process.env.NEXT_PUBLIC_WEBSOCKET_URL!, {
      auth: {
        token: localStorage.getItem('auth-token'),
        userId: user.id,
        role: user.role,
      },
      transports: ['websocket', 'polling'],
      timeout: 20000,
      retries: 3,
    });

    // Connection handlers
    newSocket.on('connect', () => {
      setConnectionStatus('connected');
      console.log('Socket connected:', newSocket.id);
    });

    newSocket.on('disconnect', (reason) => {
      setConnectionStatus('disconnected');
      console.log('Socket disconnected:', reason);
    });

    newSocket.on('connect_error', (error) => {
      setConnectionStatus('error');
      console.error('Socket connection error:', error);
    });

    // Heartbeat mechanism
    const heartbeat = setInterval(() => {
      newSocket.emit('ping');
    }, 30000);

    setSocket(newSocket);

    return () => {
      clearInterval(heartbeat);
      newSocket.close();
    };
  }, [user]);

  return { socket, connectionStatus };
};
```

### Room-Based Collaboration

```typescript
// Room management for different collaboration contexts
interface CollaborationRoom {
  id: string;
  type: 'project' | 'workflow' | 'review' | 'agent';
  participants: RoomParticipant[];
  permissions: RoomPermissions;
  settings: RoomSettings;
  createdAt: Date;
  lastActivity: Date;
}

interface RoomParticipant {
  userId: string;
  userName: string;
  userRole: UserRole;
  joinedAt: Date;
  status: 'active' | 'idle' | 'away';
  cursor?: CursorPosition;
  selection?: Selection;
}

// Room joining and management
export const useCollaborationRoom = (roomId: string, roomType: string) => {
  const { socket } = useSocket();
  const [participants, setParticipants] = useState<RoomParticipant[]>([]);
  const [roomState, setRoomState] = useState<CollaborationRoom | null>(null);

  useEffect(() => {
    if (!socket) return;

    // Join room
    socket.emit('join-room', { roomId, roomType });

    // Listen for room events
    socket.on('room-joined', (room: CollaborationRoom) => {
      setRoomState(room);
      setParticipants(room.participants);
    });

    socket.on('participant-joined', (participant: RoomParticipant) => {
      setParticipants(prev => [...prev, participant]);
    });

    socket.on('participant-left', (userId: string) => {
      setParticipants(prev => prev.filter(p => p.userId !== userId));
    });

    socket.on('participant-updated', (participant: RoomParticipant) => {
      setParticipants(prev => 
        prev.map(p => p.userId === participant.userId ? participant : p)
      );
    });

    return () => {
      socket.emit('leave-room', roomId);
      socket.off('room-joined');
      socket.off('participant-joined');
      socket.off('participant-left');
      socket.off('participant-updated');
    };
  }, [socket, roomId, roomType]);

  return { participants, roomState };
};
```

## Live Cursors & Presence

### Cursor Tracking System

```typescript
interface CursorPosition {
  x: number;
  y: number;
  elementId?: string;
  elementType?: 'node' | 'edge' | 'canvas' | 'panel';
  timestamp: Date;
}

interface UserPresence {
  userId: string;
  userName: string;
  userAvatar?: string;
  cursor: CursorPosition;
  selection?: string[];
  isTyping?: boolean;
  currentView?: string;
  color: string; // Assigned color for this user
}

// Live cursor component
export const LiveCursors: React.FC<{ roomId: string }> = ({ roomId }) => {
  const { socket } = useSocket();
  const [cursors, setCursors] = useState<Map<string, UserPresence>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);

  // Track mouse movement and broadcast
  useEffect(() => {
    if (!socket) return;

    const handleMouseMove = throttle((e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const position: CursorPosition = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        timestamp: new Date(),
      };

      socket.emit('cursor-move', { roomId, position });
    }, 50);

    const container = containerRef.current;
    container?.addEventListener('mousemove', handleMouseMove);

    return () => {
      container?.removeEventListener('mousemove', handleMouseMove);
    };
  }, [socket, roomId]);

  // Listen for other users' cursors
  useEffect(() => {
    if (!socket) return;

    socket.on('cursor-updated', (data: { userId: string; presence: UserPresence }) => {
      setCursors(prev => new Map(prev.set(data.userId, data.presence)));
    });

    socket.on('cursor-removed', (userId: string) => {
      setCursors(prev => {
        const newMap = new Map(prev);
        newMap.delete(userId);
        return newMap;
      });
    });

    return () => {
      socket.off('cursor-updated');
      socket.off('cursor-removed');
    };
  }, [socket]);

  return (
    <div ref={containerRef} className="live-cursors-container">
      {Array.from(cursors.values()).map(presence => (
        <LiveCursor
          key={presence.userId}
          presence={presence}
        />
      ))}
    </div>
  );
};

// Individual cursor component
const LiveCursor: React.FC<{ presence: UserPresence }> = ({ presence }) => {
  return (
    <div
      className="live-cursor"
      style={{
        position: 'absolute',
        left: presence.cursor.x,
        top: presence.cursor.y,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20">
        <path
          d="M0 0L20 8L8 12L0 20L0 0Z"
          fill={presence.color}
          stroke="white"
          strokeWidth={1}
        />
      </svg>
      <div
        className="cursor-label"
        style={{
          backgroundColor: presence.color,
          color: 'white',
          padding: '2px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          marginLeft: '20px',
          marginTop: '-5px',
          whiteSpace: 'nowrap',
        }}
      >
        {presence.userName}
      </div>
    </div>
  );
};
```

### Real-time Selection Sharing

```typescript
// Selection synchronization
export const useCollaborativeSelection = (roomId: string) => {
  const { socket } = useSocket();
  const [sharedSelections, setSharedSelections] = useState<Map<string, Selection>>(new Map());

  const broadcastSelection = useCallback((selection: string[]) => {
    if (!socket) return;
    
    socket.emit('selection-changed', {
      roomId,
      selection,
      timestamp: new Date(),
    });
  }, [socket, roomId]);

  useEffect(() => {
    if (!socket) return;

    socket.on('selection-updated', (data: { userId: string; selection: Selection }) => {
      setSharedSelections(prev => new Map(prev.set(data.userId, data.selection)));
    });

    return () => {
      socket.off('selection-updated');
    };
  }, [socket]);

  return { sharedSelections, broadcastSelection };
};

// Selection highlight component
export const SelectionHighlights: React.FC<{ selections: Map<string, Selection> }> = ({ selections }) => {
  return (
    <>
      {Array.from(selections.entries()).map(([userId, selection]) => (
        <div key={userId} className="selection-highlights">
          {selection.elementIds.map(elementId => (
            <SelectionHighlight
              key={elementId}
              elementId={elementId}
              color={selection.color}
              userId={userId}
            />
          ))}
        </div>
      ))}
    </>
  );
};
```

## Real-time Document Editing

### Operational Transformation

```typescript
// Operation types for collaborative editing
interface Operation {
  id: string;
  type: 'insert' | 'delete' | 'format' | 'move';
  position: number;
  content?: string;
  length?: number;
  attributes?: Record<string, any>;
  userId: string;
  timestamp: Date;
}

// Operational transformation engine
class OperationalTransform {
  private operations: Operation[] = [];
  
  transform(op1: Operation, op2: Operation): Operation {
    // Transform op1 against op2
    if (op1.type === 'insert' && op2.type === 'insert') {
      if (op1.position <= op2.position) {
        return { ...op2, position: op2.position + (op1.content?.length || 0) };
      }
      return op2;
    }
    
    if (op1.type === 'delete' && op2.type === 'insert') {
      if (op1.position < op2.position) {
        return { ...op2, position: op2.position - (op1.length || 0) };
      }
      return op2;
    }
    
    // Additional transformation logic...
    return op2;
  }
  
  apply(operation: Operation, content: string): string {
    switch (operation.type) {
      case 'insert':
        return (
          content.slice(0, operation.position) +
          operation.content +
          content.slice(operation.position)
        );
      case 'delete':
        return (
          content.slice(0, operation.position) +
          content.slice(operation.position + (operation.length || 0))
        );
      default:
        return content;
    }
  }
}

// Collaborative text editor hook
export const useCollaborativeEditor = (roomId: string, initialContent: string) => {
  const { socket } = useSocket();
  const [content, setContent] = useState(initialContent);
  const [isTyping, setIsTyping] = useState(false);
  const otEngine = useRef(new OperationalTransform());

  const handleEdit = useCallback(
    debounce((operation: Operation) => {
      if (!socket) return;
      
      // Apply operation locally
      setContent(prev => otEngine.current.apply(operation, prev));
      
      // Broadcast to other users
      socket.emit('document-operation', {
        roomId,
        operation,
      });
    }, 100),
    [socket, roomId]
  );

  useEffect(() => {
    if (!socket) return;

    socket.on('document-operation', (data: { operation: Operation }) => {
      // Apply remote operation
      setContent(prev => otEngine.current.apply(data.operation, prev));
    });

    socket.on('user-typing', (data: { userId: string; isTyping: boolean }) => {
      // Handle typing indicators
    });

    return () => {
      socket.off('document-operation');
      socket.off('user-typing');
    };
  }, [socket]);

  return { content, handleEdit, isTyping };
};
```

## Comment & Annotation System

### Threaded Comments

```typescript
interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  elementId?: string; // Associated with specific workflow element
  position?: { x: number; y: number };
  parentId?: string; // For threaded replies
  reactions: CommentReaction[];
  status: 'active' | 'resolved' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

interface CommentReaction {
  userId: string;
  type: '👍' | '👎' | '❤️' | '😂' | '😮' | '😢' | '😡';
  createdAt: Date;
}

// Comment thread component
export const CommentThread: React.FC<{
  elementId: string;
  position: { x: number; y: number };
}> = ({ elementId, position }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const { socket } = useSocket();
  const { user } = useAuth();

  const addComment = useCallback(() => {
    if (!newComment.trim() || !socket) return;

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

    socket.emit('comment-create', { comment });
    setNewComment('');
  }, [newComment, socket, user, elementId, position]);

  return (
    <div className="comment-thread" style={{ 
      position: 'absolute', 
      left: position.x, 
      top: position.y 
    }}>
      <button 
        className="comment-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MessageCircle size={16} />
        {comments.length > 0 && (
          <span className="comment-count">{comments.length}</span>
        )}
      </button>

      {isOpen && (
        <div className="comment-panel">
          <div className="comment-list">
            {comments.map(comment => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
          
          <div className="comment-input">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows={2}
            />
            <button onClick={addComment} disabled={!newComment.trim()}>
              Comment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CommentItem: React.FC<{ comment: Comment }> = ({ comment }) => {
  const [showReplies, setShowReplies] = useState(false);
  const [replyText, setReplyText] = useState('');

  return (
    <div className="comment-item">
      <div className="comment-header">
        <img src={comment.userAvatar} alt={comment.userName} />
        <span className="comment-author">{comment.userName}</span>
        <span className="comment-time">
          {formatDistanceToNow(comment.createdAt)}
        </span>
      </div>
      
      <div className="comment-content">{comment.content}</div>
      
      <div className="comment-actions">
        <ReactionPicker commentId={comment.id} reactions={comment.reactions} />
        <button onClick={() => setShowReplies(!showReplies)}>
          Reply
        </button>
        {comment.status !== 'resolved' && (
          <button>Resolve</button>
        )}
      </div>

      {showReplies && (
        <div className="comment-replies">
          {/* Nested replies */}
        </div>
      )}
    </div>
  );
};
```

## Voice & Video Integration

### WebRTC Setup

```typescript
// WebRTC peer connection management
export class RTCConnectionManager {
  private peerConnections: Map<string, RTCPeerConnection> = new Map();
  private localStream: MediaStream | null = null;
  private socket: Socket;

  constructor(socket: Socket) {
    this.socket = socket;
    this.setupSocketListeners();
  }

  async startVoiceChat(roomId: string): Promise<void> {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      this.socket.emit('voice-chat-start', { roomId });
    } catch (error) {
      console.error('Failed to start voice chat:', error);
    }
  }

  async createPeerConnection(userId: string): Promise<RTCPeerConnection> {
    const config: RTCConfiguration = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        // Add TURN servers for production
      ],
    };

    const pc = new RTCPeerConnection(config);
    
    // Add local stream to peer connection
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => {
        pc.addTrack(track, this.localStream!);
      });
    }

    // Handle remote stream
    pc.ontrack = (event) => {
      const [remoteStream] = event.streams;
      this.handleRemoteStream(userId, remoteStream);
    };

    // Handle ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        this.socket.emit('ice-candidate', {
          to: userId,
          candidate: event.candidate,
        });
      }
    };

    this.peerConnections.set(userId, pc);
    return pc;
  }

  private handleRemoteStream(userId: string, stream: MediaStream): void {
    // Create audio element for remote stream
    const audioElement = document.createElement('audio');
    audioElement.srcObject = stream;
    audioElement.autoplay = true;
    audioElement.id = `remote-audio-${userId}`;
    document.body.appendChild(audioElement);
  }

  private setupSocketListeners(): void {
    this.socket.on('voice-chat-offer', async (data) => {
      const { from, offer } = data;
      const pc = await this.createPeerConnection(from);
      
      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      
      this.socket.emit('voice-chat-answer', {
        to: from,
        answer,
      });
    });

    this.socket.on('voice-chat-answer', async (data) => {
      const { from, answer } = data;
      const pc = this.peerConnections.get(from);
      
      if (pc) {
        await pc.setRemoteDescription(new RTCSessionDescription(answer));
      }
    });

    this.socket.on('ice-candidate', async (data) => {
      const { from, candidate } = data;
      const pc = this.peerConnections.get(from);
      
      if (pc) {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      }
    });
  }
}

// Voice chat component
export const VoiceChat: React.FC<{ roomId: string }> = ({ roomId }) => {
  const [isActive, setIsActive] = useState(false);
  const [participants, setParticipants] = useState<VoiceParticipant[]>([]);
  const rtcManager = useRef<RTCConnectionManager | null>(null);
  const { socket } = useSocket();

  const toggleVoiceChat = async () => {
    if (!isActive) {
      if (!rtcManager.current && socket) {
        rtcManager.current = new RTCConnectionManager(socket);
      }
      await rtcManager.current?.startVoiceChat(roomId);
      setIsActive(true);
    } else {
      // End voice chat
      setIsActive(false);
    }
  };

  return (
    <div className="voice-chat-controls">
      <button
        className={`voice-toggle ${isActive ? 'active' : ''}`}
        onClick={toggleVoiceChat}
      >
        {isActive ? <MicOff size={16} /> : <Mic size={16} />}
        Voice Chat
      </button>
      
      {isActive && participants.length > 0 && (
        <div className="voice-participants">
          {participants.map(participant => (
            <VoiceParticipant
              key={participant.userId}
              participant={participant}
            />
          ))}
        </div>
      )}
    </div>
  );
};
```

## Activity Feed & Notifications

### Real-time Activity Stream

```typescript
interface ActivityEvent {
  id: string;
  type: 'workflow-update' | 'comment-added' | 'review-submitted' | 'agent-deployed';
  userId: string;
  userName: string;
  userAvatar?: string;
  description: string;
  metadata: Record<string, any>;
  roomId: string;
  timestamp: Date;
}

// Activity feed component
export const ActivityFeed: React.FC<{ roomId: string }> = ({ roomId }) => {
  const [activities, setActivities] = useState<ActivityEvent[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    socket.on('activity-event', (event: ActivityEvent) => {
      if (event.roomId === roomId) {
        setActivities(prev => [event, ...prev.slice(0, 49)]); // Keep last 50 events
      }
    });

    return () => {
      socket.off('activity-event');
    };
  }, [socket, roomId]);

  return (
    <div className="activity-feed">
      <button
        className="activity-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell size={16} />
        Activity
        {activities.length > 0 && (
          <span className="activity-count">{activities.length}</span>
        )}
      </button>

      {isOpen && (
        <div className="activity-panel">
          <div className="activity-header">
            <h3>Recent Activity</h3>
          </div>
          <div className="activity-list">
            {activities.map(activity => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const ActivityItem: React.FC<{ activity: ActivityEvent }> = ({ activity }) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'workflow-update': return <Edit3 size={14} />;
      case 'comment-added': return <MessageCircle size={14} />;
      case 'review-submitted': return <CheckCircle size={14} />;
      case 'agent-deployed': return <Zap size={14} />;
      default: return <Info size={14} />;
    }
  };

  return (
    <div className="activity-item">
      <div className="activity-icon">
        {getActivityIcon(activity.type)}
      </div>
      <div className="activity-content">
        <div className="activity-description">
          <strong>{activity.userName}</strong> {activity.description}
        </div>
        <div className="activity-time">
          {formatDistanceToNow(activity.timestamp)} ago
        </div>
      </div>
    </div>
  );
};
```

## Performance Optimization

### WebSocket Connection Pooling

```typescript
// Connection pool manager for scalable WebSocket connections
class SocketConnectionPool {
  private pools: Map<string, Socket[]> = new Map();
  private roundRobinIndex: Map<string, number> = new Map();

  getConnection(namespace: string = 'default'): Socket {
    const pool = this.pools.get(namespace);
    if (!pool || pool.length === 0) {
      throw new Error(`No connections available for namespace: ${namespace}`);
    }

    const currentIndex = this.roundRobinIndex.get(namespace) || 0;
    const connection = pool[currentIndex];
    
    // Update round-robin index
    this.roundRobinIndex.set(
      namespace,
      (currentIndex + 1) % pool.length
    );

    return connection;
  }

  addConnection(namespace: string, socket: Socket): void {
    if (!this.pools.has(namespace)) {
      this.pools.set(namespace, []);
      this.roundRobinIndex.set(namespace, 0);
    }
    
    this.pools.get(namespace)!.push(socket);
  }
}

// Optimized event batching
class EventBatcher {
  private batch: any[] = [];
  private batchTimeout: NodeJS.Timeout | null = null;
  private maxBatchSize = 10;
  private batchDelay = 100; // ms

  addEvent(event: any): void {
    this.batch.push(event);
    
    if (this.batch.length >= this.maxBatchSize) {
      this.flushBatch();
    } else if (!this.batchTimeout) {
      this.batchTimeout = setTimeout(() => this.flushBatch(), this.batchDelay);
    }
  }

  private flushBatch(): void {
    if (this.batch.length === 0) return;
    
    // Emit batched events
    this.emit('batch-events', this.batch);
    
    // Reset batch
    this.batch = [];
    if (this.batchTimeout) {
      clearTimeout(this.batchTimeout);
      this.batchTimeout = null;
    }
  }

  private emit(event: string, data: any): void {
    // Emit to socket
  }
}
```

This comprehensive real-time collaboration specification provides the foundation for building sophisticated multi-user experiences that enable seamless cooperation between different stakeholder types in the AI Agent Factory platform.