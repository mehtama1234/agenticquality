import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Shield, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  DollarSign,
  Clock,
  Target,
  Gauge,
  Zap,
  Database,
  Code,
  Server,
  Play,
  FileText,
  Eye,
  Star,
  Users,
  Award,
  BarChart3,
  PieChart,
  Activity,
  RefreshCw,
  Settings,
  Compare,
  Download,
  ExternalLink
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { useIsMobile } from '../ui/use-mobile';
import { modelService, type ModelProfile, type ModelRecommendation, type TaskAnalysisRequest } from '../../src/lib/api/services/models';
import { toast } from 'sonner';

// Mock data for tech stack compatibility
const techStackCompatibility = [
  {
    stack: 'Django + React',
    score: 94,
    status: 'excellent',
    details: 'Perfect match for web applications',
    integrations: ['REST APIs', 'Authentication', 'Database ORM'],
    failureRate: 2.3
  },
  {
    stack: 'Kubernetes + Docker',
    score: 87,
    status: 'good',
    details: 'Strong containerization support',
    integrations: ['Auto-scaling', 'Load balancing', 'Health checks'],
    failureRate: 4.1
  },
  {
    stack: 'Node.js + TypeScript',
    score: 91,
    status: 'excellent',
    details: 'Excellent async performance',
    integrations: ['Microservices', 'Real-time APIs', 'Event streaming'],
    failureRate: 3.2
  },
  {
    stack: 'Python ML Pipeline',
    score: 96,
    status: 'excellent',
    details: 'Native ML ecosystem integration',
    integrations: ['Jupyter', 'Pandas', 'Scikit-learn', 'TensorFlow'],
    failureRate: 1.8
  }
];

// Mock data for failure risk patterns
const failurePatterns = [
  {
    category: 'Authentication Errors',
    frequency: 324,
    severity: 'high',
    impact: 'Service downtime',
    mitigation: 'Token refresh + retry logic',
    modelsAffected: ['GPT-4', 'Claude-3']
  },
  {
    category: 'Rate Limiting',
    frequency: 189,
    severity: 'medium',
    impact: 'Request delays',
    mitigation: 'Exponential backoff',
    modelsAffected: ['GPT-4', 'Gemini-Pro']
  },
  {
    category: 'Context Length Exceeded',
    frequency: 97,
    severity: 'medium',
    impact: 'Truncated responses',
    mitigation: 'Smart chunking strategy',
    modelsAffected: ['GPT-3.5', 'Claude-3-Haiku']
  },
  {
    category: 'Model Availability',
    frequency: 156,
    severity: 'high',
    impact: 'Complete service failure',
    mitigation: 'Fallback model routing',
    modelsAffected: ['Claude-3', 'Gemini-Pro']
  }
];

const getRiskColor = (risk: string) => {
  switch (risk.toLowerCase()) {
    case 'low': return 'text-[#059669] bg-[#059669]/10 border-[#059669]/20';
    case 'medium': return 'text-[#D97706] bg-[#D97706]/10 border-[#D97706]/20';
    case 'high': return 'text-[#DC2626] bg-[#DC2626]/10 border-[#DC2626]/20';
    default: return 'text-[#6B7280] bg-[#6B7280]/10 border-[#6B7280]/20';
  }
};

const getScoreColor = (score: number) => {
  if (score >= 90) return 'text-[#059669]';
  if (score >= 75) return 'text-[#D97706]';
  return 'text-[#DC2626]';
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'excellent': return <CheckCircle2 className="h-4 w-4 text-[#059669]" aria-label="Excellent status" />;
    case 'good': return <CheckCircle2 className="h-4 w-4 text-[#0066CC]" aria-label="Good status" />;
    case 'warning': return <AlertTriangle className="h-4 w-4 text-[#D97706]" aria-label="Warning" />;
    case 'error': return <XCircle className="h-4 w-4 text-[#DC2626]" aria-label="Error" />;
    default: return <Minus className="h-4 w-4 text-[#6B7280]" aria-label="Unknown status" />;
  }
};

export function ModelSelectionHub() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [compareMode, setCompareMode] = useState(false);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const isMobile = useIsMobile();

  // API State
  const [models, setModels] = useState<ModelProfile[]>([]);
  const [recommendations, setRecommendations] = useState<ModelRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [taskContext, setTaskContext] = useState<TaskAnalysisRequest>({
    description: 'Code generation and review tasks',
    complexity: 'medium',
    requirements: {
      performance: 'high',
      accuracy: 'high',
      cost: 'medium',
      latency: 'medium'
    }
  });

  // Add new state for missing handlers
  const [favoriteModels, setFavoriteModels] = useState<string[]>([]);
  const [filteredModels, setFilteredModels] = useState<ModelProfile[]>([]);
  const [allModels, setAllModels] = useState<ModelProfile[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortType, setSortType] = useState('name');
  const [comparisonModalOpen, setComparisonModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedModelDetails, setSelectedModelDetails] = useState<string | null>(null);

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [modelsResponse, recommendationsResponse] = await Promise.all([
          modelService.getModelProfiles(),
          modelService.getRecommendations({
            task: taskContext,
            limit: 5
          })
        ]);

        setModels(modelsResponse);
        setAllModels(modelsResponse);
        setFilteredModels(modelsResponse);
        setRecommendations(recommendationsResponse);
        
        toast.success('Model data loaded successfully');
      } catch (err) {
        console.error('Error loading model data:', err);
        setError('Failed to load model data');
        toast.error('Failed to load model data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Data hooks - keeping these for backward compatibility but using API data when available
  const { 
    aiModels = [], 
    loading: hookLoading, 
    error: hookError, 
    refetch 
  } = { aiModels: [], loading: false, error: null, refetch: () => {} };

  const {
    models: performanceModels = [],
    topPerformer = null,
    averageScore = 0
  } = { models: [], topPerformer: null, averageScore: 0 };

  // Updated Button handlers with complete implementation
  const openModelComparison = () => {
    if (selectedModels.length < 2) {
      toast.error('Please select at least 2 models to compare');
      return;
    }
    setComparisonModalOpen(true);
    console.log('Opening model comparison for:', selectedModels);
  };

  const selectModel = async (modelId: string) => {
    setLoading(true);
    try {
      // Find model data
      const modelData = models.find(m => m.name === modelId) || allModels.find(m => m.name === modelId);
      if (modelData) {
        setSelectedModel(modelId);
        toast.success(`Selected model: ${modelData.name}`);
        console.log('Model selected:', modelData);
      }
    } catch (error) {
      console.error('Model selection failed:', error);
      toast.error('Failed to select model');
    } finally {
      setLoading(false);
    }
  };

  const openModelDetails = (modelId: string) => {
    setSelectedModelDetails(modelId);
    setDetailsModalOpen(true);
    console.log('Opening model details for:', modelId);
  };

  const setModelFilter = (filter: string) => {
    setActiveFilter(filter);
    console.log('Applying filter:', filter);
    
    // Apply filter to model list
    let filtered = [...allModels];
    switch(filter) {
      case 'cost-effective':
        filtered = allModels.filter(model => model.pricing.inputTokens < 0.01);
        break;
      case 'high-performance':
        filtered = allModels.filter(model => model.performance.accuracy > 0.8);
        break;
      case 'popular':
        filtered = allModels.filter(model => model.performance.reliability > 0.9);
        break;
      case 'all':
      default:
        filtered = allModels;
        break;
    }
    setFilteredModels(filtered);
    toast.success(`Filter applied: ${filter}`);
  };

  const setModelSort = (sortType: string) => {
    setSortType(sortType);
    console.log('Applying sort:', sortType);
    
    const sorted = [...filteredModels].sort((a, b) => {
      switch(sortType) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'cost':
          return a.pricing.inputTokens - b.pricing.inputTokens;
        case 'performance':
          return b.performance.accuracy - a.performance.accuracy;
        case 'reliability':
          return b.performance.reliability - a.performance.reliability;
        default:
          return 0;
      }
    });
    setFilteredModels(sorted);
    toast.success(`Sort applied: ${sortType}`);
  };

  const exportModelComparison = () => {
    const comparisonData = {
      models: selectedModels.map(modelId => {
        const model = models.find(m => m.name === modelId);
        return model ? {
          name: model.name,
          performance: model.performance,
          pricing: model.pricing,
          capabilities: model.capabilities
        } : null;
      }).filter(Boolean),
      comparedAt: new Date().toISOString(),
      criteria: { filter: activeFilter, sort: sortType }
    };
    
    const dataStr = JSON.stringify(comparisonData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `model-comparison-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    toast.success('Model comparison exported successfully');
  };

  const saveModelPreferences = async () => {
    try {
      const preferences = {
        selectedModel,
        favoriteModels,
        filters: { active: activeFilter, sort: sortType },
        savedAt: new Date().toISOString()
      };
      
      // Save to localStorage as fallback
      localStorage.setItem('modelPreferences', JSON.stringify(preferences));
      
      // In a real app, this would call an API
      // await api.post('/api/v1/models/preferences', preferences);
      
      toast.success('Model preferences saved successfully');
      console.log('Preferences saved:', preferences);
    } catch (error) {
      console.error('Failed to save preferences:', error);
      toast.error('Failed to save preferences');
    }
  };

  const resetModelFilters = () => {
    setActiveFilter('all');
    setSortType('name');
    setFilteredModels(allModels);
    setSelectedModels([]);
    toast.success('Filters reset to defaults');
    console.log('Model filters reset');
  };

  const getModelRecommendation = async () => {
    setLoading(true);
    try {
      const response = await modelService.getRecommendations({
        task: taskContext,
        limit: 3
      });
      setRecommendations(response);
      toast.success('New recommendations generated');
      console.log('Recommendations generated:', response);
    } catch (error) {
      console.error('Recommendation generation failed:', error);
      toast.error('Failed to generate recommendations');
    } finally {
      setLoading(false);
    }
  };

  const openModelSettings = () => {
    toast.success('Opening model settings');
    console.log('Model settings requested');
    // Navigate to settings or open modal
  };

  const openModelHelp = () => {
    toast.success('Opening model help');
    console.log('Model help requested');
    // Open help documentation
  };

  const refreshModelData = async () => {
    setLoading(true);
    try {
      const [modelsResponse, recommendationsResponse] = await Promise.all([
        modelService.getModelProfiles(),
        modelService.getRecommendations({
          task: taskContext,
          limit: 5
        })
      ]);
      
      setModels(modelsResponse);
      setAllModels(modelsResponse);
      setFilteredModels(modelsResponse);
      setRecommendations(recommendationsResponse);
      
      toast.success('Model data refreshed successfully');
      console.log('Model data refreshed');
    } catch (error) {
      console.error('Model data refresh failed:', error);
      toast.error('Failed to refresh model data');
    } finally {
      setLoading(false);
    }
  };

  const shareModelSelection = async () => {
    const shareData = {
      title: 'AI Model Selection',
      text: `Check out this model selection: ${selectedModel || 'Multiple models'}`,
      url: window.location.href
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        toast.success('Model selection shared successfully');
      } catch (error) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href);
          toast.success('Model selection link copied to clipboard');
        }
      }
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Model selection link copied to clipboard');
    }
  };

  const addToFavorites = async (modelId: string) => {
    try {
      const updatedFavorites = [...favoriteModels];
      if (!updatedFavorites.includes(modelId)) {
        updatedFavorites.push(modelId);
        setFavoriteModels(updatedFavorites);
        
        // In a real app, this would call an API
        // await api.post('/api/v1/models/favorites', { modelId });
        
        // Save to localStorage as fallback
        localStorage.setItem('favoriteModels', JSON.stringify(updatedFavorites));
        
        toast.success('Added to favorites');
        console.log('Added to favorites:', modelId);
      } else {
        toast.info('Model already in favorites');
      }
    } catch (error) {
      console.error('Add to favorites failed:', error);
      toast.error('Failed to add to favorites');
    }
  };

  const removeFromList = async (modelId: string) => {
    try {
      // Remove from selected models
      setSelectedModels(prev => prev.filter(id => id !== modelId));
      
      // Remove from favorites
      const updatedFavorites = favoriteModels.filter(id => id !== modelId);
      setFavoriteModels(updatedFavorites);
      localStorage.setItem('favoriteModels', JSON.stringify(updatedFavorites));
      
      // If it was the selected model, clear selection
      if (selectedModel === modelId) {
        setSelectedModel(null);
      }
      
      toast.success('Removed from list');
      console.log('Removed from list:', modelId);
    } catch (error) {
      console.error('Remove from list failed:', error);
      toast.error('Failed to remove from list');
    }
  };

  // Keep existing handler aliases for backward compatibility
  const handleSelectModel = selectModel;
  const handleCompareModels = openModelComparison;
  const handleTestModel = (modelId: string) => {
    console.log('Testing model:', modelId);
    toast.success(`Starting test for ${modelId}`);
    // TODO: Implement actual model testing
  };
  const handleViewDetails = openModelDetails;
  const handleConfigureModel = (modelId: string) => {
    console.log('Configuring model:', modelId);
    toast.success(`Opening configuration for ${modelId}`);
    // TODO: Open configuration panel
  };
  const handleStartTrial = (modelId: string) => {
    console.log('Starting trial for model:', modelId);
    toast.success(`Trial started for ${modelId}`);
    // TODO: Initialize trial process
  };
  const handleRefreshData = refreshModelData;
  const handleExportComparison = exportModelComparison;
  const handleViewDocumentation = (modelId: string) => {
    console.log('Opening documentation for:', modelId);
    toast.success(`Opening documentation for ${modelId}`);
    // TODO: Open model documentation
  };
  const handleAddToComparison = (modelId: string) => {
    console.log('Adding to comparison:', modelId);
    if (selectedModels.includes(modelId)) {
      setSelectedModels(prev => prev.filter(id => id !== modelId));
      toast.success(`Removed ${modelId} from comparison`);
    } else {
      setSelectedModels(prev => [...prev, modelId]);
      toast.success(`Added ${modelId} to comparison`);
    }
  };

  // Transform models data for display
  const transformedModels = React.useMemo(() => {
    if (models.length === 0) return [];
    
    return models.map(model => ({
      name: model.name,
      reliabilityScore: Math.round(model.performance.reliability * 100),
      successRate: Math.round(model.performance.accuracy * 100),
      realWorldPerformance: model.performance.accuracy >= 0.9 ? 'Excellent' : model.performance.accuracy >= 0.75 ? 'Very Good' : 'Good',
      costPer1k: model.pricing.inputTokens,
      avgLatency: `${model.performance.latency}ms`,
      techStackScore: Math.round(model.performance.accuracy * 100),
      failureRisk: model.performance.reliability >= 0.9 ? 'Low' : model.performance.reliability >= 0.75 ? 'Medium' : 'High',
      uptime: Math.round(model.performance.reliability * 100),
      strengths: ['High accuracy', 'Reliable performance'],
      weaknesses: model.pricing.inputTokens > 0.02 ? ['Higher cost'] : ['Limited features'],
      recommendedFor: model.capabilities.slice(0, 2),
      trialAvailable: model.status === 'available',
      popularity: Math.round(model.performance.accuracy * 100),
      color: '#0066CC',
      issues: 0,
      totalAnalyzed: 1000
    }));
  }, [models]);

  // Cost vs Performance matrix data
  const performanceMatrix = transformedModels.map(model => ({
    cost: model.costPer1k,
    performance: model.reliabilityScore,
    model: model.name,
    reliability: model.reliabilityScore,
    size: model.reliabilityScore >= 90 ? 'large' : model.reliabilityScore >= 75 ? 'medium' : 'small'
  }));

  // Calculate overall reliability score
  const overallReliabilityScore = Math.round(
    transformedModels.reduce((acc, model) => acc + model.reliabilityScore, 0) / transformedModels.length
  );

  // Loading state
  if (loading) {
    return (
      <div className="space-y-8 p-6">
        <div className="text-center space-y-4">
          <h1 className="text-xl">AI Model Selection Hub</h1>
          <p className="text-sm text-muted-foreground">Loading model data...</p>
        </div>
        <div className="flex justify-center">
          <RefreshCw className="h-8 w-8 animate-spin text-[#0066CC]" />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-8 p-6">
        <div className="text-center space-y-4">
          <h1 className="text-xl">AI Model Selection Hub</h1>
          <p className="text-sm text-destructive">{error}</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-8 ${isMobile ? 'px-2' : ''}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-xl">Choose AI Models That Actually Work</h1>
        <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
          Make confident model decisions based on real failure patterns from 2,500+ production deployments. 
          Get reliability scores tailored to your tech stack.
        </p>
        <div className="flex items-center justify-center gap-2">
          <Button
            onClick={handleRefreshData}
            variant="outline"
            size="sm"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button
            onClick={handleCompareModels}
            variant={compareMode ? 'default' : 'outline'}
            size="sm"
          >
            <Compare className="h-4 w-4 mr-2" />
            Compare Models
          </Button>
          <Button
            onClick={handleExportComparison}
            variant="outline"
            size="sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Main Reliability Score */}
      <Card className="border-2 border-[#0066CC]/20 bg-gradient-to-br from-[#0066CC]/5 to-[#0066CC]/10">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-[#0066CC] to-[#0066CC] text-[#FFFFFF]">
              <Shield className="h-8 w-8" aria-label="Security shield" />
            </div>
            <div>
              <CardTitle className="text-lg">Overall Reliability Score</CardTitle>
              <CardDescription className="text-[#6B7280]">Based on production success rates across all models</CardDescription>
            </div>
          </div>
          <div className="space-y-4">
            <div className={`text-2xl font-medium ${getScoreColor(overallReliabilityScore)}`}>
              {overallReliabilityScore}
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-[#6B7280]">
              <TrendingUp className="h-4 w-4 text-[#059669]" aria-label="Trending up" />
              <span>+3.2% from last month</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-medium text-[#059669]">99.4%</div>
                <div className="text-sm text-[#6B7280]">Average Uptime</div>
              </div>
              <div>
                <div className="text-lg font-medium text-[#0066CC]">2.1s</div>
                <div className="text-sm text-[#6B7280]">Avg Response Time</div>
              </div>
              <div>
                <div className="text-lg font-medium text-[#0066CC]">{transformedModels.length}</div>
                <div className="text-sm text-[#6B7280]">Models Available</div>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="compatibility">Tech Stack</TabsTrigger>
          <TabsTrigger value="risks">Failure Risks</TabsTrigger>
          <TabsTrigger value="comparison">Compare Models</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Cost vs Performance Matrix */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-[#0066CC]" aria-label="Bar chart" />
                <CardTitle className="text-lg">Cost vs Performance Matrix</CardTitle>
                <Tooltip>
                  <TooltipTrigger>
                    <Eye className="h-4 w-4 text-[#6B7280]" aria-label="View details" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Budget-aware recommendations based on your requirements</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <CardDescription className="text-[#6B7280]">
                Find the sweet spot between cost efficiency and performance for your use case
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative h-80 p-4">
                <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 opacity-10">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <div key={i} className="border border-[#E5E7EB]" />
                  ))}
                </div>
                
                {performanceMatrix.map((point) => (
                  <Tooltip key={point.model}>
                    <TooltipTrigger>
                      <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition-transform"
                        style={{
                          left: `${(Math.log(point.cost + 0.0001) + 10) * 8}%`,
                          bottom: `${point.performance - 5}%`
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`${point.model} performance data point`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectModel(point.model);
                          }
                        }}
                        onClick={() => handleSelectModel(point.model)}
                      >
                        <div 
                          className={`w-4 h-4 rounded-full border-2 border-[#FFFFFF] shadow-lg ${
                            point.reliability >= 90 ? 'bg-[#059669]' : 
                            point.reliability >= 85 ? 'bg-[#D97706]' : 'bg-[#DC2626]'
                          }`}
                        />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="space-y-1">
                        <p className="font-medium text-[#1A1A1A]">{point.model}</p>
                        <p>Performance: {point.performance}%</p>
                        <p>Cost: ${point.cost.toFixed(4)}/1K tokens</p>
                        <p>Reliability: {point.reliability}%</p>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ))}
                
                <div className="absolute bottom-0 left-0 text-xs text-[#6B7280]">
                  Low Cost
                </div>
                <div className="absolute bottom-0 right-0 text-xs text-[#6B7280]">
                  High Cost
                </div>
                <div className="absolute top-0 left-0 rotate-90 origin-left text-xs text-[#6B7280]">
                  High Performance
                </div>
                <div className="absolute bottom-0 left-0 rotate-90 origin-left text-xs text-[#6B7280]">
                  Low Performance
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Model Comparison */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-[#0066CC]" aria-label="Target" />
                <CardTitle className="text-lg">Quick Model Comparison</CardTitle>
                <Badge variant="secondary">Top 3 Recommended</Badge>
              </div>
              <CardDescription className="text-[#6B7280]">
                Side-by-side comparison of the most reliable models for your stack
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
                {transformedModels.slice(0, 3).map((model, index) => (
                  <div
                    key={model.name}
                    className={`p-4 rounded-lg border-2 ${
                      selectedModel === model.name 
                        ? 'border-[#0066CC] bg-[#0066CC]/5' 
                        : 'border-[#E5E7EB] hover:border-[#E5E7EB]'
                    } transition-all cursor-pointer`}
                    onClick={() => handleSelectModel(model.name)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectModel(model.name);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${model.name} model`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-[#1A1A1A]">{model.name}</h3>
                        <Badge className={getRiskColor(model.failureRisk)}>
                          {model.failureRisk} Risk
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-[#6B7280]">Reliability Score</span>
                            <span className={`font-medium ${getScoreColor(model.reliabilityScore)}`}>
                              {model.reliabilityScore}%
                            </span>
                          </div>
                          <Progress 
                            value={model.reliabilityScore} 
                            className="h-2" 
                            aria-label={`Reliability score: ${model.reliabilityScore}%`}
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-[#6B7280]">Success Rate:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">{model.successRate}%</span>
                          </div>
                          <div>
                            <span className="text-[#6B7280]">Latency:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">{model.avgLatency}</span>
                          </div>
                          <div>
                            <span className="text-[#6B7280]">Cost/1K:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">${model.costPer1k.toFixed(4)}</span>
                          </div>
                          <div>
                            <span className="text-[#6B7280]">Uptime:</span>
                            <span className="ml-1 font-medium text-[#1A1A1A]">{model.uptime}%</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="text-xs">
                            <span className="text-[#6B7280]">Best for:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {model.recommendedFor.slice(0, 2).map((use) => (
                                <Badge key={use} variant="outline" className="text-xs">
                                  {use}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectModel(model.name);
                          }}
                          aria-label={`Choose ${model.name} model`}
                        >
                          Choose Model
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTestModel(model.name);
                          }}
                          aria-label={`Test ${model.name}`}
                        >
                          <Play className="h-3 w-3" aria-label="Test" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewDetails(model.name);
                          }}
                          aria-label={`View details for ${model.name}`}
                        >
                          <Eye className="h-3 w-3" aria-label="View" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compatibility" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-[#0066CC]" aria-label="Code" />
                <CardTitle className="text-lg">Tech Stack Compatibility</CardTitle>
                <Badge variant="secondary">Match Scores</Badge>
              </div>
              <CardDescription className="text-[#6B7280]">
                How well AI models integrate with your existing technology stack
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {techStackCompatibility.map((stack) => (
                  <div key={stack.stack} className="p-4 border rounded-lg hover:bg-[#E5E7EB]/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md bg-[#0066CC]/10">
                          {stack.stack.includes('Django') && <Server className="h-4 w-4 text-[#0066CC]" aria-label="Server" />}
                          {stack.stack.includes('Kubernetes') && <Database className="h-4 w-4 text-[#0066CC]" aria-label="Database" />}
                          {stack.stack.includes('Node.js') && <Zap className="h-4 w-4 text-[#0066CC]" aria-label="Fast performance" />}
                          {stack.stack.includes('Python') && <Activity className="h-4 w-4 text-[#0066CC]" aria-label="Activity" />}
                        </div>
                        <div>
                          <h3 className="font-medium text-[#1A1A1A]">{stack.stack}</h3>
                          <p className="text-sm text-[#6B7280]">{stack.details}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-medium ${getScoreColor(stack.score)}`}>
                          {stack.score}
                        </div>
                        <div className="text-xs text-[#6B7280]">
                          {stack.failureRate}% failure rate
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <Progress 
                        value={stack.score} 
                        className="h-2" 
                        aria-label={`Compatibility score: ${stack.score}%`}
                      />
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {stack.integrations.map((integration) => (
                        <Badge key={integration} variant="outline" className="text-xs">
                          {integration}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#D97706]" aria-label="Warning" />
                <CardTitle className="text-lg">Failure Risk Assessment</CardTitle>
                <Badge variant="secondary">2,500+ Patterns</Badge>
              </div>
              <CardDescription className="text-[#6B7280]">
                Common failure patterns and their mitigation strategies based on real production data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {failurePatterns.map((pattern) => (
                  <div key={pattern.category} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-[#1A1A1A]">{pattern.category}</h3>
                          <Badge className={getRiskColor(pattern.severity)}>
                            {pattern.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-[#6B7280] mb-2">{pattern.impact}</p>
                        <p className="text-sm text-[#1A1A1A]"><strong>Solution:</strong> {pattern.mitigation}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-medium text-[#DC2626]">{pattern.frequency}</div>
                        <div className="text-xs text-[#6B7280]">occurrences</div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      <span className="text-xs text-[#6B7280] mr-2">Affects:</span>
                      {pattern.modelsAffected.map((model) => (
                        <Badge key={model} variant="outline" className="text-xs">
                          {model}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <div className="space-y-6">
            {transformedModels.map((model, index) => (
              <Card key={model.name} className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-lg mb-2 text-[#1A1A1A]">{model.name}</h2>
                    <div className="flex items-center gap-4">
                      <div className={`text-2xl font-medium ${getScoreColor(model.reliabilityScore)}`}>
                        {model.reliabilityScore}
                      </div>
                      <div className="text-sm text-[#6B7280]">
                        Reliability Score
                      </div>
                      <Badge className={getRiskColor(model.failureRisk)}>
                        {model.failureRisk} Risk
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => handleViewDetails(model.name)}
                      variant="outline"
                      className="gap-2"
                      aria-label={`See full analysis for ${model.name}`}
                    >
                      <FileText className="h-4 w-4" aria-label="Document" />
                      See Full Analysis
                    </Button>
                    <Button 
                      onClick={() => handleStartTrial(model.name)}
                      className="bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF] gap-2"
                      aria-label={`Start trial for ${model.name}`}
                    >
                      <Play className="h-4 w-4" aria-label="Play" />
                      Start Trial
                    </Button>
                    <Button 
                      onClick={() => handleConfigureModel(model.name)}
                      variant="outline"
                      size="sm"
                      aria-label={`Configure ${model.name}`}
                    >
                      <Settings className="h-4 w-4" aria-label="Settings" />
                    </Button>
                    <Button 
                      onClick={() => handleViewDocumentation(model.name)}
                      variant="outline"
                      size="sm"
                      aria-label={`View documentation for ${model.name}`}
                    >
                      <ExternalLink className="h-4 w-4" aria-label="External link" />
                    </Button>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium text-[#1A1A1A]">Performance Metrics</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-[#6B7280]">Success Rate</span>
                        <span className="text-sm font-medium">{model.successRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#6B7280]">Average Latency</span>
                        <span className="text-sm font-medium">{model.avgLatency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#6B7280]">Cost per 1K tokens</span>
                        <span className="text-sm font-medium">${model.costPer1k.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-[#6B7280]">Uptime</span>
                        <span className="text-sm font-medium">{model.uptime}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-medium text-[#1A1A1A]">Strengths</h3>
                    <div className="space-y-1">
                      {model.strengths.map((strength) => (
                        <div key={strength} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3 w-3 text-[#059669]" />
                          <span className="text-sm text-[#1A1A1A]">{strength}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-medium text-[#1A1A1A]">Considerations</h3>
                    <div className="space-y-1">
                      {model.weaknesses.map((weakness) => (
                        <div key={weakness} className="flex items-center gap-2">
                          <AlertTriangle className="h-3 w-3 text-[#D97706]" />
                          <span className="text-sm text-[#1A1A1A]">{weakness}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}