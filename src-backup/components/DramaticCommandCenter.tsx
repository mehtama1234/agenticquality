import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Brain,
  User,
  Zap,
  AlertTriangle,
  Activity,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Cpu,
  Shield,
  Eye,
  FileText,
  Stethoscope,
  Car,
  Banknote,
  FlaskConical,
  Scale,
  Loader2,
  Sparkles,
  Code,
  PlayCircle,
  PauseCircle,
  RefreshCw,
  Gauge,
  Target,
  Users,
  Robot,
  UserCheck,
  Workflow,
  Database,
  Server,
  Wifi,
  WifiOff
} from 'lucide-react';

interface LiveWorkflow {
  id: string;
  name: string;
  industry: string;
  status: 'running' | 'blocked' | 'completed' | 'critical';
  progress: number;
  aiAgentsActive: number;
  humansInvolved: number;
  throughput: string;
  queueSize: number;
  processingSpeed: string;
  lastUpdate: string;
  currentStage: string;
  blockedReason?: string;
  criticalAlert?: string;
  icon: React.ElementType;
  stages: {
    name: string;
    status: 'active' | 'completed' | 'blocked' | 'waiting';
    aiAgent?: string;
    human?: string;
    processingTime: string;
    confidence?: number;
  }[];
}

interface SystemMetric {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
  icon: React.ElementType;
  critical?: boolean;
}

const DramaticCommandCenter: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setAnimationKey(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const liveWorkflows: LiveWorkflow[] = [
    {
      id: 'mercy-radiology',
      name: 'Emergency Radiology AI Pipeline',
      industry: 'Mercy Hospital Network - 47 EDs',
      status: 'running',
      progress: 87,
      aiAgentsActive: 8,
      humansInvolved: 12,
      throughput: '3,247 scans/day',
      queueSize: 89,
      processingSpeed: '0.4 sec/scan',
      lastUpdate: '2 seconds ago',
      currentStage: 'Trauma Detection',
      icon: Stethoscope,
      stages: [
        { name: 'Scan Intake', status: 'completed', aiAgent: 'DICOM Parser v2.1', processingTime: '0.1s', confidence: 99 },
        { name: 'Enhancement', status: 'completed', aiAgent: 'ClearVision AI', processingTime: '0.2s', confidence: 97 },
        { name: 'Trauma Detection', status: 'active', aiAgent: 'EmergencyNet v3.2', processingTime: '0.4s', confidence: 97 },
        { name: 'Radiologist Review', status: 'active', human: 'Dr. Sarah Chen', processingTime: '3.2 min' },
        { name: 'Report Generation', status: 'blocked', aiAgent: 'ReportMaster Pro', processingTime: '1.1s' }
      ]
    },
    {
      id: 'tesla-vision',
      name: 'Tesla Fleet Vision QA',
      industry: 'Tesla Manufacturing - FSD',
      status: 'critical',
      progress: 94,
      aiAgentsActive: 15,
      humansInvolved: 23,
      throughput: '127M frames/day',
      queueSize: 2847,
      processingSpeed: '12ms/frame',
      lastUpdate: '1 second ago',
      currentStage: 'Weather Edge Cases',
      criticalAlert: 'Snow recognition accuracy dropped to 84%',
      icon: Car,
      stages: [
        { name: 'Fleet Collection', status: 'completed', aiAgent: 'DataHarvester v4.0', processingTime: '5ms', confidence: 99 },
        { name: 'Edge Detection', status: 'active', aiAgent: 'EdgeFinder Neural', processingTime: '12ms', confidence: 84 },
        { name: 'Multi-Object Label', status: 'active', aiAgent: 'ObjectNet v5.1', processingTime: '8ms', confidence: 91 },
        { name: 'Safety Validation', status: 'active', human: 'Safety Team Lead', processingTime: '2.1 min' },
        { name: 'Model Deploy', status: 'waiting', aiAgent: 'FleetPush System', processingTime: '45s' }
      ]
    },
    {
      id: 'jpmorgan-fraud',
      name: 'Real-Time Fraud Detection',
      industry: 'JPMorgan Chase - Transactions',
      status: 'running',
      progress: 98,
      aiAgentsActive: 12,
      humansInvolved: 18,
      throughput: '45.2M txns/day',
      queueSize: 1247,
      processingSpeed: '67ms avg',
      lastUpdate: '1 second ago',
      currentStage: 'Risk Scoring',
      icon: Banknote,
      stages: [
        { name: 'Transaction Stream', status: 'completed', aiAgent: 'StreamProcessor v3.0', processingTime: '12ms', confidence: 100 },
        { name: 'Risk Scoring', status: 'active', aiAgent: 'FraudNet v4.2', processingTime: '67ms', confidence: 97 },
        { name: 'Investigation', status: 'active', aiAgent: 'InvestigateAI Pro', processingTime: '340ms', confidence: 94 },
        { name: 'Analyst Review', status: 'active', human: 'Fraud Analyst Team', processingTime: '4.2 min' }
      ]
    },
    {
      id: 'biglaw-ediscovery',
      name: 'Legal Document Review',
      industry: 'Cravath, Swaine & Moore',
      status: 'blocked',
      progress: 45,
      aiAgentsActive: 3,
      humansInvolved: 8,
      throughput: '89K docs/day',
      queueSize: 12847,
      processingSpeed: '1.8 sec/page',
      lastUpdate: '47 minutes ago',
      currentStage: 'Privilege Detection',
      blockedReason: 'AI model requires partner approval for retraining',
      icon: Scale,
      stages: [
        { name: 'Doc Processing', status: 'completed', aiAgent: 'OCR Master v2.0', processingTime: '1.1s', confidence: 95 },
        { name: 'Privilege Detection', status: 'blocked', aiAgent: 'LegalGuard AI', processingTime: '2.3s', confidence: 87 },
        { name: 'Relevance Ranking', status: 'waiting', aiAgent: 'RelevanceNet Pro', processingTime: '1.4s' }
      ]
    }
  ];

  const systemMetrics: SystemMetric[] = [
    { label: 'AI Agents Online', value: '127', trend: 'up', color: 'text-green-600', icon: Robot },
    { label: 'Human Experts Active', value: '89', trend: 'stable', color: 'text-blue-600', icon: UserCheck },
    { label: 'Total Throughput', value: '2.4B/day', trend: 'up', color: 'text-purple-600', icon: TrendingUp },
    { label: 'Quality Score', value: '96.8%', trend: 'up', color: 'text-green-600', icon: Target },
    { label: 'System Health', value: '99.2%', trend: 'stable', color: 'text-green-600', icon: Activity },
    { label: 'Critical Alerts', value: '3', trend: 'down', color: 'text-red-600', icon: AlertTriangle, critical: true }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'border-green-500 bg-green-50';
      case 'critical': return 'border-red-500 bg-red-50 animate-pulse';
      case 'blocked': return 'border-orange-500 bg-orange-50';
      case 'completed': return 'border-gray-500 bg-gray-50';
      default: return 'border-gray-300 bg-white';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running': return { color: 'bg-green-500 text-white', icon: PlayCircle, label: 'LIVE' };
      case 'critical': return { color: 'bg-red-500 text-white animate-pulse', icon: AlertTriangle, label: 'CRITICAL' };
      case 'blocked': return { color: 'bg-orange-500 text-white', icon: PauseCircle, label: 'BLOCKED' };
      case 'completed': return { color: 'bg-gray-500 text-white', icon: CheckCircle, label: 'COMPLETE' };
      default: return { color: 'bg-gray-400 text-white', icon: Clock, label: 'UNKNOWN' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-6">
      {/* Dramatic Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Brain className="h-12 w-12 text-blue-400 animate-pulse" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                AI Command Center
              </h1>
              <p className="text-xl text-gray-300">Real-Time Intelligence Across All Operations</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-mono text-blue-400">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-sm text-gray-400">
              {currentTime.toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* System-Wide Metrics */}
        <div className="grid grid-cols-6 gap-4 mb-8">
          {systemMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index} className={`bg-gray-800 border-gray-700 ${metric.critical ? 'animate-pulse border-red-500' : ''}`}>
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                  <div className="text-xs text-gray-400">{metric.label}</div>
                  <div className="flex items-center justify-center mt-1">
                    {metric.trend === 'up' && <TrendingUp className="h-3 w-3 text-green-400" />}
                    {metric.trend === 'down' && <TrendingDown className="h-3 w-3 text-red-400" />}
                    {metric.trend === 'stable' && <div className="w-3 h-0.5 bg-gray-400"></div>}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Live Workflows Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {liveWorkflows.map((workflow) => {
          const Icon = workflow.icon;
          const statusBadge = getStatusBadge(workflow.status);
          const StatusIcon = statusBadge.icon;
          
          return (
            <Card key={workflow.id} className={`bg-gray-800 border-2 ${getStatusColor(workflow.status)} transition-all duration-300 hover:shadow-2xl`}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        workflow.icon === Stethoscope ? 'bg-red-900' :
                        workflow.icon === Car ? 'bg-blue-900' :
                        workflow.icon === Banknote ? 'bg-green-900' :
                        'bg-orange-900'
                      }`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      {workflow.status === 'running' && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg text-white mb-1">{workflow.name}</CardTitle>
                      <p className="text-sm text-gray-400">{workflow.industry}</p>
                    </div>
                  </div>
                  
                  <Badge className={`${statusBadge.color} border-none px-3 py-1`}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusBadge.label}
                  </Badge>
                </div>

                {/* Critical Alert */}
                {workflow.criticalAlert && (
                  <div className="mt-3 p-3 bg-red-900/50 border border-red-500 rounded-lg animate-pulse">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                      <span className="text-sm text-red-300">{workflow.criticalAlert}</span>
                    </div>
                  </div>
                )}

                {/* Blocked Reason */}
                {workflow.blockedReason && (
                  <div className="mt-3 p-3 bg-orange-900/50 border border-orange-500 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <PauseCircle className="h-4 w-4 text-orange-400" />
                      <span className="text-sm text-orange-300">{workflow.blockedReason}</span>
                    </div>
                  </div>
                )}
              </CardHeader>
              
              <CardContent>
                {/* Key Metrics */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  <div className="text-center p-3 bg-gray-700 rounded-lg">
                    <div className="text-lg font-bold text-blue-400">{workflow.aiAgentsActive}</div>
                    <div className="text-xs text-gray-400">AI Agents</div>
                  </div>
                  <div className="text-center p-3 bg-gray-700 rounded-lg">
                    <div className="text-lg font-bold text-green-400">{workflow.humansInvolved}</div>
                    <div className="text-xs text-gray-400">Humans</div>
                  </div>
                  <div className="text-center p-3 bg-gray-700 rounded-lg">
                    <div className="text-lg font-bold text-purple-400">{workflow.queueSize}</div>
                    <div className="text-xs text-gray-400">In Queue</div>
                  </div>
                  <div className="text-center p-3 bg-gray-700 rounded-lg">
                    <div className="text-lg font-bold text-orange-400">{workflow.processingSpeed}</div>
                    <div className="text-xs text-gray-400">Speed</div>
                  </div>
                </div>

                {/* Live Workflow Stages */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-gray-300 mb-3">Live Workflow Stages</h4>
                  {workflow.stages.map((stage, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          stage.status === 'active' ? 'bg-green-500 animate-pulse' :
                          stage.status === 'completed' ? 'bg-gray-500' :
                          stage.status === 'blocked' ? 'bg-red-500 animate-pulse' :
                          'bg-gray-600'
                        }`}></div>
                        <div>
                          <div className={`text-sm font-medium ${
                            stage.status === 'active' ? 'text-green-400' :
                            stage.status === 'blocked' ? 'text-red-400' :
                            'text-gray-300'
                          }`}>
                            {stage.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {stage.aiAgent && (
                              <span className="flex items-center space-x-1">
                                <Robot className="h-3 w-3" />
                                <span>{stage.aiAgent}</span>
                              </span>
                            )}
                            {stage.human && (
                              <span className="flex items-center space-x-1">
                                <User className="h-3 w-3" />
                                <span>{stage.human}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-xs text-gray-400">{stage.processingTime}</div>
                        {stage.confidence && (
                          <div className={`text-xs ${
                            stage.confidence >= 95 ? 'text-green-400' :
                            stage.confidence >= 90 ? 'text-yellow-400' :
                            'text-red-400'
                          }`}>
                            {stage.confidence}% confident
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Overall Progress</span>
                    <span>{workflow.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        workflow.status === 'critical' ? 'bg-red-500' :
                        workflow.status === 'blocked' ? 'bg-orange-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${workflow.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Last Update */}
                <div className="mt-3 text-xs text-gray-500">
                  Last updated: {workflow.lastUpdate}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Live Activity Feed */}
      <Card className="mt-8 bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Activity className="h-5 w-5 text-green-400" />
            <span>Live Activity Feed</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-2"></div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {[
              { time: '14:32:18', message: 'Tesla EdgeFinder Neural - Processing weather edge case batch #2847', type: 'warning' },
              { time: '14:32:15', message: 'Mercy Emergency Pipeline - Trauma detection completed on scan #3247', type: 'success' },
              { time: '14:32:12', message: 'JPMorgan FraudNet - Flagged suspicious transaction pattern in sector 7', type: 'info' },
              { time: '14:32:09', message: 'Legal LegalGuard AI - Model retraining request submitted for partner approval', type: 'warning' },
              { time: '14:32:06', message: 'Mercy ClearVision AI - Enhanced 47 emergency scans in last minute', type: 'success' }
            ].map((activity, index) => (
              <div key={index} className={`flex items-center space-x-3 p-2 rounded text-sm ${
                activity.type === 'success' ? 'bg-green-900/30 text-green-300' :
                activity.type === 'warning' ? 'bg-orange-900/30 text-orange-300' :
                'bg-blue-900/30 text-blue-300'
              }`}>
                <span className="font-mono text-xs text-gray-500">{activity.time}</span>
                <span>{activity.message}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DramaticCommandCenter;