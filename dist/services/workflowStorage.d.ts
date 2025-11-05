interface WorkflowRecord {
    id: string;
    guidelineId: string;
    name: string;
    description: string;
    domain: string;
    version: string;
    workflow: any;
    agents: any[];
    createdAt: Date;
    updatedAt: Date;
    status: 'draft' | 'active' | 'archived';
    executionCount: number;
    lastExecuted?: Date;
    metrics: {
        averageExecutionTime?: number;
        successRate?: number;
        totalProcessed?: number;
    };
}
interface StorageConfig {
    basePath: string;
    enableCache: boolean;
    maxCacheSize: number;
}
export declare class WorkflowStorage {
    private config;
    private cache;
    private dbPath;
    constructor(config?: Partial<StorageConfig>);
    /**
     * Initialize storage
     */
    private initialize;
    /**
     * Load workflows into cache
     */
    private loadCache;
    /**
     * Save workflow to storage
     */
    saveWorkflow(workflow: WorkflowRecord): Promise<void>;
    /**
     * Get workflow by ID
     */
    getWorkflow(id: string): Promise<WorkflowRecord | null>;
    /**
     * Get all workflows
     */
    getAllWorkflows(): Promise<WorkflowRecord[]>;
    /**
     * Get workflows by domain
     */
    getWorkflowsByDomain(domain: string): Promise<WorkflowRecord[]>;
    /**
     * Get active workflows
     */
    getActiveWorkflows(): Promise<WorkflowRecord[]>;
    /**
     * Update workflow status
     */
    updateWorkflowStatus(id: string, status: 'draft' | 'active' | 'archived'): Promise<void>;
    /**
     * Update workflow metrics
     */
    updateWorkflowMetrics(id: string, executionTime: number, success: boolean): Promise<void>;
    /**
     * Delete workflow
     */
    deleteWorkflow(id: string): Promise<void>;
    /**
     * Search workflows
     */
    searchWorkflows(query: string): Promise<WorkflowRecord[]>;
    /**
     * Get workflow statistics
     */
    getStatistics(): Promise<any>;
    /**
     * Export workflows
     */
    exportWorkflows(ids?: string[]): Promise<string>;
    /**
     * Import workflows
     */
    importWorkflows(data: string): Promise<number>;
    /**
     * Load all workflows from storage
     */
    private loadAllWorkflows;
    /**
     * Generate unique ID
     */
    private generateId;
    /**
     * Clear cache
     */
    clearCache(): void;
    /**
     * Get cache statistics
     */
    getCacheStats(): {
        size: number;
        maxSize: number;
        hitRate?: number;
    };
}
export {};
//# sourceMappingURL=workflowStorage.d.ts.map