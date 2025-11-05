"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiService = void 0;
const API_BASE_URL = 'http://localhost:3001/api';
class ApiService {
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
                ...options,
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data;
        }
        catch (error) {
            console.error(`API request failed for ${endpoint}:`, error);
            throw error;
        }
    }
    // Projects API
    async getProjects() {
        return this.request('/projects');
    }
    async getProject(id) {
        return this.request(`/projects/${id}`);
    }
    async getProjectPipeline(id) {
        return this.request(`/projects/${id}/pipeline`);
    }
    async createProject(projectData) {
        return this.request('/projects', {
            method: 'POST',
            body: JSON.stringify(projectData),
        });
    }
    async updateProject(id, updates) {
        return this.request(`/projects/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates),
        });
    }
    // AI Agents API
    async getAgents() {
        return this.request('/agents');
    }
    async getAgent(id) {
        return this.request(`/agents/${id}`);
    }
    async getAgentPerformance(id) {
        return this.request(`/agents/${id}/performance`);
    }
    async createAgent(agentData) {
        return this.request('/agents', {
            method: 'POST',
            body: JSON.stringify(agentData),
        });
    }
    async updateAgent(id, updates) {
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
    // Monitoring API
    async getHealth() {
        return this.request('/monitoring/health');
    }
    async getAlerts() {
        return this.request('/monitoring/alerts');
    }
    async getMetrics() {
        return this.request('/monitoring/metrics');
    }
    // Annotation Queue API
    async getAnnotationQueue() {
        return this.request('/annotation-queue');
    }
    async submitAnnotation(id, annotation) {
        return this.request(`/annotation-queue/${id}`, {
            method: 'POST',
            body: JSON.stringify(annotation),
        });
    }
    // Data Processing API
    async uploadData(formData) {
        return fetch(`${API_BASE_URL}/data/upload`, {
            method: 'POST',
            body: formData,
        }).then(res => res.json());
    }
    async getDataFile(id) {
        return this.request(`/data/${id}`);
    }
    async getProcessingJob(jobId) {
        return this.request(`/processing/${jobId}`);
    }
}
exports.apiService = new ApiService();
//# sourceMappingURL=api.js.map