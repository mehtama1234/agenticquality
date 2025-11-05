import React, { useState } from 'react';
import { MagicUploadExperience } from './components/showcase/MagicUploadExperience';
import { EnhancedWorkflowBuilder } from './components/showcase/EnhancedWorkflowBuilder';
import { SmartSampleSelectionDemo } from './components/showcase/SmartSampleSelectionDemo';
import { RealTimeAIAssistance } from './components/showcase/RealTimeAIAssistance';
import { DynamicAgentCreationEnhanced } from './components/showcase/DynamicAgentCreationEnhanced';
import { MultiModalCapabilities } from './components/showcase/MultiModalCapabilities';
import { AIAgentsArsenal } from './components/showcase/AIAgentsArsenal';
import { ShowcaseNavigation } from './components/showcase/ShowcaseNavigation';
import { MetaAgenticOrchestration } from './components/showcase/MetaAgenticOrchestration';
import { HumanAICollaboration } from './components/showcase/HumanAICollaboration';
import { AutonomousDevelopment } from './components/showcase/AutonomousDevelopment';
import { ResearchDrivenAgentCreation } from './components/showcase/ResearchDrivenAgentCreation';
import { EnhancedUploadAndExtractWithCode } from './components/showcase/EnhancedUploadAndExtractWithCode';
import { EnhancedAgentCreation } from './components/showcase/EnhancedAgentCreation';
import { EnhancedResultsDashboard } from './components/showcase/EnhancedResultsDashboard';
import ResearchIntelligenceDashboard from './components/showcase/ResearchIntelligenceDashboard';
import ContextualAIAssistant from './components/showcase/ContextualAIAssistant';
import ImmersiveAgentTheater from './components/showcase/ImmersiveAgentTheater';
import PlatformIntegrationBridge from './components/showcase/PlatformIntegrationBridge';
import ComprehensiveExtractionFlow from './components/showcase/ComprehensiveExtractionFlow';
import LiveExtractionIntegration from './components/showcase/LiveExtractionIntegration';
import { UXMoEDesignReview } from './components/showcase/UXMoEDesignReview';
import { LLMJudgeTestingMoE } from './components/showcase/LLMJudgeTestingMoE';
import { TestingUXMoECollaboration } from './components/showcase/TestingUXMoECollaboration';
import { ProjectManagementKanban } from './components/showcase/ProjectManagementKanban';

export type ShowcaseExperience = 
  // 4-Act Journey (Streamlined)
  | 'upload-extract'       // Act 1: Upload & Extract
  | 'agent-creation'       // Act 2: Create AI Agents
  | 'workflow-builder'     // Act 3: Build Workflow
  | 'results'             // Act 4: Results & ROI
  // Legacy/Deep-Dive Features
  | 'smart-selection'
  | 'ai-assistance'
  | 'multi-modal'
  | 'agents-arsenal'
  | 'meta-orchestration'
  | 'human-ai-collaboration'
  | 'autonomous-development'
  | 'research-driven-creation'
  // New Innovative UX Approaches
  | 'research-intelligence'
  | 'contextual-ai-assistant'
  | 'immersive-theater'
  | 'platform-integration'
  // Real Integration Experiences
  | 'comprehensive-extraction'
  | 'live-integration'
  // UX Design Review
  | 'ux-design-review'
  // LLM Judge Testing
  | 'llm-judge-testing'
  // Testing-UX MoE Collaboration
  | 'testing-ux-collaboration'
  // Project Management
  | 'project-management';

export type JourneyMode = 'journey' | 'features';
export type PlatformMode = 'current' | 'advanced' | 'innovative' | 'integration';

interface ShowcaseState {
  currentExperience: ShowcaseExperience;
  isFullscreen: boolean;
  platformMode: PlatformMode;
  journeyMode: JourneyMode;
  journeyStep: number;
}

export default function ShowcaseApp() {
  const [showcaseState, setShowcaseState] = useState<ShowcaseState>({
    currentExperience: 'upload-extract',
    isFullscreen: false,
    platformMode: 'current',
    journeyMode: 'journey',
    journeyStep: 0
  });

  const handleExperienceChange = (experience: ShowcaseExperience) => {
    setShowcaseState(prev => ({ ...prev, currentExperience: experience }));
  };

  const handleModeChange = (mode: PlatformMode) => {
    setShowcaseState(prev => ({ 
      ...prev, 
      platformMode: mode,
      // Reset to first experience when switching modes
      currentExperience: mode === 'current' ? 'upload-extract' : 
                        mode === 'advanced' ? 'meta-orchestration' :
                        mode === 'innovative' ? 'research-intelligence' : 'comprehensive-extraction'
    }));
  };

  const toggleFullscreen = () => {
    setShowcaseState(prev => ({ ...prev, isFullscreen: !prev.isFullscreen }));
  };

  // Journey steps for linear progression (streamlined to 4 acts)
  const journeySteps: ShowcaseExperience[] = [
    'upload-extract',
    'agent-creation',
    'workflow-builder',
    'results'
  ];

  const handleNextStep = () => {
    const currentIndex = journeySteps.indexOf(showcaseState.currentExperience);
    if (currentIndex < journeySteps.length - 1) {
      const nextExperience = journeySteps[currentIndex + 1];
      setShowcaseState(prev => ({
        ...prev,
        currentExperience: nextExperience,
        journeyStep: currentIndex + 1
      }));
    }
  };

  const handlePreviousStep = () => {
    const currentIndex = journeySteps.indexOf(showcaseState.currentExperience);
    if (currentIndex > 0) {
      const prevExperience = journeySteps[currentIndex - 1];
      setShowcaseState(prev => ({
        ...prev,
        currentExperience: prevExperience,
        journeyStep: currentIndex - 1
      }));
    }
  };

  const renderCurrentExperience = () => {
    switch (showcaseState.currentExperience) {
      // 4-Act Journey Components (Streamlined)
      case 'upload-extract':
        return <EnhancedUploadAndExtractWithCode onComplete={handleNextStep} />;
      case 'agent-creation':
        return <EnhancedAgentCreation onComplete={handleNextStep} />;
      case 'workflow-builder':
        return <EnhancedWorkflowBuilder onComplete={handleNextStep} />;
      case 'results':
        return <EnhancedResultsDashboard />;
      
      // Feature Components
      case 'smart-selection':
        return <SmartSampleSelectionDemo />;
      case 'ai-assistance':
        return <RealTimeAIAssistance />;
      case 'multi-modal':
        return <MultiModalCapabilities />;
      case 'agents-arsenal':
        return <AIAgentsArsenal />;
      case 'meta-orchestration':
        return <MetaAgenticOrchestration />;
      case 'human-ai-collaboration':
        return <HumanAICollaboration />;
      case 'autonomous-development':
        return <AutonomousDevelopment />;
      case 'research-driven-creation':
        return <ResearchDrivenAgentCreation />;
      
      // New Innovative UX Components
      case 'research-intelligence':
        return <ResearchIntelligenceDashboard />;
      case 'contextual-ai-assistant':
        return <ContextualAIAssistant />;
      case 'immersive-theater':
        return <ImmersiveAgentTheater />;
      case 'platform-integration':
        return <PlatformIntegrationBridge />;
      
      // Real Integration Components
      case 'comprehensive-extraction':
        return <ComprehensiveExtractionFlow />;
      case 'live-integration':
        return <LiveExtractionIntegration />;
      
      // UX Design Review
      case 'ux-design-review':
        return <UXMoEDesignReview />;
      
      // LLM Judge Testing
      case 'llm-judge-testing':
        return <LLMJudgeTestingMoE />;
      
      // Testing-UX MoE Collaboration
      case 'testing-ux-collaboration':
        return <TestingUXMoECollaboration />;
      
      // Project Management
      case 'project-management':
        return <ProjectManagementKanban />;
        
      default:
        return <EnhancedUploadAndExtractWithCode onComplete={handleNextStep} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Showcase Navigation */}
      <ShowcaseNavigation
        currentExperience={showcaseState.currentExperience}
        onExperienceChange={handleExperienceChange}
        isFullscreen={showcaseState.isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        platformMode={showcaseState.platformMode}
        onModeChange={handleModeChange}
      />

      {/* Main Experience Area */}
      <main className={`transition-all duration-300 ${
        showcaseState.isFullscreen ? 'pt-0' : 'pt-20'
      }`}>
        {renderCurrentExperience()}
        
        {/* Journey Navigation Controls */}
        {showcaseState.platformMode === 'current' && showcaseState.journeyMode === 'journey' && (
          <div className="fixed bottom-8 right-8 flex items-center space-x-4 z-30">
            {showcaseState.journeyStep > 0 && (
              <button
                onClick={handlePreviousStep}
                className="px-6 py-3 bg-white border border-gray-300 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Previous</span>
              </button>
            )}
            {showcaseState.journeyStep < journeySteps.length - 1 && (
              <button
                onClick={handleNextStep}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
              >
                <span>Next</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        )}
        
        {/* Journey Progress Indicator */}
        {showcaseState.platformMode === 'current' && showcaseState.journeyMode === 'journey' && (
          <div className="fixed bottom-8 left-8 z-30">
            <div className="bg-white rounded-lg shadow-lg p-4">
              <div className="text-sm text-gray-600 mb-2">Journey Progress</div>
              <div className="flex items-center space-x-2">
                {journeySteps.map((step, index) => (
                  <div
                    key={step}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index <= showcaseState.journeyStep
                        ? 'bg-blue-600 w-8'
                        : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2 text-xs text-gray-500">
                Act {showcaseState.journeyStep + 1} of {journeySteps.length}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-green-100/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-100/20 via-transparent to-orange-100/20"></div>
      </div>
    </div>
  );
}