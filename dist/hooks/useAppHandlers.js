"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAppHandlers = useAppHandlers;
const jobStages_1 = require("../constants/jobStages");
function useAppHandlers({ setCurrentPersona, setShowPersonaSelector, setCurrentStage, setCurrentScreen, setSelectedProject, setSelectedNode, setShowAIInspector, setTechnicalActiveTab }) {
    const handlePersonaChange = (persona) => {
        setCurrentPersona(persona);
        setShowPersonaSelector(false);
    };
    const handleStageChange = (stage) => {
        setCurrentStage(stage);
        const jobStages = (0, jobStages_1.getJobStagesForPersona)();
        const stageScreens = jobStages[stage].screens;
        setCurrentScreen(stageScreens[0]?.id || 'run-operations');
    };
    const handleScreenChange = (screen) => {
        setCurrentScreen(screen);
    };
    const handleViewWorkflow = (projectId) => {
        setSelectedProject(projectId);
        setCurrentStage('demo');
        setCurrentScreen('demo-workflow-canvas');
    };
    const handleInspectAI = (node) => {
        setSelectedNode(node);
        setShowAIInspector(true);
    };
    const handleModifyAI = (selectedNode) => {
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
    const handleTechnicalTabChange = (tab) => {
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
//# sourceMappingURL=useAppHandlers.js.map