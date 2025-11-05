"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWorkflowDetails = exports.getDomainIcon = exports.getPredictedPerformance = exports.getTrendIcon = exports.getWorkloadIndicator = exports.getStatusIcon = exports.getNodeColors = void 0;
const lucide_react_1 = require("lucide-react");
// Helper functions for workflow visualization following Guidelines.md visual hierarchy
const getNodeColors = (status, type) => {
    const baseColors = {
        'input': 'from-blue-500 to-blue-600',
        'ai-agent': 'from-purple-500 to-purple-600',
        'human-review': 'from-green-500 to-green-600',
        'output': 'from-gray-500 to-gray-600'
    };
    // More subtle status styling following Guidelines.md minimal cognitive load
    const statusOverride = {
        'thriving': 'border-emerald-300 shadow-emerald-100 bg-emerald-50',
        'crisis': 'border-orange-300 shadow-orange-100 bg-orange-50', // More subtle than red
        'warning': 'border-amber-300 shadow-amber-100 bg-amber-50',
        'idle': 'border-gray-300 shadow-gray-100 bg-gray-50'
    };
    return {
        gradient: baseColors[type] || 'from-gray-500 to-gray-600',
        border: statusOverride[status] || 'border-gray-300 shadow-gray-100 bg-gray-50'
    };
};
exports.getNodeColors = getNodeColors;
const getStatusIcon = (status) => {
    switch (status) {
        case 'thriving': return lucide_react_1.CheckCircle;
        case 'crisis': return lucide_react_1.AlertCircle; // More subtle
        case 'warning': return lucide_react_1.AlertTriangle;
        case 'idle': return lucide_react_1.Clock;
        default: return lucide_react_1.Activity;
    }
};
exports.getStatusIcon = getStatusIcon;
const getWorkloadIndicator = (workload) => {
    switch (workload) {
        case 'light': return 'w-1.5 h-1.5 bg-green-400 rounded-full';
        case 'heavy': return 'w-1.5 h-1.5 bg-amber-400 rounded-full';
        case 'overloaded': return 'w-1.5 h-1.5 bg-orange-500 rounded-full';
        default: return 'w-1.5 h-1.5 bg-gray-300 rounded-full';
    }
};
exports.getWorkloadIndicator = getWorkloadIndicator;
const getTrendIcon = (trend) => {
    switch (trend) {
        case 'up': return lucide_react_1.TrendingUp;
        case 'down': return lucide_react_1.TrendingDown;
        default: return lucide_react_1.Pause;
    }
};
exports.getTrendIcon = getTrendIcon;
// Calculate predicted performance based on settings
const getPredictedPerformance = (agentConfig) => {
    const baseAccuracy = 85;
    const accuracyBoost = (agentConfig.speedVsAccuracy / 100) * 10;
    const strictnessBoost = (agentConfig.strictness / 100) * 5;
    const specializationBoost = agentConfig.specialization === 'general' ? 0 : 3;
    const domainBoost = agentConfig.domain !== 'general' ? 2 : 0;
    const accuracy = Math.min(99, baseAccuracy + accuracyBoost + strictnessBoost + specializationBoost + domainBoost);
    const speed = agentConfig.speedVsAccuracy < 50 ? 'Fast' : agentConfig.speedVsAccuracy < 80 ? 'Balanced' : 'Thorough';
    return {
        accuracy: Math.round(accuracy * 10) / 10,
        speed,
        humanReviews: agentConfig.humanHelp ? Math.max(5, 25 - agentConfig.confidenceThreshold / 4) : 0
    };
};
exports.getPredictedPerformance = getPredictedPerformance;
// Helper function to get domain icon
const getDomainIcon = (domain) => {
    switch (domain) {
        case 'healthcare': return lucide_react_1.Stethoscope;
        case 'manufacturing': return lucide_react_1.Factory;
        case 'finance': return lucide_react_1.CreditCard;
        case 'retail': return lucide_react_1.Building2;
        default: return lucide_react_1.Globe;
    }
};
exports.getDomainIcon = getDomainIcon;
const getWorkflowDetails = (selectedProject) => {
    switch (selectedProject) {
        case 'mercy-radiology':
            return {
                title: 'Emergency Radiology Pipeline',
                subtitle: 'Mercy Hospital Network - Medical Imaging AI',
                workflow: 'Medical Scans'
            };
        case 'tesla-vision':
            return {
                title: 'Tesla Autonomous Vision',
                subtitle: 'Tesla Manufacturing - Quality Control AI',
                workflow: 'Vision QC'
            };
        case 'fraud-detection':
            return {
                title: 'Real-Time Fraud Detection',
                subtitle: 'JPMorgan Chase - Transaction Monitoring',
                workflow: 'Fraud Detection'
            };
        default:
            return {
                title: 'Emergency Medical Pipeline',
                subtitle: 'Sample Workflow - Medical Imaging AI',
                workflow: 'Medical Scans'
            };
    }
};
exports.getWorkflowDetails = getWorkflowDetails;
//# sourceMappingURL=workflowHelpers.js.map