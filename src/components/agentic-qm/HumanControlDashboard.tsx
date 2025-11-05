import { useState } from 'react';
import { 
  MonitorSpeaker, 
  AlertTriangle, 
  Pause, 
  Play, 
  Square, 
  Shield, 
  Zap,
  Users,
  Activity,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUpCircle,
  Eye,
  Settings,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Minus,
  Terminal,
  Download,
  Edit3,
  HelpCircle,
  Bell,
  Code,
  GitCompare,
  TestTube,
  Check,
  PauseCircle,
  PlayCircle,
  StopCircle,
  RotateCcw,
  ArrowUp,
  X
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Slider } from '../ui/slider';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';

// Types
export type UserRole = 'NAIVE_USER' | 'TECHNICAL_REVIEWER' | 'ADMIN';
export type AgentStatus = 'running' | 'paused' | 'stopped' | 'idle' | 'error' | 'processing' | 'failed';
export type EmergencyMode = 'normal' | 'warning' | 'critical' | 'emergency';
export type ControlLevel = 'user' | 'reviewer' | 'admin' | 'emergency';

interface Agent {
  id: string;
  name: string;
  status: AgentStatus;
  lastActivity: Date;
  requestsPerHour: number;
  successRate: number;
  errorCount: number;
  resourceUsage: {
    cpu: number;
    memory: number;
    tokens: number;
  };
  interventionsPending: number;
  uptime: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  securityScore: number;
}

interface ControlAction {
  id: string;
  type: 'pause' | 'resume' | 'stop' | 'restart' | 'modify' | 'emergency_stop' | 'isolation';
  timestamp: Date;
  user: string;
  reason: string;
  agentId?: string;
}

interface SystemRecommendation {
  id: string;
  type: 'optimization' | 'security' | 'performance' | 'maintenance';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  action: () => void;
}

interface EmergencyAlert {
  id: string;
  type: 'system_failure' | 'security_breach' | 'performance_degradation' | 'agent_malfunction';
  severity: 'warning' | 'critical' | 'emergency';
  message: string;
  timestamp: Date;
  acknowledged: boolean;
  agentId?: string;
}

interface ApprovalRequest {
  id: string;
  type: 'deployment' | 'modification' | 'high_risk_action';
  title: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  riskFactors: string[];
  urgencyLevel: 'low' | 'medium' | 'high' | 'urgent';
  requiredApprovers: UserRole[];
  requestedBy: string;
  createdAt: Date;
}

interface HumanControlDashboardProps {
  userRole?: UserRole;
}

export function HumanControlDashboard({ userRole = 'ADMIN' }: HumanControlDashboardProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'control' | 'interventions' | 'monitoring' | 'emergency'>('overview');
  const [emergencyMode, setEmergencyMode] = useState<EmergencyMode>('normal');
  const [selectedTimeRange, setSelectedTimeRange] = useState('1h');
  const [showConfirmation, setShowConfirmation] = useState<string | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);

  // Mock data
  const agents: Agent[] = [
    {
      id: '1',
      name: 'Customer Support Automation',
      status: 'running',
      lastActivity: new Date(Date.now() - 300000),
      requestsPerHour: 45,
      successRate: 94.5,
      errorCount: 2,
      resourceUsage: { cpu: 23, memory: 156, tokens: 1240 },
      interventionsPending: 1,
      uptime: 98.7,
      riskLevel: 'low',
      securityScore: 92
    },
    {
      id: '2',
      name: 'Document Processing Pipeline',
      status: 'error',
      lastActivity: new Date(Date.now() - 1800000),
      requestsPerHour: 0,
      successRate: 0,
      errorCount: 15,
      resourceUsage: { cpu: 0, memory: 45, tokens: 0 },
      interventionsPending: 3,
      uptime: 45.2,
      riskLevel: 'critical',
      securityScore: 45
    },
    {
      id: '3',
      name: 'Sales Lead Qualifier',
      status: 'running',
      lastActivity: new Date(Date.now() - 120000),
      requestsPerHour: 28,
      successRate: 89.2,
      errorCount: 1,
      resourceUsage: { cpu: 18, memory: 92, tokens: 890 },
      interventionsPending: 0,
      uptime: 99.8,
      riskLevel: 'medium',
      securityScore: 88
    }
  ];

  const recommendations: SystemRecommendation[] = [
    {
      id: '1',
      type: 'performance',
      title: 'Optimize Token Usage',
      description: 'Customer Support agent is using 23% more tokens than optimal. Consider prompt optimization.',
      priority: 'medium',
      action: () => console.log('Optimize tokens')
    },
    {
      id: '2',
      type: 'security',
      title: 'Update Security Protocols',
      description: 'New security patches available for agent runtime environment.',
      priority: 'high',
      action: () => console.log('Update security')
    }
  ];

  const emergencyAlerts: EmergencyAlert[] = [
    {
      id: '1',
      type: 'agent_malfunction',
      severity: 'critical',
      message: 'Document Processing Pipeline has exceeded error threshold',
      timestamp: new Date(Date.now() - 900000),
      acknowledged: false,
      agentId: '2'
    }
  ];

  const pendingApprovals: ApprovalRequest[] = [
    {
      id: '1',
      type: 'high_risk_action',
      title: 'Emergency Agent Modification',
      description: 'Urgent fix required for customer support agent to handle data breach inquiries',
      riskLevel: 'high',
      riskFactors: ['Data access modification', 'Runtime code changes', 'Emergency deployment'],
      urgencyLevel: 'urgent',
      requiredApprovers: ['TECHNICAL_REVIEWER', 'ADMIN'],
      requestedBy: 'Sarah Chen',
      createdAt: new Date(Date.now() - 600000)
    }
  ];

  const recentControlActions: ControlAction[] = [
    {
      id: '1',
      type: 'pause',
      timestamp: new Date(Date.now() - 300000),
      user: 'admin@company.com',
      reason: 'Performance optimization',
      agentId: '1'
    },
    {
      id: '2',
      type: 'emergency_stop',
      timestamp: new Date(Date.now() - 1800000),
      user: 'reviewer@company.com',
      reason: 'Security alert',
      agentId: '2'
    }
  ];

  // Control permissions based on user role
  const getPermissions = (role: UserRole) => {
    switch (role) {
      case 'NAIVE_USER':
        return {
          canPause: true,
          canStop: false,
          canModify: true,
          canEmergencyStop: false,
          canViewCode: false,
          canApprove: false,
          canEscalate: true
        };
      case 'TECHNICAL_REVIEWER':
        return {
          canPause: true,
          canStop: true,
          canModify: true,
          canEmergencyStop: true,
          canViewCode: true,
          canApprove: true,
          canEscalate: true
        };
      case 'ADMIN':
        return {
          canPause: true,
          canStop: true,
          canModify: true,
          canEmergencyStop: true,
          canViewCode: true,
          canApprove: true,
          canEscalate: true
        };
      default:
        return {
          canPause: false,
          canStop: false,
          canModify: false,
          canEmergencyStop: false,
          canViewCode: false,
          canCanApprove: false,
          canEscalate: false
        };
    }
  };

  const permissions = getPermissions(userRole);

  const handleAgentAction = (agentId: string, action: string, reason?: string) => {
    console.log(`Agent ${agentId}: ${action}`, reason);
    // In a real app, this would call an API and update state
  };

  const handleEmergencyAction = (action: string) => {
    console.log(`Emergency action: ${action}`);
    setShowConfirmation(null);
  };

  const getStatusIcon = (status: AgentStatus) => {
    switch (status) {
      case 'running':
        return <Play className="h-4 w-4 text-green-500" />;
      case 'paused':
        return <Pause className="h-4 w-4 text-yellow-500" />;
      case 'stopped':
        return <Square className="h-4 w-4 text-gray-500" />;
      case 'processing':
        return <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />;
      default:
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: AgentStatus) => {
    switch (status) {
      case 'running':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'paused':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'stopped':
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
      case 'processing':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300';
      default:
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'high':
        return 'bg-orange-500/10 text-orange-700 dark:text-orange-300';
      case 'critical':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  // Naive User Control Panel Component
  const NaiveUserControlPanel = ({ agent }: { agent: Agent }) => {
    const [modificationMode, setModificationMode] = useState(false);
    const [behaviorDescription, setBehaviorDescription] = useState('');

    const controlActions = [
      {
        id: 'pause',
        label: 'Pause Agent',
        description: 'Temporarily stop the agent from processing new requests',
        icon: PauseCircle,
        color: 'bg-yellow-500/10 text-yellow-700',
        available: ['running', 'processing'].includes(agent.status),
      },
      {
        id: 'resume',
        label: 'Resume Agent',
        description: 'Allow the agent to continue processing requests',
        icon: PlayCircle,
        color: 'bg-green-500/10 text-green-700',
        available: agent.status === 'paused',
      },
      {
        id: 'modify',
        label: 'Modify Behavior',
        description: 'Make changes to how your agent responds',
        icon: Edit3,
        color: 'bg-blue-500/10 text-blue-700',
        available: ['paused', 'idle'].includes(agent.status),
      }
    ];

    return (
      <div className="space-y-6">
        {/* Status Display */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getStatusIcon(agent.status)}
              Your Agent Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Current Status:</span>
                <Badge className={getStatusColor(agent.status)}>
                  {agent.status}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground">
                {agent.status === 'running' && 'Your agent is actively handling requests'}
                {agent.status === 'paused' && 'Your agent is paused and not processing new requests'}
                {agent.status === 'error' && 'Your agent has encountered errors and needs attention'}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {controlActions
                .filter(action => action.available)
                .map(action => (
                <Button
                  key={action.id}
                  variant="outline"
                  className={`h-auto p-4 justify-start ${action.color}`}
                  onClick={() => {
                    if (action.id === 'modify') {
                      setModificationMode(true);
                    } else {
                      handleAgentAction(agent.id, action.id);
                    }
                  }}
                >
                  <action.icon className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">{action.label}</div>
                    <div className="text-sm opacity-70">{action.description}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Assistant */}
        <Card>
          <CardContent className="p-4">
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => setAssistantOpen(true)}
            >
              <HelpCircle className="h-4 w-4 mr-2" />
              Need Help? Ask AI Assistant
            </Button>
          </CardContent>
        </Card>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>System Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recommendations.map(rec => (
                  <div key={rec.id} className="p-3 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{rec.title}</span>
                      <Badge variant={rec.priority === 'high' ? 'destructive' : 'secondary'}>
                        {rec.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{rec.description}</p>
                    <Button size="sm" onClick={rec.action}>
                      Apply Fix
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Modification Dialog */}
        <Dialog open={modificationMode} onOpenChange={setModificationMode}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Modify Agent Behavior</DialogTitle>
              <DialogDescription>
                Describe how you'd like your agent to behave differently
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea
                placeholder="Example: I want my agent to be more helpful when customers ask about refunds..."
                value={behaviorDescription}
                onChange={(e) => setBehaviorDescription(e.target.value)}
                rows={4}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setModificationMode(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                handleAgentAction(agent.id, 'modify', behaviorDescription);
                setModificationMode(false);
                setBehaviorDescription('');
              }}>
                Apply Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  };

  // Technical Control Dashboard Component
  const TechnicalControlDashboard = ({ agent }: { agent: Agent }) => {
    const [rateLimit, setRateLimit] = useState(100);
    const [maxTokens, setMaxTokens] = useState(2000);
    const [currentModel, setCurrentModel] = useState('gpt-4');

    return (
      <div className="space-y-6">
        {/* Real-time Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Real-time Performance
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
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
                <div className="text-2xl font-bold">{agent.successRate}%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+2.3%</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold">{agent.resourceUsage.tokens}</div>
                <div className="text-sm text-muted-foreground">Tokens/min</div>
                <div className="flex items-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-5.1%</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold">{agent.errorCount}</div>
                <div className="text-sm text-muted-foreground">Error Rate</div>
                <div className="flex items-center">
                  <Minus className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-sm text-gray-600">Stable</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold">{agent.securityScore}</div>
                <div className="text-sm text-muted-foreground">Security Score</div>
                <div className="flex items-center">
                  <Shield className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Good</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Control Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Immediate Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <PauseCircle className="h-4 w-4 mr-2" />
                Pause
              </Button>
              <Button variant="destructive" className="w-full justify-start">
                <StopCircle className="h-4 w-4 mr-2" />
                Emergency Stop
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <RotateCcw className="h-4 w-4 mr-2" />
                Restart
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Rate Limit (req/min)</Label>
                <Slider
                  value={[rateLimit]}
                  onValueChange={(value) => setRateLimit(value[0])}
                  max={200}
                  step={10}
                />
                <div className="text-sm text-muted-foreground">{rateLimit} req/min</div>
              </div>
              <div className="space-y-2">
                <Label>Max Tokens</Label>
                <Slider
                  value={[maxTokens]}
                  onValueChange={(value) => setMaxTokens(value[0])}
                  max={4000}
                  step={100}
                />
                <div className="text-sm text-muted-foreground">{maxTokens} tokens</div>
              </div>
              <div className="space-y-2">
                <Label>Model</Label>
                <Select value={currentModel} onValueChange={setCurrentModel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gpt-4">GPT-4</SelectItem>
                    <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                    <SelectItem value="claude-3">Claude 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Advanced Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Terminal className="h-4 w-4 mr-2" />
                Debug Console
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Export Logs
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Edit3 className="h-4 w-4 mr-2" />
                Prompt Engineering
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Control Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentControlActions.map(action => (
                <div key={action.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <div className="font-medium capitalize">{action.type.replace('_', ' ')}</div>
                    <div className="text-sm text-muted-foreground">{action.reason}</div>
                    <div className="text-xs text-muted-foreground">
                      {action.timestamp.toLocaleString()} by {action.user}
                    </div>
                  </div>
                  <Badge variant="outline">{action.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Emergency Control System Component
  const EmergencyControlSystem = () => {
    const emergencyActions = [
      {
        id: 'system_pause',
        label: 'Pause All Agents',
        description: 'Immediately pause all running agents system-wide',
        severity: 'high',
        icon: PauseCircle,
        color: 'bg-orange-500/10 text-orange-700',
      },
      {
        id: 'emergency_stop',
        label: 'Emergency Stop',
        description: 'Stop all agents and prevent new deployments',
        severity: 'critical',
        icon: AlertTriangle,
        color: 'bg-red-500/10 text-red-700',
        requiresDoubleConfirmation: true,
      },
      {
        id: 'isolation_mode',
        label: 'Isolation Mode',
        description: 'Isolate problematic agents from external systems',
        severity: 'high',
        icon: Shield,
        color: 'bg-red-500/10 text-red-700',
      },
      {
        id: 'rollback_all',
        label: 'System Rollback',
        description: 'Rollback all agents to last known good state',
        severity: 'critical',
        icon: RotateCcw,
        color: 'bg-purple-500/10 text-purple-700',
        requiresDoubleConfirmation: true,
      },
    ];

    return (
      <div className="space-y-6">
        {/* Emergency Mode Selector */}
        <Card className={`border-l-4 ${
          emergencyMode === 'emergency' ? 'border-red-500' : 
          emergencyMode === 'critical' ? 'border-orange-500' :
          emergencyMode === 'warning' ? 'border-yellow-500' : 'border-green-500'
        }`}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Emergency Control Center
              <Select value={emergencyMode} onValueChange={(value: EmergencyMode) => setEmergencyMode(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal Operations</SelectItem>
                  <SelectItem value="warning">Warning Level</SelectItem>
                  <SelectItem value="critical">Critical Level</SelectItem>
                  <SelectItem value="emergency">Emergency Mode</SelectItem>
                </SelectContent>
              </Select>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              {emergencyMode === 'normal' && 'All systems operating normally'}
              {emergencyMode === 'warning' && 'Elevated monitoring - some issues detected'}
              {emergencyMode === 'critical' && 'Critical issues requiring immediate attention'}
              {emergencyMode === 'emergency' && 'Emergency protocols activated'}
            </div>
          </CardContent>
        </Card>

        {/* Active Alerts */}
        {emergencyAlerts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Active Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {emergencyAlerts.map(alert => (
                  <div key={alert.id} className={`p-4 border rounded-lg ${
                    alert.severity === 'emergency' ? 'border-red-500 bg-red-500/5' :
                    alert.severity === 'critical' ? 'border-orange-500 bg-orange-500/5' :
                    'border-yellow-500 bg-yellow-500/5'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant={alert.severity === 'emergency' ? 'destructive' : 'secondary'}>
                            {alert.severity}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {alert.timestamp.toLocaleString()}
                          </span>
                        </div>
                        <div className="font-medium">{alert.message}</div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Acknowledge
                        </Button>
                        <Button size="sm">
                          Resolve
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Emergency Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Emergency Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {emergencyActions.map(action => (
                <AlertDialog key={action.id}>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      className={`h-auto p-4 justify-start ${action.color}`}
                      disabled={emergencyMode === 'normal' && action.severity === 'critical'}
                    >
                      <action.icon className="h-5 w-5 mr-3" />
                      <div className="text-left">
                        <div className="font-medium">{action.label}</div>
                        <div className="text-sm opacity-70">{action.description}</div>
                      </div>
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirm Emergency Action</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to execute "{action.label}"? This action cannot be undone and will affect all systems.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction 
                        className="bg-red-600 hover:bg-red-700"
                        onClick={() => handleEmergencyAction(action.id)}
                      >
                        Execute
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Approval Workflow Component
  const ApprovalWorkflow = () => {
    const [selectedApproval, setSelectedApproval] = useState<ApprovalRequest | null>(null);
    const [approvalComments, setApprovalComments] = useState('');

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Pending Approvals
              <Badge variant="destructive">
                {pendingApprovals.length} pending
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingApprovals.map(approval => (
                <div key={approval.id} className={`p-4 border rounded-lg border-l-4 ${getRiskColor(approval.riskLevel)}`}>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge className={getRiskColor(approval.riskLevel)}>
                          {approval.riskLevel} risk
                        </Badge>
                        <Badge variant="outline">
                          {approval.urgencyLevel}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          by {approval.requestedBy}
                        </span>
                      </div>
                      <h3 className="font-semibold">{approval.title}</h3>
                      <p className="text-sm text-muted-foreground">{approval.description}</p>
                      <div className="text-xs text-muted-foreground">
                        Risk factors: {approval.riskFactors.join(', ')}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setSelectedApproval(approval)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Review
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Approval Dialog */}
        <Dialog open={!!selectedApproval} onOpenChange={() => setSelectedApproval(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Approval Review</DialogTitle>
              <DialogDescription>
                Review and make a decision on this approval request
              </DialogDescription>
            </DialogHeader>
            {selectedApproval && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Risk Level</Label>
                    <Badge className={getRiskColor(selectedApproval.riskLevel)}>
                      {selectedApproval.riskLevel}
                    </Badge>
                  </div>
                  <div>
                    <Label>Urgency</Label>
                    <Badge variant="outline">{selectedApproval.urgencyLevel}</Badge>
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {selectedApproval.description}
                  </p>
                </div>
                <div>
                  <Label>Risk Factors</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedApproval.riskFactors.map(factor => (
                      <Badge key={factor} variant="outline" className="text-xs">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Comments</Label>
                  <Textarea
                    placeholder="Add your comments..."
                    value={approvalComments}
                    onChange={(e) => setApprovalComments(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedApproval(null)}>
                Cancel
              </Button>
              <Button 
                variant="destructive"
                onClick={() => {
                  console.log('Rejected', selectedApproval?.id, approvalComments);
                  setSelectedApproval(null);
                  setApprovalComments('');
                }}
              >
                <X className="h-4 w-4 mr-1" />
                Reject
              </Button>
              <Button onClick={() => {
                console.log('Approved', selectedApproval?.id, approvalComments);
                setSelectedApproval(null);
                setApprovalComments('');
              }}>
                <Check className="h-4 w-4 mr-1" />
                Approve
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Dashboard Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3">
              <MonitorSpeaker className="h-6 w-6" />
              Human Control Dashboard
              <Badge variant="outline" className="ml-2">
                {userRole.replace('_', ' ').toLowerCase()}
              </Badge>
            </h1>
            <p className="text-muted-foreground">
              {userRole === 'NAIVE_USER' && 'Simple controls for your AI agents'}
              {userRole === 'TECHNICAL_REVIEWER' && 'Advanced monitoring and control capabilities'}
              {userRole === 'ADMIN' && 'Full system administration and emergency controls'}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            {permissions.canEmergencyStop && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm">
                    <Square className="h-4 w-4 mr-2" />
                    Emergency Stop All
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Emergency Stop All Agents</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will immediately stop all running agents. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => handleEmergencyAction('emergency_stop_all')}
                    >
                      Emergency Stop
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={(value: any) => setActiveTab(value)} className="h-full">
          <div className="border-b border-border bg-card/30 backdrop-blur-sm">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="control" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Control
              </TabsTrigger>
              <TabsTrigger value="interventions" className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Interventions
              </TabsTrigger>
              <TabsTrigger value="monitoring" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Monitoring
              </TabsTrigger>
              {permissions.canEmergencyStop && (
                <TabsTrigger value="emergency" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Emergency
                </TabsTrigger>
              )}
            </TabsList>
          </div>

          <TabsContent value="overview" className="h-full p-6">
            {/* System Overview Cards */}
            <div className="grid grid-cols-6 gap-4 mb-6">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="font-bold text-blue-600">{agents.length}</div>
                  <div className="text-xs text-muted-foreground">Total Agents</div>
                  <div className="flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                    <span className="text-xs text-green-600">
                      {agents.filter(a => a.status === 'running').length} active
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="font-bold text-green-600">
                    {agents.reduce((sum, a) => sum + a.requestsPerHour, 0)}
                  </div>
                  <div className="text-xs text-muted-foreground">Req/Hour</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="font-bold text-purple-600">
                    {(agents.reduce((sum, a) => sum + a.successRate, 0) / agents.length).toFixed(1)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Avg Success</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="font-bold text-orange-600">
                    {(agents.reduce((sum, a) => sum + a.uptime, 0) / agents.length).toFixed(1)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Avg Uptime</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="font-bold text-red-600">
                    {agents.reduce((sum, a) => sum + a.interventionsPending, 0)}
                  </div>
                  <div className="text-xs text-muted-foreground">Interventions</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="font-bold text-indigo-600">{emergencyAlerts.length}</div>
                  <div className="text-xs text-muted-foreground">Active Alerts</div>
                </CardContent>
              </Card>
            </div>

            {/* Agent Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {agents.map((agent) => (
                <Card 
                  key={agent.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedAgent?.id === agent.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedAgent(agent)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm truncate">{agent.name}</CardTitle>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(agent.status)}
                        {agent.interventionsPending > 0 && (
                          <Badge variant="destructive" className="text-xs h-5">
                            {agent.interventionsPending}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(agent.status)}>
                        {agent.status}
                      </Badge>
                      <Badge className={getRiskColor(agent.riskLevel)}>
                        {agent.riskLevel} risk
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <div>{agent.requestsPerHour}</div>
                        <div className="text-muted-foreground">req/hour</div>
                      </div>
                      <div>
                        <div>{agent.successRate}%</div>
                        <div className="text-muted-foreground">success</div>
                      </div>
                      <div>
                        <div>{agent.uptime}%</div>
                        <div className="text-muted-foreground">uptime</div>
                      </div>
                      <div>
                        <div>{agent.securityScore}</div>
                        <div className="text-muted-foreground">security</div>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>CPU</span>
                        <span>{agent.resourceUsage.cpu}%</span>
                      </div>
                      <Progress value={agent.resourceUsage.cpu} className="h-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="control" className="h-full p-6">
            <ScrollArea className="h-full">
              {selectedAgent ? (
                userRole === 'NAIVE_USER' ? (
                  <NaiveUserControlPanel agent={selectedAgent} />
                ) : (
                  <TechnicalControlDashboard agent={selectedAgent} />
                )
              ) : (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center text-muted-foreground">
                    <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Select an agent to view controls</p>
                  </div>
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="interventions" className="h-full p-6">
            <ScrollArea className="h-full">
              <ApprovalWorkflow />
            </ScrollArea>
          </TabsContent>

          <TabsContent value="monitoring" className="h-full p-6">
            <ScrollArea className="h-full">
              {selectedAgent ? (
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedAgent.name} - Detailed Monitoring</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center text-muted-foreground">
                      <div className="text-center">
                        <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Real-time monitoring charts would appear here</p>
                        <p className="text-sm">Performance metrics, logs, and system health over time</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center text-muted-foreground">
                    <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Select an agent to view monitoring data</p>
                  </div>
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          {permissions.canEmergencyStop && (
            <TabsContent value="emergency" className="h-full p-6">
              <ScrollArea className="h-full">
                <EmergencyControlSystem />
              </ScrollArea>
            </TabsContent>
          )}
        </Tabs>
      </div>

      {/* AI Assistant Modal */}
      <Dialog open={assistantOpen} onOpenChange={setAssistantOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>AI Assistant</DialogTitle>
            <DialogDescription>
              How can I help you with your agent controls?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm">
                👋 Hi! I'm here to help you understand and control your AI agents. 
                What would you like to know about?
              </p>
            </div>
            <Input placeholder="Ask me anything about your agents..." />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssistantOpen(false)}>
              Close
            </Button>
            <Button>Send</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}