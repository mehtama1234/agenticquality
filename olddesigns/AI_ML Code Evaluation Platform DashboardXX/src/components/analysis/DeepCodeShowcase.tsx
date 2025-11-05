import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Alert, AlertDescription } from '../ui/alert';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { 
  Search, 
  GitBranch, 
  Bug, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Code2, 
  FileText, 
  GitPullRequest,
  Star,
  Eye,
  Activity,
  TrendingUp,
  Zap,
  Target,
  BarChart3,
  PieChart,
  Github,
  RefreshCw,
  Play,
  Diff,
  FileCode,
  Users,
  Calendar,
  Hash,
  ArrowRight,
  Gauge,
  Brain,
  Layers,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Copy,
  Download
} from 'lucide-react';

interface GitHubIssue {
  id: number;
  number: number;
  title: string;
  body: string;
  state: 'open' | 'closed';
  labels: Array<{
    name: string;
    color: string;
  }>;
  created_at: string;
  updated_at: string;
  user: {
    login: string;
    avatar_url: string;
  };
  assignees: Array<{
    login: string;
    avatar_url: string;
  }>;
  complexity: 'low' | 'medium' | 'high' | 'critical';
  estimated_effort: string;
  affected_files: string[];
  pattern_categories: string[];
}

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  language: string;
  stargazers_count: number;
  watchers_count: number;
  updated_at: string;
}

interface CodeAnalysis {
  original_code: string;
  generated_solution: string;
  files_changed: Array<{
    name: string;
    path: string;
    status: 'added' | 'modified' | 'deleted';
    lines_added: number;
    lines_removed: number;
    content: string;
    diff: string;
  }>;
  architectural_impact: {
    scope: 'minimal' | 'moderate' | 'significant' | 'major';
    affected_components: string[];
    risk_level: number;
    breaking_changes: boolean;
  };
  pattern_analysis: {
    complexity_score: number;
    maintainability_score: number;
    performance_impact: number;
    security_score: number;
    patterns_identified: Array<{
      name: string;
      frequency: number;
      confidence: number;
      impact: 'positive' | 'neutral' | 'negative';
    }>;
  };
  model_performance: {
    model_name: string;
    processing_time: number;
    confidence_score: number;
    accuracy_metrics: {
      syntax_accuracy: number;
      logic_accuracy: number;
      style_consistency: number;
    };
  };
}

// Mock data for demonstration
const mockRepositories: Repository[] = [
  {
    id: 1,
    name: 'react-ui-library',
    full_name: 'company/react-ui-library',
    description: 'Modern React component library with TypeScript support',
    language: 'TypeScript',
    stargazers_count: 2847,
    watchers_count: 156,
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    name: 'api-gateway',
    full_name: 'company/api-gateway',
    description: 'High-performance API gateway with rate limiting and auth',
    language: 'Go',
    stargazers_count: 1923,
    watchers_count: 89,
    updated_at: '2024-01-14T16:45:00Z'
  },
  {
    id: 3,
    name: 'ml-pipeline',
    full_name: 'company/ml-pipeline',
    description: 'Production ML pipeline with automated deployment',
    language: 'Python',
    stargazers_count: 3561,
    watchers_count: 234,
    updated_at: '2024-01-16T09:15:00Z'
  }
];

const mockIssues: GitHubIssue[] = [
  {
    id: 1,
    number: 247,
    title: 'Performance optimization for large dataset rendering',
    body: 'When rendering tables with 10k+ rows, the component becomes unresponsive. Need to implement virtualization and optimize re-renders.',
    state: 'open',
    labels: [
      { name: 'performance', color: 'ff6b6b' },
      { name: 'enhancement', color: '4ecdc4' },
      { name: 'high-priority', color: 'e74c3c' }
    ],
    created_at: '2024-01-15T08:30:00Z',
    updated_at: '2024-01-16T14:20:00Z',
    user: {
      login: 'developer1',
      avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&q=60'
    },
    assignees: [
      {
        login: 'senior-dev',
        avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&q=60'
      }
    ],
    complexity: 'high',
    estimated_effort: '2-3 days',
    affected_files: ['Table.tsx', 'VirtualScroller.tsx', 'hooks/useVirtualization.ts'],
    pattern_categories: ['Performance', 'React Patterns', 'Memory Management']
  },
  {
    id: 2,
    number: 189,
    title: 'Memory leak in WebSocket connection handler',
    body: 'WebSocket connections are not being properly cleaned up, causing memory usage to increase over time in long-running applications.',
    state: 'open',
    labels: [
      { name: 'bug', color: 'd73a49' },
      { name: 'memory-leak', color: 'fbca04' },
      { name: 'websocket', color: '0366d6' }
    ],
    created_at: '2024-01-12T11:15:00Z',
    updated_at: '2024-01-15T16:45:00Z',
    user: {
      login: 'qa-engineer',
      avatar_url: 'https://images.unsplash.com/photo-1494790108755-2616b612b2ab?w=32&h=32&fit=crop&q=60'
    },
    assignees: [],
    complexity: 'critical',
    estimated_effort: '1-2 days',
    affected_files: ['WebSocketManager.ts', 'ConnectionPool.ts', 'utils/cleanup.ts'],
    pattern_categories: ['Memory Management', 'WebSocket', 'Resource Cleanup']
  },
  {
    id: 3,
    number: 156,
    title: 'Add dark mode support to DatePicker component',
    body: 'The DatePicker component needs dark mode styling to match the rest of the design system. Should follow existing theme patterns.',
    state: 'open',
    labels: [
      { name: 'enhancement', color: '4ecdc4' },
      { name: 'ui', color: '9c88ff' },
      { name: 'design-system', color: '55a3ff' }
    ],
    created_at: '2024-01-10T14:22:00Z',
    updated_at: '2024-01-14T10:30:00Z',
    user: {
      login: 'ui-designer',
      avatar_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&q=60'
    },
    assignees: [
      {
        login: 'frontend-dev',
        avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&q=60'
      }
    ],
    complexity: 'low',
    estimated_effort: '4-6 hours',
    affected_files: ['DatePicker.tsx', 'theme.ts', 'styles/datepicker.css'],
    pattern_categories: ['UI Components', 'Theming', 'CSS Architecture']
  }
];

const mockCodeAnalysis: CodeAnalysis = {
  original_code: `// Original WebSocket Manager Implementation
class WebSocketManager {
  private connections: Map<string, WebSocket> = new Map();
  private listeners: Map<string, Function[]> = new Map();
  
  connect(url: string): WebSocket {
    const ws = new WebSocket(url);
    this.connections.set(url, ws);
    
    ws.onmessage = (event) => {
      const listeners = this.listeners.get(url) || [];
      listeners.forEach(listener => listener(event.data));
    };
    
    return ws;
  }
  
  disconnect(url: string) {
    const ws = this.connections.get(url);
    if (ws) {
      ws.close();
      this.connections.delete(url);
    }
  }
}`,
  generated_solution: `// Optimized WebSocket Manager with Memory Leak Prevention
class WebSocketManager {
  private connections: Map<string, WebSocket> = new Map();
  private listeners: Map<string, Set<Function>> = new Map();
  private cleanupTimers: Map<string, NodeJS.Timeout> = new Map();
  
  connect(url: string): WebSocket {
    // Clean up existing connection if any
    this.disconnect(url);
    
    const ws = new WebSocket(url);
    ws.onmessage = (event) => {
      const listeners = this.listeners.get(url);
      if (listeners) {
        listeners.forEach(listener => {
          try {
            listener(event.data);
          } catch (error) {
            console.error('Listener error:', error);
          }
        });
      }
    };
    
    // Proper error handling
    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      this.cleanup(url);
    };
    
    ws.onclose = () => {
      this.cleanup(url);
    };
    
    this.connections.set(url, ws);
    return ws;
  }
  
  addListener(url: string, listener: Function): () => void {
    if (!this.listeners.has(url)) {
      this.listeners.set(url, new Set());
    }
    
    const listeners = this.listeners.get(url)!;
    listeners.add(listener);
    
    // Return cleanup function
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.listeners.delete(url);
      }
    };
  }
  
  disconnect(url: string) {
    const ws = this.connections.get(url);
    if (ws) {
      ws.close();
      this.cleanup(url);
    }
  }
  
  private cleanup(url: string) {
    // Clear connection
    this.connections.delete(url);
    
    // Clear listeners
    this.listeners.delete(url);
    
    // Clear any pending timers
    const timer = this.cleanupTimers.get(url);
    if (timer) {
      clearTimeout(timer);
      this.cleanupTimers.delete(url);
    }
  }
  
  // Cleanup all connections (important for app teardown)
  disconnectAll() {
    for (const url of this.connections.keys()) {
      this.disconnect(url);
    }
  }
}`,
  files_changed: [
    {
      name: 'WebSocketManager.ts',
      path: 'src/utils/WebSocketManager.ts',
      status: 'modified',
      lines_added: 45,
      lines_removed: 15,
      content: '// File content...',
      diff: '// Diff content...'
    },
    {
      name: 'ConnectionPool.ts',
      path: 'src/utils/ConnectionPool.ts',
      status: 'modified',
      lines_added: 12,
      lines_removed: 3,
      content: '// File content...',
      diff: '// Diff content...'
    },
    {
      name: 'cleanup.ts',
      path: 'src/utils/cleanup.ts',
      status: 'added',
      lines_added: 28,
      lines_removed: 0,
      content: '// File content...',
      diff: '// Diff content...'
    }
  ],
  architectural_impact: {
    scope: 'moderate',
    affected_components: ['WebSocket connections', 'Event listeners', 'Memory management'],
    risk_level: 3,
    breaking_changes: false
  },
  pattern_analysis: {
    complexity_score: 78,
    maintainability_score: 92,
    performance_impact: 85,
    security_score: 88,
    patterns_identified: [
      {
        name: 'Resource Cleanup Pattern',
        frequency: 4,
        confidence: 0.95,
        impact: 'positive'
      },
      {
        name: 'Error Handling Pattern',
        frequency: 3,
        confidence: 0.88,
        impact: 'positive'
      },
      {
        name: 'Memory Management Pattern',
        frequency: 5,
        confidence: 0.92,
        impact: 'positive'
      }
    ]
  },
  model_performance: {
    model_name: 'Claude-3-Sonnet',
    processing_time: 2.3,
    confidence_score: 0.94,
    accuracy_metrics: {
      syntax_accuracy: 0.98,
      logic_accuracy: 0.91,
      style_consistency: 0.95
    }
  }
};

export default function DeepCodeShowcase() {
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<GitHubIssue | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<CodeAnalysis | null>(null);
  const [activeTab, setActiveTab] = useState('code-diff');
  const [expandedFiles, setExpandedFiles] = useState<Set<string>>(new Set());
  const [githubConnected, setGithubConnected] = useState(true);
  const codeEditorRef = useRef<HTMLDivElement>(null);

  const filteredRepositories = mockRepositories.filter(repo =>
    repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    repo.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredIssues = selectedRepo 
    ? mockIssues
    : mockIssues.filter(issue =>
        issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.body.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleAnalyzeIssue = async (issue: GitHubIssue) => {
    setIsAnalyzing(true);
    setSelectedIssue(issue);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setAnalysisResult(mockCodeAnalysis);
    setIsAnalyzing(false);
  };

  const toggleFileExpansion = (fileName: string) => {
    const newExpanded = new Set(expandedFiles);
    if (newExpanded.has(fileName)) {
      newExpanded.delete(fileName);
    } else {
      newExpanded.add(fileName);
    }
    setExpandedFiles(newExpanded);
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    }
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium">Deep Code Pattern Analysis</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Analyze GitHub issues with AI-powered code understanding and pattern detection
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${githubConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm text-muted-foreground">
              GitHub {githubConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          <Button variant="outline" size="sm" className="text-sm">
            <Github className="h-4 w-4 mr-2" />
            Configure GitHub
          </Button>
        </div>
      </div>

      {/* GitHub Issue Browser */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Search className="h-5 w-5" />
            GitHub Issue Browser
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Repository Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Repository</label>
              <Select onValueChange={(value) => {
                const repo = mockRepositories.find(r => r.id.toString() === value);
                setSelectedRepo(repo || null);
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select repository..." />
                </SelectTrigger>
                <SelectContent>
                  {filteredRepositories.map((repo) => (
                    <SelectItem key={repo.id} value={repo.id.toString()}>
                      <div className="flex items-center gap-2">
                        <GitBranch className="h-4 w-4" />
                        <span>{repo.full_name}</span>
                        <Badge variant="secondary" className="ml-auto text-xs">
                          {repo.language}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Search Issues</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search issues..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Repository Info */}
          {selectedRepo && (
            <Card className="bg-muted/30">
              <CardContent className="pt-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-medium">{selectedRepo.full_name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedRepo.description}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      {selectedRepo.stargazers_count.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {selectedRepo.watchers_count}
                    </div>
                    <Badge variant="outline" className="text-xs">{selectedRepo.language}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Issue List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-medium">Issues ({filteredIssues.length})</h3>
              <Button variant="outline" size="sm" className="text-sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Issues
              </Button>
            </div>
            
            <ScrollArea className="h-96">
              <div className="space-y-3">
                {filteredIssues.map((issue) => (
                  <Card key={issue.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {issue.state === 'open' ? (
                                <AlertCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <CheckCircle2 className="h-4 w-4 text-purple-500" />
                              )}
                              <span className="text-sm font-medium">#{issue.number}</span>
                              <h4 className="text-base font-medium flex-1">{issue.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {issue.body}
                            </p>
                          </div>
                          <Badge className={getComplexityColor(issue.complexity)}>
                            {issue.complexity}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {issue.user.login}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {formatTimeAgo(issue.created_at)}
                            </div>
                            <div className="flex items-center gap-1">
                              <FileCode className="h-4 w-4" />
                              {issue.affected_files.length} files
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            onClick={() => handleAnalyzeIssue(issue)}
                            disabled={isAnalyzing}
                            className="text-sm"
                          >
                            {isAnalyzing && selectedIssue?.id === issue.id ? (
                              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                              <Brain className="h-4 w-4 mr-2" />
                            )}
                            Analyze Issue
                          </Button>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {issue.labels.map((label) => (
                            <Badge 
                              key={label.name} 
                              variant="outline"
                              className="text-xs"
                              style={{ 
                                borderColor: `#${label.color}`, 
                                color: `#${label.color}` 
                              }}
                            >
                              {label.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Progress */}
      {isAnalyzing && selectedIssue && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <Brain className="h-4 w-4 text-blue-600 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-medium">Analyzing Issue #{selectedIssue.number}</h3>
                  <p className="text-sm text-muted-foreground">
                    Running deep code analysis and pattern detection...
                  </p>
                </div>
              </div>
              <Progress value={66} className="w-full" />
              <div className="text-sm text-muted-foreground">
                Processing code patterns, identifying optimization opportunities, and generating solutions...
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Code Comparison View */}
      {analysisResult && selectedIssue && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Diff className="h-5 w-5" />
                Code Analysis Results
                <Badge variant="outline" className="ml-auto text-xs">
                  Issue #{selectedIssue.number}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="code-diff" className="text-sm">Code Diff</TabsTrigger>
                  <TabsTrigger value="files" className="text-sm">File Changes</TabsTrigger>
                  <TabsTrigger value="impact" className="text-sm">Impact Analysis</TabsTrigger>
                  <TabsTrigger value="patterns" className="text-sm">Pattern Analysis</TabsTrigger>
                </TabsList>

                <TabsContent value="code-diff" className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Original Code */}
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          Original Code
                          <Badge variant="destructive" className="ml-auto text-xs">Issues Found</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-muted/30 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                          <pre className="whitespace-pre-wrap text-muted-foreground">
                            {analysisResult.original_code}
                          </pre>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Generated Solution */}
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Zap className="h-4 w-4" />
                          AI-Generated Solution
                          <Badge variant="secondary" className="ml-auto text-xs">Optimized</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 font-mono text-sm overflow-x-auto border border-green-200 dark:border-green-800">
                          <pre className="whitespace-pre-wrap">
                            {analysisResult.generated_solution}
                          </pre>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <Button variant="outline" size="sm" className="text-sm">
                            <Copy className="h-4 w-4 mr-2" />
                            Copy Solution
                          </Button>
                          <Button variant="outline" size="sm" className="text-sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download File
                          </Button>
                          <Button variant="outline" size="sm" className="text-sm">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Open Editor
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="files" className="space-y-4">
                  <div className="space-y-3">
                    {analysisResult.files_changed.map((file, index) => (
                      <Card key={index}>
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleFileExpansion(file.name)}
                                className="p-0 h-auto"
                              >
                                {expandedFiles.has(file.name) ? (
                                  <ChevronDown className="h-4 w-4" />
                                ) : (
                                  <ChevronRight className="h-4 w-4" />
                                )}
                              </Button>
                              <FileCode className="h-4 w-4" />
                              <span className="font-medium">{file.name}</span>
                              <Badge variant={
                                file.status === 'added' ? 'default' :
                                file.status === 'modified' ? 'secondary' : 'destructive'
                              }>
                                {file.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span className="text-green-600">+{file.lines_added}</span>
                              <span className="text-red-600">-{file.lines_removed}</span>
                            </div>
                          </div>
                        </CardHeader>
                        {expandedFiles.has(file.name) && (
                          <CardContent>
                            <div className="bg-muted/30 rounded-lg p-4 font-mono text-sm">
                              <div className="text-muted-foreground">
                                {file.path}
                              </div>
                              <Separator className="my-2" />
                              <div className="text-sm">
                                File content and diff would be displayed here...
                              </div>
                            </div>
                          </CardContent>
                        )}
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="impact" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Architectural Impact</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Impact Scope</span>
                          <Badge variant={
                            analysisResult.architectural_impact.scope === 'minimal' ? 'secondary' :
                            analysisResult.architectural_impact.scope === 'moderate' ? 'default' :
                            analysisResult.architectural_impact.scope === 'significant' ? 'destructive' : 'destructive'
                          }>
                            {analysisResult.architectural_impact.scope}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <span className="text-sm font-medium">Risk Level</span>
                          <Progress value={analysisResult.architectural_impact.risk_level * 20} />
                          <div className="text-xs text-muted-foreground">
                            {analysisResult.architectural_impact.risk_level}/5
                          </div>
                        </div>
                        <div className="space-y-2">
                          <span className="text-sm font-medium">Affected Components</span>
                          <div className="flex flex-wrap gap-1">
                            {analysisResult.architectural_impact.affected_components.map((component, index) => (
                              <Badge key={index} variant="outline">
                                {component}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {analysisResult.architectural_impact.breaking_changes ? (
                            <AlertCircle className="h-4 w-4 text-red-500" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          )}
                          <span className="text-sm">
                            {analysisResult.architectural_impact.breaking_changes 
                              ? 'Contains breaking changes' 
                              : 'No breaking changes'
                            }
                          </span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Quality Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { label: 'Complexity Score', value: analysisResult.pattern_analysis.complexity_score },
                          { label: 'Maintainability', value: analysisResult.pattern_analysis.maintainability_score },
                          { label: 'Performance Impact', value: analysisResult.pattern_analysis.performance_impact },
                          { label: 'Security Score', value: analysisResult.pattern_analysis.security_score }
                        ].map((metric, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">{metric.label}</span>
                              <span className="text-sm font-medium">{metric.value}%</span>
                            </div>
                            <Progress value={metric.value} />
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="patterns" className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Identified Patterns</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {analysisResult.pattern_analysis.patterns_identified.map((pattern, index) => (
                            <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm">{pattern.name}</span>
                                  <Badge variant={
                                    pattern.impact === 'positive' ? 'default' :
                                    pattern.impact === 'neutral' ? 'secondary' : 'destructive'
                                  }>
                                    {pattern.impact}
                                  </Badge>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Frequency: {pattern.frequency} | Confidence: {(pattern.confidence * 100).toFixed(0)}%
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-medium">
                                  {(pattern.confidence * 100).toFixed(0)}%
                                </div>
                                <Progress value={pattern.confidence * 100} className="w-16" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Model Performance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Model Used</span>
                          <Badge variant="outline">{analysisResult.model_performance.model_name}</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Processing Time</span>
                          <span className="text-sm font-medium">
                            {analysisResult.model_performance.processing_time}s
                          </span>
                        </div>

                        <div className="space-y-2">
                          <span className="text-sm font-medium">Overall Confidence</span>
                          <Progress value={analysisResult.model_performance.confidence_score * 100} />
                          <div className="text-xs text-muted-foreground">
                            {(analysisResult.model_performance.confidence_score * 100).toFixed(1)}%
                          </div>
                        </div>

                        <Separator />

                        <div className="space-y-3">
                          <span className="text-sm font-medium">Accuracy Metrics</span>
                          {Object.entries(analysisResult.model_performance.accuracy_metrics).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-xs capitalize">
                                  {key.replace('_', ' ')}
                                </span>
                                <span className="text-xs font-medium">
                                  {(value * 100).toFixed(0)}%
                                </span>
                              </div>
                              <Progress value={value * 100} className="h-1" />
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Pattern Statistics Dashboard */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Pattern Statistics Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Complexity Score Gauge */}
                <div className="text-center space-y-3">
                  <div className="relative w-32 h-32 mx-auto">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-muted opacity-20"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${(analysisResult.pattern_analysis.complexity_score / 100) * 351.86} 351.86`}
                        className="text-blue-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold">
                          {analysisResult.pattern_analysis.complexity_score}
                        </div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="font-medium">Complexity Score</div>
                    <div className="text-sm text-muted-foreground">Code complexity analysis</div>
                  </div>
                </div>

                {/* Pattern Frequency Chart */}
                <div className="space-y-3">
                  <div className="font-medium text-center">Pattern Frequency</div>
                  <div className="space-y-2">
                    {analysisResult.pattern_analysis.patterns_identified.map((pattern, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="truncate">{pattern.name}</span>
                          <span>{pattern.frequency}</span>
                        </div>
                        <Progress value={(pattern.frequency / 5) * 100} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Model Performance Comparison */}
                <div className="space-y-3">
                  <div className="font-medium text-center">Model Performance</div>
                  <div className="space-y-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">
                        {(analysisResult.model_performance.confidence_score * 100).toFixed(1)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Confidence Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">
                        {analysisResult.model_performance.processing_time}s
                      </div>
                      <div className="text-sm text-muted-foreground">Processing Time</div>
                    </div>
                    <Button className="w-full" variant="outline">
                      <Target className="h-4 w-4 mr-2" />
                      Create Live Benchmark
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Empty State */}
      {!selectedIssue && !isAnalyzing && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Brain className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-medium">Ready for Deep Code Analysis</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Select a GitHub issue from the browser above to start analyzing code patterns
                  and generate AI-powered solutions with detailed impact assessment.
                </p>
              </div>
              <div className="flex justify-center gap-2">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4 mr-2" />
                  Browse Issues
                </Button>
                <Button variant="outline" size="sm">
                  <Play className="h-4 w-4 mr-2" />
                  Watch Demo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}