export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    error?: string;
}
declare class ApiService {
    private request;
    getProjects(): Promise<ApiResponse<unknown>>;
    getProject(id: string): Promise<ApiResponse<unknown>>;
    getProjectPipeline(id: string): Promise<ApiResponse<unknown>>;
    createProject(projectData: any): Promise<ApiResponse<unknown>>;
    updateProject(id: string, updates: any): Promise<ApiResponse<unknown>>;
    getAgents(): Promise<ApiResponse<unknown>>;
    getAgent(id: string): Promise<ApiResponse<unknown>>;
    getAgentPerformance(id: string): Promise<ApiResponse<unknown>>;
    createAgent(agentData: any): Promise<ApiResponse<unknown>>;
    updateAgent(id: string, updates: any): Promise<ApiResponse<unknown>>;
    getDashboard(): Promise<ApiResponse<unknown>>;
    getPerformance(): Promise<ApiResponse<unknown>>;
    getQuality(): Promise<ApiResponse<unknown>>;
    getHealth(): Promise<ApiResponse<unknown>>;
    getAlerts(): Promise<ApiResponse<unknown>>;
    getMetrics(): Promise<ApiResponse<unknown>>;
    getAnnotationQueue(): Promise<ApiResponse<unknown>>;
    submitAnnotation(id: string, annotation: any): Promise<ApiResponse<unknown>>;
    uploadData(formData: FormData): Promise<unknown>;
    getDataFile(id: string): Promise<ApiResponse<unknown>>;
    getProcessingJob(jobId: string): Promise<ApiResponse<unknown>>;
}
export declare const apiService: ApiService;
export {};
//# sourceMappingURL=api.d.ts.map