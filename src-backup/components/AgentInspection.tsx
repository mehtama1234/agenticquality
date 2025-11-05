import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Brain,
  Settings,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Eye,
  Edit3,
  Play,
  Pause,
  RotateCcw,
  Activity,
  Cpu,
  Database,
  Network
} from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  type: 'processing' | 'analysis' | 'quality' | 'routing';
  status: 'active' | 'idle' | 'error' | 'maintenance';
  performance: {
    accuracy: number;
    speed: string;
    throughput: string;
    uptime: number;
  };
  metrics: {
    tasksProcessed: number;
    avgResponseTime: number;
    errorRate: number;
    qualityScore: number;
  };
  lastUpdated: string;
  version: string;
}

const AgentInspection: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const agents: Agent[] = [
    {
      id: 'img-enhancer-001',
      name: 'Medical Image Enhancer',
      type: 'processing',
      status: 'active',
      performance: {
        accuracy: 94.7,
        speed: '0.3 sec/image',
        throughput: '3,180/day',
        uptime: 99.2
      },
      metrics: {
        tasksProcessed: 15420,
        avgResponseTime: 320,
        errorRate: 2.1,
        qualityScore: 96.8
      },
      lastUpdated: '2024-01-14T10:30:00Z',
      version: 'v2.1.3'
    },
    {
      id: 'trauma-detector-002',
      name: 'Trauma Detection AI',
      type: 'analysis',
      status: 'active',
      performance: {
        accuracy: 97.3,
        speed: '0.4 sec/scan',
        throughput: '3,156/day',
        uptime: 98.8
      },
      metrics: {
        tasksProcessed: 8947,
        avgResponseTime: 420,
        errorRate: 1.2,
        qualityScore: 98.1
      },
      lastUpdated: '2024-01-14T11:15:00Z',
      version: 'v3.0.1'
    },
    {
      id: 'quality-gate-003',
      name: 'Quality Validation Gate',
      type: 'quality',
      status: 'active',
      performance: {
        accuracy: 96.0,
        speed: '0.2 sec/check',
        throughput: '3,089/day',
        uptime: 99.7
      },
      metrics: {
        tasksProcessed: 12563,
        avgResponseTime: 180,
        errorRate: 0.8,
        qualityScore: 97.2
      },
      lastUpdated: '2024-01-14T09:45:00Z',
      version: 'v1.4.2'
    },
    {
      id: 'smart-router-004',
      name: 'Emergency Case Router',
      type: 'routing',
      status: 'error',
      performance: {
        accuracy: 89.2,
        speed: '0.1 sec/decision',
        throughput: '2,847/day',
        uptime: 87.3
      },
      metrics: {
        tasksProcessed: 9834,
        avgResponseTime: 95,
        errorRate: 8.7,
        qualityScore: 91.4
      },
      lastUpdated: '2024-01-14T08:20:00Z',
      version: 'v1.2.1'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-50 text-green-700 border-green-200';
      case 'idle': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'error': return 'bg-red-50 text-red-700 border-red-200';
      case 'maintenance': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'processing': return Cpu;
      case 'analysis': return Brain;
      case 'quality': return CheckCircle;
      case 'routing': return Network;
      default: return Settings;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">AI Agent Inspection</h2>
          <p className="text-muted-foreground">Monitor and optimize AI agent performance across your workflows</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Activity className="h-4 w-4 mr-2" />
            System Health
          </Button>
          <Button>
            <Settings className="h-4 w-4 mr-2" />
            Global Settings
          </Button>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {agents.filter(a => a.status === 'active').length}
            </div>
            <div className="text-sm text-muted-foreground">Active Agents</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(agents.reduce((sum, a) => sum + a.performance.accuracy, 0) / agents.length)}%
            </div>
            <div className="text-sm text-muted-foreground">Avg Accuracy</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {agents.reduce((sum, a) => sum + a.metrics.tasksProcessed, 0).toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Tasks Processed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {Math.round(agents.reduce((sum, a) => sum + a.performance.uptime, 0) / agents.length)}%
            </div>
            <div className="text-sm text-muted-foreground">Avg Uptime</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>AI Agents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {agents.map((agent) => {
                  const TypeIcon = getTypeIcon(agent.type);
                  
                  return (
                    <div 
                      key={agent.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                        selectedAgent?.id === agent.id ? 'ring-2 ring-primary border-primary' : ''
                      }`}
                      onClick={() => setSelectedAgent(agent)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <TypeIcon className="h-5 w-5 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-sm mb-1">{agent.name}</h4>
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge variant="outline" className={getStatusColor(agent.status)}>
                                {agent.status}
                              </Badge>
                              <span className="text-xs text-muted-foreground">v{agent.version}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-xs">
                              <div>
                                <span className="text-muted-foreground">Accuracy:</span>
                                <span className="ml-1 font-medium">{agent.performance.accuracy}%</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Speed:</span>
                                <span className="ml-1 font-medium">{agent.performance.speed}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Throughput:</span>
                                <span className="ml-1 font-medium">{agent.performance.throughput}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Uptime:</span>
                                <span className={`ml-1 font-medium ${
                                  agent.performance.uptime > 95 ? 'text-green-600' : 'text-red-600'
                                }`}>
                                  {agent.performance.uptime}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-1">
                          <Button size="sm" variant="ghost">
                            <Edit3 className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Agent Details */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Agent Details</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedAgent ? (
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="metrics">Metrics</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview" className="space-y-4">
                    <div>
                      <h4 className="font-medium text-sm mb-2">{selectedAgent.name}</h4>
                      <div className="flex items-center space-x-2 mb-3">
                        <Badge variant="outline" className={getStatusColor(selectedAgent.status)}>
                          {selectedAgent.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground capitalize">
                          {selectedAgent.type} agent
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Version:</span>
                        <span>{selectedAgent.version}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Accuracy:</span>
                        <span className="font-medium">{selectedAgent.performance.accuracy}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Speed:</span>
                        <span>{selectedAgent.performance.speed}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Throughput:</span>
                        <span>{selectedAgent.performance.throughput}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Uptime:</span>
                        <span className={
                          selectedAgent.performance.uptime > 95 ? 'text-green-600' : 'text-red-600'
                        }>
                          {selectedAgent.performance.uptime}%
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Last Updated:</span>
                        <span>{new Date(selectedAgent.lastUpdated).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      {selectedAgent.status === 'error' ? (
                        <>
                          <Button className="w-full" variant="destructive">
                            <AlertTriangle className="h-4 w-4 mr-2" />
                            Restart Agent
                          </Button>
                          <Button variant="outline" className="w-full">
                            <RotateCcw className="h-4 w-4 mr-2" />
                            Reset to Last Good State
                          </Button>
                        </>
                      ) : selectedAgent.status === 'active' ? (
                        <>
                          <Button variant="outline" className="w-full">
                            <Pause className="h-4 w-4 mr-2" />
                            Pause Agent
                          </Button>
                          <Button variant="outline" className="w-full">
                            <Settings className="h-4 w-4 mr-2" />
                            Configure
                          </Button>
                        </>
                      ) : (
                        <Button className="w-full">
                          <Play className="h-4 w-4 mr-2" />
                          Start Agent
                        </Button>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="metrics" className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Tasks Processed</span>
                          <span className="font-medium">{selectedAgent.metrics.tasksProcessed.toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Avg Response Time</span>
                          <span className="font-medium">{selectedAgent.metrics.avgResponseTime}ms</span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Error Rate</span>
                          <span className={`font-medium ${
                            selectedAgent.metrics.errorRate > 5 ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {selectedAgent.metrics.errorRate}%
                          </span>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Quality Score</span>
                          <span className="font-medium text-blue-600">{selectedAgent.metrics.qualityScore}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <Button variant="outline" className="w-full">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        View Detailed Analytics
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select an agent to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AgentInspection;