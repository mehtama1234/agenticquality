import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types for guideline data
export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  sourcePage: number;
  confidence: number;
  validated: boolean;
}

export interface QualityRequirement {
  id: string;
  type: 'accuracy' | 'speed' | 'compliance' | 'volume';
  requirement: string;
  value: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  sourcePage: number;
}

export interface AgentRequirement {
  id: string;
  purpose: string;
  dataType: 'image' | 'text' | 'audio' | 'video' | 'mixed';
  accuracy: string;
  suggestedAgents: string[];
  customNeeded: boolean;
  sourcePage: number;
}

export interface SelectedAgent {
  id: string;
  name: string;
  type: 'library' | 'custom';
  requirementId?: string;
  accuracy?: number;
}

export interface GuidelinesData {
  documentName?: string;
  workflowSteps: WorkflowStep[];
  qualityRequirements: QualityRequirement[];
  agentRequirements: AgentRequirement[];
  fromGuidelines: boolean;
}

interface GuidelinesContextType {
  guidelinesData: GuidelinesData | null;
  setGuidelinesData: (data: GuidelinesData) => void;
  selectedAgents: SelectedAgent[];
  setSelectedAgents: (agents: SelectedAgent[]) => void;
  workflowDesign: any | null;
  setWorkflowDesign: (design: any) => void;
  currentStep: 'guidelines' | 'agents' | 'workflow' | 'test' | 'deploy';
  setCurrentStep: (step: 'guidelines' | 'agents' | 'workflow' | 'test' | 'deploy') => void;
  clearContext: () => void;
}

const GuidelinesContext = createContext<GuidelinesContextType | undefined>(undefined);

export function GuidelinesProvider({ children }: { children: ReactNode }) {
  const [guidelinesData, setGuidelinesData] = useState<GuidelinesData | null>(null);
  const [selectedAgents, setSelectedAgents] = useState<SelectedAgent[]>([]);
  const [workflowDesign, setWorkflowDesign] = useState<any | null>(null);
  const [currentStep, setCurrentStep] = useState<'guidelines' | 'agents' | 'workflow' | 'test' | 'deploy'>('guidelines');

  const clearContext = () => {
    setGuidelinesData(null);
    setSelectedAgents([]);
    setWorkflowDesign(null);
    setCurrentStep('guidelines');
  };

  return (
    <GuidelinesContext.Provider
      value={{
        guidelinesData,
        setGuidelinesData,
        selectedAgents,
        setSelectedAgents,
        workflowDesign,
        setWorkflowDesign,
        currentStep,
        setCurrentStep,
        clearContext
      }}
    >
      {children}
    </GuidelinesContext.Provider>
  );
}

export function useGuidelines() {
  const context = useContext(GuidelinesContext);
  if (context === undefined) {
    throw new Error('useGuidelines must be used within a GuidelinesProvider');
  }
  return context;
}