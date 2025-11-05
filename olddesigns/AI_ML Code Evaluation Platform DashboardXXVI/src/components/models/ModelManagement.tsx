import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ModelSelector } from './ModelSelector';
import { ModelFilters } from './ModelFilters';
import { ModelMetrics, MetricCard, ModelPerformanceChart, CostAnalysisChart, ModelScoreCard } from './ModelMetrics';
import { GPSNavigator } from './GPSNavigator';
import { ABTestManager } from './ABTestManager';
import { ModelActions } from './ModelActions';
import { RecommendationEngine } from './RecommendationEngine';
import { DollarSign, Target, Zap, Activity, Award, TrendingUp } from 'lucide-react';

// Model data
const modelProviders = [
  {
    id: 'openai',
    name: 'OpenAI',
    logo: '🤖',
    models: [
      {
        id: 'gpt-4',
        name: 'GPT-4',
        version: 'gpt-4-0125-preview',
        status: 'active' as const,
        pricing: 0.03,
        contextWindow: 128000,
        accuracy: 87.2,
        speed: 4.2,
        reliability: 94.5,
        lastEvaluation: '2 hours ago',
        totalEvaluations: 47,
        trend: 'up' as const
      },
      {
        id: 'gpt-4-turbo',
        name: 'GPT-4 Turbo',
        version: 'gpt-4-turbo-preview',
        status: 'active' as const,
        pricing: 0.01,
        contextWindow: 128000,
        accuracy: 89.1,
        speed: 3.8,
        reliability: 96.2,
        lastEvaluation: '5 hours ago',
        totalEvaluations: 23,
        trend: 'up' as const
      },
      {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5 Turbo',
        version: 'gpt-3.5-turbo-0125',
        status: 'active' as const,
        pricing: 0.002,
        contextWindow: 16385,
        accuracy: 75.8,
        speed: 2.1,
        reliability: 89.3,
        lastEvaluation: '1 day ago',
        totalEvaluations: 134,
        trend: 'down' as const
      }
    ]
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    logo: '🧠',
    models: [
      {
        id: 'claude-3-opus',
        name: 'Claude-3 Opus',
        version: 'claude-3-opus-20240229',
        status: 'active' as const,
        pricing: 0.075,
        contextWindow: 200000,
        accuracy: 91.3,
        speed: 5.1,
        reliability: 97.8,
        lastEvaluation: '3 hours ago',
        totalEvaluations: 31,
        trend: 'up' as const
      },
      {
        id: 'claude-3-sonnet',
        name: 'Claude-3 Sonnet',
        version: 'claude-3-sonnet-20240229',
        status: 'active' as const,
        pricing: 0.015,
        contextWindow: 200000,
        accuracy: 84.7,
        speed: 3.8,
        reliability: 96.2,
        lastEvaluation: '1 hour ago',
        totalEvaluations: 89,
        trend: 'up' as const
      },
      {
        id: 'claude-3-haiku',
        name: 'Claude-3 Haiku',
        version: 'claude-3-haiku-20240307',
        status: 'paused' as const,
        pricing: 0.0008,
        contextWindow: 200000,
        accuracy: 79.4,
        speed: 1.9,
        reliability: 94.1,
        lastEvaluation: '2 days ago',
        totalEvaluations: 67,
        trend: 'stable' as const
      }
    ]
  },
  {
    id: 'google',
    name: 'Google',
    logo: '💎',
    models: [
      {
        id: 'gemini-pro',
        name: 'Gemini Pro',
        version: 'gemini-pro-001',
        status: 'active' as const,
        pricing: 0.0005,
        contextWindow: 32768,
        accuracy: 79.9,
        speed: 5.1,
        reliability: 91.8,
        lastEvaluation: '4 hours ago',
        totalEvaluations: 56,
        trend: 'down' as const
      },
      {
        id: 'gemini-ultra',
        name: 'Gemini Ultra',
        version: 'gemini-ultra-001',
        status: 'inactive' as const,
        pricing: 0.05,
        contextWindow: 32768,
        accuracy: 88.2,
        speed: 6.3,
        reliability: 93.4,
        lastEvaluation: '1 week ago',
        totalEvaluations: 12,
        trend: 'stable' as const
      }
    ]
  }
];

const performanceHistory = [
  { date: 'Jan', gpt4: 85.2, claude3: 83.1, gemini: 78.9 },
  { date: 'Feb', gpt4: 86.1, claude3: 83.8, gemini: 79.2 },
  { date: 'Mar', gpt4: 86.8, claude3: 84.2, gemini: 79.5 },
  { date: 'Apr', gpt4: 87.0, claude3: 84.5, gemini: 79.7 },
  { date: 'May', gpt4: 87.2, claude3: 84.7, gemini: 79.9 }
];

const costAnalysis = [
  { model: 'GPT-4', cost: 245.60, evaluations: 47 },
  { model: 'Claude-3 Sonnet', cost: 89.23, evaluations: 89 },
  { model: 'Gemini Pro', cost: 15.78, evaluations: 56 },
  { model: 'GPT-3.5', cost: 34.12, evaluations: 134 }
];

export function ModelManagement() {
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    searchTerm: '',
    selectedProvider: 'all',
    selectedStatus: 'all',
    priceRange: [0, 1] as [number, number],
    accuracyRange: [0, 100] as [number, number]
  });

  // Sample recommendation criteria - in real app this would come from user input
  const [recommendationCriteria] = useState({
    task: 'coding' as const,
    priority: 'balanced' as const,
    constraints: {
      maxCost: 0.05,
      minAccuracy: 80
    }
  });

  const allModels = modelProviders.flatMap(provider => 
    provider.models.map(model => ({ ...model, provider: provider.name, providerLogo: provider.logo }))
  );

  const availableModels = modelProviders.flatMap(provider => 
    provider.models.map(model => ({ id: model.id, name: model.name }))
  );

  const filteredModels = allModels.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                         model.provider.toLowerCase().includes(filters.searchTerm.toLowerCase());
    const matchesProvider = filters.selectedProvider === 'all' || model.provider.toLowerCase() === filters.selectedProvider;
    const matchesStatus = filters.selectedStatus === 'all' || model.status === filters.selectedStatus;
    const matchesPrice = model.pricing >= filters.priceRange[0] && model.pricing <= filters.priceRange[1];
    const matchesAccuracy = model.accuracy >= filters.accuracyRange[0] && model.accuracy <= filters.accuracyRange[1];
    
    return matchesSearch && matchesProvider && matchesStatus && matchesPrice && matchesAccuracy;
  });

  const providers = Array.from(new Set(modelProviders.map(p => p.name)));

  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      selectedProvider: 'all',
      selectedStatus: 'all',
      priceRange: [0, 1],
      accuracyRange: [0, 100]
    });
  };

  const handleModelSelect = (modelId: string) => {
    setSelectedModel(modelId);
    if (!selectedModels.includes(modelId)) {
      setSelectedModels(prev => [...prev, modelId]);
    }
  };

  const handleCompareModels = (modelIds: string[]) => {
    console.log('Comparing models:', modelIds);
    // Implementation for model comparison
  };

  // Model Actions handlers
  const handleStartEvaluation = (modelIds: string[]) => {
    console.log('Starting evaluation for:', modelIds);
  };

  const handleViewDetails = (modelId: string) => {
    console.log('Viewing details for:', modelId);
  };

  const handleEditModel = (modelId: string) => {
    console.log('Editing model:', modelId);
  };

  const handleDeleteModel = (modelId: string) => {
    console.log('Deleting model:', modelId);
  };

  const handleToggleFavorite = (modelId: string) => {
    console.log('Toggling favorite:', modelId);
  };

  const handleConfigureModel = (modelId: string) => {
    console.log('Configuring model:', modelId);
  };

  const handleViewCostAnalysis = (modelIds: string[]) => {
    console.log('Viewing cost analysis for:', modelIds);
  };

  const handleViewPerformanceMetrics = (modelIds: string[]) => {
    console.log('Viewing performance metrics for:', modelIds);
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="models" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="models">Models</TabsTrigger>
          <TabsTrigger value="gps">Model GPS</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="ab-testing">A/B Testing</TabsTrigger>
          <TabsTrigger value="metrics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="models" className="space-y-6">
          {/* Filters */}
          <ModelFilters
            filters={filters}
            onFiltersChange={setFilters}
            providers={providers}
            onClearFilters={clearFilters}
          />

          {/* Model Selection */}
          <ModelSelector
            models={filteredModels}
            selectedModel={selectedModel}
            onModelSelect={handleModelSelect}
            onCompare={handleCompareModels}
          />

          {/* Model Actions */}
          <ModelActions
            selectedModels={selectedModels}
            onStartEvaluation={handleStartEvaluation}
            onCompareModels={handleCompareModels}
            onViewDetails={handleViewDetails}
            onEditModel={handleEditModel}
            onDeleteModel={handleDeleteModel}
            onToggleFavorite={handleToggleFavorite}
            onConfigureModel={handleConfigureModel}
            onViewCostAnalysis={handleViewCostAnalysis}
            onViewPerformanceMetrics={handleViewPerformanceMetrics}
          />
        </TabsContent>

        <TabsContent value="gps" className="space-y-6">
          <GPSNavigator
            onModelSelect={handleModelSelect}
            onCompareModels={handleCompareModels}
          />
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <RecommendationEngine
            criteria={recommendationCriteria}
            onRecommendationSelect={handleModelSelect}
            onCompareRecommendations={handleCompareModels}
          />
        </TabsContent>

        <TabsContent value="ab-testing" className="space-y-6">
          <ABTestManager availableModels={availableModels} />
        </TabsContent>

        <TabsContent value="metrics" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Total Models"
              value={allModels.length}
              icon={Target}
              description="Active and paused models"
            />
            <MetricCard
              title="Monthly Cost"
              value="$384.73"
              icon={DollarSign}
              change={-12.5}
              trend="down"
              description="↓ $54.83 from last month"
            />
            <MetricCard
              title="Avg Accuracy"
              value="85.2%"
              icon={Award}
              change={2.1}
              trend="up"
              description="↑ 1.8% from last month"
            />
            <MetricCard
              title="Total Evaluations"
              value="412"
              icon={Activity}
              change={18.7}
              trend="up"
              description="↑ 65 from last month"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModelPerformanceChart data={performanceHistory} />
            <CostAnalysisChart data={costAnalysis} />
          </div>

          {/* Model Scores */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <ModelScoreCard
              modelName="GPT-4 Turbo"
              scores={{
                accuracy: 89,
                speed: 85,
                reliability: 96,
                cost: 40,
                security: 88
              }}
            />
            <ModelScoreCard
              modelName="Claude-3 Sonnet"
              scores={{
                accuracy: 85,
                speed: 78,
                reliability: 94,
                cost: 75,
                security: 92
              }}
            />
            <ModelScoreCard
              modelName="Gemini Pro"
              scores={{
                accuracy: 80,
                speed: 88,
                reliability: 91,
                cost: 95,
                security: 82
              }}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Export as default for lazy loading
export default ModelManagement;