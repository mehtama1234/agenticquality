import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { PresenceIndicator, useCollaboration } from '../collaboration/CollaborationProvider';
import { 
  Users, 
  MessageCircle, 
  Phone, 
  Bell, 
  Eye,
  Edit3,
  Zap,
  CheckCircle,
  GitBranch,
  Settings,
  Share2,
  MousePointer,
  Volume2
} from 'lucide-react';

export const CollaborationDemoPage: React.FC = () => {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [showComments, setShowComments] = useState(false);
  const [commentPosition, setCommentPosition] = useState({ x: 0, y: 0 });
  const demoAreaRef = useRef<HTMLDivElement>(null);
  
  const {
    participants,
    userPresence,
    currentUser,
    isConnected,
    broadcastSelection
  } = useCollaboration();

  const handleElementClick = (elementId: string, event: React.MouseEvent) => {
    event.preventDefault();
    setSelectedElement(elementId);
    broadcastSelection([elementId]);
    
    const rect = event.currentTarget.getBoundingClientRect();
    setCommentPosition({
      x: rect.left + rect.width / 2,
      y: rect.top
    });
    setShowComments(true);
  };

  const featureCards = [
    {
      id: 'live-cursors',
      title: 'Live Cursors & Presence',
      description: 'See where other users are working in real-time',
      icon: <MousePointer className="w-5 h-5" />,
      status: 'active',
      features: ['Real-time cursor tracking', 'User presence indicators', 'Selection synchronization']
    },
    {
      id: 'voice-chat',
      title: 'Voice Communication',
      description: 'Talk to your team while collaborating',
      icon: <Volume2 className="w-5 h-5" />,
      status: 'active',
      features: ['High-quality voice chat', 'Mute/unmute controls', 'Participant management']
    },
    {
      id: 'comments',
      title: 'Contextual Comments',
      description: 'Add threaded comments anywhere in the interface',
      icon: <MessageCircle className="w-5 h-5" />,
      status: 'active',
      features: ['Threaded discussions', 'Emoji reactions', 'Comment resolution']
    },
    {
      id: 'activity-feed',
      title: 'Activity Tracking',
      description: 'Stay updated on all team activities',
      icon: <Bell className="w-5 h-5" />,
      status: 'active',
      features: ['Real-time notifications', 'Activity filtering', 'Priority levels']
    }
  ];

  return (
    <div className="collaboration-demo-page p-6 space-y-6" ref={demoAreaRef}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Real-time Collaboration Demo</h1>
          <p className="text-muted-foreground mt-1">
            Experience the full power of AI Agent Factory's collaboration features
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant={isConnected ? 'default' : 'destructive'}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </Badge>
          <Badge variant="outline">
            {participants.length} participant{participants.length !== 1 ? 's' : ''}
          </Badge>
        </div>
      </div>

      {/* Collaboration Status */}
      <div className="sticky top-0 z-30 p-4 bg-white/80 backdrop-blur-sm border-b border-white/20 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
              <span className="text-sm font-medium text-gray-700">
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="text-sm text-gray-600">
              {participants.length} participant{participants.length !== 1 ? 's' : ''}
            </div>
          </div>
          <Badge variant="outline">Demo Mode</Badge>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featureCards.map((feature) => (
          <Card 
            key={feature.id} 
            className="relative cursor-pointer hover:shadow-lg transition-all duration-200 group"
            onClick={(e) => handleElementClick(feature.id, e)}
            data-element-id={feature.id}
          >
            {/* Presence Indicator */}
            {selectedElement === feature.id && (
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
            )}

            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-200 transition-colors">
                  {feature.icon}
                </div>
                <span>{feature.title}</span>
                <Badge variant="outline" className="ml-auto">
                  {feature.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{feature.description}</p>
              <div className="space-y-2">
                {feature.features.map((feat, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{feat}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Interactive Demo Section */}
      <Card className="relative">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <GitBranch className="w-5 h-5" />
            <span>Interactive Collaboration Workspace</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Click on any element below to see live collaboration features in action:
          </p>

          {/* Demo Elements */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { id: 'workflow-node', label: 'Workflow Node', icon: <GitBranch /> },
              { id: 'ai-component', label: 'AI Component', icon: <Zap /> },
              { id: 'review-item', label: 'Review Item', icon: <CheckCircle /> },
              { id: 'config-panel', label: 'Config Panel', icon: <Settings /> }
            ].map((item) => (
              <div
                key={item.id}
                data-element-id={item.id}
                className="relative p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 cursor-pointer transition-all duration-200 group"
                onClick={(e) => handleElementClick(item.id, e)}
              >
                {selectedElement === item.id && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
                )}
                <div className="flex flex-col items-center space-y-2">
                  <div className="p-2 bg-gray-100 group-hover:bg-blue-100 rounded-lg transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-sm text-center">{item.label}</span>
                </div>
                {selectedElement === item.id && (
                  <div className="absolute inset-0 border-2 border-blue-500 bg-blue-50 bg-opacity-20 rounded-lg" />
                )}
              </div>
            ))}
          </div>

          <Separator />

          {/* Collaboration Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{participants.length}</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{userPresence.size}</div>
              <div className="text-sm text-muted-foreground">Live Cursors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">3</div>
              <div className="text-sm text-muted-foreground">Open Comments</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">12</div>
              <div className="text-sm text-muted-foreground">Recent Activities</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Real-time Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="w-5 h-5" />
              <span>Real-time Features</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm">Live Cursor Tracking</span>
                </div>
                <Badge variant="outline" className="bg-green-100 text-green-800">Active</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span className="text-sm">Presence Indicators</span>
                </div>
                <Badge variant="outline" className="bg-blue-100 text-blue-800">Active</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span className="text-sm">Selection Sharing</span>
                </div>
                <Badge variant="outline" className="bg-purple-100 text-purple-800">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Communication Tools */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Share2 className="w-5 h-5" />
              <span>Communication Tools</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Voice Chat</span>
                  <Button size="sm" variant="outline">
                    <Phone className="w-4 h-4 mr-1" />
                    Join
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  High-quality voice communication with noise cancellation
                </p>
              </div>
              
              <div className="p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Contextual Comments</span>
                  <Button size="sm" variant="outline">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Threaded discussions with reactions and resolution
                </p>
              </div>
              
              <div className="p-3 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Activity Feed</span>
                  <Button size="sm" variant="outline">
                    <Bell className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Real-time updates on all team activities
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Selection Indicator */}
      {selectedElement && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-700">
            Selected element: <strong>{selectedElement}</strong> - {userPresence.size} users are viewing this workspace
          </p>
        </div>
      )}

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="p-1 bg-blue-500 text-white rounded">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900">Try the Collaboration Features</h3>
              <ul className="mt-2 space-y-1 text-sm text-blue-800">
                <li>• Move your cursor around to see live cursor tracking</li>
                <li>• Click on any card or demo element to add comments</li>
                <li>• Use the voice chat button to simulate audio communication</li>
                <li>• Check the activity feed to see real-time updates</li>
                <li>• Switch user roles to see different permission levels</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};