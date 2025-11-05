"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJobStagesForPersona = void 0;
const lucide_react_1 = require("lucide-react");
// Job stages following Jobs-to-be-Done philosophy from Guidelines.md
const getJobStagesForPersona = () => {
    return {
        discover: {
            title: 'Discover Value',
            description: 'See what AI can do for your data quality',
            icon: lucide_react_1.Search,
            color: 'bg-blue-500',
            screens: [
                { id: 'discover-value', title: 'Explore Solutions', description: 'Real examples across industries' }
            ]
        },
        build: {
            title: 'Build Solution',
            description: 'Create your custom AI workflow',
            icon: lucide_react_1.Wrench,
            color: 'bg-purple-500',
            screens: [
                { id: 'build-workflow', title: 'Design Workflow', description: 'Visual workflow builder' }
            ]
        },
        run: {
            title: 'Run Operations',
            description: 'Monitor and manage your data pipeline',
            icon: lucide_react_1.Play,
            color: 'bg-green-500',
            screens: [
                { id: 'run-operations', title: 'Operations Dashboard', description: 'Live system overview' }
            ]
        },
        improve: {
            title: 'Improve Performance',
            description: 'Optimize and enhance your results',
            icon: lucide_react_1.TrendingUp,
            color: 'bg-orange-500',
            screens: [
                { id: 'improve-analytics', title: 'Performance Analytics', description: 'Quality metrics and insights' }
            ]
        },
        demo: {
            title: 'Executive Demo',
            description: 'Platform capabilities showcase',
            icon: lucide_react_1.Presentation,
            color: 'bg-gradient-to-r from-purple-600 to-blue-600',
            screens: [
                { id: 'demo-workflow-intelligence', title: 'Workflow Intelligence', description: 'Real-time status monitoring' },
                { id: 'demo-workflow-canvas', title: 'Interactive Canvas', description: 'Visual workflow editing' },
                { id: 'demo-agent-creation', title: 'AI Agent Creation', description: 'Live agent development' }
            ]
        }
    };
};
exports.getJobStagesForPersona = getJobStagesForPersona;
//# sourceMappingURL=jobStages.js.map