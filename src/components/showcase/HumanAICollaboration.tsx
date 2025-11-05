import React, { useState, useEffect } from 'react';
import { 
  BoltIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  ClockIcon,
  UserIcon,
  CpuChipIcon,
  ChartBarIcon,
  EyeIcon,
  BellIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';

interface Decision {
  id: string;
  title: string;
  description: string;
  priority: 'critical' | 'strategic' | 'informational';
  type: 'problem-definition' | 'architecture-validation' | 'quality-gate' | 'resource-allocation';
  estimatedTime: string;
  context: string;
  aiRecommendation: string;
  status: 'pending' | 'reviewed' | 'completed';
}

interface AttentionMetrics {
  focusTime: number;
  interruptionsBlocked: number;
  decisionsCompleted: number;
  efficiencyScore: number;
}

const sampleDecisions: Decision[] = [
  {
    id: '1',
    title: 'Training Performance Below Threshold',
    description: 'Medical imaging agent showing 91% accuracy, below 95% requirement',
    priority: 'critical',
    type: 'quality-gate',
    estimatedTime: '3-5 minutes',
    context: 'Current model architecture may need adjustment. Similar patterns seen in chest X-ray detection.',
    aiRecommendation: 'Increase model complexity or add data augmentation. Estimated fix time: 2 hours.',
    status: 'pending'
  },
  {
    id: '2',
    title: 'Architecture Validation Required',
    description: 'New speech recognition agent architecture needs strategic approval',
    priority: 'strategic',
    type: 'architecture-validation',
    estimatedTime: '2-3 minutes',
    context: 'Proposed transformer-based architecture with attention mechanisms for medical terminology.',
    aiRecommendation: 'Architecture aligns with business requirements. Recommend approval for implementation.',
    status: 'pending'
  },
  {
    id: '3',
    title: 'Resource Allocation Decision',
    description: 'GPU cluster needs expansion for parallel agent training',
    priority: 'strategic',
    type: 'resource-allocation',
    estimatedTime: '2 minutes',
    context: 'Current utilization at 95%. New financial document agent requires additional compute.',
    aiRecommendation: 'Add 4 A100 GPUs. Cost: $2,400/month. ROI positive within 6 weeks.',
    status: 'pending'
  }
];

export function HumanAICollaboration() {
  const [decisions, setDecisions] = useState<Decision[]>(sampleDecisions);
  const [focusMode, setFocusMode] = useState(false);
  const [metrics, setMetrics] = useState<AttentionMetrics>({
    focusTime: 0,
    interruptionsBlocked: 12,
    decisionsCompleted: 8,
    efficiencyScore: 94
  });
  const [activeDecision, setActiveDecision] = useState<Decision | null>(null);
  const [showAIWork, setShowAIWork] = useState(true);

  // Simulate focus time tracking
  useEffect(() => {
    if (focusMode) {
      const interval = setInterval(() => {
        setMetrics(prev => ({
          ...prev,
          focusTime: prev.focusTime + 1
        }));
      }, 60000); // Update every minute

      return () => clearInterval(interval);
    }
  }, [focusMode]);

  const handleDecision = (decisionId: string, action: 'approve' | 'modify' | 'reject') => {
    setDecisions(prev => prev.map(decision => {
      if (decision.id === decisionId) {
        return {
          ...decision,
          status: 'completed'
        };
      }
      return decision;
    }));

    setMetrics(prev => ({
      ...prev,
      decisionsCompleted: prev.decisionsCompleted + 1,
      efficiencyScore: Math.min(prev.efficiencyScore + 1, 100)
    }));

    setActiveDecision(null);
  };

  const getPriorityIcon = (priority: Decision['priority']) => {
    switch (priority) {
      case 'critical':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />;
      case 'strategic':
        return <InformationCircleIcon className="w-5 h-5 text-orange-600" />;
      case 'informational':
        return <CheckCircleIcon className="w-5 h-5 text-blue-600" />;
    }
  };

  const getPriorityColor = (priority: Decision['priority']) => {
    switch (priority) {
      case 'critical':
        return 'border-red-300 bg-red-50';
      case 'strategic':
        return 'border-orange-300 bg-orange-50';
      case 'informational':
        return 'border-blue-300 bg-blue-50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-teal-600 rounded-2xl mb-6">
            <BoltIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Human-AI Collaborative Intelligence
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Experience intelligent attention routing where AI agents handle routine tasks while 
            preserving human expertise for high-value strategic decisions. This system amplifies 
            human intelligence by eliminating cognitive overhead.
          </p>

          {/* Focus Mode Toggle */}
          <div className="flex items-center justify-center">
            <button
              onClick={() => setFocusMode(!focusMode)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                focusMode
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BoltIcon className="w-5 h-5" />
              <span>{focusMode ? 'Focus Mode Active' : 'Enable Focus Mode'}</span>
            </button>
          </div>
        </div>

        {/* Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <ClockIcon className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Focus Time Today</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.focusTime}m</div>
            <p className="text-sm text-slate-500">80% strategic decisions</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <BellIcon className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Interruptions Blocked</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.interruptionsBlocked}</div>
            <p className="text-sm text-slate-500">AI filtered routine tasks</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <CheckCircleIcon className="w-5 h-5 text-purple-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Decisions Completed</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.decisionsCompleted}</div>
            <p className="text-sm text-slate-500">High-value strategic choices</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center mb-2">
              <ChartBarIcon className="w-5 h-5 text-orange-600 mr-2" />
              <span className="text-sm font-medium text-slate-700">Efficiency Score</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{metrics.efficiencyScore}%</div>
            <p className="text-sm text-slate-500">vs 40% traditional approach</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Decision Queue */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Strategic Decision Queue</h2>
                <span className="text-sm text-slate-500">{decisions.filter(d => d.status === 'pending').length} pending</span>
              </div>

              <div className="space-y-4">
                {decisions.filter(d => d.status === 'pending').map((decision) => (
                  <div
                    key={decision.id}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${getPriorityColor(decision.priority)}`}
                    onClick={() => setActiveDecision(decision)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getPriorityIcon(decision.priority)}
                        <h3 className="font-semibold text-slate-900">{decision.title}</h3>
                      </div>
                      <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded">
                        {decision.estimatedTime}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-2">{decision.description}</p>
                    <div className="flex items-center text-xs text-slate-500">
                      <span className="bg-slate-100 px-2 py-1 rounded mr-2">
                        {decision.type.replace('-', ' ')}
                      </span>
                      <span>Requires strategic input</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Activity Monitor */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">AI Activity</h3>
                <button
                  onClick={() => setShowAIWork(!showAIWork)}
                  className="text-sm text-slate-500 hover:text-slate-700"
                >
                  {showAIWork ? 'Hide' : 'Show'}
                </button>
              </div>

              {showAIWork && (
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Processing 47 routine annotations</p>
                      <p className="text-xs text-slate-500">Medical imaging batch #1241</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Training speech agent v2.3</p>
                      <p className="text-xs text-slate-500">Progress: 67% complete</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Quality validation running</p>
                      <p className="text-xs text-slate-500">Financial document accuracy: 98.2%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Attention Amplification */}
            <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl p-6">
              <div className="flex items-center mb-4">
                <LightBulbIcon className="w-6 h-6 mr-2" />
                <h3 className="text-lg font-semibold">Attention Amplification</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-green-100">Human Time on Strategy</span>
                  <span className="font-semibold">80%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-100">AI Handles Routine</span>
                  <span className="font-semibold">90%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-100">Cognitive Load Reduction</span>
                  <span className="font-semibold">60%</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-green-400">
                <p className="text-sm text-green-100">
                  Traditional approach: Humans spend 90% time on routine tasks. 
                  Our system: Humans spend 90% time on strategic decisions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Decision Modal */}
        {activeDecision && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    {getPriorityIcon(activeDecision.priority)}
                    <h2 className="text-xl font-bold text-slate-900">{activeDecision.title}</h2>
                  </div>
                  <button
                    onClick={() => setActiveDecision(null)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-slate-600 mb-6">{activeDecision.description}</p>

                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Context</h3>
                    <p className="text-slate-600 bg-slate-50 p-3 rounded">{activeDecision.context}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">AI Recommendation</h3>
                    <div className="flex items-start space-x-3 bg-blue-50 p-3 rounded">
                      <CpuChipIcon className="w-5 h-5 text-blue-600 mt-0.5" />
                      <p className="text-slate-700">{activeDecision.aiRecommendation}</p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleDecision(activeDecision.id, 'approve')}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                  >
                    Approve & Execute
                  </button>
                  <button
                    onClick={() => handleDecision(activeDecision.id, 'modify')}
                    className="flex-1 bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
                  >
                    Modify Approach
                  </button>
                  <button
                    onClick={() => handleDecision(activeDecision.id, 'reject')}
                    className="flex-1 bg-slate-600 text-white py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}