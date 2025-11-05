import { useState } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  Clock, 
  Users, 
  CheckCircle, 
  XCircle, 
  ArrowUp,
  Edit3,
  Code,
  GitCompare,
  TestTube,
  Play,
  Check,
  X,
  PauseCircle,
  PlayCircle,
  StopCircle,
  Terminal,
  Download,
  HelpCircle,
  Bell,
  Eye,
  TrendingUp,
  TrendingDown,
  Minus,
  RotateCcw
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Slider } from '../ui/slider';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

// Types
export type UserRole = 'NAIVE_USER' | 'TECHNICAL_REVIEWER' | 'ADMIN';
export type AgentStatus = 'running' | 'paused' | 'stopped' | 'idle' | 'error' | 'processing' | 'failed';
export type ControlLevel = 'user' | 'reviewer' | 'admin' | 'emergency';

interface ControlAction {
  id: string;
  label: string;
  description: string;
  icon: any;
  color: string;
  available: boolean;
  requiresConfirmation?: boolean;
}

interface SystemRecommendation {
  id: string;
  type: 'optimization' | 'security' | 'performance' | 'maintenance';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  action: () => void;
}

interface AgentMetrics {
  responseTime: number;
  successRate: number;
  tokenUsage: number;
  errorRate: number;
  rateLimit: number;
  maxTokens: number;
  currentModel: string;
  responseTimeTrend: 'up' | 'down' | 'stable';
  successRateTrend: 'up' | 'down' | 'stable';
  tokenUsageTrend: 'up' | 'down' | 'stable';
}

interface CircuitBreakerState {
  state: 'closed' | 'open' | 'half-open';
  failureCount: number;
  lastFailureTime: Date | null;
}

// Circuit Breaker Status Component
export const CircuitBreakerStatus: React.FC<{
  agentId: string;
  state: CircuitBreakerState;
  onReset: () => void;
}> = ({ agentId, state, onReset }) => {
  const getStatusColor = () => {
    switch (state.state) {
      case 'closed':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'half-open':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'open':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  return (
    <Card className="border-l-4 border-orange-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Circuit Breaker Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span>Status:</span>
            <Badge className={getStatusColor()}>
              {state.state.toUpperCase()}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span>Failure Count:</span>
            <span className="font-medium">{state.failureCount}</span>
          </div>
          {state.lastFailureTime && (
            <div className="flex items-center justify-between">
              <span>Last Failure:</span>
              <span className="text-sm text-muted-foreground">
                {state.lastFailureTime.toLocaleString()}
              </span>
            </div>
          )}
          {state.state === 'open' && (
            <Button onClick={onReset} className="w-full" variant="outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset Circuit Breaker
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Performance Metrics Display Component
export const PerformanceMetrics: React.FC<{
  metrics: AgentMetrics;
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}> = ({ metrics, timeRange, onTimeRangeChange }) => {
  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getMetricColor = (value: number, threshold: number, inverted = false) => {
    const isGood = inverted ? value < threshold : value > threshold;
    return isGood ? 'text-green-600' : 'text-red-600';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Real-time Performance
          <Select value={timeRange} onValueChange={onTimeRangeChange}>
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5m">5m</SelectItem>
              <SelectItem value="1h">1h</SelectItem>
              <SelectItem value="24h">24h</SelectItem>
              <SelectItem value="7d">7d</SelectItem>
            </SelectContent>
          </Select>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <div className={`text-2xl font-bold ${getMetricColor(metrics.responseTime, 1000, true)}`}>
              {metrics.responseTime}ms
            </div>
            <div className="text-sm text-muted-foreground">Response Time</div>
            <div className="flex items-center">
              {getTrendIcon(metrics.responseTimeTrend)}
              <span className="text-sm ml-1">vs baseline</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className={`text-2xl font-bold ${getMetricColor(metrics.successRate, 95)}`}>
              {metrics.successRate}%
            </div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
            <div className="flex items-center">
              {getTrendIcon(metrics.successRateTrend)}
              <span className="text-sm ml-1">vs baseline</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className={`text-2xl font-bold ${getMetricColor(metrics.tokenUsage, 2000, true)}`}>
              {metrics.tokenUsage}
            </div>
            <div className="text-sm text-muted-foreground">Tokens/min</div>
            <div className="flex items-center">
              {getTrendIcon(metrics.tokenUsageTrend)}
              <span className="text-sm ml-1">vs baseline</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className={`text-2xl font-bold ${getMetricColor(metrics.errorRate, 5, true)}`}>
              {metrics.errorRate}%
            </div>
            <div className="text-sm text-muted-foreground">Error Rate</div>
            <div className="flex items-center">
              <AlertTriangle className="h-4 w-4 text-yellow-500 mr-1" />
              <span className="text-sm">Monitor</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Advanced Configuration Panel
export const AdvancedConfigPanel: React.FC<{
  agentId: string;
  config: {
    rateLimit: number;
    maxTokens: number;
    model: string;
    temperature: number;
    timeout: number;
  };
  onConfigChange: (config: any) => void;
}> = ({ agentId, config, onConfigChange }) => {
  const [localConfig, setLocalConfig] = useState(config);
  const [hasChanges, setHasChanges] = useState(false);

  const updateConfig = (key: string, value: any) => {
    const newConfig = { ...localConfig, [key]: value };
    setLocalConfig(newConfig);
    setHasChanges(true);
  };

  const applyChanges = () => {
    onConfigChange(localConfig);
    setHasChanges(false);
  };

  const resetChanges = () => {
    setLocalConfig(config);
    setHasChanges(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Advanced Configuration
          {hasChanges && (
            <Badge variant="outline">Unsaved changes</Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Rate Limit (requests/minute)</Label>
            <Slider
              value={[localConfig.rateLimit]}
              onValueChange={(value) => updateConfig('rateLimit', value[0])}
              max={200}
              step={10}
              className="w-full"
            />
            <div className="text-sm text-muted-foreground">{localConfig.rateLimit} req/min</div>
          </div>

          <div className="space-y-2">
            <Label>Max Tokens per Request</Label>
            <Slider
              value={[localConfig.maxTokens]}
              onValueChange={(value) => updateConfig('maxTokens', value[0])}
              max={4000}
              step={100}
              className="w-full"
            />
            <div className="text-sm text-muted-foreground">{localConfig.maxTokens} tokens</div>
          </div>

          <div className="space-y-2">
            <Label>Temperature</Label>
            <Slider
              value={[localConfig.temperature * 100]}
              onValueChange={(value) => updateConfig('temperature', value[0] / 100)}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="text-sm text-muted-foreground">{localConfig.temperature.toFixed(2)}</div>
          </div>

          <div className="space-y-2">
            <Label>Request Timeout (seconds)</Label>
            <Slider
              value={[localConfig.timeout]}
              onValueChange={(value) => updateConfig('timeout', value[0])}
              max={300}
              step={5}
              className="w-full"
            />
            <div className="text-sm text-muted-foreground">{localConfig.timeout}s</div>
          </div>

          <div className="space-y-2">
            <Label>AI Model</Label>
            <Select 
              value={localConfig.model} 
              onValueChange={(value) => updateConfig('model', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4">GPT-4</SelectItem>
                <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                <SelectItem value="claude-3-opus">Claude 3 Opus</SelectItem>
                <SelectItem value="claude-3-sonnet">Claude 3 Sonnet</SelectItem>
                <SelectItem value="llama-2-70b">Llama 2 70B</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Separator />

        <div className="flex gap-2">
          <Button 
            onClick={applyChanges} 
            disabled={!hasChanges}
            className="flex-1"
          >
            <Check className="h-4 w-4 mr-2" />
            Apply Changes
          </Button>
          <Button 
            variant="outline" 
            onClick={resetChanges}
            disabled={!hasChanges}
          >
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Code Level Control Interface
export const CodeLevelControl: React.FC<{
  agentId: string;
  sourceCode: string;
  onCodeUpdate: (newCode: string) => void;
}> = ({ agentId, sourceCode, onCodeUpdate }) => {
  const [activeTab, setActiveTab] = useState<'editor' | 'diff' | 'test'>('editor');
  const [pendingChanges, setPendingChanges] = useState<string>('');
  const [testResults, setTestResults] = useState<{ passed: boolean; message: string }[]>([]);

  const runTests = () => {
    // Mock test results
    const mockResults = [
      { passed: true, message: 'Security validation passed' },
      { passed: true, message: 'Performance benchmarks met' },
      { passed: false, message: 'Code complexity too high' },
    ];
    setTestResults(mockResults);
  };

  const applyChanges = () => {
    onCodeUpdate(pendingChanges || sourceCode);
    setPendingChanges('');
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Code-Level Control
          <div className="flex gap-2">
            <Button 
              size="sm"
              variant="outline"
              onClick={runTests}
              disabled={!pendingChanges}
            >
              <TestTube className="h-4 w-4 mr-1" />
              Test Changes
            </Button>
            <Button 
              size="sm"
              onClick={applyChanges}
              disabled={!pendingChanges || testResults.some(t => !t.passed)}
            >
              <Check className="h-4 w-4 mr-1" />
              Apply Changes
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="h-full">
        <div className="flex border-b mb-4">
          {(['editor', 'diff', 'test'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab === 'editor' && <Code className="h-4 w-4 mr-2 inline" />}
              {tab === 'diff' && <GitCompare className="h-4 w-4 mr-2 inline" />}
              {tab === 'test' && <TestTube className="h-4 w-4 mr-2 inline" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="h-96 border rounded-lg p-4">
          {activeTab === 'editor' && (
            <div className="h-full">
              <Textarea
                placeholder="Agent source code would be displayed here with syntax highlighting..."
                value={pendingChanges || sourceCode}
                onChange={(e) => setPendingChanges(e.target.value)}
                className="h-full font-mono text-sm"
              />
            </div>
          )}

          {activeTab === 'diff' && (
            <div className="h-full">
              <div className="text-sm text-muted-foreground mb-4">
                Code changes would be displayed here with diff highlighting
              </div>
              <div className="space-y-2">
                <div className="text-green-600">+ Modified function parameters</div>
                <div className="text-red-600">- Removed deprecated methods</div>
                <div className="text-blue-600">~ Updated error handling</div>
              </div>
            </div>
          )}

          {activeTab === 'test' && (
            <div className="h-full space-y-4">
              <div className="text-sm text-muted-foreground">Test Results</div>
              <div className="space-y-2">
                {testResults.map((result, index) => (
                  <div 
                    key={index}
                    className={`flex items-center gap-2 p-2 rounded ${
                      result.passed ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {result.passed ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    <span className="text-sm">{result.message}</span>
                  </div>
                ))}
              </div>
              {testResults.length === 0 && (
                <div className="text-center text-muted-foreground">
                  <TestTube className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Run tests to see results</p>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Emergency Alert Card
export const EmergencyAlertCard: React.FC<{
  alert: {
    id: string;
    type: string;
    severity: 'warning' | 'critical' | 'emergency';
    message: string;
    timestamp: Date;
    acknowledged: boolean;
  };
  onAcknowledge: () => void;
  onEscalate: () => void;
}> = ({ alert, onAcknowledge, onEscalate }) => {
  const getSeverityColor = () => {
    switch (alert.severity) {
      case 'emergency':
        return 'border-red-500 bg-red-500/5';
      case 'critical':
        return 'border-orange-500 bg-orange-500/5';
      case 'warning':
        return 'border-yellow-500 bg-yellow-500/5';
      default:
        return 'border-gray-500 bg-gray-500/5';
    }
  };

  return (
    <Card className={`border-l-4 ${getSeverityColor()}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <Badge variant={alert.severity === 'emergency' ? 'destructive' : 'secondary'}>
                {alert.severity}
              </Badge>
              <Badge variant="outline">{alert.type}</Badge>
              <span className="text-sm text-muted-foreground">
                {alert.timestamp.toLocaleString()}
              </span>
            </div>
            <p className="font-medium">{alert.message}</p>
          </div>
          <div className="flex gap-2">
            {!alert.acknowledged && (
              <Button size="sm" variant="outline" onClick={onAcknowledge}>
                <Eye className="h-4 w-4 mr-1" />
                Acknowledge
              </Button>
            )}
            <Button size="sm" onClick={onEscalate}>
              <ArrowUp className="h-4 w-4 mr-1" />
              Escalate
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Live Log Viewer
export const LiveLogViewer: React.FC<{
  logs: Array<{
    id: string;
    timestamp: Date;
    level: 'info' | 'warn' | 'error' | 'debug';
    message: string;
    source: string;
  }>;
  onPause: () => void;
  onClear: () => void;
  isPaused: boolean;
}> = ({ logs, onPause, onClear, isPaused }) => {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'error':
        return 'text-red-600';
      case 'warn':
        return 'text-yellow-600';
      case 'info':
        return 'text-blue-600';
      case 'debug':
        return 'text-gray-600';
      default:
        return 'text-foreground';
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Live System Logs
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={onPause}>
              {isPaused ? <Play className="h-4 w-4" /> : <PauseCircle className="h-4 w-4" />}
            </Button>
            <Button size="sm" variant="outline" onClick={onClear}>
              Clear
            </Button>
            <Button size="sm" variant="outline">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 overflow-y-auto bg-black text-green-400 font-mono text-sm p-4 rounded">
          {logs.map(log => (
            <div key={log.id} className="mb-1">
              <span className="text-gray-500">[{log.timestamp.toLocaleTimeString()}]</span>
              <span className={`ml-2 ${getLevelColor(log.level)}`}>{log.level.toUpperCase()}</span>
              <span className="ml-2 text-blue-400">{log.source}:</span>
              <span className="ml-2">{log.message}</span>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="text-center text-gray-500">
              No logs to display
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// System Health Indicator
export const SystemHealthIndicator: React.FC<{
  health: {
    overall: 'healthy' | 'warning' | 'critical' | 'down';
    uptime: number;
    activeServices: number;
    totalServices: number;
    memoryUsage: number;
    cpuUsage: number;
  };
}> = ({ health }) => {
  const getHealthColor = () => {
    switch (health.overall) {
      case 'healthy':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'critical':
        return 'text-orange-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getHealthIcon = () => {
    switch (health.overall) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'critical':
        return <XCircle className="h-5 w-5 text-orange-500" />;
      case 'down':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {getHealthIcon()}
          System Health
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span>Overall Status:</span>
            <Badge className={`${health.overall === 'healthy' ? 'bg-green-500/10 text-green-700' : health.overall === 'warning' ? 'bg-yellow-500/10 text-yellow-700' : 'bg-red-500/10 text-red-700'}`}>
              {health.overall.toUpperCase()}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Uptime</span>
              <span>{health.uptime.toFixed(1)}%</span>
            </div>
            <Progress value={health.uptime} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Active Services</span>
              <span>{health.activeServices}/{health.totalServices}</span>
            </div>
            <Progress value={(health.activeServices / health.totalServices) * 100} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Memory</div>
              <div className="font-medium">{health.memoryUsage}%</div>
            </div>
            <div>
              <div className="text-muted-foreground">CPU</div>
              <div className="font-medium">{health.cpuUsage}%</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};