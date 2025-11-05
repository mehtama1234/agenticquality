import React from 'react';
import { JobScreen, WorkflowNode, AIAgentConfig } from '../types';
import { DiscoverValueScreen } from './DiscoverValueScreen';
import { BuildWorkflowScreen } from './BuildWorkflowScreen';
import { RunOperationsScreen } from './RunOperationsScreen';
import { ImproveAnalyticsScreen } from './ImproveAnalyticsScreen';
import { WorkflowIntelligenceDemo } from './WorkflowIntelligenceDemo';
import { WorkflowCanvasDemo } from './WorkflowCanvasDemo';
import { AIAgentCreationDemo } from './AIAgentCreationDemo';

interface AppRouterProps {
  currentScreen: JobScreen;
  selectedProject: string | null;
  workflowNodes: WorkflowNode[];
  selectedNode: WorkflowNode | null;
  setSelectedNode: (node: WorkflowNode | null) => void;
  showAIInspector: boolean;
  setShowAIInspector: (show: boolean) => void;
  agentCreationMode: 'simple' | 'technical';
  setAgentCreationMode: (mode: 'simple' | 'technical') => void;
  agentConfig: AIAgentConfig;
  setAgentConfig: (config: AIAgentConfig) => void;
  technicalActiveTab: 'config' | 'training' | 'code' | 'deploy';
  onTechnicalTabChange: (tab: 'config' | 'training' | 'code' | 'deploy') => void;
  handleViewWorkflow: (projectId: string) => void;
  handleStageChange: (stage: any) => void;
  handleScreenChange: (screen: JobScreen) => void;
  handleInspectAI: (node: WorkflowNode) => void;
  handleModifyAI: () => void;
  setSelectedProject: (project: string | null) => void;
  setCurrentStage: (stage: any) => void;
  setCurrentScreen: (screen: JobScreen) => void;
}

export function AppRouter({
  currentScreen,
  selectedProject,
  workflowNodes,
  selectedNode,
  setSelectedNode,
  showAIInspector,
  setShowAIInspector,
  agentCreationMode,
  setAgentCreationMode,
  agentConfig,
  setAgentConfig,
  technicalActiveTab,
  onTechnicalTabChange,
  handleViewWorkflow,
  handleStageChange,
  handleScreenChange,
  handleInspectAI,
  handleModifyAI,
  setSelectedProject,
  setCurrentStage,
  setCurrentScreen
}: AppRouterProps) {
  switch (currentScreen) {
    case 'discover-value':
      return <DiscoverValueScreen onStageChange={handleStageChange} />;
    
    case 'build-workflow':
      return <BuildWorkflowScreen onStageChange={handleStageChange} />;
    
    case 'run-operations':
      return (
        <RunOperationsScreen 
          handleViewWorkflow={handleViewWorkflow}
          handleStageChange={handleStageChange}
          setSelectedProject={setSelectedProject}
          setCurrentStage={setCurrentStage}
          setCurrentScreen={setCurrentScreen}
        />
      );
    
    case 'improve-analytics':
      return <ImproveAnalyticsScreen />;
    
    case 'demo-workflow-intelligence':
      return (
        <WorkflowIntelligenceDemo 
          onScreenChange={handleScreenChange}
          onStageChange={handleStageChange}
        />
      );
    
    case 'demo-workflow-canvas':
      return (
        <WorkflowCanvasDemo 
          selectedProject={selectedProject}
          workflowNodes={workflowNodes}
          selectedNode={selectedNode}
          setSelectedNode={setSelectedNode}
          onScreenChange={handleScreenChange}
          onStageChange={handleStageChange}
          onInspectAI={handleInspectAI}
          showAIInspector={showAIInspector}
          setShowAIInspector={setShowAIInspector}
          onModifyAI={handleModifyAI}
        />
      );
    
    case 'demo-agent-creation':
      return (
        <AIAgentCreationDemo 
          agentCreationMode={agentCreationMode}
          setAgentCreationMode={setAgentCreationMode}
          agentConfig={agentConfig}
          setAgentConfig={setAgentConfig}
          technicalActiveTab={technicalActiveTab}
          onTechnicalTabChange={onTechnicalTabChange}
          onScreenChange={handleScreenChange}
          onStageChange={handleStageChange}
        />
      );
    
    default:
      return (
        <RunOperationsScreen 
          handleViewWorkflow={handleViewWorkflow}
          handleStageChange={handleStageChange}
          setSelectedProject={setSelectedProject}
          setCurrentStage={setCurrentStage}
          setCurrentScreen={setCurrentScreen}
        />
      );
  }
}