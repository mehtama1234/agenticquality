import React, { useState, useEffect } from 'react';
import { 
  CpuChipIcon,
  EyeIcon,
  MicrophoneIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  SparklesIcon,
  BeakerIcon,
  ChartBarIcon,
  LightBulbIcon,
  CommandLineIcon,
  MagnifyingGlassIcon,
  ClipboardDocumentCheckIcon,
  UserGroupIcon,
  BoltIcon,
  Cog6ToothIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

interface AgentCategory {
  id: string;
  name: string;
  icon: any;
  color: string;
  bgColor: string;
  borderColor: string;
  agents: Agent[];
}

interface Agent {
  id: string;
  name: string;
  description: string;
  capability: string;
  performance: {
    accuracy: string;
    speed: string;
    reduction: string;
  };
  status: 'active' | 'training' | 'ready';
}

const agentCategories: AgentCategory[] = [
  {
    id: 'vision',
    name: 'Vision Agents',
    icon: EyeIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    agents: [
      {
        id: 'medical-vision',
        name: 'Medical Image Analyzer',
        description: 'Detects abnormalities in X-rays, CT, MRI scans',
        capability: 'Pneumonia, tumors, fractures',
        performance: { accuracy: '98.5%', speed: '2.3s', reduction: '73%' },
        status: 'active'
      },
      {
        id: 'ocr-extractor',
        name: 'OCR Document Extractor',
        description: 'Extracts text from financial documents',
        capability: 'Invoices, receipts, statements',
        performance: { accuracy: '99.2%', speed: '1.1s', reduction: '80%' },
        status: 'active'
      },
      {
        id: 'object-detector',
        name: 'Object Detection Agent',
        description: 'Identifies and tracks objects in images/video',
        capability: '80+ object categories',
        performance: { accuracy: '97.8%', speed: '0.8s', reduction: '75%' },
        status: 'active'
      },
      {
        id: 'gesture-tracker',
        name: 'Gesture Recognition',
        description: '21-keypoint hand tracking and gesture classification',
        capability: 'Sign language, interactions',
        performance: { accuracy: '96.5%', speed: '60fps', reduction: '70%' },
        status: 'active'
      },
      {
        id: 'face-analyzer',
        name: 'Face Analysis Agent',
        description: 'Face detection, recognition, and emotion analysis',
        capability: 'Identity, emotions, age',
        performance: { accuracy: '99.1%', speed: '0.5s', reduction: '83%' },
        status: 'active'
      },
      {
        id: 'quality-inspector',
        name: 'Quality Inspection',
        description: 'Manufacturing defect detection',
        capability: 'Surface defects, assembly errors',
        performance: { accuracy: '97.2%', speed: '1.5s', reduction: '78%' },
        status: 'ready'
      }
    ]
  },
  {
    id: 'speech',
    name: 'Speech Agents',
    icon: MicrophoneIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    agents: [
      {
        id: 'medical-transcriber',
        name: 'Medical Transcription',
        description: 'Specialized medical dictation with terminology',
        capability: 'HIPAA compliant, medical terms',
        performance: { accuracy: '97.5%', speed: 'Real-time', reduction: '75%' },
        status: 'active'
      },
      {
        id: 'meeting-assistant',
        name: 'Meeting Assistant',
        description: 'Multi-speaker diarization and summarization',
        capability: 'Speaker ID, action items',
        performance: { accuracy: '95.8%', speed: '2x real-time', reduction: '78%' },
        status: 'active'
      },
      {
        id: 'voice-analyzer',
        name: 'Voice Analytics',
        description: 'Sentiment and emotion detection from voice',
        capability: 'Stress, satisfaction, intent',
        performance: { accuracy: '92.3%', speed: 'Real-time', reduction: '70%' },
        status: 'active'
      },
      {
        id: 'accent-normalizer',
        name: 'Accent Adaptation',
        description: 'Handles 50+ accents and dialects',
        capability: 'Global English variants',
        performance: { accuracy: '94.7%', speed: 'Real-time', reduction: '72%' },
        status: 'active'
      },
      {
        id: 'audio-classifier',
        name: 'Audio Event Detection',
        description: 'Identifies non-speech audio events',
        capability: 'Alarms, music, ambient sounds',
        performance: { accuracy: '96.2%', speed: '0.3s', reduction: '80%' },
        status: 'ready'
      }
    ]
  },
  {
    id: 'text',
    name: 'Text Agents',
    icon: DocumentTextIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    agents: [
      {
        id: 'intent-classifier',
        name: 'Intent Classification',
        description: 'Customer support ticket routing',
        capability: '100+ intent categories',
        performance: { accuracy: '96.8%', speed: '0.2s', reduction: '75%' },
        status: 'active'
      },
      {
        id: 'sentiment-analyzer',
        name: 'Sentiment Analysis',
        description: 'Multi-level sentiment detection',
        capability: 'Positive/negative/neutral + emotions',
        performance: { accuracy: '94.5%', speed: '0.1s', reduction: '70%' },
        status: 'active'
      },
      {
        id: 'entity-extractor',
        name: 'Named Entity Recognition',
        description: 'Extracts people, places, organizations',
        capability: 'PII detection, compliance',
        performance: { accuracy: '97.3%', speed: '0.3s', reduction: '73%' },
        status: 'active'
      },
      {
        id: 'summarizer',
        name: 'Document Summarizer',
        description: 'Creates concise summaries of long texts',
        capability: 'Abstractive & extractive',
        performance: { accuracy: '92.1%', speed: '2s', reduction: '85%' },
        status: 'active'
      },
      {
        id: 'translator',
        name: 'Multi-Language Translator',
        description: 'Translates between 100+ languages',
        capability: 'Context-aware translation',
        performance: { accuracy: '95.7%', speed: '1s', reduction: '90%' },
        status: 'ready'
      },
      {
        id: 'grammar-checker',
        name: 'Grammar & Style Checker',
        description: 'Professional writing assistance',
        capability: 'Grammar, clarity, tone',
        performance: { accuracy: '98.2%', speed: '0.5s', reduction: '60%' },
        status: 'training'
      }
    ]
  },
  {
    id: 'safety',
    name: 'Safety & Compliance',
    icon: ShieldCheckIcon,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    agents: [
      {
        id: 'content-moderator',
        name: 'Content Moderation',
        description: 'Detects inappropriate content',
        capability: 'NSFW, violence, hate speech',
        performance: { accuracy: '98.9%', speed: '0.1s', reduction: '95%' },
        status: 'active'
      },
      {
        id: 'pii-detector',
        name: 'PII Detection',
        description: 'Identifies and redacts sensitive information',
        capability: 'SSN, credit cards, addresses',
        performance: { accuracy: '99.5%', speed: '0.2s', reduction: '88%' },
        status: 'active'
      },
      {
        id: 'bias-checker',
        name: 'Bias Detection',
        description: 'Identifies potential bias in annotations',
        capability: 'Gender, race, age bias',
        performance: { accuracy: '93.7%', speed: '0.5s', reduction: '70%' },
        status: 'active'
      },
      {
        id: 'compliance-validator',
        name: 'Compliance Validator',
        description: 'Ensures regulatory compliance',
        capability: 'HIPAA, GDPR, CCPA',
        performance: { accuracy: '99.8%', speed: '1s', reduction: '80%' },
        status: 'active'
      }
    ]
  }
];

// Calculate totals
const totalAgents = agentCategories.reduce((sum, cat) => sum + cat.agents.length, 0);
const activeAgents = agentCategories.reduce((sum, cat) => 
  sum + cat.agents.filter(a => a.status === 'active').length, 0);
const avgAccuracy = agentCategories.reduce((sum, cat) => {
  const catAvg = cat.agents.reduce((s, a) => s + parseFloat(a.performance.accuracy), 0) / cat.agents.length;
  return sum + catAvg;
}, 0) / agentCategories.length;

export function AIAgentsArsenal() {
  const [selectedCategory, setSelectedCategory] = useState<string>('vision');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showDeployment, setShowDeployment] = useState(false);
  const [deploymentProgress, setDeploymentProgress] = useState(0);

  const activeCategory = agentCategories.find(c => c.id === selectedCategory);

  const handleDeploy = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowDeployment(true);
    setDeploymentProgress(0);

    // Simulate deployment
    const interval = setInterval(() => {
      setDeploymentProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 px-8 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
              <CpuChipIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-slate-900">
              26 AI Agents Arsenal
            </h1>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Our comprehensive suite of specialized AI agents across 
            <span className="font-semibold text-purple-600"> 4 modalities</span>, 
            delivering <span className="font-semibold text-green-600">70-75% efficiency gains</span>
          </p>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="text-4xl font-bold mb-2">{totalAgents}</div>
            <div className="text-blue-100">Total Agents</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="text-4xl font-bold mb-2">{activeAgents}</div>
            <div className="text-green-100">Active Now</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="text-4xl font-bold mb-2">{avgAccuracy.toFixed(1)}%</div>
            <div className="text-purple-100">Avg Accuracy</div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
            <div className="text-4xl font-bold mb-2">75%</div>
            <div className="text-orange-100">Time Saved</div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8">
          <div className="flex gap-4 mb-8">
            {agentCategories.map(category => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                    isActive
                      ? `${category.bgColor} ${category.borderColor} shadow-lg scale-105`
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <Icon className={`w-6 h-6 mx-auto mb-2 ${
                    isActive ? category.color : 'text-slate-500'
                  }`} />
                  <div className={`text-sm font-medium ${
                    isActive ? 'text-slate-900' : 'text-slate-600'
                  }`}>
                    {category.name}
                  </div>
                  <div className={`text-xs mt-1 ${
                    isActive ? 'text-slate-700' : 'text-slate-500'
                  }`}>
                    {category.agents.length} agents
                  </div>
                </button>
              );
            })}
          </div>

          {/* Agents Grid */}
          {activeCategory && (
            <div className="grid grid-cols-2 gap-6">
              {activeCategory.agents.map(agent => (
                <div
                  key={agent.id}
                  className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                    activeCategory.bgColor
                  } ${activeCategory.borderColor} hover:shadow-lg`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">
                        {agent.name}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {agent.description}
                      </p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      agent.status === 'active' 
                        ? 'bg-green-100 text-green-700'
                        : agent.status === 'training'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {agent.status}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-xs text-slate-500 mb-1">Capabilities</div>
                    <div className="text-sm font-medium text-slate-700">
                      {agent.capability}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div>
                      <div className="text-xs text-slate-500">Accuracy</div>
                      <div className="text-sm font-bold text-green-600">
                        {agent.performance.accuracy}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Speed</div>
                      <div className="text-sm font-bold text-blue-600">
                        {agent.performance.speed}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Reduction</div>
                      <div className="text-sm font-bold text-purple-600">
                        {agent.performance.reduction}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeploy(agent)}
                    disabled={agent.status !== 'active'}
                    className={`w-full py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      agent.status === 'active'
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-md hover:scale-105'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {agent.status === 'active' ? 'Deploy Agent' : 
                     agent.status === 'training' ? 'Training...' : 'Coming Soon'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Deployment Simulation */}
        {showDeployment && selectedAgent && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Deploying {selectedAgent.name}
              </h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full ${
                    deploymentProgress >= 25 ? 'bg-green-500' : 'bg-slate-300'
                  }`} />
                  <span className="text-sm text-slate-700">Initializing agent environment</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full ${
                    deploymentProgress >= 50 ? 'bg-green-500' : 'bg-slate-300'
                  }`} />
                  <span className="text-sm text-slate-700">Loading model weights</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full ${
                    deploymentProgress >= 75 ? 'bg-green-500' : 'bg-slate-300'
                  }`} />
                  <span className="text-sm text-slate-700">Configuring API endpoints</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full ${
                    deploymentProgress >= 100 ? 'bg-green-500' : 'bg-slate-300'
                  }`} />
                  <span className="text-sm text-slate-700">Agent ready for production</span>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Deployment Progress</span>
                  <span className="font-medium text-slate-900">{deploymentProgress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                    style={{ width: `${deploymentProgress}%` }}
                  />
                </div>
              </div>

              {deploymentProgress === 100 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 text-green-700">
                    <SparklesIcon className="w-5 h-5" />
                    <span className="font-medium">Agent Successfully Deployed!</span>
                  </div>
                  <p className="text-sm text-green-600 mt-2">
                    {selectedAgent.name} is now processing tasks with {selectedAgent.performance.accuracy} accuracy
                    and {selectedAgent.performance.reduction} time reduction.
                  </p>
                </div>
              )}

              <button
                onClick={() => {
                  setShowDeployment(false);
                  setSelectedAgent(null);
                  setDeploymentProgress(0);
                }}
                className="w-full py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors"
              >
                {deploymentProgress === 100 ? 'Close' : 'Cancel'}
              </button>
            </div>
          </div>
        )}

        {/* Agent Architecture Overview */}
        <div className="mt-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">Agent Architecture</h2>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <CommandLineIcon className="w-8 h-8 mb-3 text-blue-400" />
              <h3 className="font-semibold mb-2">Microservice Design</h3>
              <p className="text-sm text-slate-300">
                Each agent runs as an independent microservice with auto-scaling and load balancing
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <BoltIcon className="w-8 h-8 mb-3 text-yellow-400" />
              <h3 className="font-semibold mb-2">Real-time Processing</h3>
              <p className="text-sm text-slate-300">
                Sub-second latency with GPU acceleration and optimized inference pipelines
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <GlobeAltIcon className="w-8 h-8 mb-3 text-green-400" />
              <h3 className="font-semibold mb-2">API Integration</h3>
              <p className="text-sm text-slate-300">
                RESTful and gRPC APIs with comprehensive SDKs for seamless integration
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}