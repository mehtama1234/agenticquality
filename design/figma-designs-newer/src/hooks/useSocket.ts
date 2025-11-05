import { useEffect, useState, useCallback, useRef } from 'react';

// Mock socket interface for development
interface MockSocket {
  id: string;
  connected: boolean;
  emit: (event: string, data?: any) => void;
  on: (event: string, handler: (data: any) => void) => void;
  off: (event: string, handler?: (data: any) => void) => void;
  close: () => void;
  listeners: Map<string, Set<(data: any) => void>>;
}

interface SocketConnection {
  userId: string;
  userRole: 'naive-user' | 'technical-reviewer' | 'admin';
  sessionId: string;
  workspaceId?: string;
  capabilities: CollaborationCapability[];
  connectionTimestamp: Date;
}

interface CollaborationCapability {
  feature: 'live-cursors' | 'real-time-editing' | 'voice-chat' | 'screen-share' | 'annotations';
  permission: 'read' | 'write' | 'admin';
}

// Mock user for development
const mockUser = {
  id: 'user-123',
  name: 'Demo User',
  role: 'technical-reviewer' as const,
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
};

class MockSocketImplementation implements MockSocket {
  id: string;
  connected: boolean = false;
  listeners: Map<string, Set<(data: any) => void>> = new Map();

  constructor() {
    this.id = `socket-${Math.random().toString(36).substr(2, 9)}`;
    // Simulate connection after a delay
    setTimeout(() => {
      this.connected = true;
      this.emit('connect');
    }, 100);
  }

  emit(event: string, data?: any) {
    // Simulate network delay
    setTimeout(() => {
      const listeners = this.listeners.get(event);
      if (listeners) {
        listeners.forEach(handler => handler(data));
      }
    }, 10);
  }

  on(event: string, handler: (data: any) => void) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(handler);
  }

  off(event: string, handler?: (data: any) => void) {
    if (handler) {
      this.listeners.get(event)?.delete(handler);
    } else {
      this.listeners.delete(event);
    }
  }

  close() {
    this.connected = false;
    this.emit('disconnect', 'client-disconnect');
  }
}

export const useSocket = () => {
  const [socket, setSocket] = useState<MockSocket | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('connecting');
  const [user] = useState(mockUser);

  useEffect(() => {
    if (!user) return;

    const newSocket = new MockSocketImplementation();

    // Connection handlers
    newSocket.on('connect', () => {
      setConnectionStatus('connected');
      console.log('Socket connected:', newSocket.id);
    });

    newSocket.on('disconnect', (reason: string) => {
      setConnectionStatus('disconnected');
      console.log('Socket disconnected:', reason);
    });

    newSocket.on('connect_error', (error: any) => {
      setConnectionStatus('error');
      console.error('Socket connection error:', error);
    });

    // Heartbeat mechanism
    const heartbeat = setInterval(() => {
      if (newSocket.connected) {
        newSocket.emit('ping');
      }
    }, 30000);

    setSocket(newSocket);

    return () => {
      clearInterval(heartbeat);
      newSocket.close();
    };
  }, [user]);

  const emitWithRetry = useCallback((event: string, data: any, retries = 3) => {
    if (!socket?.connected && retries > 0) {
      setTimeout(() => emitWithRetry(event, data, retries - 1), 1000);
      return;
    }
    socket?.emit(event, data);
  }, [socket]);

  return { 
    socket, 
    connectionStatus, 
    user,
    emitWithRetry,
    isConnected: connectionStatus === 'connected'
  };
};

// Throttle utility for performance
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Debounce utility for performance
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return function (this: any, ...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};