import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  Server, 
  Database,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cpu,
  HardDrive,
  Network,
  Zap,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  RefreshCw,
  Settings,
  Code,
  Bug,
  Shield,
  Timer
} from "lucide-react";

// Engineer's technical dashboard - system health and performance
export function QualityDashboardEngineer() {
  const [selectedMetricPeriod, setSelectedMetricPeriod] = useState<'1h' | '6h' | '24h' | '7d'>('24h');
  const [expandedService, setExpandedService] = useState<string | null>(null);

  // System health metrics
  const systemHealth = {
    overallStatus: "healthy",
    uptime: "99.2%",
    totalRequests: "2.4M",
    averageResponseTime: "156ms",
    errorRate: "0.03%",
    activeConnections: 847,
    queueDepth: 23,
    cpuUsage: 34,
    memoryUsage: 68,
    diskUsage: 42
  };

  // Service status monitoring
  const services = [
    {
      id: "annotation-api",
      name: "Annotation API",
      status: "healthy",
      uptime: "99.8%",
      responseTime: "89ms",
      requestsPerMin: 1240,
      errorRate: "0.01%",
      version: "v2.4.1",
      lastDeployed: "2 days ago",
      instances: 6,
      healthyInstances: 6
    },
    {
      id: "ai-inference",
      name: "AI Inference Engine",
      status: "warning",
      uptime: "98.7%",
      responseTime: "234ms",
      requestsPerMin: 890,
      errorRate: "0.08%",
      version: "v1.8.3", 
      lastDeployed: "5 days ago",
      instances: 4,
      healthyInstances: 3
    },
    {
      id: "quality-analyzer",
      name: "Quality Analyzer",
      status: "healthy",
      uptime: "99.5%",
      responseTime: "156ms",
      requestsPerMin: 456,
      errorRate: "0.02%",
      version: "v3.1.0",
      lastDeployed: "1 day ago",
      instances: 3,
      healthyInstances: 3
    },
    {
      id: "database-cluster",
      name: "Database Cluster",
      status: "healthy",
      uptime: "99.9%",
      responseTime: "45ms",
      requestsPerMin: 2340,
      errorRate: "0.00%",
      version: "PostgreSQL 15.2",
      lastDeployed: "7 days ago",
      instances: 5,
      healthyInstances: 5
    }
  ];

  // Recent alerts and issues
  const systemAlerts = [
    {
      id: "alert-1",
      severity: "warning",
      title: "AI Inference Engine High Response Time",
      description: "Average response time increased to 234ms (threshold: 200ms)",
      service: "ai-inference",
      timestamp: "12 min ago",
      status: "investigating",
      affectedRequests: 1240,
      suggestedAction: "Check model loading performance"
    },
    {
      id: "alert-2",
      severity: "info",
      title: "Scheduled Database Maintenance Complete",
      description: "Weekly optimization completed successfully",
      service: "database-cluster",
      timestamp: "2 hours ago",
      status: "resolved",
      affectedRequests: 0,
      suggestedAction: "Monitor for any performance impacts"
    },
    {
      id: "alert-3",
      severity: "critical",
      title: "Instance Failure - AI Inference",
      description: "Instance ai-inference-3 became unresponsive",
      service: "ai-inference",
      timestamp: "4 hours ago",
      status: "resolved",
      affectedRequests: 3420,
      suggestedAction: "Auto-scaling triggered, instance replaced"
    }
  ];

  // Performance metrics
  const performanceMetrics = [
    {
      name: "Requests/Second",
      current: "2,847",
      trend: "+5.2%",
      trendDirection: "up",
      status: "good"
    },
    {
      name: "Error Rate",
      current: "0.03%",
      trend: "-0.01%",
      trendDirection: "down",
      status: "excellent"
    },
    {
      name: "P95 Response Time",
      current: "298ms",
      trend: "+12ms",
      trendDirection: "up",
      status: "warning"
    },
    {
      name: "Throughput",
      current: "4.2GB/s",
      trend: "+1.8%",
      trendDirection: "up",
      status: "good"
    }
  ];

  // API endpoint health
  const apiEndpoints = [
    {
      endpoint: "/api/annotations",
      status: "healthy",
      responseTime: "89ms",
      errorRate: "0.01%",
      requestsPerMin: 1240
    },
    {
      endpoint: "/api/inference/predict",
      status: "degraded",
      responseTime: "234ms", 
      errorRate: "0.08%",
      requestsPerMin: 890
    },
    {
      endpoint: "/api/quality/analyze",
      status: "healthy",
      responseTime: "156ms",
      errorRate: "0.02%",
      requestsPerMin: 456
    },
    {
      endpoint: "/api/auth/validate",
      status: "healthy",
      responseTime: "23ms",
      errorRate: "0.00%",
      requestsPerMin: 3200
    }
  ];

  const getStatusClasses = (status: string) => {
    switch (status) {
      case 'healthy':
        return {
          cardClass: 'glass-gradient-confidence-high',
          badgeClass: 'status-completed',
          iconClass: 'icon-confidence-high icon-container icon-container-sm'
        };
      case 'warning':
      case 'degraded':
        return {
          cardClass: 'glass-gradient-confidence-medium',
          badgeClass: 'status-badge-review',
          iconClass: 'icon-confidence-medium icon-container icon-container-sm'
        };
      case 'critical':
      case 'error':
        return {
          cardClass: 'glass-gradient-confidence-low',
          badgeClass: 'status-high-priority',
          iconClass: 'icon-confidence-low icon-container icon-container-sm'
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          badgeClass: 'badge-secondary',
          iconClass: 'icon-container icon-container-sm'
        };
    }
  };

  const getSeverityClasses = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          cardClass: 'glass-accent-error',
          iconClass: 'icon-confidence-low icon-container icon-container-sm',
          badgeClass: 'status-high-priority'
        };
      case 'warning':
        return {
          cardClass: 'glass-accent-warning',
          iconClass: 'icon-confidence-medium icon-container icon-container-sm',
          badgeClass: 'status-badge-review'
        };
      case 'info':
        return {
          cardClass: 'glass-morphism-card',
          iconClass: 'bg-info text-info-foreground icon-container icon-container-sm',
          badgeClass: 'status-completed'
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          iconClass: 'icon-container icon-container-sm',
          badgeClass: 'badge-secondary'
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* System Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="glass-gradient-confidence-high hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="icon-confidence-high icon-container icon-container-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">System Uptime</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-confidence-high">{systemHealth.uptime}</div>
            <div className="text-xs text-muted-foreground">Last 30 days</div>
          </CardContent>
        </Card>

        <Card className="glass-gradient-primary hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground icon-container icon-container-sm">
                <Activity className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">Response Time</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{systemHealth.averageResponseTime}</div>
            <div className="text-xs text-muted-foreground">Average P50</div>
          </CardContent>
        </Card>

        <Card className="glass-gradient-confidence-high hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="icon-confidence-high icon-container icon-container-sm">
                <TrendingUp className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">Error Rate</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-confidence-high">{systemHealth.errorRate}</div>
            <div className="text-xs text-muted-foreground">Last 24h</div>
          </CardContent>
        </Card>

        <Card className="glass-morphism-card hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-info text-info-foreground icon-container icon-container-sm">
                <Network className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">Active Connections</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-info">{systemHealth.activeConnections}</div>
            <div className="text-xs text-muted-foreground">Current</div>
          </CardContent>
        </Card>

        <Card className="glass-morphism-card hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-insight text-insight-foreground icon-container icon-container-sm">
                <BarChart3 className="w-4 h-4" />
              </div>
              <CardTitle className="text-sm">Total Requests</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-insight">{systemHealth.totalRequests}</div>
            <div className="text-xs text-muted-foreground">Today</div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-heading-subsection flex items-center gap-2">
            <div className="icon-container icon-container-sm" style={{ background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
              <BarChart3 className="w-5 h-5" />
            </div>
            Performance Metrics
          </h3>
          
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['1h', '6h', '24h', '7d'] as const).map((period) => (
              <Button
                key={period}
                size="sm"
                variant={selectedMetricPeriod === period ? "default" : "ghost"}
                onClick={() => setSelectedMetricPeriod(period)}
                className={`text-xs instant-feedback ${selectedMetricPeriod === period ? 'button-primary-sophisticated' : ''}`}
              >
                {period}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {performanceMetrics.map((metric, index) => (
            <Card key={metric.name} className="glass-morphism-card hover-sophisticated" style={{ '--index': index } as any}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{metric.name}</span>
                  <Badge className={`text-xs ${
                    metric.status === 'excellent' ? 'bg-confidence-high text-white' :
                    metric.status === 'good' ? 'bg-info text-white' :
                    metric.status === 'warning' ? 'bg-warning text-white' : 'bg-muted'
                  }`}>
                    {metric.status.toUpperCase()}
                  </Badge>
                </div>
                <div className="text-2xl font-bold">{metric.current}</div>
                <div className={`text-sm flex items-center gap-1 ${
                  metric.trendDirection === 'up' && metric.status === 'good' ? 'text-confidence-high' :
                  metric.trendDirection === 'down' && metric.status === 'good' ? 'text-confidence-high' :
                  metric.status === 'warning' ? 'text-warning' : 'text-muted-foreground'
                }`}>
                  {metric.trendDirection === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {metric.trend}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Service Health */}
      <div className="space-y-4">
        <h3 className="text-heading-subsection flex items-center gap-2">
          <div className="icon-container icon-container-sm" style={{ background: 'var(--confidence-high-subtle)', color: 'var(--confidence-high)' }}>
            <Server className="w-5 h-5" />
          </div>
          Service Health Monitor
        </h3>

        <div className="space-y-3">
          {services.map((service, index) => {
            const statusClasses = getStatusClasses(service.status);
            const isExpanded = expandedService === service.id;
            
            return (
              <Card 
                key={service.id} 
                className={`${statusClasses.cardClass} hover-sophisticated cursor-pointer transition-all duration-300`}
                style={{ '--index': index } as any}
                onClick={() => setExpandedService(isExpanded ? null : service.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={statusClasses.iconClass}>
                        <Server className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{service.name}</h4>
                          <Badge variant="secondary" className="text-xs">
                            {service.version}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Uptime:</span>
                            <div className="font-medium text-confidence-high">{service.uptime}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Response:</span>
                            <div className={`font-medium ${service.status === 'warning' ? 'text-warning' : 'text-primary'}`}>
                              {service.responseTime}
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Requests/min:</span>
                            <div className="font-medium">{service.requestsPerMin}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Instances:</span>
                            <div className="font-medium">{service.healthyInstances}/{service.instances}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className={statusClasses.badgeClass}>
                      {service.status.toUpperCase()}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t mt-4 pt-4 animate-in slide-in-from-top-1">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Error Rate:</span>
                          <div className="font-medium">{service.errorRate}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Last Deployed:</span>
                          <div className="font-medium">{service.lastDeployed}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* API Endpoints */}
      <div className="space-y-4">
        <h3 className="text-heading-subsection flex items-center gap-2">
          <div className="icon-container icon-container-sm" style={{ background: 'var(--info-subtle)', color: 'var(--info)' }}>
            <Code className="w-5 h-5" />
          </div>
          API Endpoint Health
        </h3>

        <div className="grid gap-3">
          {apiEndpoints.map((endpoint, index) => {
            const statusClasses = getStatusClasses(endpoint.status);
            
            return (
              <Card key={endpoint.endpoint} className={`${statusClasses.cardClass} hover-sophisticated`} style={{ '--index': index } as any}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={statusClasses.iconClass}>
                        <Code className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="font-mono text-sm font-medium mb-1">{endpoint.endpoint}</div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Response:</span>
                            <div className={`font-medium ${endpoint.status === 'degraded' ? 'text-warning' : 'text-primary'}`}>
                              {endpoint.responseTime}
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Error Rate:</span>
                            <div className="font-medium">{endpoint.errorRate}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Requests/min:</span>
                            <div className="font-medium">{endpoint.requestsPerMin}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className={statusClasses.badgeClass}>
                      {endpoint.status.toUpperCase()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* System Alerts */}
      <div className="space-y-4">
        <h3 className="text-heading-subsection flex items-center gap-2">
          <div className="icon-container icon-container-sm" style={{ background: 'var(--warning-subtle)', color: 'var(--warning)' }}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          Recent System Alerts
        </h3>

        <div className="space-y-3">
          {systemAlerts.map((alert, index) => {
            const severityClasses = getSeverityClasses(alert.severity);
            
            return (
              <Card key={alert.id} className={`${severityClasses.cardClass} hover-sophisticated`} style={{ '--index': index } as any}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={severityClasses.iconClass}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{alert.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {alert.service}
                          </Badge>
                        </div>
                        <div className={severityClasses.badgeClass}>
                          {alert.severity.toUpperCase()}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Status:</span>
                          <div className={`font-medium ${alert.status === 'resolved' ? 'text-confidence-high' : 'text-warning'}`}>
                            {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Affected Requests:</span>
                          <div className="font-medium">{alert.affectedRequests.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Time:</span>
                          <div className="font-medium">{alert.timestamp}</div>
                        </div>
                      </div>
                      
                      <div className="mt-3 p-2 bg-subtle-neutral">
                        <div className="flex items-center gap-2 text-sm">
                          <Settings className="w-3 h-3 text-info" />
                          <span className="text-muted-foreground">Action:</span>
                          <span>{alert.suggestedAction}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Resource Usage */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-morphism-card hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-info text-info-foreground icon-container icon-container-sm">
                <Cpu className="w-4 h-4" />
              </div>
              <CardTitle className="text-base">CPU Usage</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{systemHealth.cpuUsage}%</div>
            <Progress value={systemHealth.cpuUsage} className="h-2" />
            <div className="text-xs text-muted-foreground mt-2">Across all instances</div>
          </CardContent>
        </Card>

        <Card className="glass-morphism-card hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-warning text-warning-foreground icon-container icon-container-sm">
                <HardDrive className="w-4 h-4" />
              </div>
              <CardTitle className="text-base">Memory Usage</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{systemHealth.memoryUsage}%</div>
            <Progress value={systemHealth.memoryUsage} className="h-2" />
            <div className="text-xs text-muted-foreground mt-2">Average across cluster</div>
          </CardContent>
        </Card>

        <Card className="glass-morphism-card hover-sophisticated">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground icon-container icon-container-sm">
                <HardDrive className="w-4 h-4" />
              </div>
              <CardTitle className="text-base">Disk Usage</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{systemHealth.diskUsage}%</div>
            <Progress value={systemHealth.diskUsage} className="h-2" />
            <div className="text-xs text-muted-foreground mt-2">Primary storage</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}