"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.personas = void 0;
const lucide_react_1 = require("lucide-react");
// Personas following Guidelines.md outcome-focused approach
exports.personas = {
    'business-executive': {
        title: 'Business Executive',
        description: 'ROI-focused decision maker',
        icon: lucide_react_1.Crown,
        color: 'bg-purple-500',
        priorities: ['ROI & Cost Savings', 'Business Impact', 'Risk Mitigation', 'Competitive Advantage']
    },
    'operations-manager': {
        title: 'Operations Manager',
        description: 'Process optimization focused',
        icon: lucide_react_1.Briefcase,
        color: 'bg-blue-500',
        priorities: ['Team Productivity', 'Quality Control', 'Process Efficiency', 'Workflow Management']
    },
    'technical-implementer': {
        title: 'Technical Lead',
        description: 'Implementation and customization',
        icon: lucide_react_1.Code,
        color: 'bg-green-500',
        priorities: ['System Integration', 'Custom Agents', 'Performance Tuning', 'Technical Specs']
    },
    'quality-analyst': {
        title: 'Quality Analyst',
        description: 'Hands-on data validation',
        icon: lucide_react_1.UserCheck,
        color: 'bg-orange-500',
        priorities: ['Work Efficiency', 'AI Assistance', 'Clear Guidelines', 'Skill Development']
    },
    'data-scientist': {
        title: 'Data Scientist',
        description: 'Model and algorithm focused',
        icon: lucide_react_1.Shield,
        color: 'bg-red-500',
        priorities: ['Model Performance', 'Data Quality', 'Algorithm Optimization', 'Experimentation']
    }
};
//# sourceMappingURL=personas.js.map