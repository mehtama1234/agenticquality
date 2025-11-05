import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  Database, 
  Zap, 
  Filter,
  Clock,
  GitBranch,
  Layers,
  Target,
  BookOpen,
  Cpu,
  Network,
  BarChart3,
  Settings,
  Play,
  Save,
  Share,
  History,
  Sparkles,
  Brain,
  Code,
  TrendingUp
} from "lucide-react";

interface QueryTemplate {
  id: string;
  name: string;
  description: string;
  category: 'pattern' | 'agent' | 'temporal' | 'performance' | 'learning';
  naturalLanguageQuery: string;
  technicalQuery: string;
  parameters: QueryParameter[];
  estimatedResults: number;
  complexity: 'simple' | 'intermediate' | 'advanced';
}

interface QueryParameter {
  name: string;
  type: 'string' | 'number' | 'date' | 'enum' | 'boolean';
  required: boolean;
  defaultValue?: any;
  options?: string[];
  description: string;
}

interface QueryResult {
  timestamp: string;
  query: string;
  executionTime: number;
  resultCount: number;
  confidence: number;
  insights: string[];
  nodes: any[];
  relationships: any[];
}

export function KnowledgeGraphQueryInterface() {
  const [currentQuery, setCurrentQuery] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<QueryTemplate | null>(null);
  const [queryHistory, setQueryHistory] = useState<QueryResult[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTab, setActiveTab] = useState("builder");
  const [queryParams, setQueryParams] = useState<Record<string, any>>({});
  const [showTechnicalQuery, setShowTechnicalQuery] = useState(false);
  const [queryMode, setQueryMode] = useState<"natural" | "technical">("natural");

  const queryTemplates: QueryTemplate[] = [
    {
      id: "pattern-rlhf-analysis",
      name: "RLHF Pattern Analysis",
      description: "Analyze reinforcement learning feedback patterns across agents",
      category: "pattern",
      naturalLanguageQuery: "Show me all AI agents that are learning from reinforcement feedback patterns with confidence above 80% in the last 7 days, ordered by confidence level",
      technicalQuery: `MATCH (agent:Agent)-[learns:LEARNS_FROM]->(pattern:RLHFPattern)
WHERE pattern.confidence > {confidence_threshold}
AND pattern.timestamp > {time_range}
RETURN agent, pattern, learns
ORDER BY pattern.confidence DESC
LIMIT {limit}`,
      parameters: [
        { name: "confidence_threshold", type: "number", required: true, defaultValue: 0.8, description: "Minimum confidence score" },
        { name: "time_range", type: "date", required: true, defaultValue: "7d", description: "Time range for analysis" },
        { name: "limit", type: "number", required: false, defaultValue: 100, description: "Maximum results" }
      ],
      estimatedResults: 2847,
      complexity: "intermediate"
    },
    {
      id: "agent-performance-drift",
      name: "Agent Performance Drift Detection",
      description: "Identify agents showing performance degradation patterns",
      category: "performance",
      naturalLanguageQuery: "Find all AI agents whose performance has declined below 85% accuracy over the past 30 days, showing at least 5 instances of declining performance",
      technicalQuery: `MATCH (agent:Agent)-[performs:PERFORMS]->(task:Task)
WHERE performs.timestamp > {start_date}
WITH agent, 
     AVG(performs.accuracy) as avg_accuracy,
     COLLECT(performs.accuracy) as accuracy_trend
WHERE avg_accuracy < {threshold}
AND size([x IN accuracy_trend WHERE x < avg_accuracy]) > {drift_count}
RETURN agent, avg_accuracy, accuracy_trend`,
      parameters: [
        { name: "start_date", type: "date", required: true, defaultValue: "30d", description: "Analysis start date" },
        { name: "threshold", type: "number", required: true, defaultValue: 0.85, description: "Performance threshold" },
        { name: "drift_count", type: "number", required: true, defaultValue: 5, description: "Drift occurrence count" }
      ],
      estimatedResults: 156,
      complexity: "advanced"
    },
    {
      id: "knowledge-graph-expansion",
      name: "Knowledge Graph Expansion Opportunities",
      description: "Find gaps and expansion opportunities in the knowledge graph",
      category: "learning",
      naturalLanguageQuery: "Show me knowledge areas that have strong relationships but aren't directly connected, with at least 10 connections, to identify expansion opportunities",
      technicalQuery: `MATCH (n1:Node)-[r:RELATES_TO]->(n2:Node)
WHERE n1.knowledge_area <> n2.knowledge_area
AND NOT EXISTS((n1)-[:CONNECTS_TO]-(n2))
WITH n1.knowledge_area as area1, n2.knowledge_area as area2, count(r) as connections
WHERE connections > {min_connections}
RETURN area1, area2, connections
ORDER BY connections DESC`,
      parameters: [
        { name: "min_connections", type: "number", required: true, defaultValue: 10, description: "Minimum connection threshold" }
      ],
      estimatedResults: 89,
      complexity: "intermediate"
    },
    {
      id: "temporal-pattern-evolution",
      name: "Temporal Pattern Evolution",
      description: "Track how patterns evolve over time with temporal analysis",
      category: "temporal",
      naturalLanguageQuery: "Track how patterns have evolved over the last 90 days, showing evolution chains with at least 3 steps, ordered by evolution complexity",
      technicalQuery: `MATCH (pattern:Pattern)-[evolves:EVOLVES_TO]->(next_pattern:Pattern)
WHERE evolves.timestamp > {start_time}
AND evolves.timestamp < {end_time}
WITH pattern, collect(next_pattern) as evolution_chain
WHERE size(evolution_chain) > {min_evolution_steps}
RETURN pattern, evolution_chain, size(evolution_chain) as evolution_length
ORDER BY evolution_length DESC`,
      parameters: [
        { name: "start_time", type: "date", required: true, defaultValue: "90d", description: "Evolution start time" },
        { name: "end_time", type: "date", required: true, defaultValue: "now", description: "Evolution end time" },
        { name: "min_evolution_steps", type: "number", required: true, defaultValue: 3, description: "Minimum evolution steps" }
      ],
      estimatedResults: 234,
      complexity: "advanced"
    },
    {
      id: "meta-agent-orchestration",
      name: "Meta-Agent Orchestration Analysis",
      description: "Analyze meta-agents creating and managing other AI agents",
      category: "agent",
      naturalLanguageQuery: "Show me all meta-agents with capability level above 8.0 that are creating other agents, including how many agents they've created and their total efficiency scores",
      technicalQuery: `MATCH (meta:MetaAgent)-[creates:CREATES]->(agent:Agent)
MATCH (agent)-[interacts:INTERACTS_WITH]->(other:Agent)
WHERE meta.capability_level > {capability_threshold}
WITH meta, count(agent) as created_agents, 
     collect(agent) as agent_list,
     sum(interacts.efficiency_score) as total_efficiency
RETURN meta, created_agents, total_efficiency,
       [a IN agent_list | a.specialization] as specializations
ORDER BY total_efficiency DESC`,
      parameters: [
        { name: "capability_threshold", type: "number", required: true, defaultValue: 8.0, description: "Meta-agent capability threshold" }
      ],
      estimatedResults: 67,
      complexity: "advanced"
    },
    {
      id: "edge-case-clustering",
      name: "Edge Case Pattern Clustering",
      description: "Identify and cluster edge cases for improved handling",
      category: "pattern",
      naturalLanguageQuery: "Find rare edge cases (frequency below 10%) that are similar to each other (70%+ similarity), grouped into clusters of at least 3 cases, with their average success rates",
      technicalQuery: `MATCH (edge:EdgeCase)-[similar:SIMILAR_TO]->(other:EdgeCase)
WHERE edge.frequency < {frequency_threshold}
AND similar.similarity_score > {similarity_threshold}
WITH edge, collect(other) as cluster
WHERE size(cluster) > {min_cluster_size}
RETURN edge, cluster, size(cluster) as cluster_size,
       AVG([e IN cluster | e.resolution_success_rate]) as avg_success_rate
ORDER BY cluster_size DESC`,
      parameters: [
        { name: "frequency_threshold", type: "number", required: true, defaultValue: 0.1, description: "Edge case frequency threshold" },
        { name: "similarity_threshold", type: "number", required: true, defaultValue: 0.7, description: "Similarity score threshold" },
        { name: "min_cluster_size", type: "number", required: true, defaultValue: 3, description: "Minimum cluster size" }
      ],
      estimatedResults: 445,
      complexity: "intermediate"
    }
  ];

  const executeQuery = async () => {
    if (!currentQuery.trim()) return;
    
    setIsExecuting(true);
    
    // Simulate query execution
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
    
    const mockResult: QueryResult = {
      timestamp: new Date().toISOString(),
      query: currentQuery,
      executionTime: Math.round(100 + Math.random() * 2000),
      resultCount: Math.round(Math.random() * 1000),
      confidence: 0.7 + Math.random() * 0.3,
      insights: [
        "High correlation between agent specialization and performance",
        "3 meta-agents showing unusual creation patterns",
        "Edge case resolution improved by 23% in last 30 days"
      ],
      nodes: [],
      relationships: []
    };
    
    setQueryHistory(prev => [mockResult, ...prev.slice(0, 9)]);
    setIsExecuting(false);
  };

  const loadTemplate = (template: QueryTemplate) => {
    setSelectedTemplate(template);
    setCurrentQuery(queryMode === "natural" ? template.naturalLanguageQuery : template.technicalQuery);
    
    // Initialize parameters with default values
    const params: Record<string, any> = {};
    template.parameters.forEach(param => {
      params[param.name] = param.defaultValue;
    });
    setQueryParams(params);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'pattern': return <GitBranch className="w-4 h-4" />;
      case 'agent': return <Cpu className="w-4 h-4" />;
      case 'temporal': return <Clock className="w-4 h-4" />;
      case 'performance': return <TrendingUp className="w-4 h-4" />;
      case 'learning': return <Brain className="w-4 h-4" />;
      default: return <Database className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'pattern': return 'bg-pattern-rlhf-subtle text-pattern-rlhf border-pattern-rlhf';
      case 'agent': return 'bg-confidence-high-subtle text-confidence-high border-confidence-high';
      case 'temporal': return 'bg-info-subtle text-info border-info';
      case 'performance': return 'bg-warning-subtle text-warning border-warning';
      case 'learning': return 'bg-insight-subtle text-insight border-insight';
      default: return 'bg-primary-subtle text-primary border-primary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-heading-section flex items-center gap-2">
            <Database className="w-6 h-6" style={{ color: 'var(--primary)' }} />
            Knowledge Graph Query Interface
          </h3>
          <p className="text-muted-foreground">
            Advanced querying for 2.4M+ knowledge nodes and meta-agentic orchestration
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge className="bg-insight-subtle text-insight border-insight">
            GraphQL + Cypher
          </Badge>
          <Badge className="bg-primary-subtle text-primary border-primary">
            2.4M Nodes
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="builder" className="flex items-center gap-2">
            <Search className="w-4 h-4" />
            Query Builder
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="advanced" className="flex items-center gap-2">
            <Code className="w-4 h-4" />
            Advanced
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="w-4 h-4" />
            History
          </TabsTrigger>
        </TabsList>

        {/* Query Builder Tab */}
        <TabsContent value="builder" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Query Input */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="glass-morphism-enhanced">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Query Editor
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Button
                        variant={queryMode === "natural" ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setQueryMode("natural");
                          if (selectedTemplate) {
                            setCurrentQuery(selectedTemplate.naturalLanguageQuery);
                          }
                        }}
                      >
                        Natural Language
                      </Button>
                      <Button
                        variant={queryMode === "technical" ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setQueryMode("technical");
                          if (selectedTemplate) {
                            setCurrentQuery(selectedTemplate.technicalQuery);
                          }
                        }}
                      >
                        Technical Query
                      </Button>
                    </div>
                    
                    {queryMode === "natural" && selectedTemplate && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowTechnicalQuery(!showTechnicalQuery)}
                        className="text-xs"
                      >
                        {showTechnicalQuery ? "Hide" : "Show"} Technical Query
                      </Button>
                    )}
                  </div>
                  
                  <Textarea
                    placeholder={queryMode === "natural" 
                      ? "Ask a question about your knowledge graph in natural language..." 
                      : "Enter your Cypher query..."
                    }
                    value={currentQuery}
                    onChange={(e) => setCurrentQuery(e.target.value)}
                    className={`min-h-[200px] ${queryMode === "technical" ? "font-mono" : ""} text-sm`}
                  />
                  
                  {queryMode === "natural" && showTechnicalQuery && selectedTemplate && (
                    <div className="mt-4">
                      <div className="text-xs font-medium mb-2 text-muted-foreground">Generated Technical Query:</div>
                      <div className="bg-muted p-3 rounded-lg">
                        <pre className="text-2xs font-mono whitespace-pre-wrap text-muted-foreground">
                          {selectedTemplate.technicalQuery}
                        </pre>
                      </div>
                    </div>
                  )}
                  
                  {selectedTemplate && (
                    <div className="space-y-3">
                      <div className="text-sm font-medium">Query Parameters</div>
                      {selectedTemplate.parameters.map(param => (
                        <div key={param.name} className="grid grid-cols-3 gap-4 items-center">
                          <div className="text-xs">
                            <span className="font-mono">{param.name}</span>
                            {param.required && <span className="text-destructive ml-1">*</span>}
                          </div>
                          <Input
                            type={param.type === 'number' ? 'number' : 'text'}
                            value={queryParams[param.name] || param.defaultValue || ''}
                            onChange={(e) => setQueryParams(prev => ({
                              ...prev,
                              [param.name]: param.type === 'number' ? parseFloat(e.target.value) : e.target.value
                            }))}
                            className="text-xs"
                          />
                          <div className="text-2xs text-muted-foreground">
                            {param.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2">
                    <Button 
                      onClick={executeQuery}
                      disabled={isExecuting || !currentQuery.trim()}
                      className="flex items-center gap-2"
                    >
                      {isExecuting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Executing...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Execute Query
                        </>
                      )}
                    </Button>
                    
                    <Button variant="outline" size="sm">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    
                    <Button variant="outline" size="sm">
                      <Share className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Templates */}
            <div className="space-y-4">
              <Card className="glass-morphism">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Quick Queries
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {queryTemplates.slice(0, 4).map(template => (
                    <div
                      key={template.id}
                      className="p-3 border border-border-subtle rounded-lg cursor-pointer hover-sophisticated"
                      onClick={() => loadTemplate(template)}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        {getCategoryIcon(template.category)}
                        <span className="text-sm font-medium">{template.name}</span>
                      </div>
                      <div className="text-2xs text-muted-foreground mb-2 italic">
                        "{template.naturalLanguageQuery.substring(0, 80)}..."
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`text-2xs ${getCategoryColor(template.category)}`}>
                          {template.category}
                        </Badge>
                        <Badge className="text-2xs bg-muted text-muted-foreground">
                          ~{template.estimatedResults} results
                        </Badge>
                      </div>
                    </div>
                  ))}
                  
                  <div className="mt-4 p-3 bg-insight-subtle border border-insight rounded-lg">
                    <div className="text-sm font-medium text-insight mb-1">
                      AI-Powered Query Understanding
                    </div>
                    <div className="text-2xs text-muted-foreground">
                      Ask questions naturally - our AI translates them into optimized graph queries automatically.
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Query Stats */}
              <Card className="glass-morphism">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Query Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-subtle-info p-3 text-center">
                    <div className="metric-primary">2.4M</div>
                    <div className="text-2xs text-muted-foreground">Total Nodes</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-subtle-success p-2 text-center">
                      <div className="metric-success text-lg">847K</div>
                      <div className="text-2xs text-muted-foreground">Indexed</div>
                    </div>
                    <div className="bg-subtle-warning p-2 text-center">
                      <div className="metric-warning text-lg">156ms</div>
                      <div className="text-2xs text-muted-foreground">Avg Query</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-6">
          <div className="mb-6 p-4 bg-primary-subtle border border-primary rounded-lg">
            <h4 className="font-medium mb-2 text-primary">Natural Language Query Examples</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="space-y-1">
                <div className="font-medium">Performance Questions:</div>
                <div className="text-2xs text-muted-foreground space-y-1">
                  <div>• "Which agents are underperforming this month?"</div>
                  <div>• "Show me accuracy trends for computer vision agents"</div>
                  <div>• "Find agents with declining confidence scores"</div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="font-medium">Learning Questions:</div>
                <div className="text-2xs text-muted-foreground space-y-1">
                  <div>• "What patterns are agents learning from?"</div>
                  <div>• "Show me edge cases that need attention"</div>
                  <div>• "Which knowledge areas need more connections?"</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {queryTemplates.map(template => (
              <Card 
                key={template.id} 
                className="glass-morphism-card hover-sophisticated cursor-pointer"
                onClick={() => {
                  loadTemplate(template);
                  setActiveTab('builder');
                }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      {getCategoryIcon(template.category)}
                      {template.name}
                    </CardTitle>
                    <Badge className={`text-2xs ${
                      template.complexity === 'simple' ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                      template.complexity === 'intermediate' ? 'bg-warning-subtle text-warning border-warning' :
                      'bg-destructive-subtle text-destructive border-destructive'
                    }`}>
                      {template.complexity}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="text-xs font-medium mb-1">Natural Language:</div>
                    <div className="text-2xs text-muted-foreground italic">
                      "{template.naturalLanguageQuery}"
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge className={`text-2xs ${getCategoryColor(template.category)}`}>
                      {template.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      ~{template.estimatedResults} results
                    </span>
                  </div>
                  
                  <div className="text-2xs text-muted-foreground">
                    {template.parameters.length} parameters • Auto-optimized
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Advanced Tab */}
        <TabsContent value="advanced" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-morphism-enhanced">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Query Optimization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Execution Strategy</label>
                  <Select defaultValue="adaptive">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="adaptive">Adaptive Optimization</SelectItem>
                      <SelectItem value="memory">Memory Optimized</SelectItem>
                      <SelectItem value="speed">Speed Optimized</SelectItem>
                      <SelectItem value="accuracy">Accuracy Prioritized</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Result Limit</label>
                  <Input type="number" defaultValue="1000" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Timeout (ms)</label>
                  <Input type="number" defaultValue="30000" />
                </div>
                
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="explain" className="rounded" />
                  <label htmlFor="explain" className="text-sm">Include execution plan</label>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-morphism-enhanced">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Network className="w-5 h-5" />
                  Graph Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-subtle-neutral p-3 text-center">
                    <div className="metric-large text-xl">2.4M</div>
                    <div className="text-2xs text-muted-foreground">Total Nodes</div>
                  </div>
                  <div className="bg-subtle-info p-3 text-center">
                    <div className="metric-primary text-xl">8.7M</div>
                    <div className="text-2xs text-muted-foreground">Relationships</div>
                  </div>
                  <div className="bg-subtle-success p-3 text-center">
                    <div className="metric-success text-xl">156</div>
                    <div className="text-2xs text-muted-foreground">Node Types</div>
                  </div>
                  <div className="bg-subtle-warning p-3 text-center">
                    <div className="metric-warning text-xl">89</div>
                    <div className="text-2xs text-muted-foreground">Rel Types</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium">Most Active Node Types</div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Agent</span>
                      <span>847K nodes</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Pattern</span>
                      <span>623K nodes</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Task</span>
                      <span>445K nodes</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-6">
          <Card className="glass-morphism-enhanced">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Query History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {queryHistory.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No queries executed yet. Start by running a query to see results here.
                </div>
              ) : (
                <div className="space-y-4">
                  {queryHistory.map((result, index) => (
                    <div 
                      key={index}
                      className="p-4 border border-border-subtle rounded-lg hover-sophisticated cursor-pointer"
                      onClick={() => setCurrentQuery(result.query)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-medium">
                          Query #{queryHistory.length - index}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="text-2xs bg-info-subtle text-info border-info">
                            {result.executionTime}ms
                          </Badge>
                          <Badge className="text-2xs bg-success-subtle text-confidence-high border-confidence-high">
                            {result.resultCount} results
                          </Badge>
                          <Badge className={`text-2xs ${
                            result.confidence > 0.9 ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                            result.confidence > 0.7 ? 'bg-warning-subtle text-warning border-warning' :
                            'bg-destructive-subtle text-destructive border-destructive'
                          }`}>
                            {Math.round(result.confidence * 100)}% confidence
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="text-xs font-mono bg-muted p-2 rounded mb-2">
                        {result.query.substring(0, 100)}...
                      </div>
                      
                      <div className="text-2xs text-muted-foreground">
                        Executed {new Date(result.timestamp).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}