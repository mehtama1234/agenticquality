import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AgentStatusCard } from './AgentStatusCard';
import { toast } from 'sonner@2.0.3';
import { 
  Brain, 
  Activity, 
  CheckCircle, 
  AlertTriangle,
  XCircle,
  Settings,
  Zap,
  Monitor,
  RefreshCw,
  Filter,
  Search
} from 'lucide-react';

interface AgentStatusDetails {
  id: string;
  name: string;
  status: 'active' | 'warning' | 'error' | 'maintenance';
  statusMessage: string;
  lastSuccessfulAction: {
    timestamp: string;
    action: string;
    duration: number;
  };
  errorDetails?: {
    code: string;
    message: string;
    stackTrace?: string;
    affectedSystems: string[];
    severity: 'low' | 'medium' | 'high' | 'critical';
  };
  systemHealth: {
    cpuUsage: number;
    memoryUsage: number;
    connectionStatus: 'connected' | 'disconnected' | 'unstable';
    responseTime: number;
  };
  recentLogs: {
    timestamp: string;
    level: 'info' | 'warning' | 'error';
    message: string;
  }[];
}

export function EnhancedAgentMonitoring() {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  // Sample data with comprehensive status information
  const [agents] = useState<AgentStatusDetails[]>([
    {
      id: 'agent-1',
      name: 'Meta-Orchestrator Prime',
      status: 'active',
      statusMessage: 'Processing workflow optimization tasks with high efficiency',
      lastSuccessfulAction: {
        timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
        action: 'Completed RLHF feedback integration',
        duration: 847
      },
      systemHealth: {
        cpuUsage: 67,
        memoryUsage: 73,
        connectionStatus: 'connected',
        responseTime: 145
      },
      recentLogs: [
        {
          timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
          level: 'info',
          message: 'Successfully processed 247 annotation tasks'
        },
        {
          timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
          level: 'info',
          message: 'Workflow optimization completed with 98.2% accuracy'
        },
        {
          timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          level: 'info',
          message: 'Connected to knowledge graph successfully'
        }
      ]
    },
    {
      id: 'agent-2',
      name: 'Annotation Specialist Alpha',
      status: 'warning',
      statusMessage: 'Performance degradation detected in PDF extraction pipeline',
      lastSuccessfulAction: {
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        action: 'Processed batch annotation job #4721',
        duration: 2341
      },
      systemHealth: {
        cpuUsage: 89,
        memoryUsage: 91,
        connectionStatus: 'unstable',
        responseTime: 2847
      },
      recentLogs: [
        {
          timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          level: 'warning',
          message: 'High memory usage detected, approaching 95% threshold'
        },
        {
          timestamp: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
          level: 'warning',
          message: 'PDF extraction timeout for large documents (>50MB)'
        },
        {
          timestamp: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
          level: 'info',
          message: 'Annotation quality check passed for 1,247 samples'
        }
      ]
    },
    {
      id: 'agent-3',
      name: 'Quality Assurance Beta',
      status: 'error',
      statusMessage: 'Critical failure in quality assessment module',
      lastSuccessfulAction: {
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        action: 'Quality metrics calculation for batch #3891',
        duration: 156
      },
      errorDetails: {
        code: 'QA_MODULE_FAILURE_001',
        message: 'Unable to connect to quality metrics database. Connection timeout after 30 seconds.',
        affectedSystems: ['Quality Metrics DB', 'RLHF Pipeline', 'Feedback Aggregator'],
        severity: 'critical',
        stackTrace: `Error: Connection timeout
  at QualityAssessment.connect (/app/modules/quality.js:147)
  at QualityPipeline.initialize (/app/pipeline/quality.js:89)
  at MetaOrchestrator.startQualityCheck (/app/orchestrator.js:234)
  at process.processTicksAndRejections (node:internal/process:95:5)`
      },
      systemHealth: {
        cpuUsage: 23,
        memoryUsage: 45,
        connectionStatus: 'disconnected',
        responseTime: 0
      },
      recentLogs: [
        {
          timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
          level: 'error',
          message: 'Database connection failed: timeout after 30s'
        },
        {
          timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          level: 'error',
          message: 'Quality assessment pipeline stopped responding'
        },
        {
          timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
          level: 'warning',
          message: 'Retry attempt 3/5 failed for database connection'
        }
      ]
    },
    {
      id: 'agent-4',
      name: 'Process Optimizer Gamma',
      status: 'maintenance',
      statusMessage: 'Scheduled system update and model retraining in progress',
      lastSuccessfulAction: {
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        action: 'Model checkpoint saved successfully',
        duration: 4125
      },
      systemHealth: {
        cpuUsage: 45,
        memoryUsage: 52,
        connectionStatus: 'connected',
        responseTime: 234
      },
      recentLogs: [
        {
          timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
          level: 'info',
          message: 'Model retraining: epoch 8/12 completed (67% progress)'
        },
        {
          timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          level: 'info',
          message: 'System update: installing optimization patches'
        },
        {
          timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          level: 'info',
          message: 'Maintenance mode activated, estimated completion: 25 minutes'
        }
      ]
    }
  ]);

  const handleViewLogs = (agentId: string) => {
    const agent = agents.find(a => a.id === agentId);
    toast.info(`Opening detailed logs for ${agent?.name}`, {
      description: 'Redirecting to log analytics dashboard...'
    });
  };

  const handleRestart = async (agentId: string) => {
    const agent = agents.find(a => a.id === agentId);
    toast.info(`Initiating restart for ${agent?.name}`, {
      description: 'This may take 30-60 seconds to complete.'
    });
    
    // Simulate restart process
    setTimeout(() => {
      toast.success(`${agent?.name} restarted successfully`, {
        description: 'All systems are now operational.'
      });
    }, 2000);
  };

  const handleViewMetrics = (agentId: string) => {
    const agent = agents.find(a => a.id === agentId);
    toast.info(`Loading performance metrics for ${agent?.name}`, {
      description: 'Opening detailed monitoring dashboard...'
    });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
      toast.success('Agent status updated', {
        description: 'All agent data has been refreshed successfully.'
      });
    }, 1500);
  };

  const getStatusCounts = () => {
    return {
      total: agents.length,
      active: agents.filter(a => a.status === 'active').length,
      warning: agents.filter(a => a.status === 'warning').length,
      error: agents.filter(a => a.status === 'error').length,
      maintenance: agents.filter(a => a.status === 'maintenance').length
    };
  };

  const filteredAgents = selectedStatus === 'all' 
    ? agents 
    : agents.filter(agent => agent.status === selectedStatus);

  const statusCounts = getStatusCounts();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading-section" style={{ color: 'var(--primary)' }}>
            Enhanced Agent Monitoring
          </h2>
          <p className="text-muted-foreground">
            Comprehensive status monitoring with detailed debugging information
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="glass-morphism-card p-4 text-center">
          <div className="metric-primary text-primary">{statusCounts.total}</div>
          <div className="text-sm text-muted-foreground">Total Agents</div>
        </Card>
        
        <Card className="glass-accent-active p-4 text-center cursor-pointer hover-lift" 
              onClick={() => setSelectedStatus('active')}>
          <div className="metric-success">{statusCounts.active}</div>
          <div className="text-sm text-muted-foreground">Active</div>
        </Card>
        
        <Card className="glass-accent-warning p-4 text-center cursor-pointer hover-lift"
              onClick={() => setSelectedStatus('warning')}>
          <div className="metric-warning">{statusCounts.warning}</div>
          <div className="text-sm text-muted-foreground">Warning</div>
        </Card>
        
        <Card className="glass-accent-error p-4 text-center cursor-pointer hover-lift"
              onClick={() => setSelectedStatus('error')}>
          <div className="text-xl font-bold text-confidence-low">{statusCounts.error}</div>
          <div className="text-sm text-muted-foreground">Error</div>
        </Card>
        
        <Card className="glass-accent-maintenance p-4 text-center cursor-pointer hover-lift"
              onClick={() => setSelectedStatus('maintenance')}>
          <div className="text-xl font-bold text-muted-foreground">{statusCounts.maintenance}</div>
          <div className="text-sm text-muted-foreground">Maintenance</div>
        </Card>
      </div>

      {/* Filter Tabs */}
      <Tabs value={selectedStatus} onValueChange={setSelectedStatus}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            All ({statusCounts.total})
          </TabsTrigger>
          <TabsTrigger value="active" className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Active ({statusCounts.active})
          </TabsTrigger>
          <TabsTrigger value="warning" className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Warning ({statusCounts.warning})
          </TabsTrigger>
          <TabsTrigger value="error" className="flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Error ({statusCounts.error})
          </TabsTrigger>
          <TabsTrigger value="maintenance" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Maintenance ({statusCounts.maintenance})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedStatus} className="space-y-6 mt-6">
          {/* Agent Status Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 stagger-children">
            {filteredAgents.map((agent, index) => (
              <div key={agent.id} style={{ '--index': index } as any}>
                <AgentStatusCard
                  agent={agent}
                  onViewLogs={handleViewLogs}
                  onRestart={handleRestart}
                  onViewMetrics={handleViewMetrics}
                />
              </div>
            ))}
          </div>

          {filteredAgents.length === 0 && (
            <Card className="glass-morphism-card p-8 text-center">
              <div className="text-muted-foreground">
                No agents found with status: {selectedStatus}
              </div>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Compact View Example */}
      <Card className="glass-morphism-enhanced">
        <CardHeader>
          <CardTitle className="text-heading-subsection">Compact Status View</CardTitle>
          <p className="text-sm text-muted-foreground">
            Condensed view for dashboard integration
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {agents.map((agent) => (
              <AgentStatusCard
                key={`compact-${agent.id}`}
                agent={agent}
                onViewLogs={handleViewLogs}
                onRestart={handleRestart}
                onViewMetrics={handleViewMetrics}
                compact={true}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}