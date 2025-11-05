export interface TaskData {
    id: number;
    title: string;
    type: string;
    currentItem: number;
    totalItems: number;
    description: string;
}
export interface KnowledgeGraphSuggestion {
    concept: string;
    confidence: number;
    details: string;
}
export interface Region {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
}
export interface AIPrediction {
    classification: string;
    confidence: number;
    regions: Region[];
    reasoning: string;
}
export declare const currentTask: TaskData;
export declare const knowledgeGraphSuggestions: KnowledgeGraphSuggestion[];
export declare const aiPrediction: AIPrediction;
//# sourceMappingURL=constants.d.ts.map