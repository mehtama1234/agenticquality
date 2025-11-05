import React, { useRef, useEffect, useState } from 'react';
import { throttle } from '../../hooks/useSocket';
import { useCollaborationRoom, CursorPosition, UserPresence } from '../../hooks/useCollaborationRoom';

interface LiveCursorsProps {
  roomId: string;
  roomType: string;
  className?: string;
}

export const LiveCursors: React.FC<LiveCursorsProps> = ({ 
  roomId, 
  roomType, 
  className = '' 
}) => {
  const { userPresence, broadcastCursorMove } = useCollaborationRoom(roomId, roomType);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track mouse movement and broadcast with throttling
  useEffect(() => {
    const handleMouseMove = throttle((e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const position: CursorPosition = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        timestamp: new Date(),
      };

      broadcastCursorMove(position);
    }, 50);

    const handleMouseLeave = () => {
      // Could broadcast that cursor left the area
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [broadcastCursorMove]);

  return (
    <div 
      ref={containerRef} 
      className={`live-cursors-container relative ${className}`}
      style={{ minHeight: '100%' }}
    >
      {Array.from(userPresence.values()).map(presence => (
        <LiveCursor
          key={presence.userId}
          presence={presence}
        />
      ))}
    </div>
  );
};

interface LiveCursorProps {
  presence: UserPresence;
}

const LiveCursor: React.FC<LiveCursorProps> = ({ presence }) => {
  const [isVisible, setIsVisible] = useState(true);

  // Hide cursor after period of inactivity
  useEffect(() => {
    const timer = setTimeout(() => {
      const timeSinceUpdate = Date.now() - presence.cursor.timestamp.getTime();
      if (timeSinceUpdate > 5000) { // 5 seconds
        setIsVisible(false);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [presence.cursor.timestamp]);

  if (!isVisible || presence.status === 'away') {
    return null;
  }

  return (
    <div
      className="live-cursor pointer-events-none absolute z-50 transition-opacity duration-200"
      style={{
        left: presence.cursor.x,
        top: presence.cursor.y,
        transform: 'translate(-2px, -2px)',
      }}
    >
      {/* Cursor Icon */}
      <svg 
        width="20" 
        height="20" 
        viewBox="0 0 20 20" 
        className="drop-shadow-lg"
      >
        <path
          d="M0 0L20 8L8 12L0 20L0 0Z"
          fill={presence.color}
          stroke="white"
          strokeWidth={1}
        />
      </svg>
      
      {/* User Label */}
      <div
        className="absolute left-5 -top-1 px-2 py-1 rounded text-xs text-white font-medium whitespace-nowrap shadow-lg"
        style={{
          backgroundColor: presence.color,
          fontSize: '11px',
          maxWidth: '120px',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}
      >
        {presence.userName}
        {presence.isTyping && (
          <span className="ml-1 animate-pulse">✏️</span>
        )}
      </div>

      {/* Selection Indicator */}
      {presence.selection && presence.selection.length > 0 && (
        <div
          className="absolute left-5 top-6 px-1 py-0.5 rounded text-xs text-white opacity-75"
          style={{
            backgroundColor: presence.color,
            fontSize: '10px'
          }}
        >
          {presence.selection.length} selected
        </div>
      )}
    </div>
  );
};

// Component for showing selection highlights
export const SelectionHighlights: React.FC<{
  userPresence: Map<string, UserPresence>;
}> = ({ userPresence }) => {
  return (
    <>
      {Array.from(userPresence.values()).map(presence => 
        presence.selection?.map(elementId => (
          <SelectionHighlight
            key={`${presence.userId}-${elementId}`}
            elementId={elementId}
            color={presence.color}
            userId={presence.userId}
            userName={presence.userName}
          />
        ))
      )}
    </>
  );
};

interface SelectionHighlightProps {
  elementId: string;
  color: string;
  userId: string;
  userName: string;
}

const SelectionHighlight: React.FC<SelectionHighlightProps> = ({
  elementId,
  color,
  userId,
  userName
}) => {
  const [element, setElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById(elementId) || 
               document.querySelector(`[data-element-id="${elementId}"]`);
    setElement(el as HTMLElement);
  }, [elementId]);

  if (!element) return null;

  const rect = element.getBoundingClientRect();

  return (
    <div
      className="selection-highlight pointer-events-none absolute z-40"
      style={{
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
        border: `2px solid ${color}`,
        borderRadius: '4px',
        backgroundColor: `${color}10`, // 10% opacity
      }}
    >
      <div
        className="absolute -top-6 left-0 px-2 py-1 rounded text-xs text-white font-medium"
        style={{
          backgroundColor: color,
          fontSize: '10px',
          whiteSpace: 'nowrap'
        }}
      >
        {userName}
      </div>
    </div>
  );
};

// Participant avatars component
export const ParticipantAvatars: React.FC<{
  participants: Array<{ userId: string; userName: string; userAvatar?: string; color: string; status: string }>;
  maxVisible?: number;
}> = ({ participants, maxVisible = 5 }) => {
  const activeParticipants = participants.filter(p => p.status === 'active');
  const visibleParticipants = activeParticipants.slice(0, maxVisible);
  const remainingCount = activeParticipants.length - maxVisible;

  return (
    <div className="flex items-center space-x-1">
      {visibleParticipants.map((participant, index) => (
        <div
          key={participant.userId}
          className="relative"
          style={{ zIndex: visibleParticipants.length - index }}
        >
          <div
            className="w-8 h-8 rounded-full border-2 border-white shadow-lg overflow-hidden bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600"
            style={{ borderColor: participant.color }}
            title={participant.userName}
          >
            {participant.userAvatar ? (
              <img 
                src={participant.userAvatar} 
                alt={participant.userName}
                className="w-full h-full object-cover"
              />
            ) : (
              participant.userName.charAt(0).toUpperCase()
            )}
          </div>
          
          {/* Online indicator */}
          <div 
            className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white"
            style={{ backgroundColor: participant.color }}
          />
        </div>
      ))}
      
      {remainingCount > 0 && (
        <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center text-xs font-medium text-gray-600">
          +{remainingCount}
        </div>
      )}
    </div>
  );
};