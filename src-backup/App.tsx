import React from 'react';

// Import all custom hooks
import { useAppState } from './hooks/useAppState';
import { useAppHandlers } from './hooks/useAppHandlers';
import { useAppData } from './hooks/useAppData';
import { useAppEffects } from './hooks/useAppEffects';

// Import main layout components
import { AppHeader } from './components/AppHeader';
import { AppLayout } from './components/AppLayout';
import { BackendStatus } from './components/BackendStatus';

export default function App() {
  // Core state management
  const state = useAppState();
  
  // Derived data and computed values
  const data = useAppData({
    currentStage: state.currentStage,
    selectedProject: state.selectedProject
  });
  
  // Event handlers and actions
  const handlers = useAppHandlers({
    setCurrentPersona: state.setCurrentPersona,
    setShowPersonaSelector: state.setShowPersonaSelector,
    setCurrentStage: state.setCurrentStage,
    setCurrentScreen: state.setCurrentScreen,
    setSelectedProject: state.setSelectedProject,
    setSelectedNode: state.setSelectedNode,
    setShowAIInspector: state.setShowAIInspector,
    setTechnicalActiveTab: state.setTechnicalActiveTab
  });
  
  // Side effects and lifecycle management
  useAppEffects({
    setPulseActive: state.setPulseActive
  });

  // Prepare comprehensive router props
  const routerProps = {
    currentScreen: state.currentScreen,
    selectedProject: state.selectedProject,
    workflowNodes: data.workflowNodes,
    selectedNode: state.selectedNode,
    setSelectedNode: state.setSelectedNode,
    showAIInspector: state.showAIInspector,
    setShowAIInspector: state.setShowAIInspector,
    agentCreationMode: state.agentCreationMode,
    setAgentCreationMode: state.setAgentCreationMode,
    agentConfig: state.agentConfig,
    setAgentConfig: state.setAgentConfig,
    technicalActiveTab: state.technicalActiveTab,
    onTechnicalTabChange: handlers.handleTechnicalTabChange,
    handleViewWorkflow: handlers.handleViewWorkflow,
    handleStageChange: handlers.handleStageChange,
    handleScreenChange: handlers.handleScreenChange,
    handleInspectAI: handlers.handleInspectAI,
    handleModifyAI: () => handlers.handleModifyAI(state.selectedNode),
    setSelectedProject: state.setSelectedProject,
    setCurrentStage: state.setCurrentStage,
    setCurrentScreen: state.setCurrentScreen
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Backend Connection Status */}
      <BackendStatus />

      {/* Main Application Header */}
      <AppHeader
        currentPersona={state.currentPersona}
        currentStage={state.currentStage}
        showPersonaSelector={state.showPersonaSelector}
        setShowPersonaSelector={state.setShowPersonaSelector}
        handlePersonaChange={handlers.handlePersonaChange}
      />

      {/* Main Application Layout */}
      <AppLayout
        currentPersona={state.currentPersona}
        currentStage={state.currentStage}
        isDemoMode={data.isDemoMode}
        jobStages={data.jobStages}
        handleStageChange={handlers.handleStageChange}
        routerProps={routerProps}
      />
    </div>
  );
}