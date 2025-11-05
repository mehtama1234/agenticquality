import React, { useState, useCallback, useEffect } from 'react';
import { 
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  CogIcon,
  RocketLaunchIcon,
  DocumentTextIcon,
  CodeBracketIcon,
  BeakerIcon,
  ChartBarIcon,
  AcademicCapIcon,
  ClockIcon,
  CpuChipIcon,
  ArrowRightIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

interface CreationStage {
  stage: 'gap_detection' | 'research' | 'validation' | 'creation' | 'deployment';
  progress: number;
  currentStep?: string;
}

interface ResearchItem {
  type: 'paper' | 'github' | 'api' | 'dataset';
  title: string;
  source: string;
  stars?: number;
  accuracy?: string;
  relevance: number;
}

const mockRequirements = [
  'Wash trading pattern detection',
  'Wallet clustering analysis', 
  'Cross-chain transaction monitoring',
  'DeFi protocol risk assessment',
  'Regulatory compliance reporting'
];

const mockResearchResults: ResearchItem[] = [
  {
    type: 'paper',
    title: 'Graph Neural Networks for Blockchain Analysis',
    source: 'Nature Machine Intelligence 2023',
    accuracy: '92% precision',
    relevance: 95
  },
  {
    type: 'github',
    title: 'bitcoin-transaction-analysis',
    source: 'MIT License',
    stars: 1247,
    relevance: 89
  },
  {
    type: 'api',
    title: 'Chainalysis API for Compliance',
    source: 'Commercial API',
    accuracy: '99.2% accuracy',
    relevance: 91
  },
  {
    type: 'dataset',
    title: 'Elliptic Bitcoin Dataset',
    source: 'Academic Research',
    accuracy: 'Benchmark standard',
    relevance: 88
  },
  {
    type: 'paper',
    title: 'Temporal Graph Networks for Crypto Analysis',
    source: 'ICML 2023',
    accuracy: '87% F1-score',
    relevance: 92
  }
];

const codeSnippets = [
  '# Generating GNN architecture for wash trading detection',
  'import torch',
  'import torch_geometric',
  'from temporal_gnn import TemporalGraphNet',
  '',
  'class WashTradingDetector(nn.Module):',
  '    def __init__(self, node_features, hidden_dim):',
  '        super().__init__()',
  '        self.gnn = TemporalGraphNet(node_features, hidden_dim)',
  '        self.classifier = nn.Linear(hidden_dim, 2)',
  '',
  '    def forward(self, x, edge_index, edge_attr, batch):',
  '        embeddings = self.gnn(x, edge_index, edge_attr)',
  '        return self.classifier(embeddings)'
];

export function DynamicAgentCreation() {
  const [creationState, setCreationState] = useState<CreationStage>({
    stage: 'gap_detection',
    progress: 0,
  });
  const [typedCode, setTypedCode] = useState<string[]>([]);
  const [showExpertValidation, setShowExpertValidation] = useState(false);

  const startCreationProcess = useCallback(() => {
    const stages = [
      { stage: 'research' as const, delay: 2000, progress: 25 },
      { stage: 'validation' as const, delay: 8000, progress: 50 },
      { stage: 'creation' as const, delay: 12000, progress: 85 },
      { stage: 'deployment' as const, delay: 18000, progress: 100 },
    ];

    stages.forEach(({ stage, delay, progress }) => {
      setTimeout(() => {
        setCreationState(prev => ({ ...prev, stage, progress }));
        
        if (stage === 'validation') {
          setShowExpertValidation(true);
        }
        
        if (stage === 'creation') {
          startCodeGeneration();
        }
      }, delay);
    });
  }, []);

  const startCodeGeneration = useCallback(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < codeSnippets.length) {
        setTypedCode(prev => [...prev, codeSnippets[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 300);
  }, []);

  const handleExpertApproval = useCallback(() => {
    setShowExpertValidation(false);
    setCreationState(prev => ({ ...prev, stage: 'creation', progress: 75 }));
    
    setTimeout(() => {
      startCodeGeneration();
    }, 500);
  }, [startCodeGeneration]);

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case 'gap_detection': return ExclamationTriangleIcon;
      case 'research': return MagnifyingGlassIcon;
      case 'validation': return CheckCircleIcon;
      case 'creation': return CogIcon;
      case 'deployment': return RocketLaunchIcon;
      default: return CogIcon;
    }
  };

  const renderGapDetection = () => (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
          Dynamic Agent Creation
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
          Upload cryptocurrency compliance guidelines and watch our system research, 
          design, and deploy a new AI agent in minutes - even for requirements we've never seen before.
        </p>
      </div>

      {/* Mock Upload */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-8">
        <div className="flex items-center justify-center mb-6">
          <div className="text-6xl">📄</div>
        </div>
        <div className="text-center">
          <h3 className="text-xl font-semibold text-slate-900 mb-3">
            Cryptocurrency Compliance Guidelines.pdf
          </h3>
          <p className="text-slate-600 mb-6">Analyzing novel requirements...</p>
          
          <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-blue-600 h-2 rounded-full w-full"></div>
          </div>
        </div>
      </div>

      {/* Gap Analysis Results */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-8 mb-8">
        <div className="flex items-center space-x-3 mb-6">
          <ExclamationTriangleIcon className="w-8 h-8 text-red-600" />
          <h2 className="text-2xl font-semibold text-red-900">Capability Gap Detected</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-red-900 mb-3">Missing Capabilities:</h3>
            <div className="space-y-2">
              {mockRequirements.map((req, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-red-800">{req}</span>
                  <span className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded">
                    No matching agent
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white border border-red-300 rounded-xl p-6">
            <h4 className="font-semibold text-red-900 mb-3">Coverage Analysis</h4>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">0%</div>
              <div className="text-red-700">Current Coverage</div>
              <p className="text-sm text-red-600 mt-2">
                Existing agents cannot handle crypto compliance requirements
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <div className="bg-green-100 border border-green-300 rounded-lg p-4 mb-6">
            <p className="text-green-800 font-medium">
              💡 Don't worry - we'll create these agents for you!
            </p>
          </div>
          
          <button
            onClick={startCreationProcess}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <RocketLaunchIcon className="w-6 h-6 mr-3" />
            Start Agent Creation
          </button>
        </div>
      </div>
    </div>
  );

  const renderResearchStage = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          AI Research in Action
        </h2>
        <p className="text-lg text-slate-600">
          Our AI is researching the latest techniques for cryptocurrency compliance
        </p>
      </div>

      {/* Research Dashboard */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <MagnifyingGlassIcon className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-semibold text-slate-900">Automated Research</h3>
          </div>
          
          <div className="text-sm text-slate-600">
            2 minutes of research completed
          </div>
        </div>

        {/* Live Research Updates */}
        <div className="bg-slate-50 rounded-xl p-6 mb-6">
          <div className="space-y-3">
            {[
              'Analyzing 47 research papers...',
              'Found 15 open-source implementations...',
              'Evaluating 8 commercial APIs...',
              'Ranking approaches by effectiveness...',
              'Research complete - 5 recommendations ready'
            ].map((update, index) => (
              <div key={index} className="flex items-center space-x-3 animate-fadeIn" style={{ animationDelay: `${index * 0.5}s` }}>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-slate-700">{update}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Research Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockResearchResults.map((item, index) => {
            const icons = {
              paper: DocumentTextIcon,
              github: CodeBracketIcon,
              api: CpuChipIcon,
              dataset: ChartBarIcon
            };
            const Icon = icons[item.type];
            
            return (
              <div key={index} className="border border-slate-200 rounded-xl p-4 hover:shadow-lg transition-shadow duration-200 animate-fadeIn" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="flex items-center space-x-2 mb-3">
                  <Icon className="w-5 h-5 text-blue-600" />
                  <span className="text-xs font-medium text-slate-600 uppercase tracking-wide">
                    {item.type}
                  </span>
                  <div className="ml-auto">
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      item.relevance >= 90 ? 'bg-green-100 text-green-800' :
                      item.relevance >= 80 ? 'bg-blue-100 text-blue-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {item.relevance}% relevant
                    </div>
                  </div>
                </div>
                
                <h4 className="font-semibold text-slate-900 mb-2 text-sm leading-tight">
                  {item.title}
                </h4>
                
                <div className="text-xs text-slate-600 mb-2">
                  {item.source}
                </div>
                
                <div className="flex items-center justify-between text-xs text-slate-500">
                  {item.stars && (
                    <span>⭐ {item.stars}</span>
                  )}
                  {item.accuracy && (
                    <span>{item.accuracy}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Recommendation */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl p-8">
        <div className="flex items-center space-x-3 mb-6">
          <CheckCircleIcon className="w-8 h-8 text-green-600" />
          <h3 className="text-2xl font-semibold text-slate-900">Top Recommendation</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h4 className="text-xl font-semibold text-slate-900 mb-3">
              Graph Neural Network Approach
            </h4>
            <p className="text-slate-700 mb-4">
              Temporal Graph Neural Networks with attention mechanism for wash trading detection. 
              Proven 92% accuracy on benchmark datasets with real-time processing capabilities.
            </p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium text-slate-900 mb-1">Pros:</div>
                <ul className="text-slate-600 space-y-1">
                  <li>• State-of-art accuracy</li>
                  <li>• Proven on benchmarks</li>
                  <li>• Real-time processing</li>
                </ul>
              </div>
              <div>
                <div className="font-medium text-slate-900 mb-1">Implementation:</div>
                <ul className="text-slate-600 space-y-1">
                  <li>• 2 weeks development</li>
                  <li>• Medium complexity</li>
                  <li>• High confidence</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">92%</div>
            <div className="text-slate-700 mb-4">Expected Accuracy</div>
            
            <div className="space-y-2 text-sm">
              <div className="bg-white rounded-lg p-2 border border-green-200">
                <AcademicCapIcon className="w-4 h-4 text-green-600 inline mr-2" />
                Multiple papers confirm
              </div>
              <div className="bg-white rounded-lg p-2 border border-green-200">
                <BeakerIcon className="w-4 h-4 text-green-600 inline mr-2" />
                Benchmark validated
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderValidationStage = () => (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Expert Validation Required
        </h2>
        <p className="text-lg text-slate-600">
          Please review our research recommendation before proceeding with agent creation
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recommendation Summary */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              Recommended Approach
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="font-medium text-blue-900 mb-2">Architecture</div>
                <div className="text-blue-800">Graph Neural Network with temporal features for wash trading detection</div>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="font-medium text-green-900 mb-2">Expected Performance</div>
                <div className="text-green-800">92% accuracy based on academic research and benchmark results</div>
              </div>
              
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="font-medium text-orange-900 mb-2">Implementation Timeline</div>
                <div className="text-orange-800">2 weeks development time with medium complexity</div>
              </div>
            </div>
          </div>

          {/* Expert Decision Interface */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              Your Decision
            </h3>
            
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-6">
              <div className="text-center">
                <div className="text-6xl mb-4">🤔</div>
                <p className="text-slate-700 mb-6">
                  Based on our research, this approach offers the best balance of 
                  accuracy, implementation complexity, and proven results.
                </p>
                
                <div className="text-sm text-slate-600 mb-6">
                  <ClockIcon className="w-4 h-4 inline mr-2" />
                  Decision time: ~30 seconds
                </div>
              </div>
            </div>

            {!showExpertValidation ? (
              <div className="text-center">
                <div className="animate-pulse">
                  <div className="text-slate-600">Expert reviewing...</div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <button
                  onClick={handleExpertApproval}
                  className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors duration-200"
                >
                  <CheckCircleIcon className="w-6 h-6" />
                  <span>Approve Recommendation</span>
                </button>
                
                <button
                  className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-300 transition-colors duration-200"
                >
                  <span>Request Alternative</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCreationStage = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Agent Creation in Progress
        </h2>
        <p className="text-lg text-slate-600">
          Generating code, architecture, and tests for your crypto compliance agent
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Code Generation */}
        <div className="bg-slate-900 rounded-2xl p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CodeBracketIcon className="w-6 h-6 text-green-400" />
            <h3 className="text-lg font-semibold text-white">Live Code Generation</h3>
          </div>
          
          <div className="bg-slate-800 rounded-lg p-4 font-mono text-sm overflow-auto max-h-96">
            {typedCode.map((line, index) => (
              <div key={index} className={`${
                line.startsWith('#') ? 'text-green-400' :
                line.startsWith('import') || line.startsWith('from') ? 'text-blue-400' :
                line.startsWith('class') || line.startsWith('def') ? 'text-yellow-400' :
                'text-slate-300'
              } animate-fadeIn`} style={{ animationDelay: `${index * 0.1}s` }}>
                {line || '\u00A0'}
              </div>
            ))}
            
            {typedCode.length < codeSnippets.length && (
              <div className="text-green-400 animate-pulse">▌</div>
            )}
          </div>
        </div>

        {/* Progress Overview */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Creation Steps</h3>
            
            <div className="space-y-4">
              {[
                { step: 'Requirements Analysis', status: 'completed', time: '30s' },
                { step: 'Architecture Design', status: 'completed', time: '45s' },
                { step: 'Code Generation', status: 'in_progress', time: '2m' },
                { step: 'Test Suite Creation', status: 'pending', time: '1m' },
                { step: 'Deployment Setup', status: 'pending', time: '30s' }
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    item.status === 'completed' ? 'bg-green-500' :
                    item.status === 'in_progress' ? 'bg-blue-500 animate-pulse' :
                    'bg-slate-300'
                  }`}></div>
                  
                  <div className="flex-1">
                    <div className={`font-medium ${
                      item.status === 'completed' ? 'text-green-700' :
                      item.status === 'in_progress' ? 'text-blue-700' :
                      'text-slate-500'
                    }`}>
                      {item.step}
                    </div>
                  </div>
                  
                  <div className="text-sm text-slate-500">
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Agent Specifications</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Agent Name:</span>
                <span className="font-medium">Crypto Wash Trading Detector</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Technology:</span>
                <span className="font-medium">Graph Neural Network</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Framework:</span>
                <span className="font-medium">PyTorch + PyG</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Training Data:</span>
                <span className="font-medium">Elliptic + Synthetic</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Expected Accuracy:</span>
                <span className="font-medium text-green-600">92%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDeploymentStage = () => (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <RocketLaunchIcon className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-4xl font-bold text-slate-900 mb-4">
          Agent Successfully Deployed!
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Your cryptocurrency compliance workflow is now ready with a brand new 
          AI agent created from scratch in just 8 minutes.
        </p>
      </div>

      {/* Agent Card */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200 rounded-2xl p-8 mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center">
            <CpuChipIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">AG-027</h3>
            <p className="text-lg text-slate-700">Cryptocurrency Wash Trading Detector</p>
          </div>
          <div className="ml-auto">
            <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">
              Ready for Production
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">92%</div>
            <div className="text-sm text-slate-600">Expected Accuracy</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">8min</div>
            <div className="text-sm text-slate-600">Creation Time</div>
          </div>
          
          <div className="bg-white rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">Ready</div>
            <div className="text-sm text-slate-600">Status</div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="bg-white rounded-xl p-6">
          <h4 className="font-semibold text-slate-900 mb-4">Technical Specifications</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Architecture:</span>
                <span className="font-medium">Temporal Graph Neural Network</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Framework:</span>
                <span className="font-medium">PyTorch + PyTorch Geometric</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Training:</span>
                <span className="font-medium">Elliptic Dataset + Synthetic Patterns</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">Deployment:</span>
                <span className="font-medium">Kubernetes + GPU</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Latency:</span>
                <span className="font-medium">&lt;100ms per transaction</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Confidence:</span>
                <span className="font-medium text-green-600">First-draft ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Metrics */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-8">
        <h3 className="text-xl font-semibold text-slate-900 mb-6 text-center">
          From "We Don't Do That" to Working Solution
        </h3>
        
        <div className="flex items-center justify-between">
          <div className="text-center">
            <div className="text-lg font-semibold text-red-600 mb-2">
              📋 Novel Requirements
            </div>
            <div className="text-sm text-slate-600">
              5 new capabilities needed
            </div>
          </div>
          
          <ArrowRightIcon className="w-8 h-8 text-slate-400" />
          
          <div className="text-center">
            <div className="text-lg font-semibold text-blue-600 mb-2">
              🔬 AI Research
            </div>
            <div className="text-sm text-slate-600">
              2 minutes automated analysis
            </div>
          </div>
          
          <ArrowRightIcon className="w-8 h-8 text-slate-400" />
          
          <div className="text-center">
            <div className="text-lg font-semibold text-orange-600 mb-2">
              ✅ Expert Approval
            </div>
            <div className="text-sm text-slate-600">
              30 seconds validation
            </div>
          </div>
          
          <ArrowRightIcon className="w-8 h-8 text-slate-400" />
          
          <div className="text-center">
            <div className="text-lg font-semibold text-green-600 mb-2">
              🚀 Working Agent
            </div>
            <div className="text-sm text-slate-600">
              5 minutes creation
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white text-lg font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
          <SparklesIcon className="w-6 h-6 mr-3" />
          Test Your New Agent
        </button>
        <p className="text-sm text-slate-600 mt-4">
          Your crypto compliance workflow is ready for deployment
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-red-50">
      {/* Progress Indicator */}
      {creationState.stage !== 'gap_detection' && (
        <div className="fixed top-20 left-0 right-0 z-30">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {React.createElement(getStageIcon(creationState.stage), { className: "w-5 h-5 text-blue-600" })}
                  <span className="font-medium text-slate-900 capitalize">
                    {creationState.stage.replace('_', ' ')}
                  </span>
                </div>
                <span className="text-sm text-slate-600">
                  {Math.round(creationState.progress)}% Complete
                </span>
              </div>
              
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${creationState.progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage Content */}
      {creationState.stage === 'gap_detection' && renderGapDetection()}
      {creationState.stage === 'research' && renderResearchStage()}
      {creationState.stage === 'validation' && renderValidationStage()}
      {creationState.stage === 'creation' && renderCreationStage()}
      {creationState.stage === 'deployment' && renderDeploymentStage()}
    </div>
  );
}