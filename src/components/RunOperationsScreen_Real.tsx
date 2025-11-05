import React, { useState, useEffect } from 'react';
import { 
  Monitor,
  AlertTriangle,
  Users,
  FileText,
  Settings,
  BarChart3,
  Brain,
  Clock,
  AlertOctagon,
  Zap as ZapIcon,
  Plus,
  AlertCircle,
  Activity
} from 'lucide-react';
import { apiService } from '../services/api';
import { JobStage } from '../types';

interface RunOperationsScreenProps {
  handleViewWorkflow: (projectId: string) => void;
  handleStageChange: (stage: JobStage) => void;
  setSelectedProject: (projectId: string) => void;
  setCurrentStage: (stage: JobStage) => void;
  setCurrentScreen: (screen: string) => void;
}

export const RunOperationsScreen: React.FC<RunOperationsScreenProps> = ({
  handleViewWorkflow,
  handleStageChange,
  setSelectedProject,
  setCurrentStage,
  setCurrentScreen
}) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [agents, setAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load real data from API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        console.log('Loading data from API...');
        
        const [projectsResponse, agentsResponse] = await Promise.all([
          apiService.getProjects(),
          apiService.getAgents()
        ]);

        console.log('Projects response:', projectsResponse);
        console.log('Agents response:', agentsResponse);

        if (projectsResponse.success) {
          setProjects(projectsResponse.data);
        }
        if (agentsResponse.success) {
          setAgents(agentsResponse.data);
        }
      } catch (err) {
        console.error('Failed to load data:', err);
        setError('Failed to connect to backend API - make sure server is running on localhost:3001');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-gray-600">Loading real workflow data from backend...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
          <div className="text-red-800 font-medium">Backend Connection Error</div>
        </div>
        <div className="text-red-600 mt-2">{error}</div>
        <div className="mt-4 text-sm text-red-600">
          <div>To fix this:</div>
          <div>1. Make sure the backend server is running: <code>node server.js</code></div>
          <div>2. Check that the API is available at: <code>http://localhost:3001</code></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Success Message */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <Activity className="h-5 w-5 text-green-500 mr-2" />
          <div className="text-green-800 font-medium">✅ Connected to Live Backend Data!</div>
        </div>
        <div className="text-green-600 mt-1 text-sm">
          Showing real data from annotation guidelines → workflows → agents
        </div>
      </div>

      {/* Summary Cards with Real Data */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-2xl font-medium text-green-600 mb-2">{projects.length}</div>
          <div className="text-sm text-gray-600">Active Projects</div>
          <div className="text-xs text-green-600 mt-1">From real guidelines</div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-2xl font-medium text-blue-600 mb-2">
            {projects.length > 0 ? 
              (projects.reduce((sum, p) => sum + (p.metrics?.accuracy || 0), 0) / projects.length).toFixed(1) + '%'
              : '0%'
            }
          </div>
          <div className="text-sm text-gray-600">Average Accuracy</div>
          <div className="text-xs text-blue-600 mt-1">Real workflow metrics</div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-2xl font-medium text-purple-600 mb-2">
            {projects.reduce((sum, p) => sum + (p.agentCount || 0), 0)}
          </div>
          <div className="text-sm text-gray-600">Total Agents</div>
          <div className="text-xs text-purple-600 mt-1">Generated from guidelines</div>
        </div>
        
        <div 
          className="bg-white border border-gray-200 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => setCurrentScreen('workflow-execution')}
        >
          <div className="text-2xl font-medium text-orange-600 mb-2">{agents.length}</div>
          <div className="text-sm text-gray-600">AI Helpers Active</div>
          <div className="text-xs text-orange-600 mt-1">Click to Execute Workflows</div>
        </div>
      </div>

      {/* Real Projects from Backend */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Live Projects (Generated from Guidelines)</h3>
        
        {projects.map((project) => (
          <div key={project.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all">
            {/* Project Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="text-lg font-medium">{project.name}</h4>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    project.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{project.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>📊 {project.workflows?.length || 0} workflows</span>
                  <span>🤖 {project.agentCount} agents</span>
                  <span>🏷️ {project.workflows?.[0]?.domain || 'general'}</span>
                </div>
              </div>
              <div className="text-right">
                <button 
                  onClick={() => setCurrentScreen('workflow-execution')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Execute Workflows →
                </button>
              </div>
            </div>

            {/* Real Metrics from API */}
            {project.metrics && (
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-green-50 p-3 rounded-lg text-center">
                  <div className="text-xl font-medium text-green-600">{project.metrics.accuracy.toFixed(1)}%</div>
                  <div className="text-xs text-green-700">Accuracy</div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg text-center">
                  <div className="text-xl font-medium text-blue-600">{project.metrics.completeness.toFixed(1)}%</div>
                  <div className="text-xs text-blue-700">Completeness</div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg text-center">
                  <div className="text-xl font-medium text-purple-600">{project.metrics.consistency.toFixed(1)}%</div>
                  <div className="text-xs text-purple-700">Consistency</div>
                </div>
              </div>
            )}

            {/* Workflows */}
            {project.workflows && project.workflows.length > 0 && (
              <div className="border-t pt-4">
                <h5 className="text-sm font-medium text-gray-700 mb-3">Available Workflows:</h5>
                <div className="space-y-2">
                  {project.workflows.map((workflow: any, index: number) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{workflow.name}</div>
                        <div className="text-xs text-gray-500">
                          {workflow.steps?.length || 0} steps • Generated from: {workflow.guidelineFile}
                        </div>
                      </div>
                      <button 
                        onClick={() => setCurrentScreen('workflow-execution')}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Execute
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {projects.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Activity className="h-12 w-12 mx-auto mb-4" />
            <div>No projects found</div>
            <div className="text-sm">Make sure the backend server is processing workflows</div>
          </div>
        )}
      </div>

      {/* Debug Info */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">🔍 Backend Status</h4>
        <div className="text-xs text-gray-600 space-y-1">
          <div>✅ API Connection: Successful</div>
          <div>📊 Projects loaded: {projects.length}</div>
          <div>🤖 Agents loaded: {agents.length}</div>
          <div>🌐 Backend URL: http://localhost:3001/api</div>
        </div>
      </div>
    </div>
  );
};