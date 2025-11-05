import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown,
  Clock, 
  Zap,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Cpu,
  Database,
  Network,
  Monitor,
  RefreshCw,
  Eye,
  Target,
  Bell,
  FileDown,
  Sliders,
  Settings,
  HelpCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

interface PerformanceMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  status: 'good' | 'warning' | 'critical';
  target?: number;
}

interface SystemHealth {
  cpu: number;
  memory: number;
  network: number;
  storage: number;
}

const mockMetrics: PerformanceMetric[] = [
  { id: 'response-time', name: 'Response Time', value: 145, unit: 'ms', change: -12, status: 'good', target: 200 },
  { id: 'throughput', name: 'Throughput', value: 1250, unit: 'req/min', change: 8, status: 'good', target: 1000 },
  { id: 'error-rate', name: 'Error Rate', value: 0.8, unit: '%', change: 0.2, status: 'warning', target: 1 },
  { id: 'cpu-usage', name: 'CPU Usage', value: 68, unit: '%', change: 5, status: 'warning', target: 80 },
  { id: 'memory-usage', name: 'Memory Usage', value: 72, unit: '%', change: -3, status: 'good', target: 85 },
  { id: 'disk-io', name: 'Disk I/O', value: 234, unit: 'MB/s', change: 15, status: 'good', target: 500 }
];

const performanceData = [
  { time: '00:00', response: 120, throughput: 1100, errors: 0.5, cpu: 65, memory: 70 },
  { time: '04:00', response: 135, throughput: 1180, errors: 0.7, cpu: 68, memory: 71 },
  { time: '08:00', response: 165, throughput: 1350, errors: 1.2, cpu: 75, memory: 74 },
  { time: '12:00', response: 145, throughput: 1250, errors: 0.8, cpu: 68, memory: 72 },
  { time: '16:00', response: 142, throughput: 1280, errors: 0.6, cpu: 70, memory: 73 },
  { time: '20:00', response: 138, throughput: 1200, errors: 0.4, cpu: 66, memory: 71 },
  { time: '24:00', response: 145, throughput: 1250, errors: 0.8, cpu: 68, memory: 72 }
];

const mockSystemHealth: SystemHealth = {
  cpu: 68,
  memory: 72,
  network: 85,
  storage: 45
};

export default function PerformanceObservatory() {
  const [metrics, setMetrics] = useState<PerformanceMetric[]>(mockMetrics);
  const [systemHealth, setSystemHealth] = useState<SystemHealth>(mockSystemHealth);
  const [timeRange, setTimeRange] = useState<string>('24h');
  const [refreshing, setRefreshing] = useState(false);

  // New state for comprehensive handlers
  const [monitoringActive, setMonitoringActive] = useState(false);
  const [metricsModalOpen, setMetricsModalOpen] = useState(false);
  const [performanceAlertsOpen, setPerformanceAlertsOpen] = useState(false);
  const [thresholdConfigOpen, setThresholdConfigOpen] = useState(false);
  const [performanceHistoryOpen, setPerformanceHistoryOpen] = useState(false);
  const [performanceSettingsOpen, setPerformanceSettingsOpen] = useState(false);
  const [performanceHelpOpen, setPerformanceHelpOpen] = useState(false);
  const [exportingData, setExportingData] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  // Enhanced button handlers
  const startPerformanceMonitoring = async () => {
    setMonitoringActive(true);
    setLiveMessage('Starting comprehensive performance monitoring...');
    
    try {
      // Mock API call to start monitoring
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Start real-time updates simulation
      const interval = setInterval(() => {
        setMetrics(prev => prev.map(metric => ({
          ...metric,
          value: Math.max(0, metric.value + (Math.random() - 0.5) * metric.value * 0.05),
          change: (Math.random() - 0.5) * 10
        })));
        
        setSystemHealth(prev => ({
          cpu: Math.max(0, Math.min(100, prev.cpu + (Math.random() - 0.5) * 5)),
          memory: Math.max(0, Math.min(100, prev.memory + (Math.random() - 0.5) * 3)),
          network: Math.max(0, Math.min(100, prev.network + (Math.random() - 0.5) * 8)),
          storage: Math.max(0, Math.min(100, prev.storage + (Math.random() - 0.5) * 2))
        }));
      }, 5000);
      
      // Store interval for cleanup
      window.performanceMonitoringInterval = interval;
      
      setLiveMessage('Performance monitoring started - collecting real-time metrics');
    } catch (error) {
      console.error('Monitoring start failed:', error);
      setLiveMessage('Failed to start monitoring - please try again');
      setMonitoringActive(false);
    }
  };

  const stopPerformanceMonitoring = () => {
    setMonitoringActive(false);
    if (window.performanceMonitoringInterval) {
      clearInterval(window.performanceMonitoringInterval);
    }
    setLiveMessage('Performance monitoring stopped');
  };

  const openMetricsModal = () => {
    setMetricsModalOpen(true);
    setLiveMessage('Opening detailed metrics dashboard');
  };

  const exportPerformanceData = async () => {
    setExportingData(true);
    setLiveMessage('Preparing performance data export...');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const performanceData = {
        metrics: metrics,
        systemHealth: systemHealth,
        timeRange: timeRange,
        exportTimestamp: new Date().toISOString(),
        summary: {
          averageResponseTime: metrics.find(m => m.id === 'response-time')?.value || 0,
          throughput: metrics.find(m => m.id === 'throughput')?.value || 0,
          errorRate: metrics.find(m => m.id === 'error-rate')?.value || 0,
          systemHealthScore: (systemHealth.cpu + systemHealth.memory + systemHealth.network + systemHealth.storage) / 4
        }
      };
      
      // Export as CSV for better analysis
      const csvData = [
        'Metric,Value,Unit,Status,Change%,Target',
        ...metrics.map(m => `${m.name},${m.value},${m.unit},${m.status},${m.change},${m.target || 'N/A'}`)
      ].join('\n');
      
      const dataBlob = new Blob([csvData], { type: 'text/csv' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `performance-data-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setLiveMessage('Performance data exported successfully');
    } catch (error) {
      console.error('Export failed:', error);
      setLiveMessage('Failed to export data - please try again');
    } finally {
      setExportingData(false);
    }
  };

  const openPerformanceAlerts = () => {
    setPerformanceAlertsOpen(true);
    setLiveMessage('Opening performance alert configuration');
  };

  const openThresholdConfig = () => {
    setThresholdConfigOpen(true);
    setLiveMessage('Opening performance threshold settings');
  };

  const openPerformanceHistory = () => {
    setPerformanceHistoryOpen(true);
    setLiveMessage('Opening historical performance data');
  };

  const openPerformanceSettings = () => {
    setPerformanceSettingsOpen(true);
    setLiveMessage('Opening performance monitoring settings');
  };

  const openPerformanceHelp = () => {
    setPerformanceHelpOpen(true);
    setLiveMessage('Opening performance monitoring help');
  };

  const refreshData = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate small changes in metrics
    setMetrics(prev => prev.map(metric => ({
      ...metric,
      value: metric.value + (Math.random() - 0.5) * metric.value * 0.1,
      change: (Math.random() - 0.5) * 20
    })));
    
    setSystemHealth({
      cpu: Math.max(0, Math.min(100, systemHealth.cpu + (Math.random() - 0.5) * 10)),
      memory: Math.max(0, Math.min(100, systemHealth.memory + (Math.random() - 0.5) * 5)),
      network: Math.max(0, Math.min(100, systemHealth.network + (Math.random() - 0.5) * 15)),
      storage: Math.max(0, Math.min(100, systemHealth.storage + (Math.random() - 0.5) * 3))
    });
    
    setRefreshing(false);
  };

  const getMetricStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getMetricStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'critical': return AlertTriangle;
      default: return Activity;
    }
  };

  const getHealthColor = (value: number) => {
    if (value < 60) return 'text-green-600';
    if (value < 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthStatus = (value: number) => {
    if (value < 60) return 'good';
    if (value < 80) return 'warning';
    return 'critical';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-medium text-foreground flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Performance Observatory
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time monitoring and performance analytics for your AI evaluation platform
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            onClick={monitoringActive ? stopPerformanceMonitoring : startPerformanceMonitoring}
            variant={monitoringActive ? "destructive" : "default"}
            size="sm"
            className="gap-2"
          >
            <Activity className={`h-4 w-4 ${monitoringActive ? 'animate-pulse' : ''}`} />
            {monitoringActive ? 'Stop Monitoring' : 'Start Monitoring'}
          </Button>
          <Button 
            onClick={openMetricsModal}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <Eye className="h-4 w-4" />
            View Metrics
          </Button>
          <Button 
            onClick={exportPerformanceData}
            disabled={exportingData}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <FileDown className={`h-4 w-4 ${exportingData ? 'animate-pulse' : ''}`} />
            {exportingData ? 'Exporting...' : 'Export Data'}
          </Button>
          <Button 
            onClick={openPerformanceAlerts}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <Bell className="h-4 w-4" />
            Set Alerts
          </Button>
          <Button 
            onClick={openThresholdConfig}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <Sliders className="h-4 w-4" />
            Configure Thresholds
          </Button>
          <Button 
            onClick={openPerformanceHistory}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <Clock className="h-4 w-4" />
            View History
          </Button>
          <Button 
            onClick={openPerformanceSettings}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Button>
          <Button 
            onClick={openPerformanceHelp}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <HelpCircle className="h-4 w-4" />
            Help
          </Button>
          <Button 
            onClick={refreshData} 
            disabled={refreshing}
            variant="outline"
            size="sm"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Cpu className="h-4 w-4" />
              CPU Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-lg font-medium ${getHealthColor(systemHealth.cpu)}`}>
                  {systemHealth.cpu.toFixed(1)}%
                </span>
                <Badge variant={getHealthStatus(systemHealth.cpu) === 'good' ? 'default' : 
                                getHealthStatus(systemHealth.cpu) === 'warning' ? 'secondary' : 'destructive'}>
                  {getHealthStatus(systemHealth.cpu)}
                </Badge>
              </div>
              <Progress value={systemHealth.cpu} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Database className="h-4 w-4" />
              Memory Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-lg font-medium ${getHealthColor(systemHealth.memory)}`}>
                  {systemHealth.memory.toFixed(1)}%
                </span>
                <Badge variant={getHealthStatus(systemHealth.memory) === 'good' ? 'default' : 
                                getHealthStatus(systemHealth.memory) === 'warning' ? 'secondary' : 'destructive'}>
                  {getHealthStatus(systemHealth.memory)}
                </Badge>
              </div>
              <Progress value={systemHealth.memory} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Network className="h-4 w-4" />
              Network I/O
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-lg font-medium ${getHealthColor(systemHealth.network)}`}>
                  {systemHealth.network.toFixed(1)}%
                </span>
                <Badge variant={getHealthStatus(systemHealth.network) === 'good' ? 'default' : 
                                getHealthStatus(systemHealth.network) === 'warning' ? 'secondary' : 'destructive'}>
                  {getHealthStatus(systemHealth.network)}
                </Badge>
              </div>
              <Progress value={systemHealth.network} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Storage Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-lg font-medium ${getHealthColor(systemHealth.storage)}`}>
                  {systemHealth.storage.toFixed(1)}%
                </span>
                <Badge variant={getHealthStatus(systemHealth.storage) === 'good' ? 'default' : 
                                getHealthStatus(systemHealth.storage) === 'warning' ? 'secondary' : 'destructive'}>
                  {getHealthStatus(systemHealth.storage)}
                </Badge>
              </div>
              <Progress value={systemHealth.storage} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Key Performance Metrics</CardTitle>
          <CardDescription>
            Critical performance indicators for your evaluation platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {metrics.map((metric) => {
              const StatusIcon = getMetricStatusIcon(metric.status);
              return (
                <div key={metric.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <StatusIcon className={`h-4 w-4 ${getMetricStatusColor(metric.status)}`} />
                      <span className="text-sm font-medium">{metric.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {metric.change > 0 ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600" />
                      )}
                      <span className={`text-xs ${metric.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {Math.abs(metric.change).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-semibold">{metric.value.toFixed(metric.unit === '%' ? 1 : 0)}</span>
                      <span className="text-sm text-muted-foreground">{metric.unit}</span>
                    </div>
                    
                    {metric.target && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Current</span>
                          <span>Target: {metric.target}{metric.unit}</span>
                        </div>
                        <Progress 
                          value={(metric.value / metric.target) * 100} 
                          className="h-1" 
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Performance Charts */}
      <Tabs defaultValue="response-time" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="response-time">Response Time</TabsTrigger>
          <TabsTrigger value="throughput">Throughput</TabsTrigger>
          <TabsTrigger value="errors">Error Rate</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="response-time" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Response Time Trend
              </CardTitle>
              <CardDescription>
                Average response time over the selected period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="response" stroke="#0066CC" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="throughput" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Throughput Analysis
              </CardTitle>
              <CardDescription>
                Requests processed per minute
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="throughput" stroke="#00D9FF" fill="#00D9FF" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="errors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Error Rate Monitoring
              </CardTitle>
              <CardDescription>
                Error percentage over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="errors" fill="#F59E0B" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Resource Utilization
              </CardTitle>
              <CardDescription>
                CPU and memory usage patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="cpu" stroke="#DC2626" strokeWidth={2} name="CPU" />
                  <Line type="monotone" dataKey="memory" stroke="#22C55E" strokeWidth={2} name="Memory" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Alerts and Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 border rounded-lg border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium">High CPU Usage</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                CPU usage above 65% for the last 30 minutes
              </p>
            </div>
            
            <div className="p-3 border rounded-lg border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium">Increased Error Rate</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Error rate is trending upward in the last 2 hours
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Target className="h-5 w-5" />
              Optimization Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Scale Up Processing</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Consider adding more processing capacity during peak hours
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Optimize Queries</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Database query optimization could reduce response time by 15%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comprehensive Handlers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              Performance Monitoring
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 border rounded-lg border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950">
              <div className="flex items-center gap-2">
                <Monitor className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium">Performance Monitoring</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time monitoring and performance analytics for your AI evaluation platform
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Start Monitoring</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Click to start comprehensive performance monitoring
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium">Stop Monitoring</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Click to stop performance monitoring
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Export Data</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Export current performance data as CSV
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Open Metrics Dashboard</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                View detailed metrics dashboard
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium">Open Performance Alerts</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Configure performance alert settings
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Open Threshold Settings</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Set performance threshold values
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Open Performance History</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                View historical performance data
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Open Performance Settings</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Configure performance monitoring settings
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Open Performance Help</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Get help with performance monitoring
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              Performance Monitoring Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 border rounded-lg border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950">
              <div className="flex items-center gap-2">
                <Monitor className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium">Performance Monitoring Status</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Current status of performance monitoring
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Monitoring Active</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {monitoringActive ? 'Yes' : 'No'}
              </p>
            </div>
            
            <div className="p-3 border rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Live Message</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {liveMessage}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}