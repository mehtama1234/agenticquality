import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Search, 
  Filter, 
  Star, 
  TrendingUp, 
  DollarSign, 
  Zap,
  Brain,
  Code,
  Target,
  ArrowRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface Model {
  id: string;
  name: string;
  provider: string;
  category: 'code-generation' | 'code-review' | 'debugging' | 'documentation';
  price: number;
  performance: number;
  popularity: number;
  features: string[];
  description: string;
  recommended?: boolean;
}

const mockModels: Model[] = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    category: 'code-generation',
    price: 0.03,
    performance: 95,
    popularity: 92,
    features: ['Code Generation', 'Debugging', 'Refactoring', 'Documentation'],
    description: 'Advanced code generation with exceptional reasoning capabilities',
    recommended: true
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    category: 'code-review',
    price: 0.015,
    performance: 93,
    popularity: 88,
    features: ['Code Review', 'Security Analysis', 'Best Practices', 'Optimization'],
    description: 'Superior code analysis and review capabilities'
  },
  {
    id: 'codellama-34b',
    name: 'CodeLlama 34B',
    provider: 'Meta',
    category: 'debugging',
    price: 0.008,
    performance: 87,
    popularity: 75,
    features: ['Code Completion', 'Bug Detection', 'Code Explanation'],
    description: 'Specialized code understanding and debugging'
  },
  {
    id: 'deepseek-coder',
    name: 'DeepSeek Coder',
    provider: 'DeepSeek',
    category: 'documentation',
    price: 0.005,
    performance: 82,
    popularity: 68,
    features: ['Documentation', 'Code Comments', 'API Documentation'],
    description: 'Excellent for generating comprehensive code documentation'
  }
];

const categories = [
  { id: 'code-generation', label: 'Code Generation', icon: Code },
  { id: 'code-review', label: 'Code Review', icon: Target },
  { id: 'debugging', label: 'Debugging', icon: AlertCircle },
  { id: 'documentation', label: 'Documentation', icon: Brain }
];

export default function ModelSelection() {
  const [models, setModels] = useState<Model[]>(mockModels);
  const [filteredModels, setFilteredModels] = useState<Model[]>(mockModels);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recommended');
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);

  useEffect(() => {
    let filtered = models;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(model => 
        model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        model.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
        model.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(model => model.category === selectedCategory);
    }
    
    // Sort models
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recommended':
          if (a.recommended && !b.recommended) return -1;
          if (!a.recommended && b.recommended) return 1;
          return b.performance - a.performance;
        case 'price':
          return a.price - b.price;
        case 'performance':
          return b.performance - a.performance;
        case 'popularity':
          return b.popularity - a.popularity;
        default:
          return 0;
      }
    });
    
    setFilteredModels(filtered);
  }, [models, searchTerm, selectedCategory, sortBy]);

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : Code;
  };

  const handleModelSelect = (model: Model) => {
    setSelectedModel(model);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-xl font-medium text-foreground">Model Selection</h1>
        <p className="text-sm text-muted-foreground">
          Choose the best AI model for your code evaluation tasks
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Search className="h-4 w-4" />
            Find Models
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search models..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommended</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="popularity">Popularity</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="grid" className="w-full">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="grid">Grid View</TabsTrigger>
            <TabsTrigger value="comparison">Comparison</TabsTrigger>
          </TabsList>
          <div className="text-sm text-muted-foreground">
            {filteredModels.length} models found
          </div>
        </div>

        <TabsContent value="grid" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredModels.map((model) => {
              const CategoryIcon = getCategoryIcon(model.category);
              return (
                <Card 
                  key={model.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedModel?.id === model.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleModelSelect(model)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-base flex items-center gap-2">
                          {model.name}
                          {model.recommended && (
                            <Badge variant="secondary" className="text-xs">
                              <Star className="h-3 w-3 mr-1" />
                              Recommended
                            </Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {model.provider}
                        </CardDescription>
                      </div>
                      <CategoryIcon className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {model.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        <span>${model.price}/1K tokens</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        <span>{model.performance}%</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {model.features.slice(0, 3).map((feature) => (
                        <Badge key={feature} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {model.features.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{model.features.length - 3} more
                        </Badge>
                      )}
                    </div>

                    <Button 
                      className="w-full text-sm" 
                      variant={selectedModel?.id === model.id ? "default" : "outline"}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleModelSelect(model);
                      }}
                    >
                      {selectedModel?.id === model.id ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Selected
                        </>
                      ) : (
                        <>
                          Select Model
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Model Comparison</CardTitle>
              <CardDescription>
                Compare selected models side by side
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 text-sm font-medium">Model</th>
                      <th className="text-left p-3 text-sm font-medium">Provider</th>
                      <th className="text-left p-3 text-sm font-medium">Category</th>
                      <th className="text-left p-3 text-sm font-medium">Price</th>
                      <th className="text-left p-3 text-sm font-medium">Performance</th>
                      <th className="text-left p-3 text-sm font-medium">Features</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredModels.map((model) => (
                      <tr key={model.id} className="border-b hover:bg-muted/50">
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{model.name}</span>
                            {model.recommended && (
                              <Star className="h-3 w-3 text-yellow-500" />
                            )}
                          </div>
                        </td>
                        <td className="p-3 text-sm">{model.provider}</td>
                        <td className="p-3">
                          <Badge variant="outline" className="text-xs">
                            {categories.find(c => c.id === model.category)?.label}
                          </Badge>
                        </td>
                        <td className="p-3 text-sm">${model.price}/1K</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-muted rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${model.performance}%` }}
                              />
                            </div>
                            <span className="text-sm">{model.performance}%</span>
                          </div>
                        </td>
                        <td className="p-3 text-sm">{model.features.length} features</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Selection Summary */}
      {selectedModel && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Selected Model: {selectedModel.name}
            </CardTitle>
            <CardDescription>
              Ready to use {selectedModel.name} for your code evaluation tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">
                  {selectedModel.description}
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <span>Cost: ${selectedModel.price}/1K tokens</span>
                  <span>Performance: {selectedModel.performance}%</span>
                </div>
              </div>
              <Button className="gap-2">
                <Zap className="h-4 w-4" />
                Start Project
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}