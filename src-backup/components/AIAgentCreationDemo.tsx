import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  ArrowLeft, 
  Eye, 
  BarChart3, 
  Settings, 
  Code, 
  Play,
  Sparkles,
  Users,
  TestTube,
  Zap,
  Target,
  GitBranch,
  CheckCircle
} from 'lucide-react';
import { SimpleAIAgentCreation } from './SimpleAIAgentCreation';
import { TechnicalAIAgentCreation } from './TechnicalAIAgentCreation';
import { CollaborativeAIBuilder } from './CollaborativeAIBuilder';
import { ContextAwareAIBuilder } from './ContextAwareAIBuilder';
import { JobScreen, JobStage, AIAgentConfig } from '../types';
import { AIHelperSpecification } from '../types/aiHelperSpecs';

type TechnicalTabType = 'config' | 'training' | 'code' | 'deploy';
type CreationMode = 'context-aware' | 'collaborative' | 'simple' | 'technical';

interface AIAgentCreationDemoProps {
  agentCreationMode: 'simple' | 'technical';
  setAgentCreationMode: (mode: 'simple' | 'technical') => void;
  agentConfig: AIAgentConfig;
  setAgentConfig: (config: AIAgentConfig) => void;
  technicalActiveTab: TechnicalTabType;
  onTechnicalTabChange: (tab: TechnicalTabType) => void;
  onScreenChange: (screen: JobScreen) => void;
  onStageChange: (stage: JobStage) => void;
}

export const AIAgentCreationDemo: React.FC<AIAgentCreationDemoProps> = ({
  agentCreationMode,
  setAgentCreationMode,
  agentConfig,
  setAgentConfig,
  technicalActiveTab,
  onTechnicalTabChange,
  onScreenChange,
  onStageChange
}) => {
  const [currentMode, setCurrentMode] = useState<CreationMode>('context-aware');
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [hasWorkflowContext, setHasWorkflowContext] = useState(false);
  const [contextInfo, setContextInfo] = useState<any>(null);

  // Auto-detect context and determine initial mode
  useEffect(() => {
    const upgradeContext = sessionStorage.getItem('upgradeContext');
    const modifyContext = sessionStorage.getItem('modifyContext');
    
    if (upgradeContext || modifyContext) {
      setHasWorkflowContext(true);
      try {
        const context = JSON.parse(upgradeContext || modifyContext || '{}');
        setContextInfo(context);
        setCurrentMode('context-aware');
      } catch (e) {
        console.error('Error parsing context:', e);
        setCurrentMode('collaborative');
      }
    } else {
      setHasWorkflowContext(false);
      setCurrentMode('collaborative');
    }
  }, []);

  const creationModes = [
    {
      id: 'context-aware',
      name: 'Smart AI Builder',
      description: 'Pre-filled specifications based on your workflow context - just verify and deploy',
      icon: CheckCircle,
      color: 'bg-gradient-to-br from-green-500 to-blue-600',
      features: ['Auto-generated from context', 'Single-screen verification', 'Quick deployment', 'Smart defaults'],
      recommended: hasWorkflowContext,
      requiresContext: true
    },
    {
      id: 'collaborative',
      name: 'Collaborative Builder',
      description: 'Natural language AI creation with expert collaboration when needed',
      icon: Users,
      color: 'bg-gradient-to-br from-purple-500 to-blue-600',
      features: ['Natural language design', 'Expert collaboration', 'Automatic testing', 'Guided deployment'],
      recommended: !hasWorkflowContext
    },
    {
      id: 'simple',
      name: 'Quick Builder',
      description: 'Simple sliders and checkboxes for common AI helpers',
      icon: Zap,
      color: 'bg-green-500',
      features: ['Pre-built templates', 'Slider controls', 'Quick deployment', 'Best for common tasks']
    },
    {
      id: 'technical',
      name: 'Advanced Configuration',
      description: 'Full technical control for AI engineers and developers',
      icon: Code,
      color: 'bg-blue-500',
      features: ['Code editor', 'Training datasets', 'Model parameters', 'Custom algorithms']
    }
  ];

  const handleSpecificationReady = (spec: AIHelperSpecification | any) => {
    // Convert specification to agent config for backward compatibility
    const updatedConfig: AIAgentConfig = {
      ...agentConfig,
      role: spec.name || 'AI Helper',
      customInstructions: spec.description || spec.originalIntent?.description || '',
      taskSpecialization: spec.capabilities || spec.businessSpec?.capabilities?.map((c: any) => c.name) || [],
      confidenceThreshold: spec.confidenceThreshold || spec.businessSpec?.qualityRequirements?.find((q: any) => q.metric === 'accuracy')?.target * 100 || 85,
      // Map other relevant fields
    };
    
    setAgentConfig(updatedConfig);
    
    // Navigate back to workflow canvas
    onScreenChange('demo-workflow-canvas');
    
    // Show success notification (could be implemented as a toast)
    console.log('AI Helper created and ready for deployment!');
  };

  const handleExpertRequested = () => {
    // Could trigger analytics or notifications
    console.log('Expert help requested for AI creation');
  };

  const renderModeSelector = () => (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onScreenChange('demo-workflow-canvas')}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Workflow
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-medium">AI Helper Creation</h1>
                <p className="text-gray-600">Choose how you want to build your AI helper</p>
              </div>
            </div>
          </div>
          
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
            <Target className="h-3 w-3 mr-1" />
            {hasWorkflowContext ? 'Context-Aware' : 'General Purpose'}
          </div>
        </div>
      </div>

      {/* Mode Selection */}
      <div className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-medium mb-4">How do you want to create your AI helper?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {hasWorkflowContext 
                ? 'We detected context from your workflow. The Smart AI Builder will pre-fill everything for quick verification.'
                : 'Choose the approach that matches your expertise and needs.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {creationModes
              .filter(mode => !mode.requiresContext || hasWorkflowContext)
              .map((mode) => {
                const ModeIcon = mode.icon;
                
                return (
                  <button
                    key={mode.id}
                    onClick={() => setCurrentMode(mode.id as CreationMode)}
                    className="relative p-8 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all text-left group"
                  >
                    {mode.recommended && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-1 rounded-full text-xs font-medium">
                          Recommended
                        </span>
                      </div>
                    )}
                    
                    <div className={`w-16 h-16 ${mode.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <ModeIcon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-medium mb-3">{mode.name}</h3>
                    <p className="text-gray-600 mb-6">{mode.description}</p>
                    
                    <div className="space-y-2">
                      {mode.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-gray-500">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-8 text-center">
                      <span className="inline-flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700">
                        Choose {mode.name}
                        <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>

          {/* Context Info for Smart Builder */}
          {hasWorkflowContext && contextInfo && (
            <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <GitBranch className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-blue-900 mb-2">Workflow Context Detected</h3>
                  <p className="text-blue-800 mb-4">
                    {contextInfo.nodeName 
                      ? `We'll create an AI helper to improve "${contextInfo.nodeName}" in your workflow.`
                      : 'We have context from your workflow to create the perfect AI helper.'
                    }
                  </p>
                  {contextInfo.upgradeReason && (
                    <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-md">
                      <div className="text-sm font-medium text-blue-900 mb-1">Issue to Address:</div>
                      <div className="text-sm text-blue-800">{contextInfo.upgradeReason}</div>
                    </div>
                  )}
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => setCurrentMode('context-aware')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center space-x-2"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Use Smart Builder</span>
                    </button>
                    <button 
                      onClick={() => setCurrentMode('collaborative')}
                      className="border border-blue-300 bg-white text-blue-700 px-4 py-2 rounded-md font-medium text-sm hover:bg-blue-50"
                    >
                      Start Fresh Instead
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Help Section */}
          <div className="mt-12 bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-green-900 mb-2">Not sure which to choose?</h3>
                <p className="text-green-800 mb-4">
                  {hasWorkflowContext 
                    ? 'The Smart AI Builder uses your workflow context to pre-fill everything. Just verify the details and deploy!'
                    : 'The Collaborative Builder is perfect for most users. It starts simple but can escalate to experts when needed.'
                  }
                </p>
                <button 
                  onClick={() => setCurrentMode(hasWorkflowContext ? 'context-aware' : 'collaborative')}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium text-sm"
                >
                  {hasWorkflowContext ? 'Use Smart Builder' : 'Start with Collaborative Builder'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Auto-direct to context-aware if we have workflow context and haven't shown selector
  if (hasWorkflowContext && !showModeSelector && currentMode === 'context-aware') {
    return (
      <ContextAwareAIBuilder
        onScreenChange={onScreenChange}
        onStageChange={onStageChange}
        onAICreated={handleSpecificationReady}
      />
    );
  }

  // Show mode selector initially unless we're auto-directing to context-aware
  if (!currentMode || showModeSelector) {
    return renderModeSelector();
  }

  // Render the selected creation mode
  if (currentMode === 'context-aware') {
    return (
      <ContextAwareAIBuilder
        onScreenChange={onScreenChange}
        onStageChange={onStageChange}
        onAICreated={handleSpecificationReady}
      />
    );
  }

  if (currentMode === 'collaborative') {
    return (
      <div className="h-screen bg-gray-50">
        {/* Enhanced Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => onScreenChange('demo-workflow-canvas')}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Workflow
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="font-medium">Collaborative AI Builder</h1>
                  <p className="text-gray-600">Natural language AI creation with expert collaboration</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowModeSelector(true)}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
              >
                <Settings className="h-4 w-4 mr-2" />
                Switch Mode
              </button>
              
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                <Sparkles className="h-3 w-3 mr-1" />
                Collaborative
              </div>
            </div>
          </div>
        </div>

        {/* Collaborative Builder Content */}
        <CollaborativeAIBuilder
          initialDescription=""
          workflowContext={contextInfo}
          onSpecificationReady={handleSpecificationReady}
          onExpertRequested={handleExpertRequested}
        />
      </div>
    );
  }

  // Fallback to existing modes with enhanced header
  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Enhanced Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onScreenChange('demo-workflow-canvas')}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Workflow
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-medium">
                  {currentMode === 'simple' ? 'Quick AI Builder' : 'Advanced Configuration'}
                </h1>
                <p className="text-gray-600">
                  {currentMode === 'simple' 
                    ? 'Simple controls for common AI helpers' 
                    : 'Full technical control for developers'
                  }
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowModeSelector(true)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
            >
              <Settings className="h-4 w-4 mr-2" />
              Switch Mode
            </button>
            
            {currentMode === 'simple' ? (
              <button
                onClick={() => setCurrentMode('technical')}
                className="inline-flex items-center px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
              >
                <Code className="h-4 w-4 mr-2" />
                Advanced Mode
              </button>
            ) : (
              <button
                onClick={() => setCurrentMode('simple')}
                className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
              >
                <Zap className="h-4 w-4 mr-2" />
                Simple Mode
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {currentMode === 'simple' ? (
          <SimpleAIAgentCreation 
            agentConfig={agentConfig}
            setAgentConfig={setAgentConfig}
            onScreenChange={onScreenChange}
            onStageChange={onStageChange}
          />
        ) : (
          <TechnicalAIAgentCreation 
            agentConfig={agentConfig}
            setAgentConfig={setAgentConfig}
            activeTab={technicalActiveTab}
            onTabChange={onTechnicalTabChange}
            onScreenChange={onScreenChange}
            onStageChange={onStageChange}
          />
        )}
      </div>
    </div>
  );
};