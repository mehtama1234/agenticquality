export interface GeneratorConfig {
    llmProvider: 'claude' | 'openai' | 'custom';
    model: string;
    templates: any;
    apiKey?: string;
}
export interface GeneratedAgent {
    id: string;
    name: string;
    type: string;
    prompts: {
        system: string;
        user: string;
    };
    capabilities: string[];
    configuration: any;
}
export declare class AgentGenerator {
    private config;
    constructor(config: GeneratorConfig);
    generate(specification: any): Promise<GeneratedAgent>;
    generateBatch(specifications: any[]): Promise<GeneratedAgent[]>;
}
//# sourceMappingURL=agentGenerator.d.ts.map