import React, { useState, useEffect } from 'react';
import { Brain, Search, BookOpen, Github, Zap, TrendingUp, CheckCircle, Clock, ArrowRight, Eye, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

interface ResearchInsight {
  id: string;
  source: 'academic' | 'github' | 'arxiv' | 'library';
  title: string;
  authors: string[];
  relevanceScore: number;
  confidence: number;
  impact: string;
  implementation: string;
  timeToIntegrate: string;
  category: string;
  publishedDate: string;
  citationCount?: number;
  stars?: number;
  lastUpdated?: string;
  keyFindings: string[];
  codeSnippet?: string;
  businessValue: number;
}

interface LiveMetrics {
  papersAnalyzed: number;
  repositoriesScanned: number;
  insightsGenerated: number;
  implementationsCreated: number;
  avgConfidence: number;
  activeResearchers: number;
}

const ResearchIntelligenceDashboard: React.FC = () => {
  const [insights, setInsights] = useState<ResearchInsight[]>([]);
  const [metrics, setMetrics] = useState<LiveMetrics>({
    papersAnalyzed: 24847,
    repositoriesScanned: 3234,
    insightsGenerated: 156,
    implementationsCreated: 89,
    avgConfidence: 87.3,
    activeResearchers: 12
  });
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for demonstration
  useEffect(() => {
    const mockInsights: ResearchInsight[] = [
      {
        id: '1',
        source: 'academic',
        title: 'Attention-Based Neural Networks for Document Classification with Human-AI Collaboration',
        authors: ['Dr. Sarah Chen', 'Prof. Michael Rodriguez'],
        relevanceScore: 0.94,
        confidence: 0.89,
        impact: 'High - Could improve classification accuracy by 23%',
        implementation: 'Integrate attention mechanism into existing CNN pipeline',
        timeToIntegrate: '3-5 days',
        category: 'Deep Learning',
        publishedDate: '2024-03-15',
        citationCount: 47,
        businessValue: 85,
        keyFindings: [
          'Attention mechanisms improve accuracy by 23% vs baseline CNN',
          'Human-AI collaboration reduces annotation time by 67%',
          'Works effectively with limited training data (500+ samples)'
        ]
      },
      {
        id: '2',
        source: 'github',
        title: 'pytorch-active-learning: Advanced Active Learning Strategies',
        authors: ['AI Research Lab'],
        relevanceScore: 0.91,
        confidence: 0.92,
        impact: 'Medium - Reduce labeling requirements by 40%',
        implementation: 'Adapt uncertainty sampling methods for annotation workflows',
        timeToIntegrate: '1-2 days',
        category: 'Active Learning',
        publishedDate: '2024-03-10',
        stars: 2847,
        lastUpdated: '2024-03-18',
        businessValue: 78,
        keyFindings: [
          'Uncertainty sampling reduces labeling by 40%',
          'Compatible with existing PyTorch models',
          'Supports both classification and detection tasks'
        ],
        codeSnippet: 'def uncertainty_sampling(model, unlabeled_data):\n    predictions = model.predict_proba(unlabeled_data)\n    uncertainty = 1 - np.max(predictions, axis=1)\n    return np.argsort(uncertainty)[::-1]'
      },
      {
        id: '3',
        source: 'arxiv',
        title: 'Self-Correcting Neural Networks: Automated Quality Assurance in AI Systems',
        authors: ['Dr. Alex Thompson', 'Dr. Lisa Wang'],
        relevanceScore: 0.88,
        confidence: 0.85,
        impact: 'Very High - Enable autonomous quality improvement',
        implementation: 'Build self-correction layer for agent outputs',
        timeToIntegrate: '7-10 days',
        category: 'Quality Assurance',
        publishedDate: '2024-03-12',
        citationCount: 23,
        businessValue: 92,
        keyFindings: [
          'Self-correction improves output quality by 31%',
          'Reduces human review time by 55%',
          'Works across multiple domains and task types'
        ]
      },
      {
        id: '4',
        source: 'library',
        title: 'scikit-learn-extension: Advanced Ensemble Methods',
        authors: ['Open Source Community'],
        relevanceScore: 0.79,
        confidence: 0.88,
        impact: 'Medium - Improve model robustness',
        implementation: 'Integrate ensemble methods for agent decision making',
        timeToIntegrate: '2-3 days',
        category: 'Machine Learning',
        publishedDate: '2024-03-08',
        stars: 1523,
        businessValue: 71,
        keyFindings: [
          'Ensemble methods improve robustness by 18%',
          'Easy integration with existing sklearn pipelines',
          'Supports custom voting strategies'
        ]
      }
    ];

    setInsights(mockInsights);

    // Simulate live updates
    if (isLiveMode) {
      const interval = setInterval(() => {
        setMetrics(prev => ({
          ...prev,
          papersAnalyzed: prev.papersAnalyzed + Math.floor(Math.random() * 5),
          repositoriesScanned: prev.repositoriesScanned + Math.floor(Math.random() * 2),
          insightsGenerated: prev.insightsGenerated + Math.floor(Math.random() * 3),
        }));
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isLiveMode]);

  const getSourceIcon = (source: ResearchInsight['source']) => {
    switch (source) {
      case 'academic':
        return <BookOpen className="h-4 w-4" />;
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'arxiv':
        return <Search className="h-4 w-4" />;
      case 'library':
        return <Zap className="h-4 w-4" />;
    }
  };

  const getSourceColor = (source: ResearchInsight['source']) => {
    switch (source) {
      case 'academic':
        return 'bg-blue-500';
      case 'github':
        return 'bg-gray-800';
      case 'arxiv':
        return 'bg-red-500';
      case 'library':
        return 'bg-green-500';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-emerald-600';
    if (confidence >= 0.8) return 'text-blue-600';
    if (confidence >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredInsights = insights.filter(insight => {
    const matchesCategory = selectedCategory === 'all' || insight.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch = insight.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         insight.keyFindings.some(finding => finding.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const categories = ['all', 'Deep Learning', 'Active Learning', 'Quality Assurance', 'Machine Learning'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Research Intelligence Dashboard</h1>
              <p className="text-slate-600">Real-time AI research insights for agent development</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={isLiveMode ? "default" : "secondary"} className="px-3 py-1">
              <div className={`w-2 h-2 rounded-full mr-2 ${isLiveMode ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              {isLiveMode ? 'Live Mode' : 'Paused'}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLiveMode(!isLiveMode)}
            >
              {isLiveMode ? 'Pause' : 'Resume'}
            </Button>
          </div>
        </div>

        {/* Live Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {[
            { label: 'Papers Analyzed', value: metrics.papersAnalyzed.toLocaleString(), icon: BookOpen, color: 'blue' },
            { label: 'Repos Scanned', value: metrics.repositoriesScanned.toLocaleString(), icon: Github, color: 'gray' },
            { label: 'Insights Generated', value: metrics.insightsGenerated, icon: Zap, color: 'yellow' },
            { label: 'Implementations', value: metrics.implementationsCreated, icon: CheckCircle, color: 'green' },
            { label: 'Avg Confidence', value: `${metrics.avgConfidence}%`, icon: TrendingUp, color: 'purple' },
            { label: 'Active Researchers', value: metrics.activeResearchers, icon: Eye, color: 'indigo' }
          ].map((metric, index) => (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <metric.icon className={`h-5 w-5 text-${metric.color}-600`} />
                  <div className={`text-2xl font-bold text-${metric.color}-600`}>
                    {metric.value}
                  </div>
                </div>
                <div className="text-xs text-slate-600">{metric.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">Category:</span>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search insights..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Research Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredInsights.map((insight) => (
          <Card key={insight.id} className="hover:shadow-lg transition-all duration-300 group">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-8 h-8 rounded-lg ${getSourceColor(insight.source)} flex items-center justify-center text-white`}>
                    {getSourceIcon(insight.source)}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {insight.category}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {insight.source}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-semibold ${getConfidenceColor(insight.confidence)}`}>
                    {Math.round(insight.confidence * 100)}% confidence
                  </div>
                  <div className="text-xs text-slate-500">
                    Relevance: {Math.round(insight.relevanceScore * 100)}%
                  </div>
                </div>
              </div>
              <CardTitle className="text-lg leading-tight group-hover:text-blue-600 transition-colors">
                {insight.title}
              </CardTitle>
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <span>{insight.authors.join(', ')}</span>
                <span>•</span>
                <span>{insight.publishedDate}</span>
                {insight.citationCount && (
                  <>
                    <span>•</span>
                    <span>{insight.citationCount} citations</span>
                  </>
                )}
                {insight.stars && (
                  <>
                    <span>•</span>
                    <span>⭐ {insight.stars.toLocaleString()}</span>
                  </>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {/* Key Findings */}
              <div className="mb-4">
                <h4 className="font-semibold mb-2 text-slate-800">Key Findings:</h4>
                <ul className="space-y-1">
                  {insight.keyFindings.map((finding, index) => (
                    <li key={index} className="text-sm text-slate-600 flex items-start gap-2">
                      <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Business Value Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Business Value</span>
                  <span className="text-sm text-slate-600">{insight.businessValue}/100</span>
                </div>
                <Progress value={insight.businessValue} className="h-2" />
              </div>

              {/* Implementation Details */}
              <div className="space-y-3">
                <div className="bg-slate-50 p-3 rounded-lg">
                  <h5 className="font-medium text-sm text-slate-800 mb-1">Impact</h5>
                  <p className="text-sm text-slate-600">{insight.impact}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg">
                  <h5 className="font-medium text-sm text-slate-800 mb-1">Implementation</h5>
                  <p className="text-sm text-slate-600">{insight.implementation}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="h-4 w-4" />
                    <span>Time to integrate: {insight.timeToIntegrate}</span>
                  </div>
                  <Button size="sm" className="gap-2">
                    Start Implementation
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* Code Snippet (if available) */}
              {insight.codeSnippet && (
                <div className="mt-4 p-3 bg-slate-900 rounded-lg">
                  <pre className="text-xs text-slate-300 overflow-x-auto">
                    <code>{insight.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredInsights.length === 0 && (
        <div className="text-center py-12">
          <Search className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-600 mb-2">No insights found</h3>
          <p className="text-slate-500">Try adjusting your search criteria or category filter.</p>
        </div>
      )}
    </div>
  );
};

export default ResearchIntelligenceDashboard;