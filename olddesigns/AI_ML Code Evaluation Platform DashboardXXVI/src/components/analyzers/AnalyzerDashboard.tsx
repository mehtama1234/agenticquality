import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  Code, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  BarChart3, 
  Settings, 
  Play,
  Pause,
  RefreshCw
} from 'lucide-react';

export default function AnalyzerDashboard() {
  const [selectedAnalyzer, setSelectedAnalyzer] = useState('all');

  const analyzers = [
    {
      id: 'eslint',
      name: 'ESLint',
      type: 'Linting',
      status: 'active',
      issues: 12,
      trend: 'down',
      description: 'JavaScript/TypeScript code linting'
    },
    {
      id: 'sonarqube',
      name: 'SonarQube',
      type: 'Quality',
      status: 'active',
      issues: 5,
      trend: 'stable',
      description: 'Code quality and security analysis'
    },
    {
      id: 'prettier',
      name: 'Prettier',
      type: 'Formatting',
      status: 'active',
      issues: 0,
      trend: 'up',
      description: 'Code formatting and style consistency'
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      type: 'Type Checking',
      status: 'warning',
      issues: 3,
      trend: 'up',
      description: 'Static type checking for JavaScript'
    },
    {
      id: 'jest',
      name: 'Jest Coverage',
      type: 'Testing',
      status: 'active',
      issues: 2,
      trend: 'down',
      description: 'Test coverage analysis'
    },
    {
      id: 'lighthouse',
      name: 'Lighthouse',
      type: 'Performance',
      status: 'inactive',
      issues: 8,
      trend: 'stable',
      description: 'Web performance and accessibility audits'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'inactive': return 'bg-muted';
      default: return 'bg-muted';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Running';
      case 'warning': return 'Issues';
      case 'inactive': return 'Stopped';
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium mb-2">Analyzer Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Monitor and manage code analysis tools across your projects
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedAnalyzer} onValueChange={setSelectedAnalyzer}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter analyzers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Analyzers</SelectItem>
              <SelectItem value="active">Active Only</SelectItem>
              <SelectItem value="issues">With Issues</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Active Analyzers</p>
                <p className="text-lg font-medium">4</p>
              </div>
              <CheckCircle className="h-4 w-4 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Total Issues</p>
                <p className="text-lg font-medium">30</p>
              </div>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Last Run</p>
                <p className="text-lg font-medium">2m ago</p>
              </div>
              <Clock className="h-4 w-4 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Coverage</p>
                <p className="text-lg font-medium">87%</p>
              </div>
              <BarChart3 className="h-4 w-4 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analyzer Grid */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyzers.map((analyzer) => (
              <Card key={analyzer.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Code className="h-4 w-4" />
                      <CardTitle className="text-base">{analyzer.name}</CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(analyzer.status)}`} />
                      <Badge variant="outline" className="text-xs">
                        {getStatusLabel(analyzer.status)}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription className="text-xs">
                    {analyzer.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Type:</span>
                      <Badge variant="secondary" className="text-xs">
                        {analyzer.type}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Issues:</span>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{analyzer.issues}</span>
                        {analyzer.trend === 'down' && (
                          <Badge variant="secondary" className="text-xs text-success">
                            ↓ Improving
                          </Badge>
                        )}
                        {analyzer.trend === 'up' && (
                          <Badge variant="secondary" className="text-xs text-warning">
                            ↑ Increasing
                          </Badge>
                        )}
                        {analyzer.trend === 'stable' && (
                          <Badge variant="secondary" className="text-xs text-muted-foreground">
                            → Stable
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        {analyzer.status === 'active' ? (
                          <>
                            <Pause className="h-3 w-3 mr-1" />
                            Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 mr-1" />
                            Start
                          </>
                        )}
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Settings className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="results" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Analysis Results</CardTitle>
              <CardDescription>
                Latest findings from your code analyzers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 border rounded">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Unused variable detected</p>
                    <p className="text-xs text-muted-foreground">
                      ESLint found 3 unused variables in authentication module
                    </p>
                  </div>
                  <Badge variant="outline">Warning</Badge>
                  <Button size="sm" variant="outline">Fix</Button>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Code formatting improved</p>
                    <p className="text-xs text-muted-foreground">
                      Prettier successfully formatted 15 files
                    </p>
                  </div>
                  <Badge variant="secondary">Success</Badge>
                  <Button size="sm" variant="outline">View</Button>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Security vulnerability found</p>
                    <p className="text-xs text-muted-foreground">
                      SonarQube detected potential SQL injection risk
                    </p>
                  </div>
                  <Badge variant="destructive">Critical</Badge>
                  <Button size="sm" variant="outline">Review</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="configuration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Analyzer Configuration</CardTitle>
              <CardDescription>
                Manage settings and rules for your code analyzers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Run Frequency</label>
                    <Select defaultValue="commit">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="commit">On every commit</SelectItem>
                        <SelectItem value="push">On push to main</SelectItem>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="manual">Manual only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Notification Level</label>
                    <Select defaultValue="errors">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All issues</SelectItem>
                        <SelectItem value="errors">Errors only</SelectItem>
                        <SelectItem value="critical">Critical only</SelectItem>
                        <SelectItem value="none">No notifications</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button>Save Configuration</Button>
                  <Button variant="outline">Reset to Defaults</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}