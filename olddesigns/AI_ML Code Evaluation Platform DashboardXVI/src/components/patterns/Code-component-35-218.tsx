import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { 
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts';
import { 
  Search,
  Filter,
  Download,
  SortAsc,
  SortDesc,
  AlertTriangle,
  Shield,
  Database,
  Code,
  Zap,
  DollarSign,
  Users,
  Settings,
  FileText,
  MapPin,
  TrendingUp,
  Calendar,
  Target,
  Lightbulb,
  ExternalLink,
  Copy,
  CheckCircle,
  X,
  ChevronDown,
  BarChart3,
  Activity
} from 'lucide-react';

// Pattern categories with icons and colors
const patternCategories = {
  'API': { icon: Database, color: '#3B82F6', count: 23 },
  'Authentication': { icon: Shield, color: '#EF4444', count: 18 },
  'Data Processing': { icon: Code, color: '#10B981', count: 21 },
  'Performance': { icon: Zap, color: '#F59E0B', count: 16 },
  'Cost Optimization': { icon: DollarSign, color: '#8B5CF6', count: 12 },
  'Error Handling': { icon: AlertTriangle, color: '#EC4899', count: 14 },
  'Concurrency': { icon: Users, color: '#06B6D4', count: 7 },
  'Configuration': { icon: Settings, color: '#84CC16', count: 3 }
};

// Mock pattern data
const patterns = [
  {
    id: 1,
    name: 'SQL Injection Vulnerability',
    category: 'Authentication',
    description: 'Direct string concatenation in SQL queries without parameter binding',
    frequency: 23,
    severity: 'Critical',
    discovered: '2024-01-15',
    impact: 'High security risk allowing unauthorized data access',
    codeExample: `// Vulnerable code
const query = \`SELECT * FROM users WHERE id = \${userId}\`;
db.query(query);

// Fixed code  
const query = 'SELECT * FROM users WHERE id = $1';
db.query(query, [userId]);`,
    fix: 'Use parameterized queries or prepared statements to prevent SQL injection attacks',
    locations: [
      { file: 'src/auth/login.ts', line: 45, occurrences: 3 },
      { file: 'src/users/repository.ts', line: 78, occurrences: 8 },
      { file: 'src/admin/dashboard.ts', line: 123, occurrences: 12 }
    ],
    relatedPatterns: ['Unvalidated Input', 'Missing Authentication']
  },
  {
    id: 2,
    name: 'Recursive Memory Leak',
    category: 'Performance',
    description: 'Recursive functions without proper termination causing stack overflow',
    frequency: 18,
    severity: 'High',
    discovered: '2024-01-12',
    impact: 'Application crashes and memory exhaustion',
    codeExample: `// Problematic code
function processData(data) {
  if (data.length > 0) {
    // Process first item
    return processData(data.slice(1));
  }
}

// Improved code
function processData(data) {
  while (data.length > 0) {
    // Process first item
    data = data.slice(1);
  }
}`,
    fix: 'Convert recursive calls to iterative solutions or implement proper tail call optimization',
    locations: [
      { file: 'src/utils/dataProcessor.ts', line: 34, occurrences: 5 },
      { file: 'src/components/TreeView.tsx', line: 89, occurrences: 13 }
    ],
    relatedPatterns: ['Stack Overflow Risk', 'Memory Management']
  },
  {
    id: 3,
    name: 'Unhandled Promise Rejection',
    category: 'Error Handling',
    description: 'Async operations without proper error handling causing silent failures',
    frequency: 31,
    severity: 'High',
    discovered: '2024-01-10',
    impact: 'Silent failures and unpredictable application behavior',
    codeExample: `// Problematic code
async function fetchData() {
  const response = await fetch('/api/data');
  return response.json();
}

// Improved code
async function fetchData() {
  try {
    const response = await fetch('/api/data');
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch data:', error);
    throw error;
  }
}`,
    fix: 'Add try-catch blocks and proper error handling for all async operations',
    locations: [
      { file: 'src/api/client.ts', line: 67, occurrences: 15 },
      { file: 'src/services/dataService.ts', line: 23, occurrences: 9 },
      { file: 'src/hooks/useApi.ts', line: 45, occurrences: 7 }
    ],
    relatedPatterns: ['Silent Failures', 'Error Propagation']
  },
  {
    id: 4,
    name: 'Inefficient API Calls',
    category: 'API',
    description: 'Multiple API calls in loops instead of batch operations',
    frequency: 15,
    severity: 'Medium',
    discovered: '2024-01-08',
    impact: 'Poor performance and increased API costs',
    codeExample: `// Inefficient code
for (const user of users) {
  const profile = await fetchUserProfile(user.id);
  profiles.push(profile);
}

// Optimized code
const userIds = users.map(user => user.id);
const profiles = await fetchUserProfilesBatch(userIds);`,
    fix: 'Implement batch API calls and use Promise.all for concurrent operations',
    locations: [
      { file: 'src/components/UserList.tsx', line: 156, occurrences: 8 },
      { file: 'src/pages/Dashboard.tsx', line: 234, occurrences: 7 }
    ],
    relatedPatterns: ['N+1 Query Problem', 'Rate Limiting Issues']
  },
  {
    id: 5,
    name: 'Hardcoded Configuration',
    category: 'Configuration',
    description: 'Configuration values embedded directly in source code',
    frequency: 27,
    severity: 'Medium',
    discovered: '2024-01-05',
    impact: 'Difficult deployment and environment management',
    codeExample: `// Problematic code
const API_URL = 'https://api.example.com/v1';
const MAX_RETRIES = 3;

// Improved code
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
const MAX_RETRIES = parseInt(process.env.REACT_APP_MAX_RETRIES || '3');`,
    fix: 'Move configuration to environment variables or configuration files',
    locations: [
      { file: 'src/config/api.ts', line: 12, occurrences: 14 },
      { file: 'src/utils/constants.ts', line: 8, occurrences: 13 }
    ],
    relatedPatterns: ['Environment Dependency', 'Build Configuration']
  }
];

// Add more patterns to reach 114 total
const generateMorePatterns = () => {
  const additionalPatterns = [];
  const basePatterns = patterns.slice();
  
  for (let i = 0; i < 109; i++) {
    const basePattern = basePatterns[i % basePatterns.length];
    additionalPatterns.push({
      ...basePattern,
      id: i + 6,
      name: `${basePattern.name} Variant ${Math.floor(i / 5) + 1}`,
      frequency: Math.floor(Math.random() * 30) + 1,
      discovered: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
  }
  
  return [...patterns, ...additionalPatterns];
};

const allPatterns = generateMorePatterns();

// Statistics data
const categoryData = Object.entries(patternCategories).map(([name, data]) => ({
  name,
  value: data.count,
  color: data.color
}));

const severityData = [
  { name: 'Critical', value: 12, color: '#EF4444' },
  { name: 'High', value: 28, color: '#F59E0B' },
  { name: 'Medium', value: 45, color: '#8B5CF6' },
  { name: 'Low', value: 29, color: '#10B981' }
];

const discoveryTimelineData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  }),
  patterns: Math.floor(Math.random() * 8) + 2
}));

type SortOption = 'frequency' | 'severity' | 'recent';
type FilterOption = 'all' | string;

export function PatternExplorer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<FilterOption>('all');
  const [severityFilter, setSeverityFilter] = useState<FilterOption>('all');
  const [sortBy, setSortBy] = useState<SortOption>('frequency');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [selectedPattern, setSelectedPattern] = useState<typeof patterns[0] | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort patterns
  const filteredPatterns = useMemo(() => {
    let filtered = allPatterns.filter(pattern => {
      const matchesSearch = pattern.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pattern.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || pattern.category === categoryFilter;
      const matchesSeverity = severityFilter === 'all' || pattern.severity === severityFilter;
      
      return matchesSearch && matchesCategory && matchesSeverity;
    });

    // Sort patterns
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'frequency':
          comparison = a.frequency - b.frequency;
          break;
        case 'severity':
          const severityOrder = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
          comparison = (severityOrder[a.severity as keyof typeof severityOrder] || 0) - 
                      (severityOrder[b.severity as keyof typeof severityOrder] || 0);
          break;
        case 'recent':
          comparison = new Date(a.discovered).getTime() - new Date(b.discovered).getTime();
          break;
      }
      
      return sortDirection === 'desc' ? -comparison : comparison;
    });

    return filtered;
  }, [searchQuery, categoryFilter, severityFilter, sortBy, sortDirection]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return '#EF4444';
      case 'High': return '#F59E0B';
      case 'Medium': return '#8B5CF6';
      case 'Low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const toggleSort = (newSortBy: SortOption) => {
    if (sortBy === newSortBy) {
      setSortDirection(sortDirection === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(newSortBy);
      setSortDirection('desc');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Pattern Intelligence</h1>
          <p className="text-muted-foreground mt-1">
            Discovered {allPatterns.length} patterns across your codebase
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="h-4 w-4 mr-2" />
            Filters
            <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </Button>
          <Button className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Statistics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Patterns */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Total Patterns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{allPatterns.length}</div>
            <p className="text-sm text-muted-foreground mt-1">
              +12 new this week
            </p>
          </CardContent>
        </Card>

        {/* By Category */}
        <Card>
          <CardHeader>
            <CardTitle>By Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* By Severity */}
        <Card>
          <CardHeader>
            <CardTitle>By Severity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" className="text-muted-foreground text-xs" />
                  <YAxis className="text-muted-foreground text-xs" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8">
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Discovery Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Discovery Timeline
          </CardTitle>
          <CardDescription>
            Pattern discoveries over the last 30 days
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={discoveryTimelineData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-muted-foreground text-xs" />
                <YAxis className="text-muted-foreground text-xs" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="patterns"
                  stroke="#0066CC"
                  fill="#0066CC"
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Search & Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patterns by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {Object.keys(patternCategories).map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 min-w-[200px]">
                  <label className="text-sm font-medium mb-2 block">Severity</label>
                  <Select value={severityFilter} onValueChange={setSeverityFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Severities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 min-w-[200px]">
                  <label className="text-sm font-medium mb-2 block">Sort By</label>
                  <div className="flex gap-2">
                    <Button
                      variant={sortBy === 'frequency' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleSort('frequency')}
                      className="gap-1"
                    >
                      Frequency
                      {sortBy === 'frequency' && (
                        sortDirection === 'desc' ? <SortDesc className="h-3 w-3" /> : <SortAsc className="h-3 w-3" />
                      )}
                    </Button>
                    <Button
                      variant={sortBy === 'severity' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleSort('severity')}
                      className="gap-1"
                    >
                      Severity
                      {sortBy === 'severity' && (
                        sortDirection === 'desc' ? <SortDesc className="h-3 w-3" /> : <SortAsc className="h-3 w-3" />
                      )}
                    </Button>
                    <Button
                      variant={sortBy === 'recent' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleSort('recent')}
                      className="gap-1"
                    >
                      Recent
                      {sortBy === 'recent' && (
                        sortDirection === 'desc' ? <SortDesc className="h-3 w-3" /> : <SortAsc className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Active Filters */}
            {(categoryFilter !== 'all' || severityFilter !== 'all' || searchQuery) && (
              <div className="flex flex-wrap gap-2">
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1">
                    Search: "{searchQuery}"
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => setSearchQuery('')}
                    />
                  </Badge>
                )}
                {categoryFilter !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    Category: {categoryFilter}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => setCategoryFilter('all')}
                    />
                  </Badge>
                )}
                {severityFilter !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    Severity: {severityFilter}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => setSeverityFilter('all')}
                    />
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredPatterns.length} of {allPatterns.length} patterns
        </p>
      </div>

      {/* Pattern Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatterns.map((pattern) => {
          const CategoryIcon = patternCategories[pattern.category as keyof typeof patternCategories]?.icon || Code;
          const categoryColor = patternCategories[pattern.category as keyof typeof patternCategories]?.color || '#6B7280';
          
          return (
            <Card key={pattern.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <CategoryIcon 
                      className="h-5 w-5" 
                      style={{ color: categoryColor }}
                    />
                    <Badge variant="outline" style={{ borderColor: categoryColor, color: categoryColor }}>
                      {pattern.category}
                    </Badge>
                  </div>
                  <Badge 
                    variant="outline"
                    style={{ 
                      borderColor: getSeverityColor(pattern.severity),
                      color: getSeverityColor(pattern.severity)
                    }}
                  >
                    {pattern.severity}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{pattern.name}</CardTitle>
                <CardDescription>{pattern.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary">
                    Found {pattern.frequency} times
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(pattern.discovered).toLocaleDateString()}
                  </span>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setSelectedPattern(pattern)}
                >
                  View Details
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pattern Detail Modal */}
      <Dialog open={!!selectedPattern} onOpenChange={() => setSelectedPattern(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
          {selectedPattern && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {(() => {
                    const CategoryIcon = patternCategories[selectedPattern.category as keyof typeof patternCategories]?.icon || Code;
                    return <CategoryIcon className="h-5 w-5" style={{ color: patternCategories[selectedPattern.category as keyof typeof patternCategories]?.color }} />;
                  })()}
                  {selectedPattern.name}
                </DialogTitle>
                <DialogDescription>
                  {selectedPattern.description}
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="overview" className="mt-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="code">Code Example</TabsTrigger>
                  <TabsTrigger value="locations">Locations</TabsTrigger>
                  <TabsTrigger value="related">Related</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Impact Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{selectedPattern.impact}</p>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Statistics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Frequency:</span>
                          <Badge variant="secondary">{selectedPattern.frequency} times</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Severity:</span>
                          <Badge 
                            variant="outline"
                            style={{ 
                              borderColor: getSeverityColor(selectedPattern.severity),
                              color: getSeverityColor(selectedPattern.severity)
                            }}
                          >
                            {selectedPattern.severity}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Discovered:</span>
                          <span className="text-sm">{new Date(selectedPattern.discovered).toLocaleDateString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Lightbulb className="h-4 w-4" />
                        Recommended Fix
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{selectedPattern.fix}</p>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="code" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">Code Example</CardTitle>
                        <Button variant="outline" size="sm">
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-xs bg-muted p-4 rounded overflow-x-auto">
                        <code>{selectedPattern.codeExample}</code>
                      </pre>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="locations" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Occurrence Locations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedPattern.locations?.map((location, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded">
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <div className="font-medium text-sm">{location.file}</div>
                                <div className="text-xs text-muted-foreground">Line {location.line}</div>
                              </div>
                            </div>
                            <Badge variant="secondary">
                              {location.occurrences} occurrences
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="related" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Related Patterns</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {selectedPattern.relatedPatterns?.map((relatedPattern, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 border rounded">
                            <Target className="h-4 w-4 text-primary" />
                            <span className="text-sm">{relatedPattern}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}