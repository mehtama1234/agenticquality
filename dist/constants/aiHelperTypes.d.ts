export interface AICapability {
    id: string;
    name: string;
    description: string;
    icon: any;
    complexity: 'simple' | 'moderate' | 'advanced';
    category: string;
    useCases: string[];
    requiresHumanInput: boolean;
    estimatedBuildTime: string;
    successRate: number;
    examples: {
        input: string;
        output: string;
        confidence: number;
    }[];
}
export declare const aiCapabilities: {
    [key: string]: AICapability[];
};
export declare const getRecommendedCapabilities: (context?: any) => AICapability[];
export declare const getCapabilityByComplexity: (complexity: "simple" | "moderate" | "advanced") => AICapability[];
export declare const getCapabilitiesByCategory: (category: string) => AICapability[];
//# sourceMappingURL=aiHelperTypes.d.ts.map