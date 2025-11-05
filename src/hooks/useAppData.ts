import { useMemo, useState, useEffect } from 'react';
import { JobStage, Project, AIAgent } from '../types';
import { getJobStagesForPersona } from '../constants/jobStages';
import { getWorkflowNodes } from '../constants/workflowData';
import { apiService } from '../services/api';

interface UseAppDataProps {
  currentStage: JobStage;
  selectedProject: string | null;
}

export function useAppData({ currentStage, selectedProject }: UseAppDataProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [agents, setAgents] = useState<AIAgent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const jobStages = useMemo(() => getJobStagesForPersona(), []);
  const workflowNodes = useMemo(() => getWorkflowNodes(selectedProject), [selectedProject]);
  const isDemoMode = useMemo(() => currentStage === 'demo', [currentStage]);

  // Fetch projects from backend
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await apiService.getProjects();
        if (response.success) {
          setProjects(response.data);
        } else {
          setError(response.error || 'Failed to fetch projects');
        }
      } catch (err) {
        console.error('Failed to fetch projects:', err);
        setError('Failed to connect to backend');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Fetch agents from backend
  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const response = await apiService.getAgents();
        if (response.success) {
          setAgents(response.data);
        } else {
          console.error('Failed to fetch agents:', response.error);
        }
      } catch (err) {
        console.error('Failed to fetch agents:', err);
      }
    };

    fetchAgents();
  }, []);

  return {
    jobStages,
    workflowNodes,
    isDemoMode,
    projects,
    agents,
    loading,
    error
  };
}