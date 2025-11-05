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
  Database,
  Layers,
  MessageSquare,
  GitBranch,
  Share2
} from 'lucide-react';
import { apiService } from '../services/api';
import { getIconComponent, getStageStatusColor, getAgentStatusColor } from '../lib/appHelpers';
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
  const [projectsData, setProjectsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Load real data from API
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await apiService.getProjects();
        if (response.success && response.data) {
          setProjectsData(response.data);
        }
      } catch (error) {
        console.error('Failed to load projects:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  // Helper function to get needed agent priority color
  const getNeededAgentColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-50 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-50 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-800 border-gray-200';
    }
  };

  const handleCreateNeededAgent = (projectId: string, neededAgent: any) => {
    setSelectedProject(projectId);
    setCurrentStage('demo');
    setCurrentScreen('demo-agent-creation');
    // Could pass additional context about the needed agent here
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-2xl font-medium text-green-600 mb-2">{projectsData.length || 5}</div>
          <div className="text-sm text-gray-600">Active Projects</div>
          <div className="text-xs text-green-600 mt-1">+2 this quarter</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-2xl font-medium text-blue-600 mb-2">
            {projectsData.length > 0 
              ? (projectsData.reduce((sum, p) => sum + parseFloat(p.qualityScore), 0) / projectsData.length).toFixed(1)
              : '95.4'
            }%
          </div>
          <div className="text-sm text-gray-600">Average Quality</div>
          <div className="text-xs text-blue-600 mt-1">+3.2% this month</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-2xl font-medium text-purple-600 mb-2">$169M</div>
          <div className="text-sm text-gray-600">Annual Savings</div>
          <div className="text-xs text-purple-600 mt-1">+$47M this year</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-2xl font-medium text-orange-600 mb-2">
            {projectsData.reduce((sum, p) => sum + (p.agents?.length || 0), 0) || 89}
          </div>
          <div className="text-sm text-gray-600">AI Helpers Active</div>
          <div className="text-xs text-orange-600 mt-1">12 custom built</div>
        </div>
      </div>

      {/* Enhanced Projects with Pipeline Visualization */}
      <div className="space-y-6">
        {projectsData.map((project) => (
          <div key={project.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all">
            {/* Project Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-medium">{project.title}</h3>
                  <span className={`w-2 h-2 ${project.statusColor} rounded-full`}></span>
                  {project.pipeline?.issue && (
                    <div className="flex items-center space-x-1 text-orange-600">
                      <AlertOctagon className="h-4 w-4" />
                      <span className="text-xs font-medium">Issue Detected</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-600 font-medium mb-1">{project.industry}</p>
                <p className="text-gray-600 text-sm">{project.description}</p>
                {project.pipeline?.issue && (
                  <div className="mt-2 p-2 bg-orange-50 border border-orange-200 rounded-md">
                    <p className="text-xs text-orange-700">{project.pipeline.issue}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Visual Pipeline */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-700">Workflow Pipeline</h4>
                <div className="text-xs text-gray-500">
                  {Math.round((project.pipeline?.completionRate || 0) * 100)}% Complete
                </div>
              </div>
              
              {/* Pipeline Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(project.pipeline?.completionRate || 0) * 100}%` }}
                ></div>
              </div>

              {/* Pipeline Stages */}
              <div className="flex items-center justify-between relative">
                {/* Connection Line */}
                <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 -z-10"></div>
                
                {project.pipeline?.stages?.map((stage, index) => {
                  const IconComponent = getIconComponent(stage.icon);
                  const isCurrentStage = stage.id === project.pipeline?.currentStage;
                  const statusColor = getStageStatusColor(stage.status);
                  
                  return (
                    <div key={stage.id} className="flex flex-col items-center space-y-2 relative">
                      {/* Stage Icon */}
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center border-2 bg-white transition-all
                        ${isCurrentStage 
                          ? 'border-blue-500 ring-2 ring-blue-200' 
                          : stage.status === 'completed' 
                            ? 'border-green-500' 
                            : stage.status === 'blocked'
                              ? 'border-red-500'
                              : 'border-gray-300'
                        }
                      `}>
                        <IconComponent className={`h-4 w-4 ${
                          stage.status === 'completed' ? 'text-green-600' :
                          stage.status === 'blocked' ? 'text-red-600' :
                          isCurrentStage ? 'text-blue-600' : 'text-gray-400'
                        }`} />
                      </div>
                      
                      {/* Stage Status Indicator */}
                      <div className={`w-2 h-2 rounded-full ${statusColor}`}></div>
                      
                      {/* Stage Name */}
                      <div className="text-center">
                        <div className={`text-xs font-medium ${
                          isCurrentStage ? 'text-blue-700' : 'text-gray-600'
                        }`}>
                          {stage.name}
                        </div>
                        {isCurrentStage && (
                          <div className="text-xs text-blue-600 mt-1 flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            Current
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Enhanced AI Agents Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-700 flex items-center">
                  <Brain className="h-4 w-4 mr-2 text-purple-600" />
                  AI Helpers ({(project.agents?.length || 0) + (project.neededAgents?.length || 0)})
                </h4>
                <div className="text-xs text-gray-500">
                  {project.agents?.filter((a: any) => a.status === 'active').length || 0} Active • {project.neededAgents?.length || 0} Needed
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {/* Existing Active Agents */}
                {project.agents?.map((agent: any) => (
                  <div key={agent.id} className={`
                    p-3 border rounded-lg transition-all hover:shadow-sm cursor-pointer
                    ${getAgentStatusColor(agent.status)}
                  `}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium truncate">{agent.name}</div>
                        <div className="text-xs opacity-75 capitalize">{agent.status}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-medium">{agent.accuracy}</div>
                        <div className="text-xs opacity-75">{agent.throughput}</div>
                      </div>
                    </div>
                    
                    {agent.status === 'degraded' && (
                      <div className="flex items-center space-x-1 mt-2">
                        <AlertTriangle className="h-3 w-3 text-orange-600" />
                        <span className="text-xs text-orange-700">Performance Issue</span>
                      </div>
                    )}
                  </div>
                ))}

                {/* Needed Agents - Subtle but Visible */}
                {project.neededAgents?.map((neededAgent: any) => (
                  <div 
                    key={neededAgent.id} 
                    className={`
                      p-3 border-2 border-dashed rounded-lg transition-all hover:shadow-sm cursor-pointer
                      ${getNeededAgentColor(neededAgent.priority)}
                    `}
                    onClick={() => handleCreateNeededAgent(project.id, neededAgent)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium truncate flex items-center">
                          <Plus className="h-3 w-3 mr-1" />
                          {neededAgent.name}
                        </div>
                        <div className="text-xs opacity-75 capitalize">{neededAgent.priority} priority</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-medium">Needed</div>
                        <div className="text-xs opacity-75">Click to create</div>
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <div className="text-xs opacity-90 line-clamp-2">{neededAgent.reason}</div>
                    </div>

                    {neededAgent.priority === 'critical' && (
                      <div className="flex items-center space-x-1 mt-2">
                        <AlertCircle className="h-3 w-3 text-red-600" />
                        <span className="text-xs text-red-700 font-medium">Critical Need</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg border">
                <div className="font-medium text-green-600">{project.qualityScore}%</div>
                <div className="text-xs text-gray-600">Quality Score</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg border">
                <div className="font-medium text-blue-600">{project.processingSpeed}</div>
                <div className="text-xs text-gray-600">Processing Speed</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg border">
                <div className="font-medium text-purple-600">{project.roi}</div>
                <div className="text-xs text-gray-600">Return on Investment</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button 
                onClick={() => handleViewWorkflow(project.id)}
                className="inline-flex items-center px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium text-sm"
              >
                <Monitor className="h-4 w-4 mr-2" />
                View Workflow
              </button>
              <button 
                onClick={() => handleStageChange('improve')}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 font-medium text-sm"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </button>
              {(project.pipeline?.issue || project.neededAgents?.some((a: any) => a.priority === 'critical')) && (
                <button 
                  onClick={() => {
                    setSelectedProject(project.id);
                    setCurrentStage('demo');
                    setCurrentScreen('demo-agent-creation');
                  }}
                  className="inline-flex items-center px-3 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 font-medium text-sm"
                >
                  <ZapIcon className="h-4 w-4 mr-2" />
                  Fix Issues
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Agentic Quality Management Section */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mt-8">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Agentic Quality Management</h3>
            <p className="text-gray-600">Advanced AI quality management tools for enhanced agent performance and data quality.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Knowledge Graphs */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer"
                 onClick={() => setCurrentScreen('knowledge-graphs')}>
              <div className="flex items-center justify-between mb-3">
                <Database className="h-8 w-8 text-blue-600" />
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">Available</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Knowledge Graphs</h4>
              <p className="text-sm text-gray-600 mb-3">Create and manage knowledge graphs for enhanced AI understanding and reasoning capabilities.</p>
              <div className="flex items-center text-xs text-blue-600 font-medium">
                <span>Launch Tool</span>
                <Database className="h-3 w-3 ml-1" />
              </div>
            </div>

            {/* Multi-Modal Annotation */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4 opacity-75">
              <div className="flex items-center justify-between mb-3">
                <Layers className="h-8 w-8 text-purple-600" />
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">In Development</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Multi-Modal Annotation</h4>
              <p className="text-sm text-gray-600 mb-3">Advanced annotation interface for text, image, audio, and video data with quality metrics.</p>
              <div className="flex items-center text-xs text-purple-600 font-medium">
                <span>Coming Soon</span>
                <Layers className="h-3 w-3 ml-1" />
              </div>
            </div>

            {/* RLHF Feedback */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4 opacity-75">
              <div className="flex items-center justify-between mb-3">
                <MessageSquare className="h-8 w-8 text-green-600" />
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">In Development</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">RLHF Feedback</h4>
              <p className="text-sm text-gray-600 mb-3">Reinforcement learning from human feedback system for continuous AI improvement.</p>
              <div className="flex items-center text-xs text-green-600 font-medium">
                <span>Coming Soon</span>
                <MessageSquare className="h-3 w-3 ml-1" />
              </div>
            </div>

            {/* Chain-of-Thought Reasoning */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg p-4 opacity-75">
              <div className="flex items-center justify-between mb-3">
                <GitBranch className="h-8 w-8 text-indigo-600" />
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">In Development</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Chain-of-Thought</h4>
              <p className="text-sm text-gray-600 mb-3">Advanced reasoning and validation system for transparent AI decision-making processes.</p>
              <div className="flex items-center text-xs text-indigo-600 font-medium">
                <span>Coming Soon</span>
                <GitBranch className="h-3 w-3 ml-1" />
              </div>
            </div>
          </div>

          {/* Quick Actions for Available Features */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Quick Actions</h4>
                <p className="text-sm text-gray-600">Get started with agentic quality management features.</p>
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setCurrentScreen('knowledge-graphs')}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium text-sm transition-colors"
                >
                  <Database className="h-4 w-4 mr-2" />
                  Manage Knowledge Graphs
                </button>
                <button 
                  onClick={() => setCurrentScreen('collaboration')}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 font-medium text-sm transition-colors"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Collaboration Hub
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};