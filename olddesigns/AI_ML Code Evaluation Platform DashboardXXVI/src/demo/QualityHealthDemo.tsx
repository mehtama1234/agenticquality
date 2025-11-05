import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import QualityHealthDashboard from '../src/components/quality/QualityHealthDashboard';
import { 
  Activity,
  AlertTriangle,
  CheckCircle,
  Wrench,
  Shield,
  Zap,
  Eye,
  Monitor
} from 'lucide-react';

export default function QualityHealthDemo() {
  const [activeDemo, setActiveDemo] = useState('dashboard');

  const demoScenarios = [
    {
      id: 'healthy',
      name: 'All Systems Healthy',
      description: 'Demo with minimal issues and good performance',
      systemHealth: {
        overallScore: 95,
        endpoints: { total: 32, working: 32, failing: 0, slow: 0 },
        websockets: { total: 3, connected: 3, disconnected: 0 },
        performance: { score: 92, slowEndpoints: 0, avgResponseTime: 0.8 },
        uxIssues: { total: 1, critical: 0, fixable: 1 }
      },
      badge: 'success'
    },
    {
      id: 'warnings',
      name: 'Performance Warnings',
      description: 'Demo with moderate performance and UX issues',
      systemHealth: {
        overallScore: 78,
        endpoints: { total: 32, working: 30, failing: 0, slow: 2 },
        websockets: { total: 3, connected: 3, disconnected: 0 },
        performance: { score: 75, slowEndpoints: 2, avgResponseTime: 1.4 },
        uxIssues: { total: 8, critical: 1, fixable: 5 }
      },
      badge: 'warning'
    },
    {
      id: 'critical',
      name: 'Critical Issues',
      description: 'Demo with multiple critical system and UX issues',
      systemHealth: {
        overallScore: 62,
        endpoints: { total: 32, working: 28, failing: 2, slow: 4 },
        websockets: { total: 3, connected: 2, disconnected: 1 },
        performance: { score: 58, slowEndpoints: 4, avgResponseTime: 2.3 },
        uxIssues: { total: 15, critical: 4, fixable: 8 }
      },
      badge: 'destructive'
    }
  ];

  const features = [
    {
      icon: Activity,
      title: 'Real-time Monitoring',
      description: 'Live system health tracking with automatic issue detection'
    },
    {
      icon: Shield,
      title: 'Endpoint Reliability',
      description: 'Monitor HTTP response codes, error rates, and WebSocket connections'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Track response times, resource usage, and identify bottlenecks'
    },
    {
      icon: Eye,
      title: 'UX Enhancement',
      description: 'Improve loading states, error handling, and accessibility compliance'
    },
    {
      icon: Wrench,
      title: 'Auto-Fix Actions',
      description: 'One-click fixes for common issues with guided remediation'
    },
    {
      icon: Monitor,
      title: 'Comprehensive Dashboard',
      description: 'Unified view of system health with actionable insights'
    }
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-xl text-foreground">Quality Health Dashboard Demo</h1>
        <p className="text-sm text-muted-foreground">
          Interactive demonstration of the Quality Fixes & Polish system
        </p>
      </div>

      {/* Demo Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Demo Scenarios
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {demoScenarios.map((scenario) => (
              <div
                key={scenario.id}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  activeDemo === scenario.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:bg-muted/50'
                }`}
                onClick={() => setActiveDemo(scenario.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">{scenario.name}</h4>
                  <Badge 
                    variant={scenario.badge as any}
                    className="text-xs"
                  >
                    {scenario.systemHealth.overallScore}%
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{scenario.description}</p>
                <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                  <div>
                    <span className="text-muted-foreground">Endpoints:</span>
                    <span className="ml-1 text-foreground">
                      {scenario.systemHealth.endpoints.working}/{scenario.systemHealth.endpoints.total}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">UX Issues:</span>
                    <span className="ml-1 text-foreground">
                      {scenario.systemHealth.uxIssues.total}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Demo Content */}
      <Tabs value="dashboard" className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="dashboard" className="gap-2">
            <Activity className="h-4 w-4" />
            Live Dashboard
          </TabsTrigger>
          <TabsTrigger value="features" className="gap-2">
            <CheckCircle className="h-4 w-4" />
            Features
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Quality Health Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <QualityHealthDashboard
                onNavigateToFix={(issueId) => {
                  console.log('Demo: Navigating to fix issue:', issueId);
                }}
                onRunDiagnostics={() => {
                  console.log('Demo: Running system diagnostics...');
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-base font-medium text-foreground">{feature.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Integration Notes */}
      <Card className="bg-muted/20">
        <CardContent className="p-6">
          <h3 className="text-lg text-foreground mb-4">Integration Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-base font-medium text-foreground mb-3">API Integration</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>GET `/api/v1/failures/categories` - Failure categories</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>POST `/api/v1/failures/analyze` - Pattern analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>GET `/api/v1/monitoring/status` - Health status</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>GET `/api/v1/benchmarks/report` - Performance reports</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-base font-medium text-foreground mb-3">Quality Categories</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-destructive" />
                  <span>System Reliability - Endpoint & WebSocket health</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-warning" />
                  <span>Performance - Response times & resource usage</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-primary" />
                  <span>User Experience - Loading states & accessibility</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-success" />
                  <span>Auto-Fix Actions - Guided issue resolution</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Elements */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg text-foreground mb-4">Try These Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => console.log('Demo: Switching to critical scenario')}
            >
              <AlertTriangle className="h-4 w-4" />
              Show Critical Issues
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => console.log('Demo: Auto-fixing issues')}
            >
              <Wrench className="h-4 w-4" />
              Auto-Fix Demo
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => console.log('Demo: Running diagnostics')}
            >
              <Activity className="h-4 w-4" />
              Run Diagnostics
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => console.log('Demo: Viewing detailed metrics')}
            >
              <Monitor className="h-4 w-4" />
              View Metrics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}