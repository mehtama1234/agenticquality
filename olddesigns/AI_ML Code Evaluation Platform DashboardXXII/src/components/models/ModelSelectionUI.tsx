import { useState, useEffect } from 'react';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Search, 
  Filter, 
  Star, 
  Zap, 
  DollarSign,
  BarChart3,
  GitCompare,
  CheckCircle,
  TrendingUp,
  Cpu,
  Users,
  Clock,
  Code,
  Bug,
  FileCode,
  Terminal,
  Database
} from 'lucide-react';
import { ModelCatalog } from './selection/ModelCatalog';
import { SmartRecommendation } from './selection/SmartRecommendation';
import { ModelComparison } from './selection/ModelComparison';
import { ModelDetailModal } from './selection/ModelDetailModal';
import { QuickSelectionWizard } from './selection/QuickSelectionWizard';
import { CostCalculator } from './selection/CostCalculator';

interface CodeModel extends Model {
  // Code-specific extensions
  codeBenchmarks: {
    humanEval: number;        // HumanEval score percentage
    mbpp: number;            // MBPP (Mostly Basic Python Problems) score
    codingSpeed: number;     // Lines per second capability
  };
  languageProficiency: {
    [language: string]: {
      score: number;         // 1-5 star rating
      specialties: string[]; // e.g., ['web-frameworks', 'data-science']
    };
  };
  codeCapabilities: {
    debugging: number;       // 1-5 rating
    codeReview: number;     // 1-5 rating
    refactoring: number;    // 1-5 rating
    documentation: number;   // 1-5 rating
    testing: number;        // 1-5 rating
  };
  ideSupport: string[];     // ['vscode', 'jetbrains', 'vim', 'emacs']
  frameworks: string[];     // ['react', 'django', 'spring', 'express']
}

interface Model {
  id: string;
  name: string;
  provider: string;
  version: string;
  description: string;
  pricing: {
    inputTokens: number;
    outputTokens: number;
    currency: string;
  };
  capabilities: {
    contextWindow: number;
    maxOutputTokens: number;
    supportedModalities: string[];
    languages: string[];
  };
  performance: {
    overallScore: number;
    reasoning: number;
    coding: number;
    creative: number;
    speed: number;
  };
  useCases: string[];
  popularityScore: number;
  releaseDate: string;
  status: 'stable' | 'beta' | 'preview';
}

interface ModelCategory {
  id: string;
  name: string;
  description: string;
  modelCount: number;
}

interface RecommendationRequest {
  taskType: string;
  budget: number;
  qualityRequirements: number;
  contextSize: number;
  responseTime: 'fast' | 'balanced' | 'thorough';
  // Code-specific requirements
  primaryLanguage?: string;
  codeTaskType?: 'completion' | 'debugging' | 'review' | 'refactoring';
  projectType?: 'web-app' | 'cli-tool' | 'data-science' | 'mobile-app';
  idePreference?: string;
}

export function ModelSelectionUI() {
  const [models, setModels] = useState<CodeModel[]>([]);
  const [categories, setCategories] = useState<ModelCategory[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<CodeModel | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [activeTab, setActiveTab] = useState<'catalog' | 'recommendations' | 'calculator'>('catalog');

  // Fetch models and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        const [modelsResponse, categoriesResponse] = await Promise.all([
          fetch('http://localhost:47890/api/v1/models/list'),
          fetch('http://localhost:47890/api/v1/models/categories')
        ]);

        if (!modelsResponse.ok || !categoriesResponse.ok) {
          throw new Error('Failed to fetch data');
        }

        const modelsData = await modelsResponse.json();
        const categoriesData = await categoriesResponse.json();

        setModels(modelsData.models || []);
        setCategories(categoriesData.categories || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching models:', err);
        setError('Failed to load models. Using demo data.');
        
        // Fallback to mock data
        setModels([
          {
            id: 'gpt-4-turbo',
            name: 'GPT-4 Turbo',
            provider: 'OpenAI',
            version: '1106',
            description: 'Most capable GPT-4 model with improved instruction following, JSON mode, and function calling.',
            pricing: {
              inputTokens: 0.01,
              outputTokens: 0.03,
              currency: 'USD'
            },
            capabilities: {
              contextWindow: 128000,
              maxOutputTokens: 4096,
              supportedModalities: ['text', 'vision'],
              languages: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh']
            },
            performance: {
              overallScore: 95,
              reasoning: 94,
              coding: 92,
              creative: 96,
              speed: 85
            },
            useCases: ['Code Generation', 'Complex Reasoning', 'Creative Writing', 'Analysis'],
            popularityScore: 98,
            releaseDate: '2023-11-06',
            status: 'stable',
            codeBenchmarks: {
              humanEval: 85,
              mbpp: 90,
              codingSpeed: 100
            },
            languageProficiency: {
              'en': { score: 5, specialties: ['web-frameworks', 'data-science'] },
              'es': { score: 4, specialties: ['web-frameworks'] },
              'fr': { score: 3, specialties: ['data-science'] }
            },
            codeCapabilities: {
              debugging: 5,
              codeReview: 5,
              refactoring: 5,
              documentation: 5,
              testing: 5
            },
            ideSupport: ['vscode', 'jetbrains', 'vim', 'emacs'],
            frameworks: ['react', 'django', 'spring', 'express']
          },
          {
            id: 'claude-3-opus',
            name: 'Claude 3 Opus',
            provider: 'Anthropic',
            version: '20240229',
            description: 'Most powerful Claude model with exceptional capabilities across a wide range of tasks.',
            pricing: {
              inputTokens: 0.015,
              outputTokens: 0.075,
              currency: 'USD'
            },
            capabilities: {
              contextWindow: 200000,
              maxOutputTokens: 4096,
              supportedModalities: ['text', 'vision'],
              languages: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ja', 'ko', 'zh']
            },
            performance: {
              overallScore: 97,
              reasoning: 98,
              coding: 94,
              creative: 95,
              speed: 82
            },
            useCases: ['Research', 'Analysis', 'Complex Reasoning', 'Long Documents'],
            popularityScore: 92,
            releaseDate: '2024-02-29',
            status: 'stable',
            codeBenchmarks: {
              humanEval: 90,
              mbpp: 85,
              codingSpeed: 110
            },
            languageProficiency: {
              'en': { score: 5, specialties: ['web-frameworks', 'data-science'] },
              'es': { score: 4, specialties: ['web-frameworks'] },
              'fr': { score: 3, specialties: ['data-science'] }
            },
            codeCapabilities: {
              debugging: 5,
              codeReview: 5,
              refactoring: 5,
              documentation: 5,
              testing: 5
            },
            ideSupport: ['vscode', 'jetbrains', 'vim', 'emacs'],
            frameworks: ['react', 'django', 'spring', 'express']
          },
          {
            id: 'gpt-3.5-turbo',
            name: 'GPT-3.5 Turbo',
            provider: 'OpenAI',
            version: '0125',
            description: 'Fast, capable model for most tasks at a lower cost.',
            pricing: {
              inputTokens: 0.0005,
              outputTokens: 0.0015,
              currency: 'USD'
            },
            capabilities: {
              contextWindow: 16385,
              maxOutputTokens: 4096,
              supportedModalities: ['text'],
              languages: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh']
            },
            performance: {
              overallScore: 82,
              reasoning: 78,
              coding: 84,
              creative: 80,
              speed: 95
            },
            useCases: ['Chat', 'Simple Coding', 'Content Generation', 'Q&A'],
            popularityScore: 89,
            releaseDate: '2024-01-25',
            status: 'stable',
            codeBenchmarks: {
              humanEval: 75,
              mbpp: 80,
              codingSpeed: 90
            },
            languageProficiency: {
              'en': { score: 5, specialties: ['web-frameworks', 'data-science'] },
              'es': { score: 4, specialties: ['web-frameworks'] },
              'fr': { score: 3, specialties: ['data-science'] }
            },
            codeCapabilities: {
              debugging: 5,
              codeReview: 5,
              refactoring: 5,
              documentation: 5,
              testing: 5
            },
            ideSupport: ['vscode', 'jetbrains', 'vim', 'emacs'],
            frameworks: ['react', 'django', 'spring', 'express']
          },
          {
            id: 'gemini-pro',
            name: 'Gemini Pro',
            provider: 'Google',
            version: '1.0',
            description: 'Google\'s most capable model with strong reasoning and multimodal capabilities.',
            pricing: {
              inputTokens: 0.00025,
              outputTokens: 0.0005,
              currency: 'USD'
            },
            capabilities: {
              contextWindow: 32768,
              maxOutputTokens: 8192,
              supportedModalities: ['text', 'vision', 'audio'],
              languages: ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh', 'hi']
            },
            performance: {
              overallScore: 88,
              reasoning: 90,
              coding: 86,
              creative: 84,
              speed: 88
            },
            useCases: ['Multimodal Tasks', 'Reasoning', 'Code Analysis', 'Research'],
            popularityScore: 78,
            releaseDate: '2023-12-06',
            status: 'stable',
            codeBenchmarks: {
              humanEval: 80,
              mbpp: 85,
              codingSpeed: 105
            },
            languageProficiency: {
              'en': { score: 5, specialties: ['web-frameworks', 'data-science'] },
              'es': { score: 4, specialties: ['web-frameworks'] },
              'fr': { score: 3, specialties: ['data-science'] }
            },
            codeCapabilities: {
              debugging: 5,
              codeReview: 5,
              refactoring: 5,
              documentation: 5,
              testing: 5
            },
            ideSupport: ['vscode', 'jetbrains', 'vim', 'emacs'],
            frameworks: ['react', 'django', 'spring', 'express']
          }
        ]);

        setCategories([
          { id: 'web-development', name: 'Web Development', description: 'Full-stack web application models', modelCount: 8 },
          { id: 'data-science', name: 'Data Science', description: 'Python-focused data analysis models', modelCount: 5 },
          { id: 'mobile-development', name: 'Mobile Development', description: 'iOS, Android, and cross-platform', modelCount: 4 },
          { id: 'system-programming', name: 'Systems Programming', description: 'Low-level and performance-critical', modelCount: 6 },
          { id: 'debugging', name: 'Code Debugging', description: 'Specialized debugging assistance', modelCount: 3 },
          { id: 'code-review', name: 'Code Review', description: 'Code quality and review assistance', modelCount: 4 }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleModelSelect = (modelId: string) => {
    const model = models.find(m => m.id === modelId);
    if (model) {
      setSelectedModel(model);
      setShowDetailModal(true);
    }
  };

  const handleCompareToggle = (modelId: string) => {
    setSelectedModels(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId)
        : prev.length < 4 
          ? [...prev, modelId] 
          : prev
    );
  };

  const handleStartWizard = () => {
    setShowWizard(true);
  };

  const handleWizardComplete = (recommendedModelId: string) => {
    setShowWizard(false);
    handleModelSelect(recommendedModelId);
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-6 bg-muted rounded w-48 mb-2"></div>
            <div className="h-4 bg-muted rounded w-32"></div>
          </div>
          <div className="h-9 bg-muted rounded w-32"></div>
        </div>
        
        {/* Loading cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="p-6">
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-24"></div>
                <div className="h-6 bg-muted rounded w-full"></div>
                <div className="h-20 bg-muted rounded w-full"></div>
                <div className="flex gap-2">
                  <div className="h-6 bg-muted rounded w-16"></div>
                  <div className="h-6 bg-muted rounded w-20"></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary level="component">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-xl font-medium text-foreground">Code Model Selection</h1>
            <p className="text-sm text-muted-foreground">
              Find the perfect AI model for your coding projects and development needs
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={handleStartWizard}
              className="gap-2"
            >
              <Zap className="h-4 w-4" />
              Quick Select
            </Button>
            
            {selectedModels.length > 0 && (
              <Button
                variant="default"
                onClick={() => setActiveTab('catalog')}
                className="gap-2"
              >
                <GitCompare className="h-4 w-4" />
                Compare ({selectedModels.length})
              </Button>
            )}
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <Card className="p-4 border-warning bg-warning/5">
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="h-4 w-4 text-warning" />
              <span className="text-foreground">{error}</span>
            </div>
          </Card>
        )}

        {/* Code-Focused Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Code className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-lg font-medium text-foreground">{models.length}</div>
                <div className="text-xs text-muted-foreground">Code Models</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Terminal className="h-4 w-4 text-success" />
              </div>
              <div>
                <div className="text-lg font-medium text-foreground">{categories.length}</div>
                <div className="text-xs text-muted-foreground">Dev Categories</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <GitCompare className="h-4 w-4 text-accent" />
              </div>
              <div>
                <div className="text-lg font-medium text-foreground">{selectedModels.length}</div>
                <div className="text-xs text-muted-foreground">Selected for Compare</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Database className="h-4 w-4 text-warning" />
              </div>
              <div>
                <div className="text-lg font-medium text-foreground">
                  {models.length > 0 ? `${Math.round(models.reduce((acc, m) => acc + (m.codeBenchmarks?.humanEval || 0), 0) / models.length)}%` : '0%'}
                </div>
                <div className="text-xs text-muted-foreground">Avg HumanEval Score</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={(value: any) => setActiveTab(value)} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="catalog" className="gap-2">
              <Search className="h-4 w-4" />
              Code Catalog
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="gap-2">
              <Star className="h-4 w-4" />
              Smart Recommendations
            </TabsTrigger>
            <TabsTrigger value="calculator" className="gap-2">
              <DollarSign className="h-4 w-4" />
              Development Cost Calculator
            </TabsTrigger>
          </TabsList>

          <TabsContent value="catalog" className="space-y-6">
            <ModelCatalog
              models={models}
              categories={categories}
              selectedModels={selectedModels}
              onModelSelect={handleModelSelect}
              onCompareToggle={handleCompareToggle}
            />
            
            {selectedModels.length > 1 && (
              <ModelComparison
                models={models.filter(m => selectedModels.includes(m.id))}
                onModelSelect={handleModelSelect}
                onRemoveFromComparison={(modelId) => 
                  setSelectedModels(prev => prev.filter(id => id !== modelId))
                }
              />
            )}
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            <SmartRecommendation
              models={models}
              onModelSelect={handleModelSelect}
            />
          </TabsContent>

          <TabsContent value="calculator" className="space-y-6">
            <CostCalculator
              models={models}
              onModelSelect={handleModelSelect}
            />
          </TabsContent>
        </Tabs>

        {/* Model Detail Modal */}
        {selectedModel && (
          <ModelDetailModal
            model={selectedModel}
            isOpen={showDetailModal}
            onClose={() => {
              setShowDetailModal(false);
              setSelectedModel(null);
            }}
          />
        )}

        {/* Quick Selection Wizard */}
        {showWizard && (
          <QuickSelectionWizard
            models={models}
            isOpen={showWizard}
            onClose={() => setShowWizard(false)}
            onComplete={handleWizardComplete}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default ModelSelectionUI;