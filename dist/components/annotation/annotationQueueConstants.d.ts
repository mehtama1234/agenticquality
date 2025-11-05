export declare const annotationTasks: {
    id: number;
    title: string;
    type: string;
    priority: string;
    reason: string;
    confidence: number;
    assignedTime: string;
    estimatedTime: string;
    dataItems: number;
    status: string;
    complexity: string;
    learningValue: number;
    previousFailures: number;
    similarCases: number;
    aiExplanation: string;
    strategicReason: string;
    category: string;
}[];
export type AnnotationTask = typeof annotationTasks[0];
export type Priority = 'urgent' | 'high' | 'medium' | 'low';
export type Category = 'uncertainty' | 'novel' | 'quality' | 'boundary' | 'inconsistency' | 'calibration';
export type SortOption = 'learning-value' | 'urgency' | 'uncertainty' | 'impact';
//# sourceMappingURL=annotationQueueConstants.d.ts.map