import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  TrendingUp,
  TrendingDown,
  Zap,
  Server,
  Database,
  Wifi,
  Bell,
  Settings,
  Radar,
  BarChart3,
  LineChart,
  PieChart,
  Target,
  Globe,
  Monitor,
  Cpu,
  MemoryStick,
  HardDrive,
  AlertCircle,
  Info,
  ChevronUp,
  ChevronDown,
  Play,
  Pause,
  RotateCcw,
  Filter,
  Download,
  Share2,
  Eye,
  EyeOff
} from 'lucide-react';
// Removed motion components to comply with foundation standards
import { 
  LineChart as RechartsLineChart,
  AreaChart,
  BarChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar as RechartsRadar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  Bar,
  Line,
  ReferenceLine,
  Cell,
  PieChart as RechartsPieChart,
  Pie
} from 'recharts';

interface MetricCard {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  change: number;
  status: 'healthy' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  description: string;
}

interface Alert {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  model?: string;
  metric?: string;
  acknowledged: boolean;
}

interface TimeSeriesData {
  timestamp: string;
  latency: number;
  throughput: number;
  errorRate: number;
  costPerHour: number;
  tokenUsage: number;
  cpuUsage: number;
  memoryUsage: number;
  activeConnections: number;
}

interface ModelPerformance {
  model: string;
  accuracy: number;
  speed: number;
  cost: number;
  reliability: number;
  efficiency: number;
}

const mockTimeSeriesData: TimeSeriesData[] = Array.from({ length: 50 }, (_, i) => {
  const now = new Date();
  const timestamp = new Date(now.getTime() - (49 - i) * 60000).toISOString();
  
  return {
    timestamp,
    latency: 150 + Math.sin(i * 0.1) * 30 + Math.random() * 20,
    throughput: 450 + Math.sin(i * 0.15) * 100 + Math.random() * 50,
    errorRate: Math.max(0, 2 + Math.sin(i * 0.2) * 1.5 + Math.random() * 1),
    costPerHour: 12 + Math.sin(i * 0.08) * 3 + Math.random() * 2,
    tokenUsage: 850000 + Math.sin(i * 0.12) * 200000 + Math.random() * 100000,
    cpuUsage: 65 + Math.sin(i * 0.18) * 15 + Math.random() * 10,
    memoryUsage: 70 + Math.sin(i * 0.14) * 20 + Math.random() * 8,
    activeConnections: 1200 + Math.sin(i * 0.16) * 300 + Math.random() * 100
  };
});

const mockModelPerformance: ModelPerformance[] = [
  { model: 'GPT-4 Turbo', accuracy: 95, speed: 85, cost: 70, reliability: 98, efficiency: 88 },
  { model: 'Claude 3 Opus', accuracy: 93, speed: 88, cost: 75, reliability: 96, efficiency: 90 },
  { model: 'Gemini Pro', accuracy: 90, speed: 92, cost: 85, reliability: 94, efficiency: 89 },
  { model: 'GPT-3.5 Turbo', accuracy: 88, speed: 95, cost: 95, reliability: 92, efficiency: 94 },
  { model: 'Claude 3 Haiku', accuracy: 85, speed: 98, cost: 98, reliability: 89, efficiency: 96 }
];

const initialAlerts: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'High Latency Detected',
    message: 'GPT-4 Turbo showing 15% increase in response time over the last hour',
    timestamp: new Date(Date.now() - 300000),
    model: 'GPT-4 Turbo',
    metric: 'latency',
    acknowledged: false
  },
  {
    id: '2',
    type: 'error',
    title: 'Error Rate Spike',
    message: 'Claude 3 Opus error rate exceeded 5% threshold',
    timestamp: new Date(Date.now() - 900000),
    model: 'Claude 3 Opus',
    metric: 'error_rate',
    acknowledged: false
  },
  {
    id: '3',
    type: 'info',
    title: 'Cost Optimization Available',
    message: 'Switch to GPT-3.5 Turbo could reduce costs by 30% with minimal performance impact',
    timestamp: new Date(Date.now() - 1800000),
    acknowledged: true
  }
];

export default function PerformanceObservatory() {
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>(mockTimeSeriesData);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [selectedTimeRange, setSelectedTimeRange] = useState('1h');
  const [isLiveUpdating, setIsLiveUpdating] = useState(true);
  const [showAcknowledged, setShowAcknowledged] = useState(false);
  const [selectedMetrics, setSelectedMetrics] = useState({
    latency: true,
    throughput: true,
    errorRate: true,
    cost: true
  });
  const intervalRef = useRef<NodeJS.Timeout>();

  // Real-time data updates
  useEffect(() => {
    if (!isLiveUpdating) return;

    intervalRef.current = setInterval(() => {
      setTimeSeriesData(prev => {
        const now = new Date();
        const newDataPoint: TimeSeriesData = {
          timestamp: now.toISOString(),
          latency: 150 + Math.sin(Date.now() * 0.001) * 30 + Math.random() * 20,
          throughput: 450 + Math.sin(Date.now() * 0.0015) * 100 + Math.random() * 50,
          errorRate: Math.max(0, 2 + Math.sin(Date.now() * 0.002) * 1.5 + Math.random() * 1),
          costPerHour: 12 + Math.sin(Date.now() * 0.0008) * 3 + Math.random() * 2,
          tokenUsage: 850000 + Math.sin(Date.now() * 0.0012) * 200000 + Math.random() * 100000,
          cpuUsage: 65 + Math.sin(Date.now() * 0.0018) * 15 + Math.random() * 10,
          memoryUsage: 70 + Math.sin(Date.now() * 0.0014) * 20 + Math.random() * 8,
          activeConnections: 1200 + Math.sin(Date.now() * 0.0016) * 300 + Math.random() * 100
        };

        // Keep last 50 points
        const updated = [...prev.slice(1), newDataPoint];
        
        // Generate random alerts occasionally
        if (Math.random() < 0.1) {
          const alertTypes = ['warning', 'info'] as const;
          const alertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
          
          const newAlert: Alert = {
            id: Date.now().toString(),
            type: alertType,
            title: alertType === 'warning' ? 'Performance Anomaly' : 'System Update',
            message: alertType === 'warning' 
              ? 'Unusual pattern detected in model response times'
              : 'Model weights updated successfully',
            timestamp: new Date(),
            acknowledged: false
          };

          setAlerts(prev => [newAlert, ...prev].slice(0, 20));
        }

        return updated;
      });
    }, 5000); // Update every 5 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isLiveUpdating]);

  // Calculate current metrics
  const latestData = timeSeriesData[timeSeriesData.length - 1];
  const previousData = timeSeriesData[timeSeriesData.length - 2];

  const currentMetrics: MetricCard[] = [
    {
      id: 'latency',
      title: 'Average Latency',
      value: latestData?.latency.toFixed(0) || '0',
      unit: 'ms',
      change: latestData && previousData ? 
        ((latestData.latency - previousData.latency) / previousData.latency) * 100 : 0,
      status: (latestData?.latency || 0) > 200 ? 'warning' : 'healthy',
      trend: latestData && previousData ? 
        (latestData.latency > previousData.latency ? 'up' : 'down') : 'stable',
      description: 'Average response time across all models'
    },
    {
      id: 'throughput',
      title: 'Requests/Min',
      value: latestData?.throughput.toFixed(0) || '0',
      change: latestData && previousData ? 
        ((latestData.throughput - previousData.throughput) / previousData.throughput) * 100 : 0,
      status: (latestData?.throughput || 0) < 300 ? 'warning' : 'healthy',
      trend: latestData && previousData ? 
        (latestData.throughput > previousData.throughput ? 'up' : 'down') : 'stable',
      description: 'Total requests processed per minute'
    },
    {
      id: 'errorRate',
      title: 'Error Rate',
      value: latestData?.errorRate.toFixed(1) || '0',
      unit: '%',
      change: latestData && previousData ? 
        ((latestData.errorRate - previousData.errorRate) / previousData.errorRate) * 100 : 0,
      status: (latestData?.errorRate || 0) > 5 ? 'critical' : 
              (latestData?.errorRate || 0) > 2 ? 'warning' : 'healthy',
      trend: latestData && previousData ? 
        (latestData.errorRate > previousData.errorRate ? 'up' : 'down') : 'stable',
      description: 'Percentage of failed requests'
    },
    {
      id: 'cost',
      title: 'Cost/Hour',
      value: latestData?.costPerHour.toFixed(2) || '0',
      unit: '$',
      change: latestData && previousData ? 
        ((latestData.costPerHour - previousData.costPerHour) / previousData.costPerHour) * 100 : 0,
      status: (latestData?.costPerHour || 0) > 15 ? 'warning' : 'healthy',
      trend: latestData && previousData ? 
        (latestData.costPerHour > previousData.costPerHour ? 'up' : 'down') : 'stable',
      description: 'Current operational cost per hour'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-950 dark:border-green-800';
      case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:text-yellow-400 dark:bg-yellow-950 dark:border-yellow-800';
      case 'critical': return 'text-[#DC2626] bg-[#DC2626]/10 border-[#DC2626]/30 dark:text-[#DC2626] dark:bg-[#DC2626]/20 dark:border-[#DC2626]/40';
      default: return 'text-gray-600 bg-gray-50 border-gray-200 dark:text-gray-400 dark:bg-gray-950 dark:border-gray-800';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertCircle className="h-4 w-4" aria-hidden="true" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" aria-hidden="true" />;
      case 'success': return <CheckCircle className="h-4 w-4" aria-hidden="true" />;
      default: return <Info className="h-4 w-4" aria-hidden="true" />;
    }
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const filteredAlerts = alerts.filter(alert => 
    showAcknowledged || !alert.acknowledged
  );

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const histogramData = timeSeriesData.slice(-20).map((data, index) => ({
    time: formatTimestamp(data.timestamp),
    latency: Math.round(data.latency)
  }));

  // System status calculation
  const systemStatus = currentMetrics.every(m => m.status === 'healthy') ? 'healthy' :
                      currentMetrics.some(m => m.status === 'critical') ? 'critical' : 'warning';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Radar className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-medium">AI Performance Observatory</h1>
            <p className="text-muted-foreground">Real-time monitoring of production AI systems</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className={getStatusColor(systemStatus)}>
            <Activity className="h-3 w-3 mr-1" aria-hidden="true" />
            System {systemStatus.charAt(0).toUpperCase() + systemStatus.slice(1)}
          </Badge>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLiveUpdating(!isLiveUpdating)}
              aria-label={isLiveUpdating ? 'Pause live updates' : 'Resume live updates'}
            >
              {isLiveUpdating ? <Pause className="h-4 w-4 mr-2" aria-hidden="true" /> : <Play className="h-4 w-4 mr-2" aria-hidden="true" />}
              {isLiveUpdating ? 'Pause' : 'Resume'}
            </Button>
            <Button variant="outline" size="sm" aria-label="Configure monitoring settings">
              <Settings className="h-4 w-4 mr-2" aria-hidden="true" />
              Configure
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {currentMetrics.map((metric) => (
          <div key={metric.id}>
            <Card className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                    <div className="flex items-end gap-2 mt-2">
                      <span className="text-xl font-medium">
                        {metric.value}
                        {metric.unit && <span className="text-base text-muted-foreground ml-1">{metric.unit}</span>}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                        metric.change >= 0 ? 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-950' :
                        'text-[#DC2626] bg-[#DC2626]/10 dark:text-[#DC2626] dark:bg-[#DC2626]/20'
                      }`}>
                        {metric.trend === 'up' ? <ChevronUp className="h-3 w-3" aria-hidden="true" /> : 
                         metric.trend === 'down' ? <ChevronDown className="h-3 w-3" aria-hidden="true" /> : null}
                        {Math.abs(metric.change).toFixed(1)}%
                      </div>
                      <Badge size="sm" className={getStatusColor(metric.status)}>
                        {metric.status}
                      </Badge>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getStatusColor(metric.status)}`}>
                    {metric.id === 'latency' && <Clock className="h-6 w-6" aria-label={`${metric.title} icon`} />}
                    {metric.id === 'throughput' && <TrendingUp className="h-6 w-6" aria-label={`${metric.title} icon`} />}
                    {metric.id === 'errorRate' && <AlertTriangle className="h-6 w-6" aria-label={`${metric.title} icon`} />}
                    {metric.id === 'cost' && <DollarSign className="h-6 w-6" aria-label={`${metric.title} icon`} />}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">{metric.description}</p>
                
                {/* Real-time indicator */}
                {isLiveUpdating && (
                  <div className="absolute top-2 right-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true"></div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time Series Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="h-5 w-5" aria-hidden="true" />
                  Performance Metrics Over Time
                </CardTitle>
                <CardDescription>Real-time system performance monitoring</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <select 
                  className="px-3 py-1 border rounded text-sm"
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value)}
                  aria-label="Select time range for chart"
                >
                  <option value="1h">Last Hour</option>
                  <option value="6h">Last 6 Hours</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                </select>
                <Button variant="outline" size="sm" aria-label="Download performance data">
                  <Download className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsLineChart data={timeSeriesData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="timestamp" 
                    tickFormatter={formatTimestamp}
                    interval="preserveStartEnd"
                  />
                  <YAxis yAxisId="left" orientation="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    labelFormatter={(value) => `Time: ${formatTimestamp(value as string)}`}
                    formatter={(value: number, name: string) => [
                      typeof value === 'number' ? value.toFixed(1) : value,
                      name === 'latency' ? 'Latency (ms)' :
                      name === 'throughput' ? 'Requests/min' :
                      name === 'errorRate' ? 'Error Rate (%)' :
                      name === 'costPerHour' ? 'Cost/Hour ($)' : name
                    ]}
                  />
                  {selectedMetrics.latency && (
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="latency" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={false}
                      name="latency"
                    />
                  )}
                  {selectedMetrics.throughput && (
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="throughput" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      dot={false}
                      name="throughput"
                    />
                  )}
                  {selectedMetrics.errorRate && (
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="errorRate" 
                      stroke="#DC2626" 
                      strokeWidth={2}
                      dot={false}
                      name="errorRate"
                    />
                  )}
                  {selectedMetrics.cost && (
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="costPerHour" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      dot={false}
                      name="costPerHour"
                    />
                  )}
                  <ReferenceLine yAxisId="left" y={200} stroke="#DC2626" strokeDasharray="5 5" opacity={0.5} />
                  <ReferenceLine yAxisId="left" y={5} stroke="#DC2626" strokeDasharray="5 5" opacity={0.5} />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>
            
            {/* Metric toggles */}
            <div className="flex items-center gap-4 mt-4 pt-4 border-t">
              {Object.entries(selectedMetrics).map(([key, enabled]) => (
                <button
                  key={key}
                  onClick={() => setSelectedMetrics(prev => ({ ...prev, [key]: !enabled }))}
                  aria-label={`Toggle ${key} metric visibility`}
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs transition-all ${
                    enabled ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' : 
                    'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${
                    key === 'latency' ? 'bg-blue-500' :
                    key === 'throughput' ? 'bg-green-500' :
                    key === 'errorRate' ? 'bg-[#DC2626]' : 'bg-yellow-500'
                  }`} aria-hidden="true"></div>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                  {enabled ? <Eye className="h-3 w-3" aria-hidden="true" /> : <EyeOff className="h-3 w-3" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Response Time Histogram */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
              Response Time Distribution
            </CardTitle>
            <CardDescription>Last 20 minutes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={histogramData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="time" interval="preserveStartEnd" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value: number) => [`${value}ms`, 'Latency']}
                  />
                  <Bar dataKey="latency" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                  <ReferenceLine y={200} stroke="#DC2626" strokeDasharray="5 5" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Model Comparison Radar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" aria-hidden="true" />
              Model Performance Comparison
            </CardTitle>
            <CardDescription>Relative performance across dimensions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={mockModelPerformance}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="model" tick={{ fontSize: 10 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 8 }} />
                  <RechartsRadar
                    name="Accuracy"
                    dataKey="accuracy"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                  <RechartsRadar
                    name="Speed"
                    dataKey="speed"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                  <RechartsRadar
                    name="Cost Efficiency"
                    dataKey="cost"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Feed */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" aria-hidden="true" />
                Alert Feed
                {filteredAlerts.length > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {filteredAlerts.filter(a => !a.acknowledged).length}
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>Real-time system alerts and anomalies</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAcknowledged(!showAcknowledged)}
                aria-label={`${showAcknowledged ? 'Hide' : 'Show'} acknowledged alerts`}
              >
                <Filter className="h-4 w-4 mr-2" aria-hidden="true" />
                {showAcknowledged ? 'Hide' : 'Show'} Acknowledged
              </Button>
              <Button variant="outline" size="sm" aria-label="Configure alert settings">
                <Settings className="h-4 w-4 mr-2" aria-hidden="true" />
                Configure Alerts
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredAlerts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle className="h-12 w-12 mx-auto mb-2 opacity-50" aria-hidden="true" />
                <p>No alerts to display</p>
                <p className="text-sm">All systems operating normally</p>
              </div>
            ) : (
              filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border ${
                    alert.acknowledged ? 'opacity-60' : ''
                  } ${
                    alert.type === 'error' ? 'bg-[#DC2626]/10 border-[#DC2626]/30 dark:bg-[#DC2626]/20 dark:border-[#DC2626]/40' :
                    alert.type === 'warning' ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/20 dark:border-yellow-800' :
                    alert.type === 'success' ? 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800' :
                    'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800'
                  }`}
                  role="alert"
                  aria-live="polite"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 ${
                        alert.type === 'error' ? 'text-[#DC2626] dark:text-[#DC2626]' :
                        alert.type === 'warning' ? 'text-yellow-600 dark:text-yellow-400' :
                        alert.type === 'success' ? 'text-green-600 dark:text-green-400' :
                        'text-blue-600 dark:text-blue-400'
                      }`}>
                        {getAlertIcon(alert.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{alert.title}</h4>
                          {alert.model && (
                            <Badge variant="outline" size="sm">{alert.model}</Badge>
                          )}
                          {alert.metric && (
                            <Badge variant="secondary" size="sm">{alert.metric}</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                        <p className="text-xs text-muted-foreground">
                          {alert.timestamp.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      {!alert.acknowledged && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => acknowledgeAlert(alert.id)}
                          aria-label={`Acknowledge alert: ${alert.title}`}
                        >
                          <CheckCircle className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" aria-label={`View details for alert: ${alert.title}`}>
                        <Info className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}