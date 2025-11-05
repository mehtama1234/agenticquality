import { useState } from 'react';
import { UserPersona, JobStage, JobScreen, WorkflowNode, AIAgentConfig, TechnicalTabType } from '../types';

const DEFAULT_AGENT_CONFIG: AIAgentConfig = {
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

export function useAppState() {
  // Core navigation state
  const [currentPersona, setCurrentPersona] = useState<UserPersona>('operations-manager');
  const [currentStage, setCurrentStage] = useState<JobStage>('run');
  const [currentScreen, setCurrentScreen] = useState<JobScreen>('run-operations');
  
  // UI state
  const [showPersonaSelector, setShowPersonaSelector] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [showAIInspector, setShowAIInspector] = useState(false);
  const [pulseActive, setPulseActive] = useState(true);
  
  // AI Agent Creation state
  const [agentCreationMode, setAgentCreationMode] = useState<'simple' | 'technical'>('simple');
  const [technicalActiveTab, setTechnicalActiveTab] = useState<TechnicalTabType>('config');
  const [agentConfig, setAgentConfig] = useState<AIAgentConfig>(DEFAULT_AGENT_CONFIG);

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