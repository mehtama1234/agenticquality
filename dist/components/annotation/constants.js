"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiPrediction = exports.knowledgeGraphSuggestions = exports.currentTask = void 0;
exports.currentTask = {
    id: 1,
    title: 'Chest X-Ray Pneumonia Detection - Batch #23',
    type: 'Medical Image Classification',
    currentItem: 3,
    totalItems: 12,
    description: 'Classify chest X-rays for presence of pneumonia and mark any abnormal regions'
};
exports.knowledgeGraphSuggestions = [
    {
        concept: 'Pneumonia Indicators',
        confidence: 0.92,
        details: 'Look for consolidation patterns, air bronchograms, and opacity in lung fields'
    },
    {
        concept: 'Normal Variation',
        confidence: 0.87,
        details: 'Vascular markings and minor atelectasis are common normal findings'
    },
    {
        concept: 'Technical Quality',
        confidence: 0.94,
        details: 'This image shows good contrast and positioning for accurate diagnosis'
    }
];
exports.aiPrediction = {
    classification: 'Pneumonia Detected',
    confidence: 0.67,
    regions: [
        { x: 45, y: 35, width: 15, height: 20, label: 'Right lower lobe opacity' },
        { x: 25, y: 50, width: 12, height: 15, label: 'Possible infiltrate' }
    ],
    reasoning: 'Detected opacity patterns consistent with pneumonia in right lower lobe. Some uncertainty due to overlapping cardiac shadow.'
};
//# sourceMappingURL=constants.js.map