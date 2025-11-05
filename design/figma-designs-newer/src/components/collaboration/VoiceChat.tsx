import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Phone, PhoneOff, Settings, Users } from 'lucide-react';
import { useSocket } from '../../hooks/useSocket';

interface VoiceParticipant {
  userId: string;
  userName: string;
  userAvatar?: string;
  isMuted: boolean;
  isSpeaking: boolean;
  volume: number;
  status: 'connected' | 'connecting' | 'disconnected';
}

interface VoiceChatProps {
  roomId: string;
  className?: string;
}

// Mock WebRTC implementation for development
class MockRTCConnectionManager {
  private socket: any;
  private localStream: MediaStream | null = null;
  private participants: Map<string, VoiceParticipant> = new Map();
  private isActive: boolean = false;

  constructor(socket: any) {
    this.socket = socket;
  }

  async startVoiceChat(roomId: string): Promise<MediaStream | null> {
    try {
      // In a real implementation, this would request microphone access
      console.log('Starting voice chat for room:', roomId);
      
      // Mock stream creation
      this.localStream = new MediaStream();
      this.isActive = true;
      
      this.socket?.emit('voice-chat-start', { roomId });
      
      return this.localStream;
    } catch (error) {
      console.error('Failed to start voice chat:', error);
      return null;
    }
  }

  async endVoiceChat(roomId: string): Promise<void> {
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
    }
    
    this.isActive = false;
    this.participants.clear();
    this.socket?.emit('voice-chat-end', { roomId });
  }

  setMuted(muted: boolean): void {
    if (this.localStream) {
      this.localStream.getAudioTracks().forEach(track => {
        track.enabled = !muted;
      });
    }
  }

  getParticipants(): VoiceParticipant[] {
    return Array.from(this.participants.values());
  }

  isVoiceChatActive(): boolean {
    return this.isActive;
  }
}

export const VoiceChat: React.FC<VoiceChatProps> = ({ roomId, className = '' }) => {
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [participants, setParticipants] = useState<VoiceParticipant[]>([]);
  const [showParticipants, setShowParticipants] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  
  const rtcManager = useRef<MockRTCConnectionManager | null>(null);
  const { socket, user } = useSocket();

  // Initialize RTC manager
  useEffect(() => {
    if (socket) {
      rtcManager.current = new MockRTCConnectionManager(socket);
    }
  }, [socket]);

  // Listen for voice chat events
  useEffect(() => {
    if (!socket) return;

    socket.on('voice-chat-participant-joined', (participant: VoiceParticipant) => {
      setParticipants(prev => {
        const existing = prev.find(p => p.userId === participant.userId);
        if (existing) {
          return prev.map(p => p.userId === participant.userId ? participant : p);
        }
        return [...prev, participant];
      });
    });

    socket.on('voice-chat-participant-left', (userId: string) => {
      setParticipants(prev => prev.filter(p => p.userId !== userId));
    });

    socket.on('voice-chat-participant-updated', (participant: VoiceParticipant) => {
      setParticipants(prev => 
        prev.map(p => p.userId === participant.userId ? participant : p)
      );
    });

    socket.on('voice-chat-ended', () => {
      setIsActive(false);
      setParticipants([]);
      setIsConnecting(false);
    });

    return () => {
      socket.off('voice-chat-participant-joined');
      socket.off('voice-chat-participant-left');
      socket.off('voice-chat-participant-updated');
      socket.off('voice-chat-ended');
    };
  }, [socket]);

  const toggleVoiceChat = useCallback(async () => {
    if (!rtcManager.current || !user) return;

    if (!isActive) {
      setIsConnecting(true);
      try {
        const stream = await rtcManager.current.startVoiceChat(roomId);
        if (stream) {
          setIsActive(true);
          // Add ourselves to participants
          setParticipants(prev => [...prev, {
            userId: user.id,
            userName: user.name,
            userAvatar: user.avatar,
            isMuted: false,
            isSpeaking: false,
            volume: 0,
            status: 'connected'
          }]);
        }
      } catch (error) {
        console.error('Failed to start voice chat:', error);
      } finally {
        setIsConnecting(false);
      }
    } else {
      await rtcManager.current.endVoiceChat(roomId);
      setIsActive(false);
      setParticipants([]);
    }
  }, [isActive, roomId, user]);

  const toggleMute = useCallback(() => {
    if (!rtcManager.current) return;
    
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    rtcManager.current.setMuted(newMutedState);
    
    // Update our participant state
    if (user) {
      setParticipants(prev => 
        prev.map(p => 
          p.userId === user.id 
            ? { ...p, isMuted: newMutedState }
            : p
        )
      );
      
      socket?.emit('voice-chat-update', {
        roomId,
        userId: user.id,
        isMuted: newMutedState
      });
    }
  }, [isMuted, user, socket, roomId]);

  // Mock audio level detection
  useEffect(() => {
    if (!isActive || isMuted) {
      setAudioLevel(0);
      return;
    }

    const interval = setInterval(() => {
      // Simulate random audio level
      setAudioLevel(Math.random() * 100);
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, isMuted]);

  const getVoiceStatusColor = () => {
    if (isConnecting) return 'bg-yellow-500';
    if (isActive && !isMuted) return 'bg-green-500';
    if (isActive && isMuted) return 'bg-red-500';
    return 'bg-gray-500';
  };

  const getVoiceStatusText = () => {
    if (isConnecting) return 'Connecting...';
    if (isActive && !isMuted) return 'Voice Active';
    if (isActive && isMuted) return 'Muted';
    return 'Voice Chat';
  };

  return (
    <div className={`voice-chat-controls ${className}`}>
      {/* Main Voice Control Button */}
      <div className="flex items-center space-x-2">
        <button
          className={`voice-toggle flex items-center space-x-2 px-4 py-2 rounded-lg transition-all shadow-lg backdrop-blur-sm border border-white/20 ${
            isActive ? 'bg-green-500 text-white' : 'bg-white/80 text-gray-700 hover:bg-white/90'
          } ${isConnecting ? 'animate-pulse' : ''}`}
          onClick={toggleVoiceChat}
          disabled={isConnecting}
        >
          {isConnecting ? (
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : isActive ? (
            <Phone size={16} />
          ) : (
            <PhoneOff size={16} />
          )}
          <span className="text-sm font-medium">{getVoiceStatusText()}</span>
        </button>

        {/* Mute Button (only show when active) */}
        {isActive && (
          <button
            className={`mute-toggle p-2 rounded-lg transition-all shadow-lg backdrop-blur-sm border border-white/20 ${
              isMuted ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-700 hover:bg-white/90'
            }`}
            onClick={toggleMute}
          >
            {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
          </button>
        )}

        {/* Participants Button */}
        {participants.length > 0 && (
          <button
            className="participants-toggle flex items-center space-x-1 p-2 rounded-lg bg-white/80 backdrop-blur-sm border border-white/20 text-gray-700 hover:bg-white/90 transition-all shadow-lg"
            onClick={() => setShowParticipants(!showParticipants)}
          >
            <Users size={16} />
            <span className="text-sm">{participants.length}</span>
          </button>
        )}
      </div>

      {/* Audio Level Indicator */}
      {isActive && !isMuted && audioLevel > 0 && (
        <div className="audio-level mt-2">
          <div className="flex items-center space-x-2">
            <Volume2 size={12} className="text-gray-500" />
            <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 transition-all duration-100"
                style={{ width: `${Math.min(audioLevel, 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Participants Panel */}
      {showParticipants && participants.length > 0 && (
        <div className="participants-panel absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl border border-white/20 p-4 z-50">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-900">Voice Chat ({participants.length})</h3>
            <button 
              onClick={() => setShowParticipants(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-2">
            {participants.map(participant => (
              <VoiceParticipantItem
                key={participant.userId}
                participant={participant}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface VoiceParticipantItemProps {
  participant: VoiceParticipant;
}

const VoiceParticipantItem: React.FC<VoiceParticipantItemProps> = ({ participant }) => {
  const getStatusColor = () => {
    switch (participant.status) {
      case 'connected': return participant.isMuted ? 'bg-red-500' : 'bg-green-500';
      case 'connecting': return 'bg-yellow-500';
      case 'disconnected': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = () => {
    if (participant.status === 'connecting') {
      return <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />;
    }
    return participant.isMuted ? <MicOff size={12} /> : <Mic size={12} />;
  };

  return (
    <div className="voice-participant flex items-center space-x-3 p-2 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
      {/* Avatar */}
      <div className="relative">
        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
          {participant.userAvatar ? (
            <img 
              src={participant.userAvatar} 
              alt={participant.userName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs font-medium text-gray-600">
              {participant.userName.charAt(0)}
            </div>
          )}
        </div>
        
        {/* Speaking Indicator */}
        {participant.isSpeaking && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse" />
        )}
      </div>

      {/* Name and Status */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-gray-900 truncate">
          {participant.userName}
        </div>
        <div className={`text-xs flex items-center space-x-1 ${
          participant.status === 'connected' 
            ? participant.isMuted ? 'text-red-600' : 'text-green-600'
            : 'text-gray-500'
        }`}>
          {getStatusIcon()}
          <span>
            {participant.status === 'connecting' ? 'Connecting...' : 
             participant.isMuted ? 'Muted' : 'Active'}
          </span>
        </div>
      </div>

      {/* Volume Control (for other participants) */}
      <div className="flex items-center space-x-1">
        <VolumeX size={12} className="text-gray-400" />
        <input
          type="range"
          min="0"
          max="100"
          value={participant.volume}
          className="w-12 h-1"
          onChange={() => {}} // Handle volume change
        />
        <Volume2 size={12} className="text-gray-400" />
      </div>
    </div>
  );
};

// Voice chat settings component
export const VoiceChatSettings: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const [inputDevice, setInputDevice] = useState('default');
  const [outputDevice, setOutputDevice] = useState('default');
  const [noiseReduction, setNoiseReduction] = useState(true);
  const [autoGainControl, setAutoGainControl] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="voice-settings-modal fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-96 max-w-90vw">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Voice Settings</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          {/* Input Device */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Microphone
            </label>
            <select 
              value={inputDevice}
              onChange={(e) => setInputDevice(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="default">Default Microphone</option>
              <option value="built-in">Built-in Microphone</option>
              <option value="external">External Microphone</option>
            </select>
          </div>

          {/* Output Device */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Speakers
            </label>
            <select 
              value={outputDevice}
              onChange={(e) => setOutputDevice(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="default">Default Speakers</option>
              <option value="built-in">Built-in Speakers</option>
              <option value="headphones">Headphones</option>
            </select>
          </div>

          {/* Audio Processing */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-700">Audio Processing</h4>
            
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={noiseReduction}
                onChange={(e) => setNoiseReduction(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm text-gray-700">Noise Reduction</span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={autoGainControl}
                onChange={(e) => setAutoGainControl(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm text-gray-700">Auto Gain Control</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end space-x-2 mt-6">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};