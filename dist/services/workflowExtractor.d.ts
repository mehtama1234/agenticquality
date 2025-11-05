export interface ExtractorConfig {
    llmProvider: 'claude' | 'openai' | 'custom';
    model: string;
    maxTokens: number;
    apiKey?: string;
}
export interface ExtractedWorkflow {
    name: string;
    description: string;
    steps: any[];
    dataRequirements: any;
    qualityMetrics: any[];
}
export declare class WorkflowExtractor {
    private config;
    constructor(config: ExtractorConfig);
    extract(prompt: string): Promise<ExtractedWorkflow>;
}
//# sourceMappingURL=workflowExtractor.d.ts.map