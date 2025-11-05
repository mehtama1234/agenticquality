import { useState, useEffect } from 'react';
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

// Using existing UI components from the current frontend structure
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

// Import API service
import { knowledgeGraphAPI } from '../../services/api';

interface KnowledgeGraph {
  id: string;
  name: string;
  description: string;
  entityCount: number;
  relationshipCount: number;
  createdAt: Date;
  lastModified: Date;
  status: 'active' | 'building' | 'error';
  graphType: 'NEO4J' | 'RDF' | 'PROPERTY_GRAPH';
  connectionConfig: any;
}

interface KGEntity {
  id: string;
  name: string;
  entityType: string;
  properties: Record<string, any>;
  connections: number;
}

interface KGRelationship {
  id: string;
  relationshipType: string;
  sourceEntityId: string;
  targetEntityId: string;
  properties: Record<string, any>;
  weight?: number;
  confidence?: number;
}

interface QueryResult {
  id: string;
  query: string;
  results: any[];
  timestamp: Date;
  executionStats?: any;
}

interface KnowledgeGraphManagementProps {
  projectId: string;
}

export const KnowledgeGraphManagement: React.FC<KnowledgeGraphManagementProps> = ({ 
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
  const [newGraphType, setNewGraphType] = useState<'NEO4J' | 'RDF' | 'PROPERTY_GRAPH'>('PROPERTY_GRAPH');
  const [currentQuery, setCurrentQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load knowledge graphs
  useEffect(() => {
    if (projectId) {
      loadKnowledgeGraphs();
    }
  }, [projectId]);

  // Load entities and relationships when graph selection changes
  useEffect(() => {
    if (selectedGraph) {
      loadGraphEntities();
      loadGraphRelationships();
    }
  }, [selectedGraph]);

  const loadKnowledgeGraphs = async () => {
    try {
      setIsLoading(true);
      const response = await knowledgeGraphAPI.list(projectId);
      
      const formattedGraphs = response.data.map((graph: any) => ({
        ...graph,
        createdAt: new Date(graph.createdAt),
        lastModified: new Date(graph.updatedAt),
        entityCount: graph.entities?.length || 0,
        relationshipCount: graph.relationships?.length || 0,
        status: graph.status || 'active'
      }));
      
      setGraphs(formattedGraphs);
      
      if (formattedGraphs.length > 0 && !selectedGraph) {
        setSelectedGraph(formattedGraphs[0].id);
      }
    } catch (error) {
      console.error('Failed to load knowledge graphs:', error);
      // Fall back to mock data for development
      loadMockData();
    } finally {
      setIsLoading(false);
    }
  };

  const loadGraphEntities = async () => {
    if (!selectedGraph) return;
    
    try {
      const response = await knowledgeGraphAPI.getEntities(selectedGraph);
      const formattedEntities = response.data.map((entity: any) => ({
        ...entity,
        connections: entity.sourceRelations?.length + entity.targetRelations?.length || 0
      }));
      setEntities(formattedEntities);
    } catch (error) {
      console.error('Failed to load entities:', error);
    }
  };

  const loadGraphRelationships = async () => {
    if (!selectedGraph) return;
    
    try {
      const response = await knowledgeGraphAPI.getRelationships(selectedGraph);
      setRelationships(response.data);
    } catch (error) {
      console.error('Failed to load relationships:', error);
    }
  };

  const loadMockData = () => {
    const mockGraphs: KnowledgeGraph[] = [
      {
        id: '1',
        name: 'Customer Support Knowledge Base',
        description: 'Comprehensive knowledge graph for customer support interactions',
        entityCount: 1245,
        relationshipCount: 3420,
        createdAt: new Date('2024-01-15'),
        lastModified: new Date('2024-01-20'),
        status: 'active',
        graphType: 'PROPERTY_GRAPH',
        connectionConfig: {}
      },
      {
        id: '2', 
        name: 'Product Catalog Graph',
        description: 'Product hierarchy and relationships for e-commerce platform',
        entityCount: 892,
        relationshipCount: 2156,
        createdAt: new Date('2024-01-10'),
        lastModified: new Date('2024-01-18'),
        status: 'building',
        graphType: 'NEO4J',
        connectionConfig: {}
      }
    ];
    setGraphs(mockGraphs);

    const mockEntities: KGEntity[] = [
      {
        id: 'e1',
        name: 'Premium Customer',
        entityType: 'Customer',
        properties: { segment: 'enterprise', revenue: 150000 },
        connections: 15
      },
      {
        id: 'e2',
        name: 'Login Problem',
        entityType: 'Issue',
        properties: { severity: 'high', category: 'authentication' },
        connections: 8
      }
    ];
    setEntities(mockEntities);

    if (!selectedGraph && mockGraphs.length > 0) {
      setSelectedGraph(mockGraphs[0].id);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'building':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCreateGraph = async () => {
    try {
      setIsLoading(true);
      const response = await knowledgeGraphAPI.create({
        name: newGraphName,
        description: newGraphDescription,
        graphType: newGraphType,
        connectionConfig: {},
        projectId
      });
      
      await loadKnowledgeGraphs();
      setNewGraphName('');
      setNewGraphDescription('');
      setCreateGraphOpen(false);
    } catch (error) {
      console.error('Failed to create knowledge graph:', error);
      // For development, add locally
      const newGraph: KnowledgeGraph = {
        id: Date.now().toString(),
        name: newGraphName,
        description: newGraphDescription,
        graphType: newGraphType,
        entityCount: 0,
        relationshipCount: 0,
        createdAt: new Date(),
        lastModified: new Date(),
        status: 'building',
        connectionConfig: {}
      };
      setGraphs([...graphs, newGraph]);
      setNewGraphName('');
      setNewGraphDescription('');
      setCreateGraphOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExecuteQuery = async () => {
    if (!currentQuery.trim() || !selectedGraph) return;

    try {
      setIsLoading(true);
      const response = await knowledgeGraphAPI.executeQuery(selectedGraph, {
        query: currentQuery,
        parameters: {}
      });
      
      const newResult: QueryResult = {
        id: Date.now().toString(),
        query: currentQuery,
        results: response.data,
        timestamp: new Date(),
        executionStats: response.executionStats
      };
      
      setQueryResults([newResult, ...queryResults]);
      setCurrentQuery('');
    } catch (error) {
      console.error('Failed to execute query:', error);
      // Mock result for development
      const mockResult: QueryResult = {
        id: Date.now().toString(),
        query: currentQuery,
        results: [
          { entity: 'Customer A', relationship: 'EXPERIENCES', target: 'Login Issue' },
          { entity: 'Customer B', relationship: 'REPORTS', target: 'Bug #123' }
        ],
        timestamp: new Date()
      };
      setQueryResults([mockResult, ...queryResults]);
      setCurrentQuery('');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedGraphData = graphs.find(g => g.id === selectedGraph);
  const filteredEntities = entities.filter(entity => 
    entity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entity.entityType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-2xl font-bold text-gray-900">
              <Database className="h-6 w-6 text-blue-600" />
              Knowledge Graph Management
            </h1>
            <p className="text-gray-600 mt-1">
              Create, manage, and query knowledge graphs for enhanced AI agent understanding
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Dialog open={createGraphOpen} onOpenChange={setCreateGraphOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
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
                  <div>
                    <Label htmlFor="graph-type">Graph Type</Label>
                    <Select value={newGraphType} onValueChange={(value: any) => setNewGraphType(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PROPERTY_GRAPH">Property Graph</SelectItem>
                        <SelectItem value="NEO4J">Neo4j</SelectItem>
                        <SelectItem value="RDF">RDF</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setCreateGraphOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateGraph} disabled={!newGraphName.trim() || isLoading}>
                    {isLoading ? 'Creating...' : 'Create Graph'}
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
        <div className="w-80 border-r border-gray-200 bg-gray-50">
          <div className="p-4">
            <h3 className="font-medium mb-4 text-gray-900">Knowledge Graphs</h3>
            <div className="space-y-2">
              {graphs.map(graph => (
                <Card
                  key={graph.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedGraph === graph.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'bg-white'
                  }`}
                  onClick={() => setSelectedGraph(graph.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate text-gray-900">{graph.name}</h4>
                        <p className="text-sm text-gray-600 truncate">
                          {graph.description}
                        </p>
                      </div>
                      <Badge className={getStatusColor(graph.status)}>
                        {graph.status}
                      </Badge>
                    </div>
                    <Separator className="my-2" />
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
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
            <div className="p-4 border-t border-gray-200">
              <h4 className="font-medium mb-3 text-gray-900">Graph Statistics</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Entities:</span>
                  <span className="font-medium text-gray-900">{selectedGraphData.entityCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Relationships:</span>
                  <span className="font-medium text-gray-900">{selectedGraphData.relationshipCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Graph Type:</span>
                  <span className="font-medium text-gray-900">{selectedGraphData.graphType}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Status:</span>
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
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <Tabs value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
              <TabsList className="bg-white">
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
          <div className="flex-1 p-6 bg-white">
            <Tabs value={viewMode} className="h-full">
              <TabsContent value="list" className="mt-0 h-full">
                <div className="space-y-6 h-full">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Entities & Relationships</h3>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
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

                  <ScrollArea className="flex-1">
                    <div className="grid gap-4">
                      {filteredEntities.map(entity => (
                        <Card key={entity.id} className="bg-white border border-gray-200">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                                    {entity.entityType}
                                  </Badge>
                                  <h4 className="font-medium text-gray-900">{entity.name}</h4>
                                </div>
                                <div className="text-sm text-gray-600 space-y-1">
                                  {Object.entries(entity.properties).map(([key, value]) => (
                                    <div key={key} className="flex items-center gap-2">
                                      <span className="font-medium">{key}:</span>
                                      <span>{String(value)}</span>
                                    </div>
                                  ))}
                                </div>
                                <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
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
                  </ScrollArea>
                </div>
              </TabsContent>

              <TabsContent value="visualization" className="mt-0 h-full">
                <div className="h-full flex items-center justify-center bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="text-center text-gray-500">
                    <Network className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="font-medium">Interactive Graph Visualization</p>
                    <p className="text-sm">Graph visualization component would be rendered here</p>
                    <p className="text-sm">Selected Graph: {selectedGraphData?.name}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="query" className="mt-0 h-full">
                <div className="h-full space-y-4">
                  <Card className="bg-white border border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-gray-900">
                        <Code className="h-5 w-5" />
                        Query Builder
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="query-input">SPARQL/Cypher Query</Label>
                          <Textarea
                            id="query-input"
                            placeholder="SELECT ?subject ?predicate ?object WHERE { ?subject ?predicate ?object }"
                            value={currentQuery}
                            onChange={(e) => setCurrentQuery(e.target.value)}
                            rows={4}
                            className="font-mono"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            onClick={handleExecuteQuery} 
                            disabled={!currentQuery.trim() || isLoading}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            <Zap className="h-4 w-4 mr-2" />
                            {isLoading ? 'Executing...' : 'Execute Query'}
                          </Button>
                          <Button variant="outline">
                            Save Query
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="flex-1 bg-white border border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-gray-900">
                        <BarChart3 className="h-5 w-5" />
                        Query Results ({queryResults.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-64">
                        {queryResults.length > 0 ? (
                          <div className="space-y-4">
                            {queryResults.map(result => (
                              <div key={result.id} className="border rounded-lg p-3 bg-gray-50">
                                <div className="flex items-center justify-between mb-2">
                                  <code className="text-sm bg-gray-200 px-2 py-1 rounded">
                                    {result.query}
                                  </code>
                                  <span className="text-xs text-gray-500">
                                    {result.timestamp.toLocaleString()}
                                  </span>
                                </div>
                                <div className="text-sm space-y-1">
                                  {result.results.map((row, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                                        {row.entity}
                                      </Badge>
                                      <span className="text-gray-400">→</span>
                                      <span className="font-medium text-gray-700">{row.relationship}</span>
                                      <span className="text-gray-400">→</span>
                                      <Badge variant="outline" className="bg-green-50 text-green-700">
                                        {row.target}
                                      </Badge>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center text-gray-500 py-8">
                            <Code className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p className="font-medium">No query results yet</p>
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