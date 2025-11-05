import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Progress } from '../../ui/progress';
import { 
  Star, 
  DollarSign, 
  Clock, 
  Cpu, 
  BarChart3,
  CheckCircle,
  XCircle,
  TrendingUp,
  Users,
  Globe,
  Zap,
  Target,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  ExternalLink
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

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

interface ModelDetailModalProps {
  model: Model;
  isOpen: boolean;
  onClose: () => void;
}

interface BenchmarkData {
  name: string;
  score: number;
  category: string;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  useCase: string;
  verified: boolean;
}

export function ModelDetailModal({ model, isOpen, onClose }: ModelDetailModalProps) {
  const [benchmarks, setBenchmarks] = useState<BenchmarkData[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoadingBenchmarks, setIsLoadingBenchmarks] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');

  useEffect(() => {
    if (isOpen && model) {
      fetchBenchmarks();
      fetchReviews();
    }
  }, [isOpen, model]);

  const fetchBenchmarks = async () => {
    setIsLoadingBenchmarks(true);
    try {
      const response = await fetch(`http://localhost:47890/api/v1/models/${model.id}/benchmarks`);
      if (response.ok) {
        const data = await response.json();
        setBenchmarks(data.benchmarks || []);
      } else {
        throw new Error('Failed to fetch benchmarks');
      }
    } catch (error) {
      console.error('Error fetching benchmarks:', error);
      // Mock benchmark data
      setBenchmarks([
        { name: 'HumanEval', score: model.performance.coding, category: 'Coding' },
        { name: 'MMLU', score: model.performance.reasoning, category: 'Reasoning' },
        { name: 'Creative Writing', score: model.performance.creative, category: 'Creative' },
        { name: 'Speed Test', score: model.performance.speed, category: 'Performance' },
        { name: 'Math Problems', score: model.performance.reasoning - 5, category: 'Math' },
        { name: 'Code Review', score: model.performance.coding + 2, category: 'Coding' }
      ]);
    } finally {
      setIsLoadingBenchmarks(false);
    }
  };

  const fetchReviews = () => {
    // Mock review data
    setReviews([
      {
        id: '1',
        author: 'Alex Chen',
        rating: 5,
        comment: 'Excellent for code generation. Very accurate and fast responses.',
        date: '2024-01-15',
        useCase: 'Code Generation',
        verified: true
      },
      {
        id: '2',
        author: 'Sarah Johnson',
        rating: 4,
        comment: 'Great for creative writing, but can be expensive for high-volume usage.',
        date: '2024-01-10',
        useCase: 'Creative Writing',
        verified: true
      },
      {
        id: '3',
        author: 'Mike Rodriguez',
        rating: 4,
        comment: 'Solid performance across various tasks. Good value for money.',
        date: '2024-01-08',
        useCase: 'General Use',
        verified: false
      }
    ]);
  };

  const formatPrice = (price: number) => {
    return `$${(price * 1000).toFixed(3)}/1K tokens`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return 'text-success bg-success/10';
      case 'beta':
        return 'text-warning bg-warning/10';
      case 'preview':
        return 'text-accent bg-accent/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const getProviderLogo = (provider: string) => {
    // In a real app, you'd return actual logo URLs
    const logos: Record<string, string> = {
      'OpenAI': '🤖',
      'Anthropic': '🧠',
      'Google': '🔍',
      'Meta': '📘',
      'Mistral': '🌊'
    };
    return logos[provider] || '⚡';
  };

  // Prepare radar chart data
  const radarData = [
    { subject: 'Reasoning', score: model.performance.reasoning, fullMark: 100 },
    { subject: 'Coding', score: model.performance.coding, fullMark: 100 },
    { subject: 'Creative', score: model.performance.creative, fullMark: 100 },
    { subject: 'Speed', score: model.performance.speed, fullMark: 100 },
  ];

  // Prepare benchmark trend data
  const trendData = benchmarks.map((benchmark, index) => ({
    name: benchmark.name,
    score: benchmark.score,
    date: `Week ${index + 1}`
  }));

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length || 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-2xl">{getProviderLogo(model.provider)}</span>
            <div>
              <div className="flex items-center gap-2">
                <span>{model.name}</span>
                <Badge className={getStatusColor(model.status)}>
                  {model.status}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground font-normal">
                {model.provider} • Version {model.version}
              </div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Hero Section */}
          <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <p className="text-sm text-muted-foreground mb-4">{model.description}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-warning" />
                    <span className="text-sm font-medium">{averageRating.toFixed(1)}/5</span>
                    <span className="text-xs text-muted-foreground">({reviews.length} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <span className="text-sm text-muted-foreground">{model.popularityScore}% popularity</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  <span className="text-lg font-medium">{model.performance.overallScore}/100</span>
                  <span className="text-sm text-muted-foreground">Overall Score</span>
                </div>
                <Button className="w-full gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Select This Model
                </Button>
              </div>
            </div>
          </Card>

          {/* Tabs */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="pricing">Pricing</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Capabilities */}
                <Card className="p-6">
                  <h3 className="text-base font-medium text-foreground mb-4">Capabilities</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cpu className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Context Window</span>
                      </div>
                      <span className="text-sm font-medium">{model.capabilities.contextWindow.toLocaleString()} tokens</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Max Output</span>
                      </div>
                      <span className="text-sm font-medium">{model.capabilities.maxOutputTokens.toLocaleString()} tokens</span>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Supported Modalities</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {model.capabilities.supportedModalities.map(modality => (
                          <Badge key={modality} variant="secondary" className="text-xs">
                            {modality}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Languages</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {model.capabilities.languages.length} languages supported
                      </span>
                    </div>
                  </div>
                </Card>

                {/* Use Cases */}
                <Card className="p-6">
                  <h3 className="text-base font-medium text-foreground mb-4">Best For</h3>
                  <div className="space-y-3">
                    {model.useCases.map(useCase => (
                      <div key={useCase} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm">{useCase}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t">
                    <h4 className="text-sm font-medium text-foreground mb-2">Release Info</h4>
                    <div className="text-sm text-muted-foreground">
                      Released: {new Date(model.releaseDate).toLocaleDateString()}
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance Radar Chart */}
                <Card className="p-6">
                  <h3 className="text-base font-medium text-foreground mb-4">Performance Overview</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={0} domain={[0, 100]} />
                        <Radar
                          name={model.name}
                          dataKey="score"
                          stroke="var(--color-primary)"
                          fill="var(--color-primary)"
                          fillOpacity={0.2}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Benchmark Scores */}
                <Card className="p-6">
                  <h3 className="text-base font-medium text-foreground mb-4">Benchmark Scores</h3>
                  {isLoadingBenchmarks ? (
                    <div className="space-y-3">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="space-y-2">
                          <div className="h-4 bg-muted rounded w-24"></div>
                          <div className="h-2 bg-muted rounded w-full"></div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {benchmarks.slice(0, 6).map(benchmark => (
                        <div key={benchmark.name} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{benchmark.name}</span>
                            <span className="text-sm text-muted-foreground">{benchmark.score}/100</span>
                          </div>
                          <Progress value={benchmark.score} className="h-2" />
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>

              {/* Benchmark Trend */}
              {trendData.length > 0 && (
                <Card className="p-6">
                  <h3 className="text-base font-medium text-foreground mb-4">Performance Trends</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Line 
                          type="monotone" 
                          dataKey="score" 
                          stroke="var(--color-primary)" 
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="pricing" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="text-base font-medium text-foreground mb-4">Pricing Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Input Tokens</span>
                      </div>
                      <span className="text-sm font-medium">{formatPrice(model.pricing.inputTokens)}</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Output Tokens</span>
                      </div>
                      <span className="text-sm font-medium">{formatPrice(model.pricing.outputTokens)}</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-primary/5 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-primary">Cost Estimate</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      For 100K input + 50K output tokens: ~${((model.pricing.inputTokens * 100) + (model.pricing.outputTokens * 50)).toFixed(2)}
                    </p>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-base font-medium text-foreground mb-4">Rate Limits</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Requests per minute</span>
                      <span className="text-sm font-medium">3,500</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Tokens per minute</span>
                      <span className="text-sm font-medium">150,000</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Requests per day</span>
                      <span className="text-sm font-medium">50,000</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Enterprise Plans</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Higher rate limits and custom pricing available for enterprise customers.
                    </p>
                    <Button variant="outline" size="sm" className="mt-2 gap-1">
                      <ExternalLink className="h-3 w-3" />
                      Contact Sales
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-6">
              {/* Review Summary */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-medium text-foreground">User Reviews</h3>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-warning" />
                    <span className="text-sm font-medium">{averageRating.toFixed(1)}/5</span>
                    <span className="text-xs text-muted-foreground">({reviews.length} reviews)</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-3">Common Praise</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="h-4 w-4 text-success" />
                        <span className="text-sm">Excellent code generation quality</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="h-4 w-4 text-success" />
                        <span className="text-sm">Fast response times</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="h-4 w-4 text-success" />
                        <span className="text-sm">Reliable and stable</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-3">Common Concerns</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ThumbsDown className="h-4 w-4 text-warning" />
                        <span className="text-sm">Can be expensive for high volume</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ThumbsDown className="h-4 w-4 text-warning" />
                        <span className="text-sm">Occasional context confusion</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Individual Reviews */}
              <div className="space-y-4">
                {reviews.map(review => (
                  <Card key={review.id} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium">{review.author[0]}</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{review.author}</span>
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs gap-1">
                                <CheckCircle className="h-3 w-3" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-3 w-3 ${i < review.rating ? 'text-warning fill-current' : 'text-muted-foreground'}`} 
                                />
                              ))}
                            </div>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {review.useCase}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}