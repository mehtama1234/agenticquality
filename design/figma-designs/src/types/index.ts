// Core types for the platform
export type UserPersona = 
  | 'operations-manager'
  | 'data-scientist' 
  | 'business-executive'
  | 'quality-analyst'
  | 'technical-implementer';

export interface Persona {
  title: string;
  description: string;
  icon: any;
  color: string;
  priorities: string[];
}

export interface JobStageInfo {
  title: string;
  description: string;
  icon: any;
  color: string;
  screens: Array<{
    id: string;
    title: string;
    description: string;
  }>;
}

export type JobStage = 'discover' | 'build' | 'run' | 'improve' | 'demo';

export type JobScreen = 
  | 'discover-value'
  | 'build-workflow' 
  | 'run-operations'
  | 'improve-analytics'
  | 'demo-workflow-intelligence'
  | 'demo-workflow-canvas'
  | 'demo-agent-creation';

// Technical tab type for AI agent creation
export type TechnicalTabType = 'config' | 'training' | 'code' | 'deploy';

// Workflow and AI Agent types
export interface WorkflowNode {
  id: string;
  name: string;
  type: 'data-source' | 'ai-agent' | 'processing' | 'human-review' | 'output';
  position: { x: number; y: number };
  status: 'healthy' | 'warning' | 'error' | 'degraded';
  icon?: any;
  outcomeDescription?: string;
  specs: Record<string, any>;
  connections?: string[];
  trend?: 'stable' | 'improving' | 'declining';
  workload?: 'normal' | 'high' | 'low';
  needsUpgrade?: string;
  upgradeAgent?: string;
}

export interface Connection {
  from: string;
  to: string;
  type: 'data' | 'validation' | 'feedback';
  label: string;
  throughput?: string;
  quality?: number;
}

export interface AIAgentConfig {
  strictness: number;
  speedVsAccuracy: number;
  confidenceThreshold: number;
  humanHelp: boolean;
  role: string;
  domain: string;
  taskSpecialization: string[];
  customInstructions: string;
  outputFormat: string;
  integrations: string[];
  language: string;
  complianceRequirements: string[];
  escalationRules: string;
  specialization: string;
  riskTolerance: 'conservative' | 'balanced' | 'aggressive';
}

// App state interfaces
export interface AppState {
  // Core navigation state
  currentPersona: UserPersona;
  currentStage: JobStage;
  currentScreen: JobScreen;
  
  // UI state
  showPersonaSelector: boolean;
  selectedProject: string | null;
  selectedNode: WorkflowNode | null;
  showAIInspector: boolean;
  pulseActive: boolean;
  
  // AI Agent Creation state
  agentCreationMode: 'simple' | 'technical';
  technicalActiveTab: TechnicalTabType;
  agentConfig: AIAgentConfig;
}