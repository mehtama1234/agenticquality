import { useState, useEffect } from 'react';
import { InteractiveGraphVisualization } from '../knowledge-graph/InteractiveGraphVisualization';
import { 
  Network, 
  List, 
  Code, 
  Plus, 
  Upload, 
  Download, 
  Search, 
  Filter,
  Eye,
  Edit3,
  Trash2,
  Settings,
  BarChart3,
  Layers,
  Database,
  GitBranch,
  Zap,
  Target
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';

interface KnowledgeGraph {
  id: string;
  name: string;
  description: string;
  entityCount: number;
  relationshipCount: number;
  createdAt: Date;
  lastModified: Date;
  status: 'active' | 'building' | 'error';
}

interface KGEntity {
  id: string;
  type: string;
  label: string;
  properties: Record<string, any>;
  connections: number;
}

interface KGRelationship {
  id: string;
  type: string;
  source: string;
  target: string;
  properties: Record<string, any>;
}

interface QueryResult {
  id: string;
  query: string;
  results: any[];
  timestamp: Date;
}

interface KnowledgeGraphManagementPageProps {
  projectId: string;
}

export const KnowledgeGraphManagementPage: React.FC<KnowledgeGraphManagementPageProps> = ({ 
  projectId 
}) => {
  const [graphs, setGraphs] = useState<KnowledgeGraph[]>([]);
  const [selectedGraph, setSelectedGraph] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'visualization' | 'query'>('list');
  const [entities, setEntities] = useState<KGEntity[]>([]);
  const [relationships, setRelationships] = useState<KGRelationship[]>([]);
  const [queryResults, setQueryResults] = useState<QueryResult[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [createGraphOpen, setCreateGraphOpen] = useState(false);
  const [newGraphName, setNewGraphName] = useState('');
  const [newGraphDescription, setNewGraphDescription] = useState('');
  const [currentQuery, setCurrentQuery] = useState('');

  // Mock data
  useEffect(() => {
    const mockGraphs: KnowledgeGraph[] = [
      {
        id: '1',
        name: 'Customer Support Knowledge Base',
        description: 'Comprehensive knowledge graph for customer support interactions',
        entityCount: 1245,
        relationshipCount: 3420,
        createdAt: new Date('2024-01-15'),
        lastModified: new Date('2024-01-20'),
        status: 'active'
      },
      {
        id: '2', 
        name: 'Product Catalog Graph',
        description: 'Product hierarchy and relationships for e-commerce platform',
        entityCount: 892,
        relationshipCount: 2156,
        createdAt: new Date('2024-01-10'),
        lastModified: new Date('2024-01-18'),
        status: 'building'
      },
      {
        id: '3',
        name: 'Medical Diagnosis Network',
        description: 'Medical conditions, symptoms, and treatment relationships',
        entityCount: 2341,
        relationshipCount: 5672,
        createdAt: new Date('2024-01-05'),
        lastModified: new Date('2024-01-19'),
        status: 'active'
      }
    ];
    setGraphs(mockGraphs);

    if (mockGraphs.length > 0) {
      setSelectedGraph(mockGraphs[0].id);
    }
  }, []);

  useEffect(() => {
    if (selectedGraph) {
      // Mock entities for selected graph
      const mockEntities: KGEntity[] = [
        {
          id: 'e1',
          type: 'Customer',
          label: 'Premium Customer',
          properties: { segment: 'enterprise', revenue: 150000 },
          connections: 15
        },
        {
          id: 'e2',
          type: 'Issue',
          label: 'Login Problem',
          properties: { severity: 'high', category: 'authentication' },
          connections: 8
        },
        {
          id: 'e3',
          type: 'Solution',
          label: 'Password Reset Procedure',
          properties: { effectiveness: 0.95, avgTime: 300 },
          connections: 12
        }
      ];
      setEntities(mockEntities);

      const mockRelationships: KGRelationship[] = [
        {
          id: 'r1',
          type: 'EXPERIENCES',
          source: 'e1',
          target: 'e2',
          properties: { frequency: 3, lastOccurrence: '2024-01-20' }
        },
        {
          id: 'r2',
          type: 'RESOLVES',
          source: 'e3',
          target: 'e2',
          properties: { successRate: 0.95, avgResolutionTime: 300 }
        }
      ];
      setRelationships(mockRelationships);
    }
  }, [selectedGraph]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'building':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'error':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  const handleCreateGraph = () => {
    const newGraph: KnowledgeGraph = {
      id: Date.now().toString(),
      name: newGraphName,
      description: newGraphDescription,
      entityCount: 0,
      relationshipCount: 0,
      createdAt: new Date(),
      lastModified: new Date(),
      status: 'building'
    };
    setGraphs([...graphs, newGraph]);
    setNewGraphName('');
    setNewGraphDescription('');
    setCreateGraphOpen(false);
  };

  const handleExecuteQuery = () => {
    if (currentQuery.trim()) {
      const newResult: QueryResult = {
        id: Date.now().toString(),
        query: currentQuery,
        results: [
          { entity: 'Customer A', relationship: 'EXPERIENCES', target: 'Login Issue' },
          { entity: 'Customer B', relationship: 'REPORTS', target: 'Bug #123' }
        ],
        timestamp: new Date()
      };
      setQueryResults([newResult, ...queryResults]);
      setCurrentQuery('');
    }
  };

  const selectedGraphData = graphs.find(g => g.id === selectedGraph);
  const filteredEntities = entities.filter(entity => 
    entity.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entity.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3">
              <Database className="h-6 w-6" />
              Knowledge Graph Management
            </h1>
            <p className="text-muted-foreground">
              Create, manage, and query knowledge graphs for enhanced AI agent understanding
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Dialog open={createGraphOpen} onOpenChange={setCreateGraphOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Graph
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Knowledge Graph</DialogTitle>
                  <DialogDescription>
                    Create a new knowledge graph for your project
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="graph-name">Graph Name</Label>
                    <Input
                      id="graph-name"
                      value={newGraphName}
                      onChange={(e) => setNewGraphName(e.target.value)}
                      placeholder="Enter graph name..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="graph-description">Description</Label>
                    <Textarea
                      id="graph-description"
                      value={newGraphDescription}
                      onChange={(e) => setNewGraphDescription(e.target.value)}
                      placeholder="Describe the purpose of this knowledge graph..."
                      rows={3}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setCreateGraphOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateGraph} disabled={!newGraphName.trim()}>
                    Create Graph
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Import Ontology
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r border-border bg-card/30 backdrop-blur-sm">
          <div className="p-4">
            <h3 className="font-medium mb-4">Knowledge Graphs</h3>
            <div className="space-y-2">
              {graphs.map(graph => (
                <Card
                  key={graph.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedGraph === graph.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedGraph(graph.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{graph.name}</h4>
                        <p className="text-sm text-muted-foreground truncate">
                          {graph.description}
                        </p>
                      </div>
                      <Badge className={getStatusColor(graph.status)}>
                        {graph.status}
                      </Badge>
                    </div>
                    <Separator className="my-2" />
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <Target className="h-3 w-3" />
                        <span>{graph.entityCount} entities</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitBranch className="h-3 w-3" />
                        <span>{graph.relationshipCount} relations</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {selectedGraphData && (
            <div className="p-4 border-t border-border">
              <h4 className="font-medium mb-3">Graph Statistics</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total Entities:</span>
                  <span className="font-medium">{selectedGraphData.entityCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Relationships:</span>
                  <span className="font-medium">{selectedGraphData.relationshipCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Modified:</span>
                  <span className="font-medium">{selectedGraphData.lastModified.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge className={getStatusColor(selectedGraphData.status)}>
                    {selectedGraphData.status}
                  </Badge>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* View Mode Selector */}
          <div className="p-4 border-b border-border bg-card/30 backdrop-blur-sm">
            <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
              <TabsList>
                <TabsTrigger value="list" className="flex items-center gap-2">
                  <List className="h-4 w-4" />
                  List View
                </TabsTrigger>
                <TabsTrigger value="visualization" className="flex items-center gap-2">
                  <Network className="h-4 w-4" />
                  Graph View
                </TabsTrigger>
                <TabsTrigger value="query" className="flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Query Builder
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* View Content */}
          <div className="flex-1 p-6">
            <Tabs value={viewMode} className="h-full">
              <TabsContent value="list" className="mt-0 h-full">
                <div className="space-y-6 h-full">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Entities & Relationships</h3>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Search entities..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-9"
                        />
                      </div>
                      <Button variant="outline" size="sm">
                        <Filter className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {filteredEntities.map(entity => (
                      <Card key={entity.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline">{entity.type}</Badge>
                                <h4 className="font-medium">{entity.label}</h4>
                              </div>
                              <div className="text-sm text-muted-foreground space-y-1">
                                {Object.entries(entity.properties).map(([key, value]) => (
                                  <div key={key} className="flex items-center gap-2">
                                    <span className="font-medium">{key}:</span>
                                    <span>{String(value)}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                                <GitBranch className="h-3 w-3" />
                                <span>{entity.connections} connections</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Edit3 className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="visualization" className="mt-0 h-full">
                <div className="h-full">
                  <InteractiveGraphVisualization
                    graphId={selectedGraph}
                    onEntitySelect={(entityId) => console.log('Entity selected:', entityId)}
                    onRelationshipSelect={(relationshipId) => console.log('Relationship selected:', relationshipId)}
                  />
                </div>
              </TabsContent>

              <TabsContent value="query" className="mt-0 h-full">
                <div className="h-full space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5" />
                        Query Builder
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="query-input">SPARQL Query</Label>
                          <Textarea
                            id="query-input"
                            placeholder="SELECT ?subject ?predicate ?object WHERE { ?subject ?predicate ?object }"
                            value={currentQuery}
                            onChange={(e) => setCurrentQuery(e.target.value)}
                            rows={4}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <Button onClick={handleExecuteQuery} disabled={!currentQuery.trim()}>
                            <Zap className="h-4 w-4 mr-2" />
                            Execute Query
                          </Button>
                          <Button variant="outline">
                            Save Query
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="flex-1">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Query Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-64">
                        {queryResults.length > 0 ? (
                          <div className="space-y-4">
                            {queryResults.map(result => (
                              <div key={result.id} className="border rounded-lg p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <code className="text-sm bg-muted px-2 py-1 rounded">
                                    {result.query}
                                  </code>
                                  <span className="text-xs text-muted-foreground">
                                    {result.timestamp.toLocaleString()}
                                  </span>
                                </div>
                                <div className="text-sm space-y-1">
                                  {result.results.map((row, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                      <Badge variant="outline">{row.entity}</Badge>
                                      <span className="text-muted-foreground">→</span>
                                      <span className="font-medium">{row.relationship}</span>
                                      <span className="text-muted-foreground">→</span>
                                      <Badge variant="outline">{row.target}</Badge>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center text-muted-foreground py-8">
                            <Code className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p>No query results yet</p>
                            <p className="text-sm">Execute a query to see results here</p>
                          </div>
                        )}
                      </ScrollArea>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};