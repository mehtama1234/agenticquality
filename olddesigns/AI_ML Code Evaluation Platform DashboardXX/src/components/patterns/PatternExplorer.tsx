import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';
import { toast } from 'sonner@2.0.3';
import { 
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Cell
} from 'recharts';
import { 
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Database,
  Code,
  Server,
  Zap,
  Bug,
  Lock,
  Activity,
  Layers,
  BarChart3,
  PieChart as PieChartIcon,
  Target,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Lightbulb,
  Shield,
  GitBranch,
  Eye,
  Download,
  RefreshCw,
  Gauge
} from 'lucide-react';
import { useIsMobile } from '../ui/use-mobile';

// Import pattern service and types
import { 
  patternService, 
  Pattern, 
  PatternCategory, 
  PatternStatistics, 
  PatternSearchFilters,
  PatternSuggestion 
} from '../../src/lib/api/services/patterns';

// Enhanced Pattern Explorer with SetupAgentPlus integration
const PatternExplorer = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRepository, setSelectedRepository] = useState<string>('');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [confidenceRange, setConfidenceRange] = useState<[number, number]>([0, 100]);
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [categories, setCategories] = useState<PatternCategory[]>([]);
  const [statistics, setStatistics] = useState<PatternStatistics | null>(null);
  const [suggestions, setSuggestions] = useState<PatternSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);
  const isMobile = useIsMobile();

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  // Load data when filters change
  useEffect(() => {
    if (activeTab === 'search') {
      searchPatterns();
    }
  }, [searchQuery, selectedCategory, selectedRepository, selectedSeverity, confidenceRange, activeTab]);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [categoriesData, statisticsData] = await Promise.all([
        patternService.getCategories().catch(error => {
          console.warn('Using fallback categories data:', error.message);
          return [];
        }),
        patternService.getStatistics().catch(error => {
          console.warn('Using fallback statistics data:', error.message);
          return null;
        })
      ]);
      
      setCategories(categoriesData);
      setStatistics(statisticsData);
      
      if (categoriesData.length > 0 || statisticsData) {
        toast.success('Pattern data loaded successfully');
      } else {
        toast.info('Using offline pattern data');
      }
    } catch (error) {
      console.error('Failed to load initial data:', error);
      toast.error('Failed to load pattern data - using offline mode');
      
      // Set fallback data
      setCategories([
        { name: 'Security Vulnerabilities', count: 342, description: 'Patterns that expose security risks', risk_level: 'critical' },
        { name: 'Performance Issues', count: 456, description: 'Code patterns affecting performance', risk_level: 'high' },
        { name: 'Framework Compatibility', count: 289, description: 'Framework-specific compatibility issues', risk_level: 'medium' },
        { name: 'Type Safety', count: 198, description: 'Type-related issues and violations', risk_level: 'medium' },
        { name: 'API Integration', count: 312, description: 'API usage and integration patterns', risk_level: 'low' },
        { name: 'Memory Management', count: 267, description: 'Memory leaks and optimization issues', risk_level: 'high' },
        { name: 'Error Handling', count: 372, description: 'Exception and error handling patterns', risk_level: 'medium' }
      ]);
      setStatistics({
        total_patterns: 2236,
        categories: [],
        confidence_distribution: [
          { range: '0-20%', count: 89 },
          { range: '21-40%', count: 234 },
          { range: '41-60%', count: 567 },
          { range: '61-80%', count: 892 },
          { range: '81-100%', count: 454 }
        ],
        repository_coverage: [
          { repository: 'facebook/react', pattern_count: 145, coverage_percentage: 6.5 },
          { repository: 'microsoft/TypeScript', pattern_count: 132, coverage_percentage: 5.9 },
          { repository: 'nodejs/node', pattern_count: 118, coverage_percentage: 5.3 },
          { repository: 'django/django', pattern_count: 97, coverage_percentage: 4.3 },
          { repository: 'kubernetes/kubernetes', pattern_count: 89, coverage_percentage: 4.0 }
        ],
        language_distribution: [
          { language: 'JavaScript', count: 678, percentage: 30.3 },
          { language: 'TypeScript', count: 456, percentage: 20.4 },
          { language: 'Python', count: 398, percentage: 17.8 },
          { language: 'Java', count: 289, percentage: 12.9 },
          { language: 'Go', count: 198, percentage: 8.9 },
          { language: 'Rust', count: 145, percentage: 6.5 },
          { language: 'Other', count: 72, percentage: 3.2 }
        ],
        severity_breakdown: [
          { severity: 'critical', count: 156, percentage: 7.0 },
          { severity: 'high', count: 445, percentage: 19.9 },
          { severity: 'medium', count: 892, percentage: 39.9 },
          { severity: 'low', count: 743, percentage: 33.2 }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const searchPatterns = async () => {
    setLoading(true);
    try {
      const filters: PatternSearchFilters = {
        search_query: searchQuery || undefined,
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
        repository: selectedRepository || undefined,
        severity: selectedSeverity !== 'all' ? selectedSeverity : undefined,
        confidence_min: confidenceRange[0],
        confidence_max: confidenceRange[1],
        limit: 20
      };

      const response = await patternService.searchPatterns(filters);
      setPatterns(response.patterns);
      
      if (response.patterns.length === 0) {
        toast.info('No patterns found matching your criteria');
      }
    } catch (error) {
      console.warn('Search failed, using offline mode:', error);
      toast.info('Using offline pattern search');
      
      // Set mock patterns for offline mode
      setPatterns([
        {
          id: 'p-001',
          name: 'SQL Injection via String Concatenation',
          category: 'Security Vulnerabilities',
          description: 'Direct string concatenation in SQL queries without parameterization',
          confidence: 0.94,
          repository: 'django/django',
          language: 'Python',
          framework: 'Django',
          severity: 'critical',
          frequency: 1247,
          examples: {
            vulnerable: 'query = f"SELECT * FROM users WHERE id = {user_id}"',
            secure: 'query = "SELECT * FROM users WHERE id = %s"; cursor.execute(query, (user_id,))'
          },
          tags: ['sql-injection', 'security', 'database'],
          created_at: '2024-01-15T10:30:00Z',
          updated_at: '2024-01-20T14:22:00Z'
        },
        {
          id: 'p-002',
          name: 'Async/Await Pattern Failures',
          category: 'Performance Issues',
          description: 'Missing error handling in async operations',
          confidence: 0.76,
          repository: 'microsoft/vscode',
          language: 'TypeScript',
          framework: 'Node.js',
          severity: 'high',
          frequency: 892,
          examples: {
            vulnerable: 'const result = await api_call(item); // No error handling',
            secure: 'try { const result = await api_call(item); } catch (e) { logger.error(e); }'
          },
          tags: ['async', 'error-handling', 'performance'],
          created_at: '2024-01-10T08:15:00Z',
          updated_at: '2024-01-18T16:45:00Z'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getSuggestions = async (codeSnippet: string) => {
    try {
      const suggestionData = await patternService.getSuggestions({
        code_snippet: codeSnippet,
        language: 'javascript',
        max_suggestions: 5
      });
      setSuggestions(suggestionData);
      toast.success(`Found ${suggestionData.length} suggestions`);
    } catch (error) {
      console.warn('Suggestions failed, using fallback:', error);
      toast.info('Using offline suggestion mode');
      
      // Set mock suggestions
      setSuggestions([
        {
          pattern_id: 'p-001',
          suggestion_type: 'improvement',
          title: 'Add Error Handling',
          description: 'This code lacks proper error handling which could lead to unhandled exceptions',
          confidence: 0.87,
          implementation: 'Wrap async operations in try-catch blocks',
          benefit: 'Prevents application crashes and improves user experience'
        },
        {
          pattern_id: 'p-002',
          suggestion_type: 'mitigation',
          title: 'Use Parameterized Queries',
          description: 'SQL concatenation detected - potential injection vulnerability',
          confidence: 0.94,
          implementation: 'Replace string concatenation with parameterized queries',
          benefit: 'Prevents SQL injection attacks and improves security'
        }
      ]);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedRepository('');
    setSelectedSeverity('all');
    setConfidenceRange([0, 100]);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-destructive bg-destructive/10';
      case 'high': return 'text-warning bg-warning/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const renderPatternCard = (pattern: Pattern) => (
    <Card key={pattern.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => setSelectedPattern(pattern)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-base text-foreground">{pattern.name}</h3>
            <Badge className={getSeverityColor(pattern.severity)}>
              {pattern.severity}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-2">{pattern.description}</p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Target className="h-4 w-4 text-primary" />
              <span>{Math.round(pattern.confidence * 100)}% confidence</span>
            </div>
            <div className="flex items-center gap-1">
              <Activity className="h-4 w-4 text-accent" />
              <span>{pattern.frequency} instances</span>
            </div>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Eye className="h-4 w-4" />
          View Details
        </Button>
      </div>
      <div className="flex flex-wrap gap-1 mt-3">
        {pattern.tags.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="outline" className="text-xs">
            {tag}
          </Badge>
        ))}
        {pattern.tags.length > 3 && (
          <Badge variant="outline" className="text-xs">
            +{pattern.tags.length - 3} more
          </Badge>
        )}
      </div>
    </Card>
  );

  return (
    <div className={`space-y-6 ${isMobile ? 'p-4' : 'p-6'}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-lg text-foreground">Pattern Mining & Code Intelligence</h1>
        <p className="text-sm text-muted-foreground max-w-4xl mx-auto">
          Discover and analyze code patterns from 2,236 curated examples. Get AI-powered suggestions 
          and insights to improve your code quality and security.
        </p>
      </div>

      {/* Statistics Overview */}
      {statistics && (
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardHeader className="text-center p-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-primary text-primary-foreground">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-lg text-foreground">Pattern Statistics</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Comprehensive analysis of {statistics.total_patterns} patterns
                </CardDescription>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-lg text-primary">{statistics.total_patterns.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Total Patterns</div>
              </div>
              <div>
                <div className="text-lg text-accent">{categories.length}</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </div>
              <div>
                <div className="text-lg text-success">{statistics.repository_coverage.length}</div>
                <div className="text-sm text-muted-foreground">Repositories</div>
              </div>
              <div>
                <div className="text-lg text-warning">{statistics.language_distribution.length}</div>
                <div className="text-sm text-muted-foreground">Languages</div>
              </div>
            </div>
          </CardHeader>
        </Card>
      )}

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="search">Search Patterns</TabsTrigger>
          <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Pattern Categories */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg text-foreground">Pattern Categories</CardTitle>
                <Badge variant="secondary">7 Categories</Badge>
              </div>
              <CardDescription className="text-sm text-muted-foreground">
                Browse patterns organized by category and risk level
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map((category) => (
                  <div
                    key={category.name}
                    className="p-4 border border-border rounded-lg hover:bg-muted/5 transition-colors cursor-pointer"
                    onClick={() => {
                      setSelectedCategory(category.name);
                      setActiveTab('search');
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base text-foreground">{category.name}</h3>
                      <Badge className={getSeverityColor(category.risk_level)}>
                        {category.risk_level}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-primary">{category.count}</span>
                      <span className="text-sm text-muted-foreground">patterns</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Statistics */}
          {statistics && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Language Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Language Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statistics.language_distribution}
                          dataKey="count"
                          nameKey="language"
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#0066CC"
                        >
                          {statistics.language_distribution.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={['#0066CC', '#00D9FF', '#22C55E', '#F59E0B', '#EF4444', '#71717A'][index % 6]} 
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Severity Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Severity Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={statistics.severity_breakdown}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="severity" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#0066CC" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="search" className="space-y-6">
          {/* Advanced Search Filters */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Search className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg text-foreground">Advanced Pattern Search</CardTitle>
                <Button variant="outline" size="sm" onClick={clearFilters} className="gap-2 ml-auto">
                  <RefreshCw className="h-4 w-4" />
                  Clear Filters
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Input
                  placeholder="Search patterns..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                />
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.name} value={cat.name}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger>
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Repository filter..."
                  value={selectedRepository}
                  onChange={(e) => setSelectedRepository(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">Confidence Range:</span>
                <div className="flex-1 px-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{confidenceRange[0]}%</span>
                    <div className="flex-1 h-2 bg-muted rounded-full relative">
                      <div 
                        className="h-full bg-primary rounded-full"
                        style={{
                          width: `${confidenceRange[1] - confidenceRange[0]}%`,
                          marginLeft: `${confidenceRange[0]}%`
                        }}
                      />
                    </div>
                    <span className="text-sm">{confidenceRange[1]}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Search Results */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-foreground">Search Results</CardTitle>
                {loading && <RefreshCw className="h-5 w-5 text-primary animate-spin" />}
              </div>
              <CardDescription className="text-sm text-muted-foreground">
                Found {patterns.length} patterns matching your criteria
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {patterns.length === 0 && !loading ? (
                  <div className="text-center p-6 text-muted-foreground">
                    <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No patterns found. Try adjusting your search criteria.</p>
                  </div>
                ) : (
                  patterns.map(renderPatternCard)
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-6">
          {/* Code Suggestion Panel */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg text-foreground">AI-Powered Code Suggestions</CardTitle>
              </div>
              <CardDescription className="text-sm text-muted-foreground">
                Paste your code to get improvement suggestions based on pattern analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <textarea
                  className="w-full h-32 p-3 border border-border rounded-lg font-mono text-sm"
                  placeholder="Paste your code here for analysis..."
                  onChange={(e) => {
                    if (e.target.value.trim()) {
                      getSuggestions(e.target.value);
                    }
                  }}
                />
              </div>
              
              {suggestions.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-base text-foreground">Suggestions</h3>
                  {suggestions.map((suggestion, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-full bg-primary/10">
                          <Lightbulb className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-base text-foreground">{suggestion.title}</h4>
                            <Badge variant="outline">
                              {Math.round(suggestion.confidence * 100)}% confidence
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{suggestion.description}</p>
                          <div className="text-sm">
                            <span className="text-sm text-foreground">Implementation:</span> {suggestion.implementation}
                          </div>
                          <div className="text-sm mt-1">
                            <span className="text-sm text-foreground">Benefit:</span> {suggestion.benefit}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {statistics && (
            <>
              {/* Confidence Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Confidence Score Distribution</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Distribution of pattern confidence scores across all patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={statistics.confidence_distribution}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="range" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="count" stroke="#0066CC" fill="#0066CC" fillOpacity={0.3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Repository Coverage Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">Repository Coverage</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Pattern coverage across popular open source repositories
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {statistics.repository_coverage.map((repo) => (
                      <div key={repo.repository} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div className="flex items-center gap-3">
                          <GitBranch className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <div className="text-sm text-foreground">{repo.repository}</div>
                            <div className="text-xs text-muted-foreground">{repo.pattern_count} patterns</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-primary">{repo.coverage_percentage}%</div>
                          <Progress value={repo.coverage_percentage} className="w-20 h-2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>
      </Tabs>

      {/* Pattern Detail Modal/Sidebar would go here */}
      {selectedPattern && (
        <Card className="fixed inset-4 md:inset-auto md:right-4 md:top-4 md:bottom-4 md:w-96 z-50 overflow-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-foreground">Pattern Details</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setSelectedPattern(null)}>
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-base text-foreground mb-2">{selectedPattern.name}</h3>
              <p className="text-sm text-muted-foreground">{selectedPattern.description}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Severity:</span>
                <Badge className={getSeverityColor(selectedPattern.severity)} size="sm">
                  {selectedPattern.severity}
                </Badge>
              </div>
              <div>
                <span className="text-muted-foreground">Confidence:</span>
                <span className="text-foreground"> {Math.round(selectedPattern.confidence * 100)}%</span>
              </div>
              <div>
                <span className="text-muted-foreground">Language:</span>
                <span className="text-foreground"> {selectedPattern.language}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Frequency:</span>
                <span className="text-foreground"> {selectedPattern.frequency}</span>
              </div>
            </div>

            {selectedPattern.examples && (
              <div className="space-y-3">
                {selectedPattern.examples.vulnerable && (
                  <div>
                    <h4 className="text-sm text-destructive mb-2">Vulnerable Code</h4>
                    <pre className="text-xs bg-destructive/10 p-3 rounded border overflow-x-auto">
                      <code>{selectedPattern.examples.vulnerable}</code>
                    </pre>
                  </div>
                )}
                {selectedPattern.examples.secure && (
                  <div>
                    <h4 className="text-sm text-success mb-2">Secure Alternative</h4>
                    <pre className="text-xs bg-success/10 p-3 rounded border overflow-x-auto">
                      <code>{selectedPattern.examples.secure}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}

            <div>
              <h4 className="text-sm text-foreground mb-2">Tags</h4>
              <div className="flex flex-wrap gap-1">
                {selectedPattern.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

// Export as default for lazy loading
export default PatternExplorer;