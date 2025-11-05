import React, { useState, useEffect } from 'react';
import {
  Users,
  UserPlus,
  MessageCircle,
  CheckCircle,
  Clock,
  Star,
  Brain,
  AlertTriangle,
  Zap,
  Eye,
  Settings,
  RefreshCw,
  User,
  ChevronRight,
  Lightbulb,
  Code,
  TestTube
} from 'lucide-react';

interface Expert {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  availability: 'available' | 'busy' | 'offline';
  responseTime: string;
  rating: number;
  completedProjects: number;
  avatar?: string;
}

interface CollaborationSession {
  id: string;
  aiHelperId: string;
  expertId?: string;
  status: 'requesting' | 'matched' | 'active' | 'completed' | 'cancelled';
  complexity: 'simple' | 'moderate' | 'advanced';
  urgency: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  createdAt: Date;
  estimatedDuration?: string;
  messages: CollaborationMessage[];
  improvements: Improvement[];
}

interface CollaborationMessage {
  id: string;
  sender: 'user' | 'expert' | 'system';
  content: string;
  timestamp: Date;
  type: 'text' | 'code' | 'improvement' | 'question';
}

interface Improvement {
  id: string;
  type: 'config' | 'training' | 'code' | 'testing';
  description: string;
  impact: 'low' | 'medium' | 'high';
  status: 'proposed' | 'accepted' | 'implemented' | 'tested';
  beforeValue?: any;
  afterValue?: any;
  expertId: string;
  timestamp: Date;
}

interface HumanAICollaborationProps {
  aiHelperId: string;
  complexity: 'simple' | 'moderate' | 'advanced';
  currentIssue?: string;
  onExpertAssigned?: (expert: Expert) => void;
  onImprovementAccepted?: (improvement: Improvement) => void;
  onCollaborationComplete?: (session: CollaborationSession) => void;
}

const mockExperts: Expert[] = [
  {
    id: 'sarah-ml',
    name: 'Sarah Chen',
    role: 'AI Engineer',
    specialties: ['Computer Vision', 'Medical AI', 'Model Optimization'],
    availability: 'available',
    responseTime: '~5 min',
    rating: 4.9,
    completedProjects: 127
  },
  {
    id: 'marcus-nlp',
    name: 'Marcus Rodriguez',
    role: 'NLP Specialist',
    specialties: ['Natural Language Processing', 'Translation Systems', 'Cultural AI'],
    availability: 'available',
    responseTime: '~8 min',
    rating: 4.8,
    completedProjects: 89
  },
  {
    id: 'alex-data',
    name: 'Alex Kim',
    role: 'Data Scientist',
    specialties: ['Pattern Recognition', 'Fraud Detection', 'Anomaly Detection'],
    availability: 'busy',
    responseTime: '~25 min',
    rating: 4.9,
    completedProjects: 156
  }
];

export const HumanAICollaboration: React.FC<HumanAICollaborationProps> = ({
  aiHelperId,
  complexity,
  currentIssue,
  onExpertAssigned,
  onImprovementAccepted,
  onCollaborationComplete
}) => {
  const [session, setSession] = useState<CollaborationSession | null>(null);
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [showExpertSelection, setShowExpertSelection] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [isRequestingHelp, setIsRequestingHelp] = useState(false);

  const getRecommendedExperts = () => {
    // Filter experts based on AI helper complexity and current issue
    const keywords = currentIssue?.toLowerCase() || '';
    
    return mockExperts
      .filter(expert => {
        if (keywords.includes('vision') || keywords.includes('image') || keywords.includes('medical')) {
          return expert.specialties.some(s => s.includes('Vision') || s.includes('Medical'));
        }
        if (keywords.includes('translation') || keywords.includes('language') || keywords.includes('cultural')) {
          return expert.specialties.some(s => s.includes('Language') || s.includes('Translation') || s.includes('Cultural'));
        }
        if (keywords.includes('pattern') || keywords.includes('fraud') || keywords.includes('anomaly')) {
          return expert.specialties.some(s => s.includes('Pattern') || s.includes('Fraud') || s.includes('Anomaly'));
        }
        return true;
      })
      .sort((a, b) => {
        // Prioritize available experts
        if (a.availability === 'available' && b.availability !== 'available') return -1;
        if (b.availability === 'available' && a.availability !== 'available') return 1;
        // Then by rating
        return b.rating - a.rating;
      });
  };

  const handleRequestExpert = () => {
    setIsRequestingHelp(true);
    setShowExpertSelection(true);
    
    // Create new collaboration session
    const newSession: CollaborationSession = {
      id: `session-${Date.now()}`,
      aiHelperId,
      status: 'requesting',
      complexity,
      urgency: complexity === 'advanced' ? 'high' : 'medium',
      description: currentIssue || 'Need help with AI helper development',
      createdAt: new Date(),
      messages: [{
        id: 'init',
        sender: 'user',
        content: currentIssue || 'I need help improving this AI helper.',
        timestamp: new Date(),
        type: 'text'
      }],
      improvements: []
    };
    
    setSession(newSession);
  };

  const handleExpertSelection = (expert: Expert) => {
    setSelectedExpert(expert);
    
    if (session) {
      const updatedSession = {
        ...session,
        expertId: expert.id,
        status: 'matched' as const,
        estimatedDuration: expert.responseTime
      };
      setSession(updatedSession);
      
      // Simulate expert joining
      setTimeout(() => {
        const expertMessage: CollaborationMessage = {
          id: `msg-${Date.now()}`,
          sender: 'expert',
          content: `Hi! I'm ${expert.name}. I can see you need help with ${currentIssue?.toLowerCase() || 'your AI helper'}. Let me take a look at your current configuration and suggest some improvements.`,
          timestamp: new Date(),
          type: 'text'
        };
        
        setSession(prev => prev ? {
          ...prev,
          status: 'active',
          messages: [...prev.messages, expertMessage]
        } : null);
        
        onExpertAssigned?.(expert);
        simulateExpertWork();
      }, 2000);
    }
    
    setShowExpertSelection(false);
  };

  const simulateExpertWork = () => {
    // Simulate expert analyzing and providing improvements
    setTimeout(() => {
      const improvements: Improvement[] = [
        {
          id: 'imp-1',
          type: 'config',
          description: 'Increased confidence threshold from 75% to 85% for better accuracy',
          impact: 'high',
          status: 'proposed',
          beforeValue: { confidenceThreshold: 75 },
          afterValue: { confidenceThreshold: 85 },
          expertId: selectedExpert?.id || '',
          timestamp: new Date()
        },
        {
          id: 'imp-2', 
          type: 'training',
          description: 'Added 500 culturally diverse training examples',
          impact: 'high',
          status: 'proposed',
          expertId: selectedExpert?.id || '',
          timestamp: new Date()
        },
        {
          id: 'imp-3',
          type: 'testing',
          description: 'Enhanced validation with edge case scenarios',
          impact: 'medium',
          status: 'proposed',
          expertId: selectedExpert?.id || '',
          timestamp: new Date()
        }
      ];

      setSession(prev => prev ? {
        ...prev,
        improvements
      } : null);

      // Add expert message about improvements
      const improvementMessage: CollaborationMessage = {
        id: `msg-${Date.now()}-improvements`,
        sender: 'expert',
        content: 'I\'ve identified several areas for improvement. These changes should significantly boost your AI helper\'s performance, especially for the cultural context challenges you mentioned.',
        timestamp: new Date(),
        type: 'improvement'
      };

      setSession(prev => prev ? {
        ...prev,
        messages: [...prev.messages, improvementMessage]
      } : null);
    }, 3000);
  };

  const handleAcceptImprovement = (improvement: Improvement) => {
    setSession(prev => prev ? {
      ...prev,
      improvements: prev.improvements.map(imp => 
        imp.id === improvement.id 
          ? { ...imp, status: 'accepted' }
          : imp
      )
    } : null);

    onImprovementAccepted?.(improvement);

    // Simulate implementation
    setTimeout(() => {
      setSession(prev => prev ? {
        ...prev,
        improvements: prev.improvements.map(imp => 
          imp.id === improvement.id 
            ? { ...imp, status: 'implemented' }
            : imp
        )
      } : null);
    }, 1500);
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !session) return;

    const message: CollaborationMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: newMessage,
      timestamp: new Date(),
      type: 'text'
    };

    setSession(prev => prev ? {
      ...prev,
      messages: [...prev.messages, message]
    } : null);

    setNewMessage('');

    // Simulate expert response
    setTimeout(() => {
      const responses = [
        "That's a great question! Let me explain the technical details...",
        "I can help you with that. Here's what I recommend...",
        "Based on your use case, we should adjust the configuration like this...",
        "That issue is common. Here's how we can solve it..."
      ];

      const expertResponse: CollaborationMessage = {
        id: `msg-${Date.now()}-response`,
        sender: 'expert',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        type: 'text'
      };

      setSession(prev => prev ? {
        ...prev,
        messages: [...prev.messages, expertResponse]
      } : null);
    }, 1000);
  };

  if (!session && !isRequestingHelp) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-medium mb-2">Need Expert Help?</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Our AI engineers can help you build more sophisticated helpers, optimize performance, or handle complex requirements.
          </p>
          <button
            onClick={handleRequestExpert}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium flex items-center space-x-2 mx-auto"
          >
            <UserPlus className="h-5 w-5" />
            <span>Request Expert Help</span>
          </button>
          
          <div className="mt-6 text-xs text-gray-500">
            <div className="flex items-center justify-center space-x-4">
              <span className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                Usually responds within 5-10 minutes
              </span>
              <span className="flex items-center">
                <Star className="h-3 w-3 mr-1" />
                4.9 average rating
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showExpertSelection) {
    const recommendedExperts = getRecommendedExperts();
    
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-2">Choose an Expert</h3>
          <p className="text-gray-600">Select the expert who best matches your needs:</p>
        </div>
        
        <div className="space-y-4">
          {recommendedExperts.map((expert, index) => (
            <button
              key={expert.id}
              onClick={() => handleExpertSelection(expert)}
              disabled={expert.availability === 'offline'}
              className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{expert.name}</span>
                      {index === 0 && (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{expert.role}</p>
                    <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Star className="h-3 w-3 mr-1 text-yellow-500" />
                        {expert.rating}
                      </span>
                      <span>{expert.completedProjects} projects</span>
                      <span className={`flex items-center ${
                        expert.availability === 'available' ? 'text-green-600' : 
                        expert.availability === 'busy' ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        <div className={`w-2 h-2 rounded-full mr-1 ${
                          expert.availability === 'available' ? 'bg-green-500' : 
                          expert.availability === 'busy' ? 'bg-orange-500' : 'bg-red-500'
                        }`}></div>
                        {expert.availability} • {expert.responseTime}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex flex-wrap gap-2">
                  {expert.specialties.map((specialty, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Active collaboration interface
  return (
    <div className="bg-white border border-gray-200 rounded-lg h-96 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <div className="font-medium">{selectedExpert?.name || 'AI Expert'}</div>
              <div className="text-sm text-gray-600">
                {session?.status === 'active' ? 'Actively helping' : 'Joining soon...'}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {session?.status === 'active' && (
              <span className="flex items-center text-sm text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Live
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {session?.messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
              message.sender === 'user' 
                ? 'bg-blue-600 text-white' 
                : message.sender === 'expert'
                  ? 'bg-gray-100 text-gray-900'
                  : 'bg-yellow-50 text-yellow-800 border border-yellow-200'
            }`}>
              {message.type === 'improvement' && (
                <div className="flex items-center space-x-2 mb-2">
                  <Lightbulb className="h-4 w-4" />
                  <span className="text-sm font-medium">Improvements Ready</span>
                </div>
              )}
              <p className="text-sm">{message.content}</p>
              <p className="text-xs opacity-75 mt-1">
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Improvements Panel */}
      {session?.improvements && session.improvements.length > 0 && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <h4 className="font-medium mb-3 flex items-center">
            <Zap className="h-4 w-4 mr-2 text-orange-600" />
            Proposed Improvements
          </h4>
          <div className="space-y-2">
            {session.improvements.map((improvement) => (
              <div key={improvement.id} className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    {improvement.type === 'config' && <Settings className="h-4 w-4 text-blue-600" />}
                    {improvement.type === 'training' && <Brain className="h-4 w-4 text-purple-600" />}
                    {improvement.type === 'code' && <Code className="h-4 w-4 text-green-600" />}
                    {improvement.type === 'testing' && <TestTube className="h-4 w-4 text-orange-600" />}
                    <span className="text-sm font-medium">{improvement.description}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    improvement.impact === 'high' ? 'bg-red-100 text-red-800' :
                    improvement.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {improvement.impact} impact
                  </span>
                </div>
                <div className="ml-4">
                  {improvement.status === 'proposed' && (
                    <button
                      onClick={() => handleAcceptImprovement(improvement)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                    >
                      Accept
                    </button>
                  )}
                  {improvement.status === 'accepted' && (
                    <span className="flex items-center text-sm text-blue-600">
                      <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                      Implementing...
                    </span>
                  )}
                  {improvement.status === 'implemented' && (
                    <span className="flex items-center text-sm text-green-600">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Complete
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      {session?.status === 'active' && (
        <div className="border-t border-gray-200 p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask a question or request changes..."
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={sendMessage}
              disabled={!newMessage.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageCircle className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};