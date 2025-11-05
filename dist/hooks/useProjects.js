"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useProjects = useProjects;
const react_1 = require("react");
const api_1 = require("../services/api");
function useProjects() {
    const [projects, setProjects] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const response = await api_1.apiService.getProjects();
                if (response.success) {
                    setProjects(response.data);
                    setError(null);
                }
                else {
                    setError(response.error || 'Failed to fetch projects');
                }
            }
            catch (err) {
                console.error('Failed to fetch projects:', err);
                setError('Failed to connect to backend API');
            }
            finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);
    const refreshProjects = async () => {
        try {
            const response = await api_1.apiService.getProjects();
            if (response.success) {
                setProjects(response.data);
                setError(null);
            }
        }
        catch (err) {
            console.error('Failed to refresh projects:', err);
        }
    };
    return {
        projects,
        loading,
        error,
        refreshProjects
    };
}
//# sourceMappingURL=useProjects.js.map