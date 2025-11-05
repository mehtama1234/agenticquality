import React, { useState, useEffect } from 'react';
import {
  Users,
  MessageCircle,
  Settings,
  Eye,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  User,
  Wrench,
  TestTube,
  Play,
  Pause,
  RotateCcw,
  GitBranch,
  FileText,
  Lightbulb,
  Target,
  Zap,
  Brain
} from 'lucide-react';
import { AIHelperSpecification, CollaborationEvent, SpecificationChange } from '../types/aiHelperSpecs';
import { aiHelperSpecManager } from '../lib/aiHelperSpecManager';

interface CollaborativeAIBuilderProps {
  initialDescription?: string;
  workflowContext?: any;
  onSpecificationReady?: (spec: AIHelperSpecification) => void;
  onExpertRequested?: () => void;
}

type BuilderMode = 'describe' | 'review' | 'collaborate' | 'test' | 'deploy';
type UserRole = 'layperson' | 'engineer' | 'reviewer';

interface BuilderState {
  mode: BuilderMode;
  userRole: UserRole;
  specification: AIHelperSpecification | null;
  isExpertRequested: boolean;
  expertConnected: boolean;
  currentExpert?: Expert;
  showTechnicalDetails: boolean;
  testResults?: TestResults;
}

interface Expert {
  id: string;
  name: string;
  specialties: string[];
  avatar: string;
  status: 'available' | 'busy';
}

interface TestResults {
  passed: number;
  failed: number;
  warnings: number;
  overallScore: number;
  details: any[];
}

export const CollaborativeAIBuilder: React.FC<CollaborativeAIBuilderProps> = ({
  initialDescription = '',
  workflowContext,
  onSpecificationReady,
  onExpertRequested
}) => {
  const [state, setState] = useState<BuilderState>({
    mode: 'describe',
    userRole: 'layperson',
    specification: null,
    isExpertRequested: false,
    expertConnected: false,
    showTechnicalDetails: false
  });

  const [description, setDescription] = useState(initialDescription);
  const [laymanSummary, setLaymanSummary] = useState<any>(null);
  const [pendingChanges, setPendingChanges] = useState<SpecificationChange[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  // Mock expert for demo
  const mockExpert: Expert = {
    id: 'expert-1',
    name: 'Sarah Chen',
    specialties: ['Computer Vision', 'Healthcare AI', 'Model Optimization'],
    avatar: '/expert-avatar.jpg',
    status: 'available'
  };

  const handleCreateSpecification = async () => {
    try {
      const spec = await aiHelperSpecManager.createFromNaturalLanguage({
        description,
        userId: 'current-user',
        workflowContext,
        examples: []
      });

      const summary = aiHelperSpecManager.generateLaypersonSummary(spec);
      
      setState(prev => ({ ...prev, specification: spec, mode: 'review' }));
      setLaymanSummary(summary);
    } catch (error) {
      console.error('Error creating specification:', error);
    }
  };

  const handleRequestExpert = () => {
    setState(prev => ({ 
      ...prev, 
      isExpertRequested: true,
      currentExpert: mockExpert
    }));
    
    onExpertRequested?.();
    
    // Simulate expert connecting
    setTimeout(() => {
      setState(prev => ({ ...prev, expertConnected: true, mode: 'collaborate' }));
      
      // Add expert greeting message
      setMessages([{
        id: 'expert-greeting',
        sender: 'expert',
        content: `Hi! I'm ${mockExpert.name}. I can see you want to create an AI helper for "${description}". Let me review your specification and suggest some improvements.`,
        timestamp: new Date(),
        type: 'message'
      }]);
      
      // Simulate expert analysis
      simulateExpertAnalysis();
    }, 3000);
  };

  const simulateExpertAnalysis = () => {
    if (!state.specification) return;

    setTimeout(() => {
      // Simulate engineer enhancements
      const enhancements = {
        businessRefinements: {
          qualityRequirements: [
            ...state.specification!.businessSpec.qualityRequirements,
            {
              metric: 'precision' as const,
              target: 0.92,
              minimum: 0.85,
              measurementMethod: 'Cross-validation testing',
              priority: 'high' as const
            }
          ]
        },
        technicalSpec: {
          modelArchitecture: {
            type: 'CNN-Transformer Hybrid',
            framework: 'PyTorch',
            parameters: {
              layers: 12,
              attention_heads: 8,
              hidden_size: 512
            },
            infrastructure: 'GPU-accelerated'
          },
          performanceTargets: {
            latency: { target: 200, unit: 'ms' },
            throughput: { target: 1000, unit: 'requests/min' },
            accuracy: { target: 0.92, minimum: 0.85 },
            availability: { target: 99.9, unit: 'percent' }
          }
        },
        comments: 'Added technical architecture and enhanced quality requirements for production deployment'
      };

      aiHelperSpecManager.enhanceSpecification(
        state.specification!.id,
        mockExpert.id,
        enhancements
      ).then(enhancedSpec => {
        setState(prev => ({ ...prev, specification: enhancedSpec }));
        
        const newSummary = aiHelperSpecManager.generateLaypersonSummary(enhancedSpec);
        setLaymanSummary(newSummary);
        
        // Add expert message about improvements
        setMessages(prev => [...prev, {
          id: 'expert-improvements',
          sender: 'expert',
          content: 'I\'ve added technical specifications and enhanced the quality requirements. The AI will now be more accurate and faster. Would you like me to explain any of these changes?',
          timestamp: new Date(),
          type: 'improvements',
          changes: enhancements
        }]);
      });
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: newMessage,
      timestamp: new Date(),
      type: 'message'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate expert response
    setTimeout(() => {
      const responses = [
        "That's a great question! Let me explain how this technical change improves your AI helper...",
        "I can adjust that for you. Here's what we can do...",
        "Good point! That requirement is important for your use case...",
        "I'll make that change. It will help the AI work better with your workflow..."
      ];

      const expertResponse = {
        id: `msg-${Date.now()}-response`,
        sender: 'expert',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        type: 'message'
      };

      setMessages(prev => [...prev, expertResponse]);
    }, 1000);
  };

  const handleRunTests = () => {
    setState(prev => ({ ...prev, mode: 'test' }));
    
    // Simulate test execution
    setTimeout(() => {
      const testResults: TestResults = {
        passed: 24,
        failed: 2,
        warnings: 3,
        overallScore: 87,
        details: [
          { test: 'Basic functionality', status: 'passed', score: 95 },
          { test: 'Edge cases', status: 'warning', score: 78 },
          { test: 'Performance', status: 'passed', score: 92 },
          { test: 'Integration', status: 'failed', score: 45 }
        ]
      };
      
      setState(prev => ({ ...prev, testResults }));
    }, 3000);
  };

  const renderDescribeMode = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-xl font-medium mb-2">Describe Your AI Helper</h2>
        <p className="text-gray-600 max-w-md mx-auto">
          Tell us what you want this AI helper to do in plain English. Don't worry about technical details.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <label className="block text-sm font-medium mb-3">
          What do you want this AI helper to do?
        </label>
        <textarea
          className="w-full h-32 border border-gray-300 rounded-md p-4 resize-none"
          placeholder="For example:
• I need to spot defects in manufactured parts before they ship
• Help me translate documents while respecting cultural context  
• Identify urgent medical cases that need immediate attention"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        
        {workflowContext && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex items-center space-x-2 text-blue-800 mb-2">
              <Target className="h-4 w-4" />
              <span className="text-sm font-medium">Context from your workflow</span>
            </div>
            <p className="text-blue-700 text-sm">
              This AI helper will be part of your {workflowContext.name || 'workflow'} and can integrate with existing steps.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-center">
          <button
            onClick={handleCreateSpecification}
            disabled={!description.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Brain className="h-5 w-5" />
            <span>Create AI Helper Plan</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderReviewMode = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-6">
        <h2 className="text-xl font-medium mb-2">Your AI Helper Plan is Ready!</h2>
        <p className="text-green-100">
          We've created a detailed plan based on your description. Review it below and request expert help if needed.
        </p>
      </div>

      {laymanSummary && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-3 flex items-center">
                <Zap className="h-5 w-5 mr-2 text-blue-600" />
                What It Does
              </h3>
              <p className="text-gray-700">{laymanSummary.whatItDoes}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-3 flex items-center">
                <Target className="h-5 w-5 mr-2 text-green-600" />
                How It Helps You
              </h3>
              <p className="text-gray-700">{laymanSummary.howItHelps}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-3 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-orange-600" />
                When It Activates
              </h3>
              <p className="text-gray-700">{laymanSummary.whenItHelps}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-3">What It Needs</h3>
              <ul className="space-y-2">
                {laymanSummary.whatItNeeds.map((need: string, index: number) => (
                  <li key={index} className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-3">Quality Expectations</h3>
              <ul className="space-y-2">
                {laymanSummary.qualityExpectations.map((expectation: string, index: number) => (
                  <li key={index} className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span>{expectation}</span>
                  </li>
                ))}
              </ul>
            </div>

            {laymanSummary.engineerImprovements && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-medium mb-3 flex items-center text-green-800">
                  <Wrench className="h-5 w-5 mr-2" />
                  Engineer Improvements
                </h3>
                <ul className="space-y-2">
                  {laymanSummary.engineerImprovements.map((improvement: string, index: number) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-green-700">
                      <Lightbulb className="h-4 w-4" />
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-4">Need Help Making It Better?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Our AI engineers can enhance your helper with advanced features, better performance, and production-ready capabilities.
              </p>
              <button
                onClick={handleRequestExpert}
                disabled={state.isExpertRequested}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-md font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {state.isExpertRequested ? (
                  <>
                    <Clock className="h-4 w-4 animate-spin" />
                    <span>Connecting Expert...</span>
                  </>
                ) : (
                  <>
                    <Users className="h-4 w-4" />
                    <span>Get Expert Help</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-center space-x-4">
        <button
          onClick={() => setState(prev => ({ ...prev, mode: 'describe' }))}
          className="border border-gray-300 bg-white text-gray-900 px-6 py-2 rounded-md font-medium hover:bg-gray-50"
        >
          ← Modify Description
        </button>
        <button
          onClick={handleRunTests}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium flex items-center space-x-2"
        >
          <TestTube className="h-4 w-4" />
          <span>Test This Helper</span>
        </button>
      </div>
    </div>
  );

  const renderCollaborateMode = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-medium mb-2">Collaborating with Expert</h2>
            <p className="text-purple-100">
              Working together to enhance your AI helper
            </p>
          </div>
          <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-4 py-2">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <User className="h-4 w-4" />
            </div>
            <div className="text-sm">
              <div className="font-medium">{mockExpert.name}</div>
              <div className="text-purple-200">AI Engineer</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Updated Summary */}
        <div className="space-y-4">
          <h3 className="font-medium">Updated AI Helper Plan</h3>
          
          {laymanSummary && (
            <>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-2 flex items-center">
                  <Zap className="h-4 w-4 mr-2 text-blue-600" />
                  Enhanced Capabilities
                </h4>
                <p className="text-gray-700 text-sm">{laymanSummary.whatItDoes}</p>
                {laymanSummary.engineerImprovements && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                    <div className="text-xs font-medium text-green-800 mb-1">Recent Improvements:</div>
                    <ul className="text-xs text-green-700 space-y-1">
                      {laymanSummary.engineerImprovements.map((improvement: string, idx: number) => (
                        <li key={idx}>• {improvement}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-2">Quality Improvements</h4>
                <ul className="space-y-1">
                  {laymanSummary.qualityExpectations.map((expectation: string, index: number) => (
                    <li key={index} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-3 w-3 text-blue-600" />
                      <span>{expectation}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setState(prev => ({ ...prev, showTechnicalDetails: !prev.showTechnicalDetails }))}
                className="w-full flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-md hover:bg-gray-50 text-sm"
              >
                <Settings className="h-4 w-4" />
                <span>Show Technical Details</span>
                {state.showTechnicalDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {state.showTechnicalDetails && state.specification?.technicalSpec && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium mb-3">Technical Specifications</h4>
                  <div className="space-y-3 text-sm">
                    {state.specification.technicalSpec.modelArchitecture && (
                      <div>
                        <div className="font-medium text-gray-700">AI Model:</div>
                        <div className="text-gray-600">{state.specification.technicalSpec.modelArchitecture.type}</div>
                      </div>
                    )}
                    {state.specification.technicalSpec.performanceTargets && (
                      <div>
                        <div className="font-medium text-gray-700">Performance:</div>
                        <div className="text-gray-600">
                          Response time: {state.specification.technicalSpec.performanceTargets.latency?.target}ms
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Chat Interface */}
        <div className="bg-white border border-gray-200 rounded-lg flex flex-col h-96">
          <div className="border-b border-gray-200 p-4">
            <h3 className="font-medium">Expert Collaboration</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm">{message.content}</p>
                  {message.type === 'improvements' && (
                    <div className="mt-2 pt-2 border-t border-gray-300">
                      <div className="text-xs opacity-75">Technical enhancements applied</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 p-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask questions or request changes..."
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleRunTests}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-md font-medium flex items-center space-x-2"
        >
          <TestTube className="h-5 w-5" />
          <span>Test Enhanced Helper</span>
        </button>
      </div>
    </div>
  );

  const renderTestMode = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-medium mb-2">Testing Your AI Helper</h2>
            <p className="text-green-100">Running comprehensive tests to ensure quality</p>
          </div>
          {!state.testResults && (
            <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-4 py-2">
              <Clock className="h-4 w-4 animate-spin" />
              <span className="text-sm">Testing in progress...</span>
            </div>
          )}
        </div>
      </div>

      {state.testResults && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-medium text-green-600 mb-2">{state.testResults.passed}</div>
            <div className="text-sm text-gray-600">Tests Passed</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-medium text-orange-600 mb-2">{state.testResults.warnings}</div>
            <div className="text-sm text-gray-600">Warnings</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-medium text-red-600 mb-2">{state.testResults.failed}</div>
            <div className="text-sm text-gray-600">Tests Failed</div>
          </div>
        </div>
      )}

      {state.testResults && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-medium mb-4">Test Results Details</h3>
          <div className="space-y-3">
            {state.testResults.details.map((test, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                <div className="flex items-center space-x-3">
                  {test.status === 'passed' && <CheckCircle className="h-5 w-5 text-green-600" />}
                  {test.status === 'warning' && <AlertTriangle className="h-5 w-5 text-orange-600" />}
                  {test.status === 'failed' && <AlertTriangle className="h-5 w-5 text-red-600" />}
                  <span className="font-medium">{test.test}</span>
                </div>
                <div className="text-sm text-gray-600">{test.score}%</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center space-x-4">
        <button
          onClick={() => setState(prev => ({ ...prev, mode: 'collaborate' }))}
          className="border border-gray-300 bg-white text-gray-900 px-6 py-2 rounded-md font-medium hover:bg-gray-50"
        >
          ← Back to Collaboration
        </button>
        <button
          onClick={() => setState(prev => ({ ...prev, mode: 'deploy' }))}
          disabled={!state.testResults || state.testResults.failed > 0}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium disabled:opacity-50 flex items-center space-x-2"
        >
          <Play className="h-4 w-4" />
          <span>Deploy Helper</span>
        </button>
      </div>
    </div>
  );

  const renderDeployMode = () => (
    <div className="space-y-6 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
        <CheckCircle className="h-8 w-8 text-green-600" />
      </div>
      <div>
        <h2 className="text-xl font-medium mb-2">AI Helper Ready!</h2>
        <p className="text-gray-600 max-w-md mx-auto">
          Your AI helper has been successfully created and tested. It's ready to be deployed to your workflow.
        </p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-md mx-auto">
        <h3 className="font-medium mb-3">Final Summary</h3>
        {laymanSummary && (
          <div className="text-left space-y-2 text-sm">
            <div><strong>What it does:</strong> {laymanSummary.whatItDoes}</div>
            <div><strong>Expected accuracy:</strong> {laymanSummary.qualityExpectations[0]}</div>
            {state.testResults && (
              <div><strong>Test score:</strong> {state.testResults.overallScore}%</div>
            )}
          </div>
        )}
      </div>
      <button
        onClick={() => onSpecificationReady?.(state.specification!)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium"
      >
        Add to Workflow
      </button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-4">
          {['describe', 'review', 'collaborate', 'test', 'deploy'].map((mode, index) => {
            const isActive = state.mode === mode;
            const isCompleted = ['describe', 'review', 'collaborate', 'test', 'deploy'].indexOf(state.mode) > index;
            
            return (
              <React.Fragment key={mode}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  isActive ? 'bg-blue-600 text-white' : 
                  isCompleted ? 'bg-green-600 text-white' : 
                  'bg-gray-200 text-gray-600'
                }`}>
                  {isCompleted ? <CheckCircle className="h-4 w-4" /> : index + 1}
                </div>
                {index < 4 && (
                  <ArrowRight className={`h-4 w-4 ${isCompleted ? 'text-green-600' : 'text-gray-400'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Mode-specific content */}
      {state.mode === 'describe' && renderDescribeMode()}
      {state.mode === 'review' && renderReviewMode()}
      {state.mode === 'collaborate' && renderCollaborateMode()}
      {state.mode === 'test' && renderTestMode()}
      {state.mode === 'deploy' && renderDeployMode()}
    </div>
  );
};