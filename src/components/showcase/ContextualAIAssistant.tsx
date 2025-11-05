import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, 
  Code, 
  TestTube, 
  Zap, 
  Mic, 
  MicOff, 
  MessageCircle, 
  Lightbulb, 
  AlertTriangle, 
  CheckCircle, 
  ArrowRight, 
  Settings,
  Eye,
  Clock,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

interface AISuggestion {
  id: string;
  type: 'optimization' | 'bug_fix' | 'feature' | 'best_practice' | 'research';
  title: string;
  description: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high';
  timeEstimate: string;
  codeExample?: string;
  references?: string[];
  priority: number;
}

interface ContextualData {
  currentFile: string;
  currentFunction: string;
  recentChanges: string[];
  activeTests: string[];
  performanceMetrics: Record<string, number>;
}

interface AIAssistantState {
  mode: 'research' | 'coding' | 'testing' | 'optimization';
  activeContext: string[];
  suggestions: AISuggestion[];
  confidence: number;
  isListening: boolean;
  isProcessing: boolean;
  currentInput: string;
  conversationHistory: ConversationEntry[];
}

interface ConversationEntry {
  id: string;
  type: 'user' | 'assistant';
  message: string;
  timestamp: Date;
  suggestions?: AISuggestion[];
  codeBlock?: string;
}

const ContextualAIAssistant: React.FC = () => {
  const [assistantState, setAssistantState] = useState<AIAssistantState>({
    mode: 'coding',
    activeContext: ['UserAuthenticationAgent.ts', 'validateInput()', 'unit-tests'],
    suggestions: [],
    confidence: 0.87,
    isListening: false,
    isProcessing: false,
    currentInput: '',
    conversationHistory: []
  });

  const [contextualData, setContextualData] = useState<ContextualData>({
    currentFile: 'UserAuthenticationAgent.ts',
    currentFunction: 'validateInput()',
    recentChanges: ['Added email validation', 'Fixed password hashing', 'Updated error messages'],
    activeTests: ['test_email_validation', 'test_password_security', 'test_error_handling'],
    performanceMetrics: {
      'Response Time': 0.23,
      'Accuracy': 0.94,
      'Memory Usage': 0.45,
      'Test Coverage': 0.89
    }
  });

  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock suggestions based on current context
  useEffect(() => {
    const mockSuggestions: AISuggestion[] = [
      {
        id: '1',
        type: 'optimization',
        title: 'Optimize Email Validation Regex',
        description: 'Your current email validation regex can be optimized for better performance and accuracy. Consider using a more efficient pattern.',
        confidence: 0.92,
        impact: 'medium',
        timeEstimate: '10 minutes',
        priority: 1,
        codeExample: `// Current
const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

// Optimized
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;`,
        references: ['RFC 5322', 'OWASP Email Validation Guide']
      },
      {
        id: '2',
        type: 'bug_fix',
        title: 'Potential Race Condition in Password Hashing',
        description: 'I detected a potential race condition in your password hashing implementation that could cause authentication failures under high load.',
        confidence: 0.85,
        impact: 'high',
        timeEstimate: '15 minutes',
        priority: 2,
        codeExample: `// Add mutex lock for thread safety
const hashingMutex = new Mutex();

async function hashPassword(password: string) {
  return await hashingMutex.runExclusive(async () => {
    return bcrypt.hash(password, 12);
  });
}`
      },
      {
        id: '3',
        type: 'research',
        title: 'Latest Authentication Best Practices',
        description: 'New research from NIST suggests implementing adaptive authentication based on user behavior patterns. This could improve both security and UX.',
        confidence: 0.78,
        impact: 'high',
        timeEstimate: '2 hours',
        priority: 3,
        references: ['NIST SP 800-63B', 'Auth0 Research Paper 2024']
      },
      {
        id: '4',
        type: 'best_practice',
        title: 'Add Input Sanitization Layer',
        description: 'Consider adding a dedicated input sanitization layer before validation to prevent injection attacks and ensure data consistency.',
        confidence: 0.89,
        impact: 'medium',
        timeEstimate: '20 minutes',
        priority: 4,
        codeExample: `function sanitizeInput(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[<>\"'%;&()+]/g, '');
}`
      }
    ];

    setAssistantState(prev => ({ ...prev, suggestions: mockSuggestions }));
  }, []);

  const handleModeChange = (newMode: AIAssistantState['mode']) => {
    setAssistantState(prev => ({ 
      ...prev, 
      mode: newMode,
      // Update context based on mode
      activeContext: newMode === 'testing' 
        ? ['test_suite.ts', 'integration_tests', 'coverage_report']
        : newMode === 'research'
        ? ['research_papers', 'best_practices', 'benchmarks']
        : ['UserAuthenticationAgent.ts', 'validateInput()', 'unit-tests']
    }));
  };

  const handleVoiceToggle = () => {
    setAssistantState(prev => ({
      ...prev,
      isListening: !prev.isListening
    }));

    // Simulate voice recognition
    if (!assistantState.isListening) {
      setTimeout(() => {
        addConversationEntry('user', 'How can I improve the performance of my authentication agent?');
        setAssistantState(prev => ({ ...prev, isListening: false, isProcessing: true }));
        
        setTimeout(() => {
          addConversationEntry('assistant', 'I\'ve analyzed your authentication agent and found 3 key optimization opportunities. The main bottleneck is in your password hashing function. Consider implementing async hashing with a worker pool to improve response times by up to 40%.');
          setAssistantState(prev => ({ ...prev, isProcessing: false }));
        }, 2000);
      }, 3000);
    }
  };

  const addConversationEntry = (type: 'user' | 'assistant', message: string, suggestions?: AISuggestion[], codeBlock?: string) => {
    const entry: ConversationEntry = {
      id: Date.now().toString(),
      type,
      message,
      timestamp: new Date(),
      suggestions,
      codeBlock
    };

    setAssistantState(prev => ({
      ...prev,
      conversationHistory: [...prev.conversationHistory, entry]
    }));
  };

  const handleSuggestionApply = (suggestion: AISuggestion) => {
    addConversationEntry('assistant', `Applied suggestion: ${suggestion.title}. The changes have been integrated into your code. Would you like me to run tests to verify the improvements?`);
  };

  const getImpactColor = (impact: AISuggestion['impact']) => {
    switch (impact) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
    }
  };

  const getModeIcon = (mode: AIAssistantState['mode']) => {
    switch (mode) {
      case 'research': return Brain;
      case 'coding': return Code;
      case 'testing': return TestTube;
      case 'optimization': return Zap;
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [assistantState.conversationHistory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center relative">
              <Brain className="h-6 w-6 text-white" />
              {assistantState.isProcessing && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-pulse" />
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">AI Development Assistant</h1>
              <p className="text-slate-600">Contextual intelligence for your development workflow</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="px-3 py-1">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2" />
              {Math.round(assistantState.confidence * 100)}% Confidence
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSettings(!showSettings)}
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-2 mb-6">
          {(['research', 'coding', 'testing', 'optimization'] as const).map((mode) => {
            const Icon = getModeIcon(mode);
            return (
              <Button
                key={mode}
                variant={assistantState.mode === mode ? "default" : "outline"}
                onClick={() => handleModeChange(mode)}
                className="gap-2 capitalize"
              >
                <Icon className="h-4 w-4" />
                {mode}
              </Button>
            );
          })}
        </div>

        {/* Context Display */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="h-4 w-4 text-slate-600" />
              <span className="font-medium text-slate-800">Current Context</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {assistantState.activeContext.map((context, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {context}
                </Badge>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(contextualData.performanceMetrics).map(([metric, value]) => (
                <div key={metric} className="text-center">
                  <div className="text-lg font-semibold text-slate-800">
                    {typeof value === 'number' && value < 1 ? `${Math.round(value * 100)}%` : value}
                  </div>
                  <div className="text-xs text-slate-600">{metric}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Suggestions Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-800">AI Suggestions</h2>
            <Badge variant="outline">{assistantState.suggestions.length} suggestions</Badge>
          </div>
          
          {assistantState.suggestions.map((suggestion) => (
            <Card key={suggestion.id} className="hover:shadow-md transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      suggestion.type === 'bug_fix' ? 'bg-red-100 text-red-600' :
                      suggestion.type === 'optimization' ? 'bg-blue-100 text-blue-600' :
                      suggestion.type === 'research' ? 'bg-purple-100 text-purple-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {suggestion.type === 'bug_fix' ? <AlertTriangle className="h-4 w-4" /> :
                       suggestion.type === 'optimization' ? <Zap className="h-4 w-4" /> :
                       suggestion.type === 'research' ? <Brain className="h-4 w-4" /> :
                       <CheckCircle className="h-4 w-4" />}
                    </div>
                    <div>
                      <CardTitle className="text-base">{suggestion.title}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={`text-xs ${getImpactColor(suggestion.impact)}`}>
                          {suggestion.impact} impact
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {Math.round(suggestion.confidence * 100)}% confidence
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="h-3 w-3" />
                    {suggestion.timeEstimate}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-4">{suggestion.description}</p>
                
                {suggestion.codeExample && (
                  <div className="mb-4">
                    <div className="bg-slate-900 rounded-lg p-3">
                      <pre className="text-xs text-slate-300 overflow-x-auto">
                        <code>{suggestion.codeExample}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {suggestion.references && (
                  <div className="mb-4">
                    <span className="text-sm font-medium text-slate-700">References: </span>
                    {suggestion.references.map((ref, index) => (
                      <Badge key={index} variant="outline" className="mr-1 text-xs">
                        {ref}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <div className="text-sm text-slate-500">
                    Priority: #{suggestion.priority}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                    <Button size="sm" onClick={() => handleSuggestionApply(suggestion)}>
                      Apply Changes
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chat Interface */}
        <div>
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">AI Assistant Chat</CardTitle>
                <Button
                  variant={assistantState.isListening ? "default" : "outline"}
                  size="sm"
                  onClick={handleVoiceToggle}
                  className={`gap-2 ${assistantState.isListening ? 'bg-red-500 hover:bg-red-600' : ''}`}
                >
                  {assistantState.isListening ? <Mic className="h-3 w-3" /> : <MicOff className="h-3 w-3" />}
                  {assistantState.isListening ? 'Listening...' : 'Voice'}
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col overflow-hidden p-0">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {assistantState.conversationHistory.length === 0 && (
                  <div className="text-center py-8">
                    <MessageCircle className="h-8 w-8 text-slate-400 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">Start a conversation with your AI assistant</p>
                    <p className="text-slate-400 text-xs mt-1">Ask about optimizations, bug fixes, or best practices</p>
                  </div>
                )}
                
                {assistantState.conversationHistory.map((entry) => (
                  <div
                    key={entry.id}
                    className={`flex ${entry.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        entry.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      <p className="text-sm">{entry.message}</p>
                      {entry.codeBlock && (
                        <div className="mt-2 bg-slate-800 rounded p-2">
                          <pre className="text-xs text-slate-300">
                            <code>{entry.codeBlock}</code>
                          </pre>
                        </div>
                      )}
                      <div className="text-xs opacity-75 mt-1">
                        {entry.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
                
                {assistantState.isProcessing && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse animation-delay-100" />
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse animation-delay-200" />
                        <span className="text-sm text-slate-600 ml-2">AI is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask your AI assistant..."
                    value={assistantState.currentInput}
                    onChange={(e) => setAssistantState(prev => ({ ...prev, currentInput: e.target.value }))}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && assistantState.currentInput.trim()) {
                        addConversationEntry('user', assistantState.currentInput);
                        setAssistantState(prev => ({ ...prev, currentInput: '', isProcessing: true }));
                        setTimeout(() => {
                          addConversationEntry('assistant', 'I understand your question. Let me analyze your current code and provide specific recommendations based on your context.');
                          setAssistantState(prev => ({ ...prev, isProcessing: false }));
                        }, 1500);
                      }
                    }}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <Button size="sm">
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContextualAIAssistant;