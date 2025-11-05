"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAgentStatusColor = exports.getStageStatusColor = exports.getIconComponent = void 0;
const lucide_react_1 = require("lucide-react");
// Helper function to get icon component
const getIconComponent = (iconName) => {
    const iconMap = {
        'Upload': lucide_react_1.Upload,
        'Settings': lucide_react_1.Settings,
        'Brain': lucide_react_1.Brain,
        'UserCheck': lucide_react_1.UserCheck,
        'FileText': lucide_react_1.FileText,
        'Camera': lucide_react_1.Camera,
        'Eye': lucide_react_1.Eye,
        'Route': lucide_react_1.Route,
        'Zap': lucide_react_1.Zap,
        'Shield': lucide_react_1.Shield,
        'CheckCircle': lucide_react_1.CheckCircle,
        'Scale': lucide_react_1.Scale,
        'Download': lucide_react_1.Download,
        'BarChart': lucide_react_1.BarChart3,
        'Users': lucide_react_1.Users,
        'Search': lucide_react_1.Search,
        'Tag': lucide_react_1.Tag,
    };
    return iconMap[iconName] || lucide_react_1.Circle;
};
exports.getIconComponent = getIconComponent;
// Helper function to get stage status color
const getStageStatusColor = (status) => {
    switch (status) {
        case 'completed':
            return 'bg-green-500';
        case 'active':
            return 'bg-blue-500';
        case 'blocked':
            return 'bg-red-500';
        case 'pending':
            return 'bg-gray-300';
        default:
            return 'bg-gray-300';
    }
};
exports.getStageStatusColor = getStageStatusColor;
// Helper function to get agent status color
const getAgentStatusColor = (status) => {
    switch (status) {
        case 'active':
            return 'bg-green-100 text-green-800 border-green-200';
        case 'degraded':
            return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'error':
            return 'bg-red-100 text-red-800 border-red-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};
exports.getAgentStatusColor = getAgentStatusColor;
//# sourceMappingURL=appHelpers.js.map