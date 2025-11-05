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
  | 'demo-agent-creation'
  | 'simple-agent-creation'
  | 'technical-agent-creation'
  | 'workflow-execution'
  | 'knowledge-graphs'
  | 'annotation-projects'
  | 'rlhf-feedback'
  | 'chain-of-thought'
  | 'collaboration';

export type TechnicalTabType = 'config' | 'training' | 'code' | 'deploy';

export interface WorkflowNode {
  id: string;
  name?: string;
  type: 'data-source' | 'ai-agent' | 'processing' | 'human-review' | 'output';
  label?: string;
  position?: { x: number; y: number };
  x?: number;
  y?: number;
  status: 'healthy' | 'warning' | 'error' | 'degraded' | 'active' | 'pending' | 'completed';
  icon?: any;
  outcomeDescription?: string;
  specs?: Record<string, any>;
  connections?: string[];
  trend?: 'stable' | 'improving' | 'declining';
  workload?: 'normal' | 'high' | 'low';
  needsUpgrade?: string;
  upgradeAgent?: string;
  confidence?: number;
  throughput?: string;
  accuracy?: number;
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
  riskTolerance: string;
}

export interface AppState {
  currentPersona: UserPersona;
  currentStage: JobStage;
  currentScreen: JobScreen;
  showPersonaSelector: boolean;
  selectedProject: string | null;
  selectedNode: WorkflowNode | null;
  showAIInspector: boolean;
  pulseActive: boolean;
  agentCreationMode: 'simple' | 'technical';
  technicalActiveTab: TechnicalTabType;
  agentConfig: AIAgentConfig;
}