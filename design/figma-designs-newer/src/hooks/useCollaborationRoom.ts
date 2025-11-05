import { useEffect, useState, useCallback } from 'react';
import { useSocket } from './useSocket';

export interface CursorPosition {
  x: number;
  y: number;
  elementId?: string;
  elementType?: 'node' | 'edge' | 'canvas' | 'panel';
  timestamp: Date;
}

export interface UserPresence {
  userId: string;
  userName: string;
  userAvatar?: string;
  cursor: CursorPosition;
  selection?: string[];
  isTyping?: boolean;
  currentView?: string;
  color: string;
  status: 'active' | 'idle' | 'away';
}

export interface RoomParticipant {
  userId: string;
  userName: string;
  userRole: 'naive-user' | 'technical-reviewer' | 'admin';
  joinedAt: Date;
  status: 'active' | 'idle' | 'away';
  cursor?: CursorPosition;
  selection?: string[];
  color: string;
}

interface CollaborationRoom {
  id: string;
  type: 'project' | 'workflow' | 'review' | 'agent';
  participants: RoomParticipant[];
  permissions: RoomPermissions;
  settings: RoomSettings;
  createdAt: Date;
  lastActivity: Date;
}

interface RoomPermissions {
  canEdit: string[];
  canComment: string[];
  canVoiceChat: string[];
  canManage: string[];
}

interface RoomSettings {
  maxParticipants: number;
  allowVoiceChat: boolean;
  allowScreenShare: boolean;
  autoSaveInterval: number;
}

// Color palette for user presence
const USER_COLORS = [
  '#3B82F6', // Blue
  '#EF4444', // Red
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#8B5CF6', // Purple
  '#F97316', // Orange
  '#EC4899', // Pink
  '#06B6D4', // Cyan
];

const getRandomColor = () => USER_COLORS[Math.floor(Math.random() * USER_COLORS.length)];

export const useCollaborationRoom = (roomId: string, roomType: string) => {
  const { socket, user, isConnected } = useSocket();
  const [participants, setParticipants] = useState<RoomParticipant[]>([]);
  const [roomState, setRoomState] = useState<CollaborationRoom | null>(null);
  const [userPresence, setUserPresence] = useState<Map<string, UserPresence>>(new Map());

  // Join room when socket connects
  useEffect(() => {
    if (!socket || !isConnected || !user) return;

    const joinRoom = () => {
      socket.emit('join-room', { 
        roomId, 
        roomType,
        userInfo: {
          userId: user.id,
          userName: user.name,
          userRole: user.role,
          userAvatar: user.avatar,
          color: getRandomColor()
        }
      });
    };

    joinRoom();

    // Listen for room events
    socket.on('room-joined', (room: CollaborationRoom) => {
      setRoomState(room);
      setParticipants(room.participants);
      console.log('Joined room:', room.id);
    });

    socket.on('participant-joined', (participant: RoomParticipant) => {
      setParticipants(prev => {
        if (prev.find(p => p.userId === participant.userId)) {
          return prev; // Already exists
        }
        return [...prev, participant];
      });
      console.log('Participant joined:', participant.userName);
    });

    socket.on('participant-left', (userId: string) => {
      setParticipants(prev => prev.filter(p => p.userId !== userId));
      setUserPresence(prev => {
        const newMap = new Map(prev);
        newMap.delete(userId);
        return newMap;
      });
      console.log('Participant left:', userId);
    });

    socket.on('participant-updated', (participant: RoomParticipant) => {
      setParticipants(prev => 
        prev.map(p => p.userId === participant.userId ? participant : p)
      );
    });

    // Listen for presence updates
    socket.on('presence-updated', (data: { userId: string; presence: UserPresence }) => {
      if (data.userId !== user.id) { // Don't show own cursor
        setUserPresence(prev => new Map(prev.set(data.userId, data.presence)));
      }
    });

    socket.on('presence-removed', (userId: string) => {
      setUserPresence(prev => {
        const newMap = new Map(prev);
        newMap.delete(userId);
        return newMap;
      });
    });

    return () => {
      socket.emit('leave-room', roomId);
      socket.off('room-joined');
      socket.off('participant-joined');
      socket.off('participant-left');
      socket.off('participant-updated');
      socket.off('presence-updated');
      socket.off('presence-removed');
    };
  }, [socket, isConnected, roomId, roomType, user]);

  const updatePresence = useCallback((presence: Partial<UserPresence>) => {
    if (!socket || !user) return;

    const fullPresence: UserPresence = {
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      cursor: presence.cursor || { x: 0, y: 0, timestamp: new Date() },
      selection: presence.selection,
      isTyping: presence.isTyping,
      currentView: presence.currentView,
      color: presence.color || getRandomColor(),
      status: presence.status || 'active'
    };

    socket.emit('presence-update', { roomId, presence: fullPresence });
  }, [socket, user, roomId]);

  const broadcastCursorMove = useCallback((position: CursorPosition) => {
    updatePresence({ cursor: position });
  }, [updatePresence]);

  const broadcastSelection = useCallback((selection: string[]) => {
    updatePresence({ selection });
  }, [updatePresence]);

  const broadcastTyping = useCallback((isTyping: boolean) => {
    updatePresence({ isTyping });
  }, [updatePresence]);

  return {
    participants,
    roomState,
    userPresence,
    currentUser: user,
    isConnected,
    updatePresence,
    broadcastCursorMove,
    broadcastSelection,
    broadcastTyping
  };
};