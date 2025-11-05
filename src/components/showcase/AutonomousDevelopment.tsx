import React, { useState, useEffect } from 'react';
import { 
  CommandLineIcon,
  ClockIcon,
  ServerIcon,
  CodeBracketIcon,
  ChartBarIcon,
  CloudIcon,
  RocketLaunchIcon,
  CheckBadgeIcon,
  PlayIcon,
  PauseIcon,
  CpuChipIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

interface DeploymentPipeline {
  id: string;
  name: string;
  stage: 'queued' | 'provisioning' | 'developing' | 'testing' | 'deploying' | 'completed';
  progress: number;
  estimatedTime: string;
  resourcesUsed: string;
  domain: string;
  startTime: Date;
}

interface SystemMetrics {
  activeProjects: number;
  completedToday: number;
  totalResourceUtilization: number;
  costSavings: number;
  averageDeploymentTime: string;
}

const samplePipelines: DeploymentPipeline[] = [
  {
    id: '1',
    name: 'Legal Document Classifier',
    stage: 'developing',
    progress: 78,
    estimatedTime: '12 minutes',
    resourcesUsed: '4x A100 GPUs',
    domain: 'Legal Tech',
    startTime: new Date(Date.now() - 32 * 60 * 1000)
  },
  {
    id: '2',
    name: 'Medical Report Summarizer',
    stage: 'testing',
    progress: 95,
    estimatedTime: '3 minutes',
    resourcesUsed: '2x V100 GPUs',
    domain: 'Healthcare',
    startTime: new Date(Date.now() - 47 * 60 * 1000)
  },
  {
    id: '3',
    name: 'Financial Fraud Detector',
    stage: 'provisioning',
    progress: 15,
    estimatedTime: '25 minutes',
    resourcesUsed: '8x A100 GPUs',
    domain: 'Finance',
    startTime: new Date(Date.now() - 5 * 60 * 1000)
  },
  {
    id: '4',
    name: 'Customer Sentiment Analyzer',
    stage: 'queued',
    progress: 0,
    estimatedTime: '18 minutes',
    resourcesUsed: 'Pending',
    domain: 'E-commerce',
    startTime: new Date()
  }
];

const codeSnippets = [
  "def train_model(config):\n    model = create_transformer_model(config)\n    optimizer = AdamW(model.parameters())",
  "# Setting up data pipeline\npipeline = DataPipeline(\n    source='s3://datasets/legal',\n    batch_size=32\n)",
  "# Configuring cloud resources\nresources = CloudResources(\n    gpu_type='A100',\n    instances=4,\n    auto_scale=True\n)",
  "# Running validation tests\ntest_results = validate_model(\n    model=trained_model,\n    test_data=validation_set\n)"
];

export function AutonomousDevelopment() {
  const [pipelines, setPipelines] = useState<DeploymentPipeline[]>(samplePipelines);
  const [isRunning, setIsRunning] = useState(true);
  const [currentCode, setCurrentCode] = useState(0);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    activeProjects: 3,
    completedToday: 12,
    totalResourceUtilization: 87,
    costSavings: 145000,
    averageDeploymentTime: '23 minutes'
  });

  // Simulate live code generation
  useEffect(() => {
    if (isRunning) {
      const codeInterval = setInterval(() => {
        setCurrentCode((prev) => (prev + 1) % codeSnippets.length);
      }, 3000);

      return () => clearInterval(codeInterval);
    }
  }, [isRunning]);

  // Simulate pipeline progress
  useEffect(() => {
    if (isRunning) {
      const progressInterval = setInterval(() => {
        setPipelines(prev => prev.map(pipeline => {
          if (pipeline.stage === 'completed') return pipeline;
          
          const newProgress = Math.min(pipeline.progress + Math.random() * 5, 100);
          let newStage = pipeline.stage;
          
          if (newProgress >= 100) {
            const stages = ['queued', 'provisioning', 'developing', 'testing', 'deploying', 'completed'];
            const currentIndex = stages.indexOf(pipeline.stage);
            newStage = stages[Math.min(currentIndex + 1, stages.length - 1)] as any;
          }

          return {
            ...pipeline,
            progress: newProgress,
            stage: newStage
          };
        }));
      }, 2000);

      return () => clearInterval(progressInterval);
    }
  }, [isRunning]);

  const getStageIcon = (stage: DeploymentPipeline['stage']) => {
    switch (stage) {
      case 'queued':
        return <ClockIcon className="w-5 h-5 text-slate-500" />;
      case 'provisioning':
        return <CloudIcon className="w-5 h-5 text-blue-500" />;
      case 'developing':
        return <CodeBracketIcon className="w-5 h-5 text-purple-500" />;
      case 'testing':
        return <CheckBadgeIcon className="w-5 h-5 text-orange-500" />;
      case 'deploying':
        return <RocketLaunchIcon className="w-5 h-5 text-green-500" />;
      case 'completed':
        return <CheckBadgeIcon className="w-5 h-5 text-green-600" />;
    }
  };

  const getStageColor = (stage: DeploymentPipeline['stage']) => {
    switch (stage) {
      case 'queued':
        return 'border-slate-300 bg-slate-50';
      case 'provisioning':
        return 'border-blue-300 bg-blue-50';
      case 'developing':
        return 'border-purple-300 bg-purple-50';
      case 'testing':
        return 'border-orange-300 bg-orange-50';
      case 'deploying':
        return 'border-green-300 bg-green-50';
      case 'completed':
        return 'border-green-400 bg-green-100';
    }
  };

  const formatTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    return `${minutes}m ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl mb-6">
            <CommandLineIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Autonomous AI Development Pipeline
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Watch AI agents work 24/7 to create, test, and deploy new AI capabilities autonomously. 
            This continuous development pipeline ensures your organization never stops evolving its AI capabilities.
          </p>

          <div className="flex items-center justify-center">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                isRunning
                  ? 'bg-red-600 text-white hover:bg-red-700 shadow-lg'
                  : 'bg-green-600 text-white hover:bg-green-700 shadow-lg'
              }`}
            >
              {isRunning ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
              <span>{isRunning ? 'Pause Development' : 'Resume Development'}</span>
            </button>
          </div>
        </div>

        {/* Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <CpuChipIcon className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Active Projects</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.activeProjects}</div>
            <p className="text-sm text-slate-500">Currently developing</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <CheckBadgeIcon className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Completed Today</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.completedToday}</div>
            <p className="text-sm text-slate-500">New AI agents deployed</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <ServerIcon className="w-5 h-5 text-purple-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Resource Usage</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.totalResourceUtilization}%</div>
            <p className="text-sm text-slate-500">Cloud optimization</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <BoltIcon className="w-5 h-5 text-orange-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Cost Savings</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">${metrics.costSavings.toLocaleString()}</div>
            <p className="text-sm text-slate-500">vs manual development</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <ClockIcon className="w-5 h-5 text-indigo-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Avg Deploy Time</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.averageDeploymentTime}</div>
            <p className="text-sm text-slate-500">End-to-end automation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Development Pipelines */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Active Development Pipelines</h2>

              <div className="space-y-4">
                {pipelines.map((pipeline) => (
                  <div
                    key={pipeline.id}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 ${getStageColor(pipeline.stage)}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getStageIcon(pipeline.stage)}
                        <div>
                          <h3 className="font-semibold text-slate-900">{pipeline.name}</h3>
                          <p className="text-sm text-slate-600">{pipeline.domain}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-slate-900">
                          {pipeline.stage.charAt(0).toUpperCase() + pipeline.stage.slice(1)}
                        </div>
                        <div className="text-xs text-slate-500">{formatTime(pipeline.startTime)}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Progress</span>
                        <span className="font-medium">{Math.round(pipeline.progress)}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                          style={{ width: `${pipeline.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-3 text-sm text-slate-600">
                      <span>Resources: {pipeline.resourcesUsed}</span>
                      <span>ETA: {pipeline.estimatedTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Code Generation */}
          <div className="space-y-6">
            <div className="bg-slate-900 rounded-xl p-6 text-green-400 font-mono">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Live Code Generation</h3>
                <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-500'}`} />
              </div>
              
              <div className="space-y-2">
                <div className="text-slate-400 text-sm">$ ai-agent-generator --create legal-classifier</div>
                <pre className="text-green-400 text-sm whitespace-pre-wrap">
{codeSnippets[currentCode]}
                </pre>
                <div className="text-slate-400 text-sm">
                  {isRunning ? '> Generating code...' : '> Paused'}
                  <span className={isRunning ? 'animate-pulse' : ''}>_</span>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">System Status</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">GPU Clusters</span>
                  <span className="text-green-600 font-medium">24/7 Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Auto-Scaling</span>
                  <span className="text-blue-600 font-medium">Dynamic</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Quality Gates</span>
                  <span className="text-green-600 font-medium">All Passing</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Deployment Pipeline</span>
                  <span className="text-purple-600 font-medium">Continuous</span>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">24/7 Development Benefits</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-orange-100">Development Speed</span>
                  <span className="font-semibold">10x Faster</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-100">Human Involvement</span>
                  <span className="font-semibold">Strategic Only</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-100">Error Rate</span>
                  <span className="font-semibold">95% Lower</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-100">Deployment Consistency</span>
                  <span className="font-semibold">100%</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-orange-400">
                <p className="text-sm text-orange-100">
                  Continuous AI development means your organization never stops evolving its capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}