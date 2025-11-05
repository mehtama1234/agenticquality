"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAppState = useAppState;
const react_1 = require("react");
const DEFAULT_AGENT_CONFIG = {
    strictness: 75,
    speedVsAccuracy: 80,
    confidenceThreshold: 85,
    humanHelp: true,
    role: 'Medical Imaging Specialist',
    domain: 'healthcare',
    taskSpecialization: ['Pattern Recognition', 'Anomaly Detection', 'Urgent Case Triage'],
    customInstructions: 'Focus on identifying critical conditions that require immediate attention. Be extra careful with pediatric cases.',
    outputFormat: 'detailed-report',
    integrations: ['Hospital EMR', 'PACS System', 'Alert Dashboard'],
    language: 'english',
    complianceRequirements: ['HIPAA', 'FDA Medical Device'],
    escalationRules: 'Always escalate cases with confidence below 90% or any pediatric emergencies',
    specialization: 'general',
    riskTolerance: 'balanced'
};
function useAppState() {
    // Core navigation state
    const [currentPersona, setCurrentPersona] = (0, react_1.useState)('operations-manager');
    const [currentStage, setCurrentStage] = (0, react_1.useState)('run');
    const [currentScreen, setCurrentScreen] = (0, react_1.useState)('run-operations');
    // UI state
    const [showPersonaSelector, setShowPersonaSelector] = (0, react_1.useState)(false);
    const [selectedProject, setSelectedProject] = (0, react_1.useState)(null);
    const [selectedNode, setSelectedNode] = (0, react_1.useState)(null);
    const [showAIInspector, setShowAIInspector] = (0, react_1.useState)(false);
    const [pulseActive, setPulseActive] = (0, react_1.useState)(true);
    // AI Agent Creation state
    const [agentCreationMode, setAgentCreationMode] = (0, react_1.useState)('simple');
    const [technicalActiveTab, setTechnicalActiveTab] = (0, react_1.useState)('config');
    const [agentConfig, setAgentConfig] = (0, react_1.useState)(DEFAULT_AGENT_CONFIG);
    return {
        // Navigation state
        currentPersona,
        setCurrentPersona,
        currentStage,
        setCurrentStage,
        currentScreen,
        setCurrentScreen,
        // UI state
        showPersonaSelector,
        setShowPersonaSelector,
        selectedProject,
        setSelectedProject,
        selectedNode,
        setSelectedNode,
        showAIInspector,
        setShowAIInspector,
        pulseActive,
        setPulseActive,
        // AI Agent Creation state
        agentCreationMode,
        setAgentCreationMode,
        technicalActiveTab,
        setTechnicalActiveTab,
        agentConfig,
        setAgentConfig
    };
}
//# sourceMappingURL=useAppState.js.map