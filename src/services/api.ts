const API_BASE_URL = 'http://localhost:8000/api';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    timeoutMs: number = 30000
  ): Promise<ApiResponse<T>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          headers: {
            'Content-Type': 'application/json',
            ...options.headers,
          },
          signal: controller.signal,
          ...options,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        // If the API returns raw data, wrap it in our response format
        if (!data.hasOwnProperty('success')) {
          return {
            success: true,
            data: data
          };
        }
        return data;
      } catch (fetchError) {
        clearTimeout(timeoutId);
        throw fetchError;
      }
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Projects API
  async getProjects() {
    return this.request('/projects');
  }

  async getProject(id: string) {
    return this.request(`/projects/${id}`);
  }

  async getProjectPipeline(id: string) {
    return this.request(`/projects/${id}/pipeline`);
  }

  async createProject(projectData: any) {
    return this.request('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async updateProject(id: string, updates: any) {
    return this.request(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // AI Agents API
  async getAgents() {
    return this.request('/agents');
  }

  async getAgent(id: string) {
    return this.request(`/agents/${id}`);
  }

  async getAgentPerformance(id: string) {
    return this.request(`/agents/${id}/performance`);
  }

  async createAgent(agentData: any) {
    return this.request('/agents', {
      method: 'POST',
      body: JSON.stringify(agentData),
    });
  }

  async updateAgent(id: string, updates: any) {
    return this.request(`/agents/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Analytics API
  async getDashboard() {
    return this.request('/analytics/dashboard');
  }

  async getPerformance() {
    return this.request('/analytics/performance');
  }

  async getQuality() {
    return this.request('/analytics/quality');
  }

  // Workflows API
  async getWorkflows() {
    return this.request('/workflows');
  }

  async getWorkflow(id: string) {
    return this.request(`/workflows/${id}`);
  }

  async executeWorkflow(id: string, inputData: any) {
    return this.request(`/workflows/${id}/execute`, {
      method: 'POST',
      body: JSON.stringify(inputData),
    });
  }

  // Monitoring API
  async getHealth() {
    return this.request('/health');
  }

  async getAlerts() {
    return this.request('/monitoring/alerts');
  }

  async getMetrics() {
    return this.request('/metrics');
  }

  // Annotation Queue API
  async getAnnotationQueue() {
    return this.request('/annotation-queue');
  }

  async submitAnnotation(id: string, annotation: any) {
    return this.request(`/annotation-queue/${id}`, {
      method: 'POST',
      body: JSON.stringify(annotation),
    });
  }

  // Data Processing API
  async uploadData(formData: FormData) {
    return fetch(`${API_BASE_URL}/data/upload`, {
      method: 'POST',
      body: formData,
    }).then(res => res.json());
  }

  async getDataFile(id: string) {
    return this.request(`/data/${id}`);
  }

  async getProcessingJob(jobId: string) {
    return this.request(`/processing/${jobId}`);
  }

  // Knowledge Graph API
  async createKnowledgeGraph(graphData: any) {
    return this.request('/knowledge-graphs', {
      method: 'POST',
      body: JSON.stringify(graphData),
    });
  }

  async getKnowledgeGraphs(projectId?: string) {
    const query = projectId ? `?projectId=${projectId}` : '';
    return this.request(`/knowledge-graphs${query}`);
  }

  async getKnowledgeGraph(id: string) {
    return this.request(`/knowledge-graphs/${id}`);
  }

  async updateKnowledgeGraph(id: string, updates: any) {
    return this.request(`/knowledge-graphs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteKnowledgeGraph(id: string) {
    return this.request(`/knowledge-graphs/${id}`, {
      method: 'DELETE',
    });
  }

  async executeKnowledgeGraphQuery(graphId: string, queryData: any) {
    return this.request(`/knowledge-graphs/${graphId}/query`, {
      method: 'POST',
      body: JSON.stringify(queryData),
    });
  }

  async getKnowledgeGraphEntities(graphId: string) {
    return this.request(`/knowledge-graphs/${graphId}/entities`);
  }

  async getKnowledgeGraphRelationships(graphId: string) {
    return this.request(`/knowledge-graphs/${graphId}/relationships`);
  }

  async createKnowledgeGraphEntity(graphId: string, entityData: any) {
    return this.request(`/knowledge-graphs/${graphId}/entities`, {
      method: 'POST',
      body: JSON.stringify(entityData),
    });
  }

  async createKnowledgeGraphRelationship(graphId: string, relationshipData: any) {
    return this.request(`/knowledge-graphs/${graphId}/relationships`, {
      method: 'POST',
      body: JSON.stringify(relationshipData),
    });
  }

  // Annotation Projects API
  async createAnnotationProject(projectData: any) {
    return this.request('/annotations/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async getAnnotationProjects(projectId?: string) {
    const query = projectId ? `?projectId=${projectId}` : '';
    return this.request(`/annotations/projects${query}`);
  }

  async getAnnotationProject(id: string) {
    return this.request(`/annotations/projects/${id}`);
  }

  async updateAnnotationProject(id: string, updates: any) {
    return this.request(`/annotations/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteAnnotationProject(id: string) {
    return this.request(`/annotations/projects/${id}`, {
      method: 'DELETE',
    });
  }

  async getAnnotationTasks(projectId: string, filters?: any) {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request(`/annotations/projects/${projectId}/tasks${query}`);
  }

  async createAnnotationTask(projectId: string, taskData: any) {
    return this.request(`/annotations/projects/${projectId}/tasks`, {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async updateAnnotationTask(taskId: string, updates: any) {
    return this.request(`/annotations/tasks/${taskId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async submitAnnotation(taskId: string, annotationData: any) {
    return this.request(`/annotations/tasks/${taskId}/annotate`, {
      method: 'POST',
      body: JSON.stringify(annotationData),
    });
  }

  async getAnnotationQualityMetrics(projectId: string) {
    return this.request(`/annotations/projects/${projectId}/quality`);
  }

  // RLHF API
  async createRLHFConfiguration(configData: any) {
    return this.request('/rlhf/configurations', {
      method: 'POST',
      body: JSON.stringify(configData),
    });
  }

  async getRLHFConfigurations(agentId?: string) {
    const query = agentId ? `?agentId=${agentId}` : '';
    return this.request(`/rlhf/configurations${query}`);
  }

  async getRLHFConfiguration(id: string) {
    return this.request(`/rlhf/configurations/${id}`);
  }

  async startRLHFFeedbackSession(configId: string) {
    return this.request(`/rlhf/configurations/${configId}/sessions`, {
      method: 'POST',
    });
  }

  async getRLHFActiveSessions() {
    return this.request('/rlhf/sessions/active');
  }

  async submitRLHFFeedback(sessionId: string, feedbackData: any) {
    return this.request(`/rlhf/sessions/${sessionId}/feedback`, {
      method: 'POST',
      body: JSON.stringify(feedbackData),
    });
  }

  async getRLHFSessionProgress(sessionId: string) {
    return this.request(`/rlhf/sessions/${sessionId}/progress`);
  }

  async getRLHFRewardSignals(sessionId: string, filters?: any) {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request(`/rlhf/sessions/${sessionId}/rewards${query}`);
  }

  async getRLHFLearningMetrics(configId: string, sessionId?: string) {
    const query = sessionId ? `?sessionId=${sessionId}` : '';
    return this.request(`/rlhf/configurations/${configId}/metrics${query}`);
  }

  async endRLHFFeedbackSession(sessionId: string) {
    return this.request(`/rlhf/sessions/${sessionId}/end`, {
      method: 'POST',
    });
  }

  // Chain-of-Thought Reasoning API
  async createReasoningTrace(traceData: any) {
    return this.request('/reasoning/traces', {
      method: 'POST',
      body: JSON.stringify(traceData),
    });
  }

  async getReasoningTraces(filters?: any) {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request(`/reasoning/traces${query}`);
  }

  async getReasoningTrace(id: string) {
    return this.request(`/reasoning/traces/${id}`);
  }

  async validateReasoningStep(traceId: string, stepId: string, validationData: any) {
    return this.request(`/reasoning/traces/${traceId}/steps/${stepId}/validate`, {
      method: 'POST',
      body: JSON.stringify(validationData),
    });
  }

  async validateReasoningTrace(traceId: string) {
    return this.request(`/reasoning/traces/${traceId}/validate`, {
      method: 'POST',
    });
  }

  async optimizeReasoningTrace(traceId: string, optimizationData: any) {
    return this.request(`/reasoning/traces/${traceId}/optimize`, {
      method: 'POST',
      body: JSON.stringify(optimizationData),
    });
  }

  async explainReasoningStep(traceId: string, stepId: string) {
    return this.request(`/reasoning/traces/${traceId}/steps/${stepId}/explain`);
  }

  async getReasoningStats(filters?: any) {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request(`/reasoning/stats${query}`);
  }

  // Collaboration API
  async createCollaborationSession(sessionData: any) {
    return this.request('/collaboration/sessions', {
      method: 'POST',
      body: JSON.stringify(sessionData),
    });
  }

  async getCollaborationSessions(filters?: any) {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request(`/collaboration/sessions${query}`);
  }

  async getCollaborationSession(id: string) {
    return this.request(`/collaboration/sessions/${id}`);
  }

  async inviteToCollaboration(sessionId: string, invitationData: any) {
    return this.request(`/collaboration/sessions/${sessionId}/invite`, {
      method: 'POST',
      body: JSON.stringify(invitationData),
    });
  }

  async respondToCollaborationInvitation(invitationId: string, accept: boolean) {
    return this.request(`/collaboration/invitations/${invitationId}/respond`, {
      method: 'POST',
      body: JSON.stringify({ accept }),
    });
  }

  async leaveCollaborationSession(sessionId: string) {
    return this.request(`/collaboration/sessions/${sessionId}/leave`, {
      method: 'POST',
    });
  }

  async endCollaborationSession(sessionId: string) {
    return this.request(`/collaboration/sessions/${sessionId}/end`, {
      method: 'POST',
    });
  }

  async getCollaborationActivity(sessionId: string, filters?: any) {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request(`/collaboration/sessions/${sessionId}/activity${query}`);
  }

  async getCollaborationStats(filters?: any) {
    const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
    return this.request(`/collaboration/stats${query}`);
  }

  // Training Programs API
  async getTrainingPrograms() {
    return this.request('/training-programs');
  }

  // Quiz API
  async getAssessmentQuiz() {
    return this.request('/quiz');
  }

  // Overview API
  async getGuidelineOverview() {
    return this.request('/overview');
  }

  // Requirements API
  async getRequirements() {
    return this.request('/extractions');
  }

  // Annotation Readiness API
  async getAnnotationReadiness() {
    return this.request('/annotation-readiness');
  }

  // Quality Rubrics API
  async getQualityRubrics() {
    return this.request('/quality-rubrics');
  }
}

// Create specific API instances for better organization
export const knowledgeGraphAPI = {
  create: (data: any) => apiService.createKnowledgeGraph(data),
  list: (projectId?: string) => apiService.getKnowledgeGraphs(projectId),
  get: (id: string) => apiService.getKnowledgeGraph(id),
  update: (id: string, data: any) => apiService.updateKnowledgeGraph(id, data),
  delete: (id: string) => apiService.deleteKnowledgeGraph(id),
  executeQuery: (graphId: string, query: any) => apiService.executeKnowledgeGraphQuery(graphId, query),
  getEntities: (graphId: string) => apiService.getKnowledgeGraphEntities(graphId),
  getRelationships: (graphId: string) => apiService.getKnowledgeGraphRelationships(graphId),
  createEntity: (graphId: string, data: any) => apiService.createKnowledgeGraphEntity(graphId, data),
  createRelationship: (graphId: string, data: any) => apiService.createKnowledgeGraphRelationship(graphId, data),
};

export const annotationAPI = {
  createProject: (data: any) => apiService.createAnnotationProject(data),
  getProjects: (projectId?: string) => apiService.getAnnotationProjects(projectId),
  getProject: (id: string) => apiService.getAnnotationProject(id),
  updateProject: (id: string, data: any) => apiService.updateAnnotationProject(id, data),
  deleteProject: (id: string) => apiService.deleteAnnotationProject(id),
  getTasks: (projectId: string, filters?: any) => apiService.getAnnotationTasks(projectId, filters),
  createTask: (projectId: string, data: any) => apiService.createAnnotationTask(projectId, data),
  updateTask: (taskId: string, data: any) => apiService.updateAnnotationTask(taskId, data),
  submitAnnotation: (taskId: string, data: any) => apiService.submitAnnotation(taskId, data),
  getQualityMetrics: (projectId: string) => apiService.getAnnotationQualityMetrics(projectId),
};

export const rlhfAPI = {
  createConfiguration: (data: any) => apiService.createRLHFConfiguration(data),
  getConfigurations: (agentId?: string) => apiService.getRLHFConfigurations(agentId),
  getConfiguration: (id: string) => apiService.getRLHFConfiguration(id),
  startSession: (configId: string) => apiService.startRLHFFeedbackSession(configId),
  getActiveSessions: () => apiService.getRLHFActiveSessions(),
  submitFeedback: (sessionId: string, data: any) => apiService.submitRLHFFeedback(sessionId, data),
  getSessionProgress: (sessionId: string) => apiService.getRLHFSessionProgress(sessionId),
  getRewardSignals: (sessionId: string, filters?: any) => apiService.getRLHFRewardSignals(sessionId, filters),
  getLearningMetrics: (configId: string, sessionId?: string) => apiService.getRLHFLearningMetrics(configId, sessionId),
  endSession: (sessionId: string) => apiService.endRLHFFeedbackSession(sessionId),
};

export const reasoningAPI = {
  createTrace: (data: any) => apiService.createReasoningTrace(data),
  getTraces: (filters?: any) => apiService.getReasoningTraces(filters),
  getTrace: (id: string) => apiService.getReasoningTrace(id),
  validateStep: (traceId: string, stepId: string, data: any) => apiService.validateReasoningStep(traceId, stepId, data),
  validateTrace: (traceId: string) => apiService.validateReasoningTrace(traceId),
  optimizeTrace: (traceId: string, data: any) => apiService.optimizeReasoningTrace(traceId, data),
  explainStep: (traceId: string, stepId: string) => apiService.explainReasoningStep(traceId, stepId),
  getStats: (filters?: any) => apiService.getReasoningStats(filters),
};

export const collaborationAPI = {
  createSession: (data: any) => apiService.createCollaborationSession(data),
  getSessions: (filters?: any) => apiService.getCollaborationSessions(filters),
  getSession: (id: string) => apiService.getCollaborationSession(id),
  invite: (sessionId: string, data: any) => apiService.inviteToCollaboration(sessionId, data),
  respondToInvitation: (invitationId: string, accept: boolean) => apiService.respondToCollaborationInvitation(invitationId, accept),
  leaveSession: (sessionId: string) => apiService.leaveCollaborationSession(sessionId),
  endSession: (sessionId: string) => apiService.endCollaborationSession(sessionId),
  getActivity: (sessionId: string, filters?: any) => apiService.getCollaborationActivity(sessionId, filters),
  getStats: (filters?: any) => apiService.getCollaborationStats(filters),
};

export const apiService = new ApiService();