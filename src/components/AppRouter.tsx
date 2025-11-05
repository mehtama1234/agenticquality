import React from 'react';
import { JobScreen, WorkflowNode, AIAgentConfig } from '../types';
import { DiscoverValueScreen } from './DiscoverValueScreen';
import { BuildWorkflowScreen } from './BuildWorkflowScreen';
import { RunOperationsScreen } from './RunOperationsScreen';
import { ImproveAnalyticsScreen } from './ImproveAnalyticsScreen';
import { WorkflowIntelligenceDemo } from './WorkflowIntelligenceDemo';
import { WorkflowCanvasDemo } from './WorkflowCanvasDemo';
import { AIAgentCreationDemo } from './AIAgentCreationDemo';
import { WorkflowExecution } from './WorkflowExecution';
import { KnowledgeGraphManagement } from './agentic-qm/KnowledgeGraphManagement';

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
    
    case 'workflow-execution':
      return <WorkflowExecution />;
    
    case 'knowledge-graphs':
      return <KnowledgeGraphManagement projectId={selectedProject || 'demo-project'} />;
    
    case 'annotation-projects':
      return (
        <div className="h-full flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-Modal Annotation Interface</h3>
            <p className="text-gray-600">This feature is in development.</p>
            <p className="text-sm text-gray-500 mt-2">Knowledge Graph Management is now available!</p>
          </div>
        </div>
      );
    
    case 'rlhf-feedback':
      return (
        <div className="h-full flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">RLHF Feedback Interface</h3>
            <p className="text-gray-600">This feature is in development.</p>
            <p className="text-sm text-gray-500 mt-2">Knowledge Graph Management is now available!</p>
          </div>
        </div>
      );
    
    case 'chain-of-thought':
      return (
        <div className="h-full flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Chain-of-Thought Reasoning</h3>
            <p className="text-gray-600">This feature is in development.</p>
            <p className="text-sm text-gray-500 mt-2">Knowledge Graph Management is now available!</p>
          </div>
        </div>
      );
    
    case 'collaboration':
      return (
        <div className="h-full flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Collaboration Dashboard</h3>
            <p className="text-gray-600">This feature is in development.</p>
            <p className="text-sm text-gray-500 mt-2">Knowledge Graph Management is now available!</p>
          </div>
        </div>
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