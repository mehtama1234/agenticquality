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

export type TechnicalTabType = 'config' | 'training' | 'code' | 'deploy';

console.log('types-test.ts loaded and exported');