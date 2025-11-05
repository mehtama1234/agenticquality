import { UserPersona, JobStage, JobScreen, WorkflowNode, TechnicalTabType } from '../types';
import { getJobStagesForPersona } from '../constants/jobStages';

interface UseAppHandlersProps {
  setCurrentPersona: (persona: UserPersona) => void;
  setShowPersonaSelector: (show: boolean) => void;
  setCurrentStage: (stage: JobStage) => void;
  setCurrentScreen: (screen: JobScreen) => void;
  setSelectedProject: (project: string | null) => void;
  setSelectedNode: (node: WorkflowNode | null) => void;
  setShowAIInspector: (show: boolean) => void;
  setTechnicalActiveTab: (tab: TechnicalTabType) => void;
}

export function useAppHandlers({
  setCurrentPersona,
  setShowPersonaSelector,
  setCurrentStage,
  setCurrentScreen,
  setSelectedProject,
  setSelectedNode,
  setShowAIInspector,
  setTechnicalActiveTab
}: UseAppHandlersProps) {
  
  const handlePersonaChange = (persona: UserPersona) => {
    setCurrentPersona(persona);
    setShowPersonaSelector(false);
  };

  const handleStageChange = (stage: JobStage) => {
    setCurrentStage(stage);
    const jobStages = getJobStagesForPersona();
    const stageScreens = jobStages[stage].screens;
    setCurrentScreen(stageScreens[0]?.id as JobScreen || 'run-operations');
  };

  const handleScreenChange = (screen: JobScreen) => {
    setCurrentScreen(screen);
  };

  const handleViewWorkflow = (projectId: string) => {
    setSelectedProject(projectId);
    setCurrentStage('demo');
    setCurrentScreen('demo-workflow-canvas');
  };

  const handleInspectAI = (node: WorkflowNode) => {
    setSelectedNode(node);
    setShowAIInspector(true);
  };

  const handleModifyAI = (selectedNode: WorkflowNode | null) => {
    setShowAIInspector(false);
    setCurrentScreen('demo-agent-creation');
    
    // Store context about which AI is being modified
    if (selectedNode) {
      sessionStorage.setItem('modifyContext', JSON.stringify({
        nodeId: selectedNode.id,
        nodeName: selectedNode.name,
        currentConfig: selectedNode.specs,
        reason: 'Modifying existing AI agent'
      }));
    }
  };

  const handleTechnicalTabChange = (tab: TechnicalTabType) => {
    console.log('App: Changing technical tab to:', tab);
    setTechnicalActiveTab(tab);
  };

  return {
    handlePersonaChange,
    handleStageChange,
    handleScreenChange,
    handleViewWorkflow,
    handleInspectAI,
    handleModifyAI,
    handleTechnicalTabChange
  };
}