interface GuidelineMetadata {
    id: string;
    name: string;
    version: string;
    domain: string;
    uploadDate: Date;
    filePath: string;
    status: 'pending' | 'processing' | 'ready' | 'error';
}
interface ExtractedWorkflow {
    id: string;
    guidelineId: string;
    name: string;
    description: string;
    steps: WorkflowStep[];
    agents: GeneratedAgent[];
    dataRequirements: DataSpecification;
    qualityMetrics: QualityMetric[];
    createdAt: Date;
    status: 'draft' | 'active' | 'archived';
}
interface WorkflowStep {
    id: string;
    name: string;
    description: string;
    agentType: string;
    inputs: string[];
    outputs: string[];
    validationRules: ValidationRule[];
    order: number;
}
interface GeneratedAgent {
    id: string;
    name: string;
    type: 'validator' | 'extractor' | 'classifier' | 'analyzer';
    capabilities: string[];
    llmModel: 'claude-3' | 'gpt-4' | 'custom';
    prompts: {
        system: string;
        user: string;
    };
    configuration: any;
    status: 'generated' | 'trained' | 'deployed';
}
interface DataSpecification {
    inputFormat: string;
    outputFormat: string;
    requiredFields: string[];
    validationSchema: any;
}
interface QualityMetric {
    name: string;
    type: 'accuracy' | 'completeness' | 'consistency' | 'timeliness';
    threshold: number;
    measurement: string;
}
interface ValidationRule {
    field: string;
    rule: string;
    errorMessage: string;
}
export declare class GuidelineProcessor {
    private guidelines;
    private workflows;
    private workflowExtractor;
    private agentGenerator;
    private orchestrator;
    constructor();
    /**
     * Process a guideline document and extract workflow
     */
    processGuideline(filePath: string, metadata?: Partial<GuidelineMetadata>): Promise<ExtractedWorkflow>;
    /**
     * Extract workflow from guideline content
     */
    private extractWorkflowFromGuideline;
    /**
     * Parse extracted workflow data
     */
    private parseExtractedWorkflow;
    /**
     * Generate agents for workflow steps
     */
    private generateAgentsForWorkflow;
    /**
     * Generate individual agent
     */
    private generateAgent;
    /**
     * Get available workflows
     */
    getWorkflows(): ExtractedWorkflow[];
    /**
     * Get workflow by ID
     */
    getWorkflow(id: string): ExtractedWorkflow | undefined;
    /**
     * Execute workflow
     */
    executeWorkflow(workflowId: string, inputData: any): Promise<any>;
    /**
     * Get agent templates
     */
    private getAgentTemplates;
    /**
     * Generate unique ID
     */
    private generateId;
    /**
     * Export workflow configuration
     */
    exportWorkflow(workflowId: string): string;
    /**
     * Import workflow configuration
     */
    importWorkflow(workflowJson: string): ExtractedWorkflow;
}
export {};
//# sourceMappingURL=guidelineProcessor.d.ts.map