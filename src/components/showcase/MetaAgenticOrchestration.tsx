import React, { useState, useEffect } from 'react';
import { 
  BeakerIcon,
  BoltIcon,
  CpuChipIcon,
  CloudIcon,
  CodeBracketIcon,
  CheckBadgeIcon,
  ChartBarIcon,
  RocketLaunchIcon,
  PlayIcon,
  PauseIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

interface MetaAgent {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'active' | 'completed';
  progress: number;
  icon: React.ComponentType<any>;
  color: string;
  description: string;
}

const metaAgents: MetaAgent[] = [
  {
    id: 'requirements',
    name: 'Requirements Analyst',
    role: 'Analyzing client guidelines',
    status: 'idle',
    progress: 0,
    icon: BeakerIcon,
    color: 'text-blue-600',
    description: 'Extracts business requirements and technical specifications'
  },
  {
    id: 'architect',
    name: 'Architecture Designer',
    role: 'Designing AI architecture',
    status: 'idle',
    progress: 0,
    icon: CpuChipIcon,
    color: 'text-purple-600',
    description: 'Maps requirements to optimal technical solutions'
  },
  {
    id: 'planner',
    name: 'Development Planner',
    role: 'Creating implementation roadmap',
    status: 'idle',
    progress: 0,
    icon: ChartBarIcon,
    color: 'text-green-600',
    description: 'Generates executable development plans with dependencies'
  },
  {
    id: 'cloud',
    name: 'Cloud Orchestrator',
    role: 'Provisioning resources',
    status: 'idle',
    progress: 0,
    icon: CloudIcon,
    color: 'text-indigo-600',
    description: 'Manages dynamic cloud resource allocation and scaling'
  },
  {
    id: 'coder',
    name: 'Code Generator',
    role: 'Writing implementation code',
    status: 'idle',
    progress: 0,
    icon: CodeBracketIcon,
    color: 'text-orange-600',
    description: 'Autonomously writes training scripts and APIs'
  },
  {
    id: 'tester',
    name: 'Testing & Validation',
    role: 'Running comprehensive tests',
    status: 'idle',
    progress: 0,
    icon: CheckBadgeIcon,
    color: 'text-green-700',
    description: 'Designs and executes quality assurance protocols'
  },
  {
    id: 'monitor',
    name: 'Performance Monitor',
    role: 'Optimizing performance',
    status: 'idle',
    progress: 0,
    icon: BoltIcon,
    color: 'text-yellow-600',
    description: 'Tracks training and identifies optimization opportunities'
  },
  {
    id: 'integrator',
    name: 'Integration Agent',
    role: 'Deploying to production',
    status: 'idle',
    progress: 0,
    icon: RocketLaunchIcon,
    color: 'text-red-600',
    description: 'Packages and deploys completed agents'
  },
];

const simulationSteps = [
  { phase: 'Discovery', agents: ['requirements', 'architect', 'planner'], duration: 3000 },
  { phase: 'Provisioning', agents: ['cloud'], duration: 1000 },
  { phase: 'Development', agents: ['coder', 'monitor', 'tester'], duration: 5000 },
  { phase: 'Integration', agents: ['integrator'], duration: 2000 }
];

export function MetaAgenticOrchestration() {
  const [agents, setAgents] = useState<MetaAgent[]>(metaAgents);
  const [isRunning, setIsRunning] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<string | null>(null);
  const [completedPhases, setCompletedPhases] = useState<string[]>([]);
  const [showDetails, setShowDetails] = useState(false);

  const startSimulation = () => {
    if (isRunning) return;
    
    setIsRunning(true);
    setCompletedPhases([]);
    setCurrentPhase('Discovery');
    
    // Reset all agents
    setAgents(metaAgents.map(agent => ({
      ...agent,
      status: 'idle',
      progress: 0
    })));

    // Run simulation steps
    let stepIndex = 0;
    
    const runNextStep = () => {
      if (stepIndex >= simulationSteps.length) {
        setIsRunning(false);
        setCurrentPhase(null);
        return;
      }

      const step = simulationSteps[stepIndex];
      setCurrentPhase(step.phase);

      // Activate agents for this step
      setAgents(prev => prev.map(agent => ({
        ...agent,
        status: step.agents.includes(agent.id) ? 'active' : agent.status
      })));

      // Simulate progress for active agents
      const progressInterval = setInterval(() => {
        setAgents(prev => prev.map(agent => {
          if (step.agents.includes(agent.id) && agent.status === 'active') {
            const newProgress = Math.min(agent.progress + Math.random() * 15, 100);
            return {
              ...agent,
              progress: newProgress,
              status: newProgress >= 100 ? 'completed' : 'active'
            };
          }
          return agent;
        }));
      }, 200);

      // Move to next step after duration
      setTimeout(() => {
        clearInterval(progressInterval);
        
        // Mark step agents as completed
        setAgents(prev => prev.map(agent => ({
          ...agent,
          status: step.agents.includes(agent.id) ? 'completed' : agent.status,
          progress: step.agents.includes(agent.id) ? 100 : agent.progress
        })));

        setCompletedPhases(prev => [...prev, step.phase]);
        stepIndex++;
        
        setTimeout(runNextStep, 500);
      }, step.duration);
    };

    runNextStep();
  };

  const stopSimulation = () => {
    setIsRunning(false);
    setCurrentPhase(null);
    setAgents(metaAgents.map(agent => ({
      ...agent,
      status: 'idle',
      progress: 0
    })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl mb-6">
            <BeakerIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Meta-Agentic AI Orchestration
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Watch AI agents collaborate autonomously to create new AI agents. This revolutionary system 
            demonstrates the future of AI development where human expertise guides strategic decisions 
            while AI handles complex implementation.
          </p>

          {/* Control Buttons */}
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={isRunning ? stopSimulation : startSimulation}
              disabled={isRunning}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                isRunning
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {isRunning ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
              <span>{isRunning ? 'Running Simulation...' : 'Start AI Agent Creation'}</span>
            </button>

            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center space-x-2 px-4 py-3 rounded-lg font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition-all duration-200"
            >
              <EyeIcon className="w-5 h-5" />
              <span>{showDetails ? 'Hide Details' : 'Show Details'}</span>
            </button>
          </div>
        </div>

        {/* Phase Indicator */}
        {(currentPhase || completedPhases.length > 0) && (
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4">
              {simulationSteps.map((step, index) => {
                const isCompleted = completedPhases.includes(step.phase);
                const isCurrent = currentPhase === step.phase;
                
                return (
                  <div key={step.phase} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full font-medium ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : isCurrent
                        ? 'bg-blue-500 text-white animate-pulse'
                        : 'bg-slate-200 text-slate-500'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="ml-2 text-sm font-medium text-slate-700">
                      {step.phase}
                    </div>
                    {index < simulationSteps.length - 1 && (
                      <div className={`w-16 h-1 mx-4 rounded ${
                        isCompleted ? 'bg-green-500' : 'bg-slate-200'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Meta-Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {agents.map((agent) => {
            const Icon = agent.icon;
            const statusColors = {
              idle: 'bg-slate-100 border-slate-200',
              active: 'bg-blue-50 border-blue-300 animate-pulse',
              completed: 'bg-green-50 border-green-300'
            };

            return (
              <div
                key={agent.id}
                className={`p-6 rounded-xl border-2 transition-all duration-300 ${statusColors[agent.status]}`}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    agent.status === 'active' 
                      ? 'bg-blue-500 text-white' 
                      : agent.status === 'completed'
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-semibold text-slate-900">{agent.name}</h3>
                    <p className="text-sm text-slate-600">{agent.role}</p>
                  </div>
                </div>

                {showDetails && (
                  <p className="text-sm text-slate-600 mb-4">{agent.description}</p>
                )}

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Progress</span>
                    <span className="font-medium">{Math.round(agent.progress)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        agent.status === 'active'
                          ? 'bg-blue-500'
                          : agent.status === 'completed'
                          ? 'bg-green-500'
                          : 'bg-slate-300'
                      }`}
                      style={{ width: `${agent.progress}%` }}
                    />
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mt-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    agent.status === 'active'
                      ? 'bg-blue-100 text-blue-800'
                      : agent.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-slate-100 text-slate-800'
                  }`}>
                    {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BoltIcon className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Autonomous Creation</h3>
            <p className="text-slate-600">
              AI agents collaborate to analyze requirements, design architecture, and implement solutions autonomously.
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckBadgeIcon className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Quality Assurance</h3>
            <p className="text-slate-600">
              Comprehensive testing and validation ensures every generated agent meets performance standards.
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <RocketLaunchIcon className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Instant Deployment</h3>
            <p className="text-slate-600">
              Completed agents are automatically packaged, tested, and deployed to the production environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}