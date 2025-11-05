import { useState, useEffect, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

interface CollaborationUser {
  id: string;
  name: string;
  color: string;
  cursor?: { x: number; y: number };
}

interface CollaborationActivity {
  id: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: Date;
  details?: any;
}

interface UseCollaborationRoomProps {
  roomId: string;
  roomType: string;
  userId?: string;
  userName?: string;
  enableVoiceChat?: boolean;
  enableActivityFeed?: boolean;
  enableLiveCursors?: boolean;
}

interface UseCollaborationRoomReturn {
  isConnected: boolean;
  users: CollaborationUser[];
  activities: CollaborationActivity[];
  cursorPosition: { x: number; y: number } | null;
  sendMessage: (message: string) => void;
  sendActivity: (action: string, details?: any) => void;
  updateCursor: (x: number, y: number) => void;
  startVoiceChat: () => void;
  stopVoiceChat: () => void;
  isVoiceChatActive: boolean;
}

export function useCollaborationRoom({
  roomId,
  roomType,
  userId = 'demo-user',
  userName = 'Demo User',
  enableVoiceChat = false,
  enableActivityFeed = true,
  enableLiveCursors = true,
}: UseCollaborationRoomProps): UseCollaborationRoomReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [users, setUsers] = useState<CollaborationUser[]>([]);
  const [activities, setActivities] = useState<CollaborationActivity[]>([]);
  const [cursorPosition, setCursorPosition] = useState<{ x: number; y: number } | null>(null);
  const [isVoiceChatActive, setIsVoiceChatActive] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  // Initialize socket connection
  useEffect(() => {
    // For demo purposes, we'll simulate collaboration without actual socket connection
    // In production, uncomment the socket.io connection code below
    
    /* 
    const socket = io('http://localhost:3001', {
      query: { roomId, roomType, userId, userName }
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('join-room', { roomId, userId, userName });
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('users-update', (updatedUsers: CollaborationUser[]) => {
      setUsers(updatedUsers);
    });

    socket.on('activity', (activity: CollaborationActivity) => {
      setActivities(prev => [activity, ...prev].slice(0, 50)); // Keep last 50 activities
    });

    socket.on('cursor-update', ({ userId, cursor }) => {
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, cursor } : user
      ));
    });

    return () => {
      socket.disconnect();
    };
    */

    // Demo simulation
    setIsConnected(true);
    
    // Simulate some demo users
    const demoUsers: CollaborationUser[] = [
      { id: userId, name: userName, color: '#3B82F6' },
      { id: 'user-2', name: 'Alice Developer', color: '#10B981' },
      { id: 'user-3', name: 'Bob Reviewer', color: '#F59E0B' },
    ];
    setUsers(demoUsers);

    // Simulate some demo activities
    const demoActivities: CollaborationActivity[] = [
      {
        id: '1',
        userId: 'user-2',
        userName: 'Alice Developer',
        action: 'joined the session',
        timestamp: new Date(),
      },
      {
        id: '2',
        userId: 'user-3',
        userName: 'Bob Reviewer',
        action: 'started reviewing',
        timestamp: new Date(Date.now() - 60000),
      },
    ];
    setActivities(demoActivities);

    return () => {
      setIsConnected(false);
    };
  }, [roomId, roomType, userId, userName]);

  // Send message
  const sendMessage = useCallback((message: string) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('message', { roomId, message });
    } else {
      // Demo mode: Add to activities
      const newActivity: CollaborationActivity = {
        id: Date.now().toString(),
        userId,
        userName,
        action: 'sent a message',
        timestamp: new Date(),
        details: { message },
      };
      setActivities(prev => [newActivity, ...prev].slice(0, 50));
    }
  }, [roomId, userId, userName]);

  // Send activity
  const sendActivity = useCallback((action: string, details?: any) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('activity', { roomId, action, details });
    } else {
      // Demo mode: Add to activities
      const newActivity: CollaborationActivity = {
        id: Date.now().toString(),
        userId,
        userName,
        action,
        timestamp: new Date(),
        details,
      };
      setActivities(prev => [newActivity, ...prev].slice(0, 50));
    }
  }, [roomId, userId, userName]);

  // Update cursor position
  const updateCursor = useCallback((x: number, y: number) => {
    if (!enableLiveCursors) return;
    
    setCursorPosition({ x, y });
    
    if (socketRef.current?.connected) {
      socketRef.current.emit('cursor-move', { roomId, cursor: { x, y } });
    } else {
      // Demo mode: Update local user's cursor
      setUsers(prev => prev.map(user =>
        user.id === userId ? { ...user, cursor: { x, y } } : user
      ));
    }
  }, [roomId, userId, enableLiveCursors]);

  // Voice chat controls
  const startVoiceChat = useCallback(() => {
    if (!enableVoiceChat) return;
    
    setIsVoiceChatActive(true);
    sendActivity('started voice chat');
    
    // In production, initialize WebRTC connection here
  }, [enableVoiceChat, sendActivity]);

  const stopVoiceChat = useCallback(() => {
    setIsVoiceChatActive(false);
    sendActivity('ended voice chat');
    
    // In production, close WebRTC connection here
  }, [sendActivity]);

  return {
    isConnected,
    users,
    activities,
    cursorPosition,
    sendMessage,
    sendActivity,
    updateCursor,
    startVoiceChat,
    stopVoiceChat,
    isVoiceChatActive,
  };
}