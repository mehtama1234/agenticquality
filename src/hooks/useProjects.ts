import { useState, useEffect } from 'react';
import { Project } from '../types';
import { apiService } from '../services/api';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await apiService.getProjects();
        if (response.success) {
          setProjects(response.data);
          setError(null);
        } else {
          setError(response.error || 'Failed to fetch projects');
        }
      } catch (err) {
        console.error('Failed to fetch projects:', err);
        setError('Failed to connect to backend API');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const refreshProjects = async () => {
    try {
      const response = await apiService.getProjects();
      if (response.success) {
        setProjects(response.data);
        setError(null);
      }
    } catch (err) {
      console.error('Failed to refresh projects:', err);
    }
  };

  return {
    projects,
    loading,
    error,
    refreshProjects
  };
}