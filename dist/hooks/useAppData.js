"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAppData = useAppData;
const react_1 = require("react");
const jobStages_1 = require("../constants/jobStages");
const workflowData_1 = require("../constants/workflowData");
const api_1 = require("../services/api");
function useAppData({ currentStage, selectedProject }) {
    const [projects, setProjects] = (0, react_1.useState)([]);
    const [agents, setAgents] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)(null);
    const jobStages = (0, react_1.useMemo)(() => (0, jobStages_1.getJobStagesForPersona)(), []);
    const workflowNodes = (0, react_1.useMemo)(() => (0, workflowData_1.getWorkflowNodes)(selectedProject), [selectedProject]);
    const isDemoMode = (0, react_1.useMemo)(() => currentStage === 'demo', [currentStage]);
    // Fetch projects from backend
    (0, react_1.useEffect)(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const response = await api_1.apiService.getProjects();
                if (response.success) {
                    setProjects(response.data);
                }
                else {
                    setError(response.error || 'Failed to fetch projects');
                }
            }
            catch (err) {
                console.error('Failed to fetch projects:', err);
                setError('Failed to connect to backend');
            }
            finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);
    // Fetch agents from backend
    (0, react_1.useEffect)(() => {
        const fetchAgents = async () => {
            try {
                const response = await api_1.apiService.getAgents();
                if (response.success) {
                    setAgents(response.data);
                }
                else {
                    console.error('Failed to fetch agents:', response.error);
                }
            }
            catch (err) {
                console.error('Failed to fetch agents:', err);
            }
        };
        fetchAgents();
    }, []);
    return {
        jobStages,
        workflowNodes,
        isDemoMode,
        projects,
        agents,
        loading,
        error
    };
}
//# sourceMappingURL=useAppData.js.map