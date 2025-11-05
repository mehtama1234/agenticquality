import { UserPersona, JobStage, JobScreen, WorkflowNode, TechnicalTabType } from '../types';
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
export declare function useAppHandlers({ setCurrentPersona, setShowPersonaSelector, setCurrentStage, setCurrentScreen, setSelectedProject, setSelectedNode, setShowAIInspector, setTechnicalActiveTab }: UseAppHandlersProps): {
    handlePersonaChange: (persona: UserPersona) => void;
    handleStageChange: (stage: JobStage) => void;
    handleScreenChange: (screen: JobScreen) => void;
    handleViewWorkflow: (projectId: string) => void;
    handleInspectAI: (node: WorkflowNode) => void;
    handleModifyAI: (selectedNode: WorkflowNode | null) => void;
    handleTechnicalTabChange: (tab: TechnicalTabType) => void;
};
export {};
//# sourceMappingURL=useAppHandlers.d.ts.map