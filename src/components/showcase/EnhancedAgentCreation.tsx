import React, { useState, useEffect } from 'react';
import {
  SparklesIcon,
  CheckCircleIcon,
  ClockIcon,
  PlayIcon,
  PauseIcon,
  ArrowRightIcon,
  EyeIcon,
  UserIcon,
  DocumentTextIcon,
  CpuChipIcon,
  ChartBarIcon,
  BoltIcon,
  RocketLaunchIcon,
  BeakerIcon,
  CodeBracketIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';
import { RECOMMENDED_AGENTS, AGENT_SUMMARY } from '../../data/agentData';
import { LiveAgentDevelopmentComplete } from './LiveAgentDevelopmentComplete';

interface EnhancedAgentCreationProps {
  onComplete?: () => void;
}

interface DeploymentStatus {
  agentId: string;
  stage: 'waiting' | 'configuring' | 'deploying' | 'training' | 'testing' | 'deployed';
  progress: number;
  currentAction: string;
  estimatedTime: string;
}

const ICON_MAP: { [key: string]: React.ComponentType<{ className?: string }> } = {
  EyeIcon,
  CheckCircleIcon,
  UserIcon,
  SparklesIcon,
  DocumentTextIcon,
  CpuChipIcon
};

export function EnhancedAgentCreation({ onComplete }: EnhancedAgentCreationProps) {
  const [currentPhase, setCurrentPhase] = useState<'library_deployment' | 'custom_creation' | 'live_development' | 'complete'>('library_deployment');
  const [libraryDeployments, setLibraryDeployments] = useState<DeploymentStatus[]>([]);
  const [customCreations, setCustomCreations] = useState<DeploymentStatus[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [showLiveDevelopment, setShowLiveDevelopment] = useState(false);

  const libraryAgents = RECOMMENDED_AGENTS.filter(a => a.status === 'library');
  const customAgents = RECOMMENDED_AGENTS.filter(a => a.status === 'custom');

  // Initialize deployment statuses
  useEffect(() => {
    const initLibraryDeployments = libraryAgents.map(agent => ({
      agentId: agent.id,
      stage: 'waiting' as const,
      progress: 0,
      currentAction: 'Ready to deploy',
      estimatedTime: agent.estimatedTime || '2 minutes'
    }));

    const initCustomCreations = customAgents.map(agent => ({
      agentId: agent.id,
      stage: 'waiting' as const,
      progress: 0,
      currentAction: 'Ready to create',
      estimatedTime: agent.estimatedTime || '12 minutes'
    }));

    setLibraryDeployments(initLibraryDeployments);
    setCustomCreations(initCustomCreations);
  }, []);

  // Auto-start library deployment
  useEffect(() => {
    if (currentPhase === 'library_deployment' && libraryDeployments.length > 0) {
      const timer = setTimeout(() => {
        startLibraryDeployment();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentPhase, libraryDeployments.length]);

  const startLibraryDeployment = () => {
    setLibraryDeployments(prev => 
      prev.map(deployment => ({
        ...deployment,
        stage: 'configuring',
        currentAction: 'Configuring for client environment...'
      }))
    );

    // Simulate deployment progress
    const interval = setInterval(() => {
      setLibraryDeployments(prev => {
        const updated = prev.map(deployment => {
          if (deployment.stage === 'deployed') return deployment;
          
          const increment = Math.random() * 15 + 5; // 5-20% progress
          const newProgress = Math.min(deployment.progress + increment, 100);
          
          let newStage = deployment.stage;
          let newAction = deployment.currentAction;
          
          if (newProgress >= 100) {
            newStage = 'deployed';
            newAction = 'Successfully deployed ✓';
          } else if (newProgress > 80) {
            newStage = 'deploying';
            newAction = 'Finalizing deployment...';
          } else if (newProgress > 40) {
            newStage = 'configuring';
            newAction = 'Applying client-specific configurations...';
          }
          
          return {
            ...deployment,
            progress: newProgress,
            stage: newStage,
            currentAction: newAction
          };
        });

        // Check if all library agents are deployed
        const allDeployed = updated.every(d => d.stage === 'deployed');
        if (allDeployed) {
          setTimeout(() => {
            setCurrentPhase('custom_creation');
            startCustomCreation();
          }, 1500);
        }

        return updated;
      });
    }, 800);

    return () => clearInterval(interval);
  };

  const startCustomCreation = () => {
    setCustomCreations(prev => 
      prev.map(creation => ({
        ...creation,
        stage: 'training',
        currentAction: 'Initializing training pipeline...'
      }))
    );

    // Simulate custom creation progress
    const interval = setInterval(() => {
      setCustomCreations(prev => {
        const updated = prev.map(creation => {
          if (creation.stage === 'deployed') return creation;
          
          const increment = Math.random() * 8 + 2; // Slower progress for custom creation
          const newProgress = Math.min(creation.progress + increment, 100);
          
          let newStage = creation.stage;
          let newAction = creation.currentAction;
          
          if (newProgress >= 100) {
            newStage = 'deployed';
            newAction = 'Custom agent created successfully ✓';
          } else if (newProgress > 90) {
            newStage = 'testing';
            newAction = 'Running validation tests...';
          } else if (newProgress > 60) {
            newStage = 'training';
            newAction = 'Training on client-specific data...';
          } else if (newProgress > 30) {
            newStage = 'configuring';
            newAction = 'Building custom architecture...';
          }
          
          return {
            ...creation,
            progress: newProgress,
            stage: newStage,
            currentAction: newAction
          };
        });

        // Check if all custom agents are created
        const allCreated = updated.every(c => c.stage === 'deployed');
        if (allCreated) {
          setTimeout(() => {
            setCurrentPhase('complete');
          }, 2000);
        }

        return updated;
      });
    }, 1200);

    return () => clearInterval(interval);
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'deployed': return 'green';
      case 'deploying': case 'training': case 'testing': return 'blue';
      case 'configuring': return 'purple';
      case 'waiting': return 'gray';
      default: return 'gray';
    }
  };

  const getAgentData = (agentId: string) => {
    return RECOMMENDED_AGENTS.find(a => a.id === agentId);
  };

  if (currentPhase === 'library_deployment') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <RocketLaunchIcon className="w-10 h-10 text-white animate-pulse" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Deploying Library Agents
            </h1>
            <p className="text-xl text-gray-600">
              Ready-made agents from our 26-agent library - deploying in minutes, not weeks
            </p>
          </div>

          {/* Library Deployment Progress */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Library Agent Deployment</h2>
              <div className="text-sm text-gray-600">
                {libraryDeployments.filter(d => d.stage === 'deployed').length} of {libraryDeployments.length} deployed
              </div>
            </div>

            <div className="space-y-6">
              {libraryDeployments.map((deployment) => {
                const agent = getAgentData(deployment.agentId);
                if (!agent) return null;

                const Icon = ICON_MAP[agent.icon] || SparklesIcon;
                const stageColor = getStageColor(deployment.stage);

                return (
                  <div
                    key={deployment.agentId}
                    className={`p-6 rounded-xl border-2 ${
                      deployment.stage === 'deployed' 
                        ? 'border-green-200 bg-green-50' 
                        : `border-${stageColor}-200 bg-${stageColor}-50`
                    } transition-all duration-300`}
                  >
                    <div className="flex items-center space-x-6">
                      <div className={`w-16 h-16 bg-${stageColor}-100 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        deployment.stage !== 'deployed' && deployment.stage !== 'waiting' ? 'animate-pulse' : ''
                      }`}>
                        <Icon className={`w-8 h-8 text-${stageColor}-600`} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
                          <div className="flex items-center space-x-3">
                            <span className={`px-3 py-1 bg-${stageColor}-100 text-${stageColor}-800 rounded-full text-sm font-medium`}>
                              {agent.accuracy}
                            </span>
                            <span className="text-sm text-gray-600">{agent.businessValue}</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 mb-3">{agent.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex-1 mr-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`bg-gradient-to-r from-${stageColor}-500 to-${stageColor}-600 h-2 rounded-full transition-all duration-300`}
                                style={{ width: `${deployment.progress}%` }}
                              />
                            </div>
                            <div className="flex justify-between mt-1">
                              <span className="text-sm text-gray-600">{deployment.currentAction}</span>
                              <span className={`text-sm font-medium text-${stageColor}-600`}>
                                {Math.round(deployment.progress)}%
                              </span>
                            </div>
                          </div>
                          
                          {deployment.stage === 'deployed' && (
                            <CheckCircleIcon className="w-6 h-6 text-green-500" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">{AGENT_SUMMARY.libraryAgents}</div>
                  <div className="text-sm text-gray-600">Library agents</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">{AGENT_SUMMARY.deploymentTime.library}</div>
                  <div className="text-sm text-gray-600">Total deployment time</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">$1.8M</div>
                  <div className="text-sm text-gray-600">Annual value from library agents</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentPhase === 'custom_creation') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-purple-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <SparklesIcon className="w-10 h-10 text-white animate-pulse" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Creating Custom Agents
            </h1>
            <p className="text-xl text-gray-600">
              Building specialized agents for your unique requirements
            </p>
          </div>

          {/* Custom Creation Progress */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Custom Agent Creation</h2>
              <div className="text-sm text-gray-600">
                {customCreations.filter(c => c.stage === 'deployed').length} of {customCreations.length} created
              </div>
            </div>

            <div className="space-y-6">
              {customCreations.map((creation) => {
                const agent = getAgentData(creation.agentId);
                if (!agent) return null;

                const Icon = ICON_MAP[agent.icon] || SparklesIcon;
                const stageColor = getStageColor(creation.stage);

                return (
                  <div
                    key={creation.agentId}
                    className={`p-6 rounded-xl border-2 ${
                      creation.stage === 'deployed' 
                        ? 'border-green-200 bg-green-50' 
                        : `border-${stageColor}-200 bg-${stageColor}-50`
                    } transition-all duration-300`}
                  >
                    <div className="flex items-center space-x-6">
                      <div className={`w-16 h-16 bg-${stageColor}-100 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        creation.stage !== 'deployed' && creation.stage !== 'waiting' ? 'animate-pulse' : ''
                      }`}>
                        <Icon className={`w-8 h-8 text-${stageColor}-600`} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
                          <div className="flex items-center space-x-3">
                            <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                              Custom
                            </span>
                            <span className="text-sm text-gray-600">{agent.businessValue}</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 mb-3">{agent.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex-1 mr-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`bg-gradient-to-r from-${stageColor}-500 to-${stageColor}-600 h-2 rounded-full transition-all duration-300`}
                                style={{ width: `${creation.progress}%` }}
                              />
                            </div>
                            <div className="flex justify-between mt-1">
                              <span className="text-sm text-gray-600">{creation.currentAction}</span>
                              <span className={`text-sm font-medium text-${stageColor}-600`}>
                                {Math.round(creation.progress)}%
                              </span>
                            </div>
                          </div>
                          
                          {creation.stage === 'deployed' && (
                            <CheckCircleIcon className="w-6 h-6 text-green-500" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Live Development Experience */}
            <div className="mt-8 p-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white text-center">
              <div className="mb-4">
                <AcademicCapIcon className="w-8 h-8 mx-auto mb-2" />
                <h3 className="text-xl font-bold mb-2">Watch AI Agents Create AI Agents</h3>
                <p className="text-purple-100 mb-4">
                  Experience the complete development story: Requirements → Research → Architecture → Code → Testing → Deployment
                </p>
              </div>
              
              <button
                onClick={() => setShowLiveDevelopment(true)}
                className="inline-flex items-center px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-200"
              >
                <CodeBracketIcon className="w-5 h-5 mr-2" />
                Watch Live Development Story
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (showLiveDevelopment) {
    return (
      <div className="fixed inset-0 z-50 bg-gray-900">
        <div className="absolute top-4 right-4 z-60">
          <button
            onClick={() => setShowLiveDevelopment(false)}
            className="px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            ← Back to Agent Creation
          </button>
        </div>
        <LiveAgentDevelopmentComplete />
      </div>
    );
  }

  if (currentPhase === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircleIcon className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              AI Agent Deployment Complete!
            </h1>
            <p className="text-xl text-gray-600 mb-12">
              Your complete AI workforce is now deployed and ready for production
            </p>

            {/* Final Summary */}
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{AGENT_SUMMARY.libraryAgents}</div>
                <div className="text-sm text-gray-600">Library agents deployed</div>
                <div className="text-xs text-green-600 mt-1">In {AGENT_SUMMARY.deploymentTime.library}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{AGENT_SUMMARY.customAgents}</div>
                <div className="text-sm text-gray-600">Custom agents created</div>
                <div className="text-xs text-orange-600 mt-1">In {AGENT_SUMMARY.deploymentTime.custom}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{AGENT_SUMMARY.totalBusinessValue}</div>
                <div className="text-sm text-gray-600">Total annual value</div>
                <div className="text-xs text-blue-600 mt-1">ROI: {AGENT_SUMMARY.roi}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">43 min</div>
                <div className="text-sm text-gray-600">Total deployment time</div>
                <div className="text-xs text-purple-600 mt-1">vs 12+ weeks traditional</div>
              </div>
            </div>

            <button
              onClick={onComplete}
              className="inline-flex items-center px-12 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 text-lg font-semibold"
            >
              Build Your Intelligent Workflow
              <ArrowRightIcon className="w-6 h-6 ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}