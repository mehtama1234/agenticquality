import React, { useState, useEffect } from 'react';
import { EvaluationPulse } from './EvaluationPulse';
import { OneNumberDashboard } from './OneNumberDashboard';
import { JourneyFlowVisualizer } from './JourneyFlowVisualizer';
import { SmartAlert } from './SmartAlert';
import { Eye, Brain, Zap, Users, TrendingUp, AlertCircle } from 'lucide-react';

export function IntuitiveEvaluationDashboard() {
  const [viewMode, setViewMode] = useState<'executive' | 'manager' | 'engineer'>('executive');
  const [liveMetrics, setLiveMetrics] = useState({
    health: 84.2,
    responseTime: 287,
    accuracy: 91.3,
    interactions: Array(100).fill(0).map(() => Math.random() * 100)
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        health: prev.health + (Math.random() - 0.5) * 0.5,
        responseTime: prev.responseTime + Math.floor((Math.random() - 0.5) * 20),
        accuracy: prev.accuracy + (Math.random() - 0.5) * 0.3,
        interactions: [...prev.interactions.slice(1), Math.random() * 100]
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const journeyStages = [
    {
      name: 'Discovery',
      completionRate: 95,
      dropRate: 5,
      ragContribution: 12,
      issues: ['Search relevance occasionally misses context'],
      fixes: {
        description: 'Enhance semantic search with context embeddings',
        impact: '+3% completion rate',
        autoFixAvailable: true
      }
    },
    {
      name: 'Selection',
      completionRate: 85,
      dropRate: 10,
      ragContribution: 28,
      issues: ['Product comparisons lack depth', 'Missing alternative suggestions'],
      fixes: {
        description: 'Improve product relationship mapping in knowledge graph',
        impact: '+8% completion rate',
        autoFixAvailable: true
      }
    },
    {
      name: 'Budget Discussion',
      completionRate: 55,
      dropRate: 30,
      ragContribution: 67,
      issues: ['Multi-hop reasoning fails for complex pricing', 'Cannot calculate totals with add-ons'],
      fixes: {
        description: 'Enhance financial calculation capabilities in Knowledge Graph',
        impact: '+15% completion, +$23k/month revenue',
        autoFixAvailable: true
      }
    },
    {
      name: 'Transaction',
      completionRate: 87,
      dropRate: 3,
      ragContribution: 8,
      issues: ['Occasional payment method confusion'],
      fixes: {
        description: 'Add payment method validation layer',
        impact: '+2% completion rate',
        autoFixAvailable: false
      }
    }
  ];

  const alerts = [
    {
      severity: 'critical' as const,
      title: 'Journey Completion Dropping',
      metric: { current: 55, target: 70 },
      rootCause: 'Knowledge Graph reasoning failures at Budget Discussion stage causing 67% of drops',
      impact: {
        revenue: '-$15.3k/month',
        customers: 384,
        completion: '-15%'
      },
      solution: {
        description: 'Deploy enhanced multi-hop reasoning for financial calculations',
        expectedImpact: '+15% completion, +$23k/month revenue',
        autoFixAvailable: true,
        confidence: 92
      }
    },
    {
      severity: 'warning' as const,
      title: 'Response Time Degradation',
      metric: { current: 287, target: 250, unit: 'ms' },
      rootCause: 'Knowledge Graph queries taking longer during peak hours',
      impact: {
        customers: 156,
        completion: '-3%'
      },
      solution: {
        description: 'Implement query caching and index optimization',
        expectedImpact: '-37ms latency, +3% satisfaction',
        autoFixAvailable: true,
        confidence: 88
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          AI Evaluation Command Center
        </h1>
        <div className="flex items-center justify-between">
          <p className="text-gray-600">Real-time system performance and insights</p>
          
          {/* View Mode Selector */}
          <div className="flex bg-white rounded-lg border p-1">
            <button
              onClick={() => setViewMode('executive')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                viewMode === 'executive' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Eye className="w-4 h-4 inline mr-2" />
              Executive
            </button>
            <button
              onClick={() => setViewMode('manager')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                viewMode === 'manager' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Manager
            </button>
            <button
              onClick={() => setViewMode('engineer')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                viewMode === 'engineer' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Brain className="w-4 h-4 inline mr-2" />
              Engineer
            </button>
          </div>
        </div>
      </div>

      {/* Executive View */}
      {viewMode === 'executive' && (
        <div className="space-y-6">
          {/* Main Score */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <OneNumberDashboard
                score={8.4}
                trend={2.1}
                breakdown={[
                  { label: 'Technical Excellence', value: 8.9, weight: 30 },
                  { label: 'Journey Completion', value: 7.8, weight: 35 },
                  { label: 'Business Impact', value: 8.5, weight: 35 }
                ]}
              />
            </div>
            <div className="lg:col-span-2">
              <EvaluationPulse
                health={liveMetrics.health}
                responseTime={liveMetrics.responseTime}
                accuracy={liveMetrics.accuracy}
                last100Interactions={liveMetrics.interactions}
              />
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-4 gap-4">
            <MetricCard
              label="Revenue Protected"
              value="$47.5k"
              trend={15.2}
              icon={<TrendingUp className="w-5 h-5" />}
              color="green"
            />
            <MetricCard
              label="Journey Success"
              value="55%"
              trend={-8.3}
              icon={<Users className="w-5 h-5" />}
              color="red"
            />
            <MetricCard
              label="AI Accuracy"
              value="91.3%"
              trend={2.1}
              icon={<Brain className="w-5 h-5" />}
              color="green"
            />
            <MetricCard
              label="Response Time"
              value="287ms"
              trend={-4.2}
              icon={<Zap className="w-5 h-5" />}
              color="yellow"
            />
          </div>
        </div>
      )}

      {/* Manager View */}
      {viewMode === 'manager' && (
        <div className="space-y-6">
          {/* Smart Alerts */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-red-600" />
              Active Issues Requiring Attention
            </h2>
            {alerts.map((alert, index) => (
              <SmartAlert
                key={index}
                {...alert}
                onAutoFix={() => console.log('Auto-fix initiated')}
                onDismiss={() => console.log('Alert dismissed')}
                onSnooze={(hours) => console.log(`Snoozed for ${hours} hours`)}
              />
            ))}
          </div>

          {/* Journey Flow */}
          <JourneyFlowVisualizer stages={journeyStages} />
        </div>
      )}

      {/* Engineer View */}
      {viewMode === 'engineer' && (
        <div className="space-y-6">
          {/* Technical Metrics */}
          <div className="grid grid-cols-2 gap-6">
            <TechnicalMetricPanel
              title="RAG Performance"
              metrics={[
                { label: 'Retrieval Precision', value: 89, unit: '%' },
                { label: 'Retrieval Recall', value: 85, unit: '%' },
                { label: 'Multi-hop Reasoning', value: 83, unit: '%' },
                { label: 'Hallucination Rate', value: 1.2, unit: '%' },
                { label: 'Token Efficiency', value: 76, unit: '%' }
              ]}
            />
            <TechnicalMetricPanel
              title="System Performance"
              metrics={[
                { label: 'P50 Latency', value: 287, unit: 'ms' },
                { label: 'P95 Latency', value: 512, unit: 'ms' },
                { label: 'P99 Latency', value: 1023, unit: 'ms' },
                { label: 'Error Rate', value: 0.3, unit: '%' },
                { label: 'Uptime', value: 99.97, unit: '%' }
              ]}
            />
          </div>

          {/* Detailed Journey Analysis */}
          <JourneyFlowVisualizer stages={journeyStages} />

          {/* Debug Console */}
          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
            <div className="mb-2">[2024-01-15 14:32:15] System Health Check</div>
            <div className="text-gray-400">├─ Knowledge Graph: OK (83% accuracy)</div>
            <div className="text-yellow-400">├─ RAG Pipeline: WARNING (high latency detected)</div>
            <div className="text-gray-400">├─ Agent Orchestrator: OK (5 agents active)</div>
            <div className="text-red-400">└─ Journey Tracker: CRITICAL (drop rate exceeds threshold)</div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper Components
function MetricCard({ label, value, trend, icon, color }: any) {
  const getTrendColor = () => {
    if (color === 'green') return 'text-green-600';
    if (color === 'red') return 'text-red-600';
    if (color === 'yellow') return 'text-yellow-600';
    return 'text-gray-600';
  };

  return (
    <div className="bg-white p-4 rounded-lg border shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-600">{label}</span>
        <span className={getTrendColor()}>{icon}</span>
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className={`text-sm ${getTrendColor()}`}>
        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
      </div>
    </div>
  );
}

function TechnicalMetricPanel({ title, metrics }: any) {
  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm">
      <h3 className="font-semibold mb-4">{title}</h3>
      <div className="space-y-3">
        {metrics.map((metric: any, index: number) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{metric.label}</span>
            <span className="font-mono font-medium">
              {metric.value}{metric.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}