import { useMemo } from 'react';
import { JobStage } from '../types';
import { getJobStagesForPersona } from '../constants/jobStages';
import { getWorkflowNodes } from '../constants/workflowData';

interface UseAppDataProps {
  currentStage: JobStage;
  selectedProject: string | null;
}

export function useAppData({ currentStage, selectedProject }: UseAppDataProps) {
  const jobStages = useMemo(() => getJobStagesForPersona(), []);
  const workflowNodes = useMemo(() => getWorkflowNodes(selectedProject), [selectedProject]);
  const isDemoMode = useMemo(() => currentStage === 'demo', [currentStage]);

  return {
    jobStages,
    workflowNodes,
    isDemoMode
  };
}