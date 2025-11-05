import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Upload, 
  Brain, 
  Code, 
  Rocket, 
  CheckCircle, 
  Zap, 
  Network, 
  Eye, 
  Users, 
  Settings,
  Play,
  BarChart3,
  Target
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

interface TransitionData {
  extractedRequirements: {
    categories: Record<string, number>;
    totalElements: number;
    confidence: number;
    agentSuggestions: number;
  };
  suggestedAgents: AgentSuggestion[];
  domainContext: {
    domain: string;
    complexity: 'low' | 'medium' | 'high';
    estimatedDevelopmentTime: string;
    recommendedApproach: string;
  };
  userPreferences: {
    experienceLevel: 'beginner' | 'intermediate' | 'advanced';
    preferredWorkflow: 'guided' | 'flexible' | 'advanced';
    collaborationMode: 'solo' | 'team';
  };
}

interface AgentSuggestion {
  id: string;
  name: string;
  type: string;
  priority: 'high' | 'medium' | 'low';
  description: string;
  estimatedComplexity: number;
  requiredCapabilities: string[];
  businessValue: number;
}

interface PlatformCapability {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  status: 'available' | 'preview' | 'coming_soon';
  platformType: 'A' | 'B';
}

const PlatformIntegrationBridge: React.FC = () => {
  const [transitionData, setTransitionData] = useState<TransitionData>({
    extractedRequirements: {
      categories: {
        'Quality Requirements': 15,
        'Workflow Steps': 8,
        'Classification Taxonomy': 12,
        'Annotation Specifications': 9,
        'AI Agent Requirements': 7,
        'Success Metrics': 5
      },
      totalElements: 56,
      confidence: 0.91,
      agentSuggestions: 4
    },
    suggestedAgents: [
      {
        id: 'doc-classifier',
        name: 'Document Classification Agent',
        type: 'Classification',
        priority: 'high',
        description: 'Intelligent document categorization with 94% accuracy',
        estimatedComplexity: 75,
        requiredCapabilities: ['Text Analysis', 'Machine Learning', 'Pattern Recognition'],
        businessValue: 88
      },
      {
        id: 'quality-validator',
        name: 'Quality Validation Agent',
        type: 'Quality Assurance',
        priority: 'high',
        description: 'Automated quality checking with human-AI collaboration',
        estimatedComplexity: 65,
        requiredCapabilities: ['Quality Assessment', 'Rule Engine', 'Feedback Loop'],
        businessValue: 92
      },
      {
        id: 'workflow-optimizer',
        name: 'Workflow Optimization Agent',
        type: 'Process Optimization',
        priority: 'medium',
        description: 'Continuous workflow improvement through AI analysis',
        estimatedComplexity: 80,
        requiredCapabilities: ['Process Analysis', 'Performance Monitoring', 'Optimization'],
        businessValue: 76
      },
      {
        id: 'feedback-analyzer',
        name: 'Feedback Analysis Agent',
        type: 'Analytics',
        priority: 'medium',
        description: 'User feedback processing and insight generation',
        estimatedComplexity: 55,
        requiredCapabilities: ['Sentiment Analysis', 'Data Mining', 'Reporting'],
        businessValue: 69
      }
    ],
    domainContext: {
      domain: 'Document Processing & Quality Assurance',
      complexity: 'medium',
      estimatedDevelopmentTime: '3-4 weeks',
      recommendedApproach: 'Research-driven development with iterative testing'
    },
    userPreferences: {
      experienceLevel: 'intermediate',
      preferredWorkflow: 'guided',
      collaborationMode: 'team'
    }
  });

  const [currentStep, setCurrentStep] = useState<'overview' | 'preview' | 'transition' | 'launched'>('overview');
  const [transitionProgress, setTransitionProgress] = useState(0);

  const platformCapabilities: PlatformCapability[] = [
    {
      id: 'guideline-extraction',
      name: 'Guideline Intelligence',
      description: 'AI-powered extraction of requirements from documents',
      icon: <Upload className="h-5 w-5" />,
      status: 'available',
      platformType: 'A'
    },
    {
      id: 'knowledge-graph',
      name: 'Knowledge Graph',
      description: 'Visual exploration of extracted knowledge',
      icon: <Network className="h-5 w-5" />,
      status: 'available',
      platformType: 'A'
    },
    {
      id: 'research-intelligence',
      name: 'Research Intelligence',
      description: 'Real-time analysis of academic papers and repositories',
      icon: <Brain className="h-5 w-5" />,
      status: 'available',
      platformType: 'B'
    },
    {
      id: 'agent-development',
      name: 'Agent Development Studio',
      description: 'Complete SDLC for AI agent creation',
      icon: <Code className="h-5 w-5" />,
      status: 'available',
      platformType: 'B'
    },
    {
      id: 'collaborative-development',
      name: 'Team Collaboration',
      description: 'Real-time collaborative development environment',
      icon: <Users className="h-5 w-5" />,
      status: 'available',
      platformType: 'B'
    },
    {
      id: 'deployment-orchestration',
      name: 'Deployment Orchestration',
      description: 'Automated deployment and monitoring',
      icon: <Rocket className="h-5 w-5" />,
      status: 'available',
      platformType: 'B'
    },
    {
      id: 'performance-analytics',
      name: 'Performance Analytics',
      description: 'Real-time monitoring and optimization',
      icon: <BarChart3 className="h-5 w-5" />,
      status: 'available',
      platformType: 'B'
    },
    {
      id: 'ai-assistant',
      name: 'Contextual AI Assistant',
      description: 'Intelligent development assistance',
      icon: <Zap className="h-5 w-5" />,
      status: 'preview',
      platformType: 'B'
    }
  ];

  const handleTransition = () => {
    setCurrentStep('transition');
    
    // Simulate transition process
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setCurrentStep('launched'), 1000);
      }
      setTransitionProgress(progress);
    }, 500);
  };

  const getStatusColor = (status: PlatformCapability['status']) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'preview': return 'bg-yellow-500';
      case 'coming_soon': return 'bg-gray-500';
    }
  };

  const getStatusText = (status: PlatformCapability['status']) => {
    switch (status) {
      case 'available': return 'Available';
      case 'preview': return 'Preview';
      case 'coming_soon': return 'Coming Soon';
    }
  };

  const getPriorityColor = (priority: AgentSuggestion['priority']) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 bg-red-500/10 text-red-300';
      case 'medium': return 'border-yellow-500/50 bg-yellow-500/10 text-yellow-300';
      case 'low': return 'border-green-500/50 bg-green-500/10 text-green-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <Network className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Platform Integration Hub</h1>
            <p className="text-slate-600">Seamless transition from guideline extraction to agent development</p>
          </div>
        </div>

        {/* Journey Progress */}
        <div className="flex items-center justify-between bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-8">
            {[
              { key: 'overview', label: 'Overview', icon: Eye, active: currentStep === 'overview' },
              { key: 'preview', label: 'Preview', icon: Play, active: currentStep === 'preview' },
              { key: 'transition', label: 'Transition', icon: ArrowRight, active: currentStep === 'transition' },
              { key: 'launched', label: 'Launched', icon: Rocket, active: currentStep === 'launched' }
            ].map((step, index) => (
              <div key={step.key} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  step.active ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  <step.icon className="h-4 w-4" />
                </div>
                <span className={`font-medium ${step.active ? 'text-blue-600' : 'text-slate-600'}`}>
                  {step.label}
                </span>
                {index < 3 && <ArrowRight className="h-4 w-4 text-slate-400 ml-4" />}
              </div>
            ))}
          </div>
          <Badge className="bg-blue-100 text-blue-800">
            Step {['overview', 'preview', 'transition', 'launched'].indexOf(currentStep) + 1} of 4
          </Badge>
        </div>
      </div>

      {currentStep === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Extracted Data Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-blue-600" />
                  Extracted Intelligence Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{transitionData.extractedRequirements.totalElements}</div>
                    <div className="text-sm text-slate-600">Total Elements</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{Math.round(transitionData.extractedRequirements.confidence * 100)}%</div>
                    <div className="text-sm text-slate-600">Confidence</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-800">Extracted Categories</h4>
                  {Object.entries(transitionData.extractedRequirements.categories).map(([category, count]) => (
                    <div key={category} className="flex items-center justify-between">
                      <span className="text-sm text-slate-700">{category}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(count / Math.max(...Object.values(transitionData.extractedRequirements.categories))) * 100}%` }}
                          />
                        </div>
                        <Badge variant="secondary" className="text-xs">{count}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Domain Context
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-slate-700">Domain:</span>
                    <div className="text-slate-900">{transitionData.domainContext.domain}</div>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-slate-700">Complexity:</span>
                    <Badge className={`ml-2 ${
                      transitionData.domainContext.complexity === 'high' ? 'bg-red-100 text-red-800' :
                      transitionData.domainContext.complexity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {transitionData.domainContext.complexity}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-slate-700">Est. Development Time:</span>
                    <div className="text-slate-900">{transitionData.domainContext.estimatedDevelopmentTime}</div>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-slate-700">Recommended Approach:</span>
                    <div className="text-slate-900">{transitionData.domainContext.recommendedApproach}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Suggested Agents */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-green-600" />
                  Suggested AI Agents
                  <Badge>{transitionData.suggestedAgents.length} agents</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transitionData.suggestedAgents.map((agent) => (
                    <div key={agent.id} className={`p-4 rounded-lg border ${getPriorityColor(agent.priority)}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-slate-900">{agent.name}</h4>
                          <Badge variant="outline" className="text-xs">{agent.type}</Badge>
                        </div>
                        <Badge className={`text-xs ${getPriorityColor(agent.priority)}`}>
                          {agent.priority} priority
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{agent.description}</p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-sm">
                          <span className="text-slate-700">Complexity:</span>
                          <div className="w-20 bg-slate-200 rounded-full h-2 mt-1">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${agent.estimatedComplexity}%` }}
                            />
                          </div>
                        </div>
                        <div className="text-sm">
                          <span className="text-slate-700">Business Value:</span>
                          <div className="text-lg font-semibold text-green-600">{agent.businessValue}/100</div>
                        </div>
                      </div>

                      <div>
                        <span className="text-sm font-medium text-slate-700">Capabilities:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {agent.requiredCapabilities.map((capability, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {capability}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {currentStep === 'preview' && (
        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Platform Capabilities Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {platformCapabilities.map((capability) => (
                  <div key={capability.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        capability.platformType === 'A' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                      }`}>
                        {capability.icon}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(capability.status)}`} />
                        <Badge variant="outline" className="text-xs">
                          Platform {capability.platformType}
                        </Badge>
                      </div>
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-1">{capability.name}</h4>
                    <p className="text-sm text-slate-600 mb-2">{capability.description}</p>
                    <Badge className="text-xs" variant={capability.status === 'available' ? 'default' : 'secondary'}>
                      {getStatusText(capability.status)}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button size="lg" onClick={() => setCurrentStep('preview')} className="mr-4">
              <Eye className="h-4 w-4 mr-2" />
              Explore Platform B Features
            </Button>
            <Button size="lg" onClick={handleTransition} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <ArrowRight className="h-4 w-4 mr-2" />
              Start Agent Development
            </Button>
          </div>
        </div>
      )}

      {currentStep === 'transition' && (
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Transitioning to Agent Development Studio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <ArrowRight className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Setting Up Your Development Environment</h3>
                <p className="text-slate-600">Transferring your requirements and initializing AI agents...</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">Transferring extracted requirements</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">Setting up research intelligence</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">Initializing agent development environment</span>
                  {transitionProgress > 60 ? <CheckCircle className="h-4 w-4 text-green-600" /> : <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">Configuring collaborative workspace</span>
                  {transitionProgress > 80 ? <CheckCircle className="h-4 w-4 text-green-600" /> : <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Transition Progress</span>
                  <span className="text-sm text-slate-600">{Math.round(transitionProgress)}%</span>
                </div>
                <Progress value={transitionProgress} />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {currentStep === 'launched' && (
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center mx-auto mb-6">
              <Rocket className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Welcome to Agent Development Studio!</h2>
            <p className="text-lg text-slate-600 mb-8">Your development environment is ready. Start building intelligent agents with research-driven insights.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">Research Intelligence</h3>
                <p className="text-sm text-slate-600">Access to 24,847+ research papers and insights</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">Team Collaboration</h3>
                <p className="text-sm text-slate-600">Real-time collaborative development environment</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Target className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">Smart Development</h3>
                <p className="text-sm text-slate-600">AI-assisted coding with contextual suggestions</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              <Code className="h-4 w-4 mr-2" />
              Start Agent Development
            </Button>
            <Button size="lg" variant="outline">
              <Play className="h-4 w-4 mr-2" />
              Take the Tour
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformIntegrationBridge;