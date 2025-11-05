import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCollaborationRoom, RoomParticipant, UserPresence } from '../../hooks/useCollaborationRoom';

interface CollaborationContextType {
  roomId: string;
  roomType: string;
  participants: RoomParticipant[];
  userPresence: Map<string, UserPresence>;
  isConnected: boolean;
  currentUser: any;
  updatePresence: (presence: Partial<UserPresence>) => void;
  broadcastCursorMove: (position: any) => void;
  broadcastSelection: (selection: string[]) => void;
  broadcastTyping: (isTyping: boolean) => void;
}

const CollaborationContext = createContext<CollaborationContextType | null>(null);

export const useCollaboration = () => {
  const context = useContext(CollaborationContext);
  if (!context) {
    throw new Error('useCollaboration must be used within a CollaborationProvider');
  }
  return context;
};

interface CollaborationProviderProps {
  roomId: string;
  roomType: 'project' | 'workflow' | 'review' | 'agent';
  children: React.ReactNode;
  enableVoiceChat?: boolean;
  enableActivityFeed?: boolean;
  enableLiveCursors?: boolean;
  className?: string;
}

export const CollaborationProvider: React.FC<CollaborationProviderProps> = ({
  roomId,
  roomType,
  children,
  enableVoiceChat = true,
  enableActivityFeed = true,
  enableLiveCursors = true,
  className = ''
}) => {
  const collaborationData = useCollaborationRoom(roomId, roomType);
  
  const {
    participants,
    userPresence,
    currentUser,
    isConnected,
    updatePresence,
    broadcastCursorMove,
    broadcastSelection,
    broadcastTyping
  } = collaborationData;

  return (
    <CollaborationContext.Provider value={collaborationData}>
      <div className={`collaboration-workspace relative ${className}`}>
        {/* Main Content */}
        <div className="relative z-10">
          {children}
        </div>

        {/* Simple Collaboration Controls */}
        <div className="collaboration-controls fixed top-4 right-4 flex items-start space-x-3 z-50">
          {/* Connection Status */}
          <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg border border-white/20">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
            <span className="text-sm font-medium text-gray-700">
              {participants.length} online
            </span>
          </div>
        </div>
      </div>
    </CollaborationContext.Provider>
  );
};

// Collaboration toolbar component
export const CollaborationToolbar: React.FC<{
  className?: string;
}> = ({ className = '' }) => {
  const { participants, isConnected, currentUser } = useCollaboration();
  const [showParticipants, setShowParticipants] = useState(false);

  return (
    <div className={`collaboration-toolbar flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm border-b border-white/20 ${className}`}>
      {/* Left Side - Room Info */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className="text-sm font-medium text-gray-700">
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        
        <div className="text-sm text-gray-600">
          {participants.length} participant{participants.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Right Side - Participants */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setShowParticipants(!showParticipants)}
          className="flex items-center space-x-2 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ParticipantAvatars participants={participants} maxVisible={3} />
          <span className="text-sm text-gray-700">
            {participants.length > 3 ? `+${participants.length - 3} more` : ''}
          </span>
        </button>

        {/* Participant List Popover */}
        {showParticipants && (
          <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border p-4 z-50">
            <h3 className="font-medium text-gray-900 mb-3">Participants</h3>
            <div className="space-y-2">
              {participants.map(participant => (
                <div key={participant.userId} className="flex items-center space-x-3">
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
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {participant.userName}
                      {participant.userId === currentUser?.id && (
                        <span className="ml-1 text-xs text-gray-500">(You)</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 capitalize">
                      {participant.userRole.replace('-', ' ')}
                    </div>
                  </div>
                  <div 
                    className={`w-2 h-2 rounded-full ${
                      participant.status === 'active' ? 'bg-green-500' : 
                      participant.status === 'idle' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Presence indicator component for specific elements
export const PresenceIndicator: React.FC<{
  elementId: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
  userPresence?: Map<string, UserPresence>;
}> = ({ elementId, position = 'top', className = '', userPresence }) => {
  // If userPresence is not provided, try to get it from context
  let actualUserPresence: Map<string, UserPresence>;
  
  try {
    const context = useCollaboration();
    actualUserPresence = userPresence || context.userPresence;
  } catch {
    // If we're not in a collaboration context, just return null
    if (!userPresence) return null;
    actualUserPresence = userPresence;
  }
  
  const usersOnElement = Array.from(actualUserPresence.values()).filter(
    presence => presence.selection?.includes(elementId)
  );

  if (usersOnElement.length === 0) return null;

  const positionClasses = {
    top: '-top-8 left-1/2 transform -translate-x-1/2',
    bottom: '-bottom-8 left-1/2 transform -translate-x-1/2',
    left: '-left-8 top-1/2 transform -translate-y-1/2',
    right: '-right-8 top-1/2 transform -translate-y-1/2'
  };

  return (
    <div className={`presence-indicator absolute ${positionClasses[position]} ${className}`}>
      <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 shadow-lg border border-white/20">
        {usersOnElement.slice(0, 3).map(user => (
          <div
            key={user.userId}
            className="w-4 h-4 rounded-full border border-white"
            style={{ backgroundColor: user.color }}
            title={user.userName}
          />
        ))}
        {usersOnElement.length > 3 && (
          <span className="text-xs text-gray-600 ml-1">
            +{usersOnElement.length - 3}
          </span>
        )}
      </div>
    </div>
  );
};