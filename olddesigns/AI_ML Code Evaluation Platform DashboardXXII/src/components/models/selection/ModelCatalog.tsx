import { useState } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { Checkbox } from '../../ui/checkbox';
import { Slider } from '../../ui/slider';
import { 
  Search, 
  Filter, 
  Star, 
  Zap, 
  DollarSign,
  Clock,
  Eye,
  GitCompare,
  CheckCircle,
  TrendingUp,
  Cpu,
  BarChart3,
  Code,
  Bug,
  FileCode,
  Terminal,
  Database
} from 'lucide-react';

// Code-focused model interface
interface CodeModel extends Model {
  codeBenchmarks: {
    humanEval: number;
    mbpp: number;
    codingSpeed: number;
  };
  languageProficiency: {
    [language: string]: {
      score: number;
      specialties: string[];
    };
  };
  codeCapabilities: {
    debugging: number;
    codeReview: number;
    refactoring: number;
    documentation: number;
    testing: number;
  };
  ideSupport: string[];
  frameworks: string[];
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

interface ModelCatalogProps {
  models: CodeModel[];
  categories: ModelCategory[];
  selectedModels: string[];
  onModelSelect: (modelId: string) => void;
  onCompareToggle: (modelId: string) => void;
}

export function ModelCatalog({ 
  models, 
  categories, 
  selectedModels, 
  onModelSelect, 
  onCompareToggle 
}: ModelCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedTaskTypes, setSelectedTaskTypes] = useState<string[]>([]);
  const [selectedIdes, setSelectedIdes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [minContextWindow, setMinContextWindow] = useState([0]);
  const [minPerformanceScore, setMinPerformanceScore] = useState([0]);
  const [minHumanEvalScore, setMinHumanEvalScore] = useState([0]);
  const [sortBy, setSortBy] = useState<'popularity' | 'performance' | 'price' | 'name' | 'humaneval'>('popularity');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique values for code-specific filters
  const providers = Array.from(new Set(models.map(m => m.provider)));
  const programmingLanguages = ['Python', 'JavaScript', 'TypeScript', 'Java', 'Go', 'Rust', 'C++', 'C#', 'PHP', 'Ruby'];
  const codeTaskTypes = ['Code Completion', 'Debugging', 'Code Review', 'Refactoring', 'Documentation', 'Testing'];
  const ides = ['VSCode', 'JetBrains', 'Vim', 'Emacs', 'Sublime', 'Visual Studio'];

  // Filter and sort models
  const filteredModels = models
    .filter(model => {
      // Search filter
      if (searchQuery && !model.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !model.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !model.useCases.some(uc => uc.toLowerCase().includes(searchQuery.toLowerCase()))) {
        return false;
      }

      // Provider filter
      if (selectedProviders.length > 0 && !selectedProviders.includes(model.provider)) {
        return false;
      }

      // Language filter
      if (selectedLanguages.length > 0 && !selectedLanguages.some(lang => model.languageProficiency[lang])) {
        return false;
      }

      // Task type filter
      if (selectedTaskTypes.length > 0 && !selectedTaskTypes.some(task => model.codeCapabilities[task])) {
        return false;
      }

      // IDE filter
      if (selectedIdes.length > 0 && !selectedIdes.some(ide => model.ideSupport.includes(ide))) {
        return false;
      }

      // Price filter (using input token price)
      const pricePerK = model.pricing.inputTokens * 1000;
      if (pricePerK < priceRange[0] || pricePerK > priceRange[1]) {
        return false;
      }

      // Context window filter
      if (model.capabilities.contextWindow < minContextWindow[0] * 1000) {
        return false;
      }

      // Performance filter
      if (model.performance.overallScore < minPerformanceScore[0]) {
        return false;
      }

      // HumanEval filter
      if (model.codeBenchmarks.humanEval < minHumanEvalScore[0]) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.popularityScore - a.popularityScore;
        case 'performance':
          return b.performance.overallScore - a.performance.overallScore;
        case 'price':
          return a.pricing.inputTokens - b.pricing.inputTokens;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'humaneval':
          return b.codeBenchmarks.humanEval - a.codeBenchmarks.humanEval;
        default:
          return 0;
      }
    });

  const formatPrice = (price: number) => {
    return `$${(price * 1000).toFixed(2)}/1K tokens`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return 'bg-success/10 text-success';
      case 'beta':
        return 'bg-warning/10 text-warning';
      case 'preview':
        return 'bg-accent/10 text-accent';
      default:
        return 'bg-muted/10 text-muted-foreground';
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-warning';
    return 'text-muted-foreground';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Filter Sidebar */}
      <div className={`lg:col-span-1 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-medium text-foreground">Filters</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedProviders([]);
                setSelectedLanguages([]);
                setSelectedTaskTypes([]);
                setSelectedIdes([]);
                setPriceRange([0, 100]);
                setMinContextWindow([0]);
                setMinPerformanceScore([0]);
                setMinHumanEvalScore([0]);
                setSearchQuery('');
              }}
              className="text-xs"
            >
              Clear All
            </Button>
          </div>

          {/* Providers */}
          <div className="space-y-3 mb-6">
            <h4 className="text-sm font-medium text-foreground">Providers</h4>
            <div className="space-y-2">
              {providers.map(provider => (
                <div key={provider} className="flex items-center space-x-2">
                  <Checkbox
                    id={provider}
                    checked={selectedProviders.includes(provider)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedProviders([...selectedProviders, provider]);
                      } else {
                        setSelectedProviders(selectedProviders.filter(p => p !== provider));
                      }
                    }}
                  />
                  <label htmlFor={provider} className="text-sm text-foreground cursor-pointer">
                    {provider}
                  </label>
                  <span className="text-xs text-muted-foreground">
                    ({models.filter(m => m.provider === provider).length})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-3 mb-6">
            <h4 className="text-sm font-medium text-foreground">Languages</h4>
            <div className="space-y-2">
              {programmingLanguages.map(lang => (
                <div key={lang} className="flex items-center space-x-2">
                  <Checkbox
                    id={lang}
                    checked={selectedLanguages.includes(lang)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedLanguages([...selectedLanguages, lang]);
                      } else {
                        setSelectedLanguages(selectedLanguages.filter(l => l !== lang));
                      }
                    }}
                  />
                  <label htmlFor={lang} className="text-sm text-foreground cursor-pointer">
                    {lang}
                  </label>
                  <span className="text-xs text-muted-foreground">
                    ({models.filter(m => m.languageProficiency[lang]).length})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Task Types */}
          <div className="space-y-3 mb-6">
            <h4 className="text-sm font-medium text-foreground">Task Types</h4>
            <div className="space-y-2">
              {codeTaskTypes.map(task => (
                <div key={task} className="flex items-center space-x-2">
                  <Checkbox
                    id={task}
                    checked={selectedTaskTypes.includes(task)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedTaskTypes([...selectedTaskTypes, task]);
                      } else {
                        setSelectedTaskTypes(selectedTaskTypes.filter(t => t !== task));
                      }
                    }}
                  />
                  <label htmlFor={task} className="text-sm text-foreground cursor-pointer">
                    {task}
                  </label>
                  <span className="text-xs text-muted-foreground">
                    ({models.filter(m => m.codeCapabilities[task]).length})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* IDEs */}
          <div className="space-y-3 mb-6">
            <h4 className="text-sm font-medium text-foreground">IDEs</h4>
            <div className="space-y-2">
              {ides.map(ide => (
                <div key={ide} className="flex items-center space-x-2">
                  <Checkbox
                    id={ide}
                    checked={selectedIdes.includes(ide)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedIdes([...selectedIdes, ide]);
                      } else {
                        setSelectedIdes(selectedIdes.filter(i => i !== ide));
                      }
                    }}
                  />
                  <label htmlFor={ide} className="text-sm text-foreground cursor-pointer">
                    {ide}
                  </label>
                  <span className="text-xs text-muted-foreground">
                    ({models.filter(m => m.ideSupport.includes(ide)).length})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3 mb-6">
            <h4 className="text-sm font-medium text-foreground">Price Range</h4>
            <div className="px-2">
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>${priceRange[0]}/1K</span>
                <span>${priceRange[1]}/1K</span>
              </div>
            </div>
          </div>

          {/* Context Window */}
          <div className="space-y-3 mb-6">
            <h4 className="text-sm font-medium text-foreground">Min Context Window</h4>
            <div className="px-2">
              <Slider
                value={minContextWindow}
                onValueChange={setMinContextWindow}
                max={200}
                step={8}
                className="w-full"
              />
              <div className="text-xs text-muted-foreground mt-2">
                {minContextWindow[0]}K tokens minimum
              </div>
            </div>
          </div>

          {/* Performance Score */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Min Performance Score</h4>
            <div className="px-2">
              <Slider
                value={minPerformanceScore}
                onValueChange={setMinPerformanceScore}
                max={100}
                step={5}
                className="w-full"
              />
              <div className="text-xs text-muted-foreground mt-2">
                {minPerformanceScore[0]}+ score
              </div>
            </div>
          </div>

          {/* HumanEval Score */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Min HumanEval Score</h4>
            <div className="px-2">
              <Slider
                value={minHumanEvalScore}
                onValueChange={setMinHumanEvalScore}
                max={100}
                step={5}
                className="w-full"
              />
              <div className="text-xs text-muted-foreground mt-2">
                {minHumanEvalScore[0]}+ score
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Model Grid */}
      <div className="lg:col-span-3 space-y-4">
        {/* Search and Sort */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search models, use cases, or capabilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 border border-border rounded-md text-sm bg-background"
            >
              <option value="popularity">Sort by Popularity</option>
              <option value="performance">Sort by Performance</option>
              <option value="price">Sort by Price</option>
              <option value="name">Sort by Name</option>
              <option value="humaneval">Sort by HumanEval Score</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredModels.length} model{filteredModels.length !== 1 ? 's' : ''} found
          </p>
          
          {selectedModels.length > 0 && (
            <Badge variant="outline" className="gap-1">
              <GitCompare className="h-3 w-3" />
              {selectedModels.length} selected
            </Badge>
          )}
        </div>

        {/* Model Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredModels.map(model => (
            <Card 
              key={model.id} 
              className="p-4 hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary/20"
              onClick={() => onModelSelect(model.id)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-medium text-foreground">{model.name}</h3>
                    <Badge variant="outline" className={getStatusColor(model.status)}>
                      {model.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{model.provider} • v{model.version}</p>
                </div>
                
                <div className="flex items-center gap-1">
                  <Checkbox
                    checked={selectedModels.includes(model.id)}
                    onCheckedChange={(checked) => {
                      onCompareToggle(model.id);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    disabled={!selectedModels.includes(model.id) && selectedModels.length >= 4}
                  />
                  <span className="text-xs text-muted-foreground">Compare</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {model.description}
              </p>

              {/* Code Badges */}
              <div className="space-y-3 mb-4">
                {/* Language Proficiency */}
                <div className="flex flex-wrap gap-1">
                  {Object.entries(model.languageProficiency).slice(0, 3).map(([lang, data]) => (
                    <Badge key={lang} variant="outline" className="text-xs gap-1">
                      <Code className="h-2 w-2" />
                      {lang} {'★'.repeat(data.score)}
                    </Badge>
                  ))}
                </div>
                
                {/* Code Capabilities */}
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="text-xs gap-1">
                    <Bug className="h-2 w-2" />
                    Debug {'★'.repeat(model.codeCapabilities.debugging)}
                  </Badge>
                  <Badge variant="secondary" className="text-xs gap-1">
                    <FileCode className="h-2 w-2" />
                    Review {'★'.repeat(model.codeCapabilities.codeReview)}
                  </Badge>
                  <Badge variant="secondary" className="text-xs gap-1">
                    <Database className="h-2 w-2" />
                    HumanEval {model.codeBenchmarks.humanEval}%
                  </Badge>
                </div>
              </div>

              {/* Use Cases */}
              <div className="flex flex-wrap gap-1 mb-4">
                {model.useCases.slice(0, 3).map(useCase => (
                  <Badge key={useCase} variant="secondary" className="text-xs px-2 py-0.5">
                    {useCase}
                  </Badge>
                ))}
                {model.useCases.length > 3 && (
                  <Badge variant="outline" className="text-xs px-2 py-0.5">
                    +{model.useCases.length - 3}
                  </Badge>
                )}
              </div>

              {/* Key Code Specs */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-foreground">{formatPrice(model.pricing.inputTokens)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-foreground">{model.capabilities.contextWindow.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-3 w-3 text-muted-foreground" />
                  <span className={`text-xs font-medium ${getPerformanceColor(model.performance.coding)}`}>
                    Code: {model.performance.coding}/100
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Database className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-foreground">{model.codeBenchmarks.humanEval}% HumanEval</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button 
                  size="sm" 
                  className="flex-1 gap-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    onModelSelect(model.id);
                  }}
                >
                  <Eye className="h-3 w-3" />
                  View Details
                </Button>
                
                {selectedModels.includes(model.id) && (
                  <Badge variant="default" className="gap-1 px-2">
                    <CheckCircle className="h-3 w-3" />
                    Added
                  </Badge>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredModels.length === 0 && (
          <Card className="p-8 text-center">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-base font-medium text-foreground mb-2">No models found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your filters or search terms
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setSelectedProviders([]);
                setSelectedLanguages([]);
                setSelectedTaskTypes([]);
                setSelectedIdes([]);
                setPriceRange([0, 100]);
                setMinContextWindow([0]);
                setMinPerformanceScore([0]);
                setMinHumanEvalScore([0]);
              }}
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}