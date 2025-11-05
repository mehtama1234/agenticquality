import { UserPersona, JobStage, JobScreen, WorkflowNode, AIAgentConfig, TechnicalTabType } from '../types';
export declare function useAppState(): {
    currentPersona: UserPersona;
    setCurrentPersona: import("react").Dispatch<import("react").SetStateAction<UserPersona>>;
    currentStage: JobStage;
    setCurrentStage: import("react").Dispatch<import("react").SetStateAction<JobStage>>;
    currentScreen: JobScreen;
    setCurrentScreen: import("react").Dispatch<import("react").SetStateAction<JobScreen>>;
    showPersonaSelector: boolean;
    setShowPersonaSelector: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    selectedProject: string | null;
    setSelectedProject: import("react").Dispatch<import("react").SetStateAction<string | null>>;
    selectedNode: WorkflowNode | null;
    setSelectedNode: import("react").Dispatch<import("react").SetStateAction<WorkflowNode | null>>;
    showAIInspector: boolean;
    setShowAIInspector: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    pulseActive: boolean;
    setPulseActive: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    agentCreationMode: "simple" | "technical";
    setAgentCreationMode: import("react").Dispatch<import("react").SetStateAction<"simple" | "technical">>;
    technicalActiveTab: TechnicalTabType;
    setTechnicalActiveTab: import("react").Dispatch<import("react").SetStateAction<TechnicalTabType>>;
    agentConfig: AIAgentConfig;
    setAgentConfig: import("react").Dispatch<import("react").SetStateAction<AIAgentConfig>>;
};
//# sourceMappingURL=useAppState.d.ts.map