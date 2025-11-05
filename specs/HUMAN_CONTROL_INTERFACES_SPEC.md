# Human Control Interfaces Specification

## Overview

The Human Control Interfaces are critical safety and governance components that ensure human oversight and intervention capabilities throughout the AI Agent Factory workflow. These interfaces provide different levels of control for naive users, technical reviewers, and administrators, enabling appropriate human oversight at every stage of agent development and deployment.

## Core Control Paradigms

### 1. Hierarchical Control Structure

```typescript
interface ControlHierarchy {
  level: 'user' | 'reviewer' | 'admin' | 'emergency';
  permissions: ControlPermission[];
  escalationRules: EscalationRule[];
  overrideCapabilities: OverrideCapability[];
}

interface ControlPermission {
  action: 'pause' | 'stop' | 'modify' | 'approve' | 'reject' | 'escalate';
  scope: 'agent' | 'workflow' | 'project' | 'system';
  conditions: PermissionCondition[];
}

interface EscalationRule {
  trigger: 'timeout' | 'error-threshold' | 'security-alert' | 'manual';
  targetLevel: ControlLevel;
  autoEscalate: boolean;
  timeoutMinutes: number;
}
```

### 2. Progressive Control Interfaces

Different stakeholders see different levels of control complexity:

- **Naive Users**: Simple start/stop/modify controls with guided assistance
- **Technical Reviewers**: Detailed control panels with technical metrics
- **Administrators**: System-wide control with emergency capabilities

## Naive User Control Interface

### Simple Agent Control Panel

```typescript
interface NaiveUserControlProps {
  agentId: string;
  currentStatus: AgentStatus;
  onStatusChange: (status: AgentStatus) => void;
  recommendations: SystemRecommendation[];
}

export const NaiveUserControlPanel: React.FC<NaiveUserControlProps> = ({
  agentId,
  currentStatus,
  onStatusChange,
  recommendations
}) => {
  const [showConfirmation, setShowConfirmation] = useState<string | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const controlActions = [
    {
      id: 'pause',
      label: 'Pause Agent',
      description: 'Temporarily stop the agent from processing new requests',
      icon: PauseCircle,
      color: 'yellow',
      available: ['running', 'processing'].includes(currentStatus),
    },
    {
      id: 'resume',
      label: 'Resume Agent',
      description: 'Allow the agent to continue processing requests',
      icon: PlayCircle,
      color: 'green',
      available: currentStatus === 'paused',
    },
    {
      id: 'modify',
      label: 'Modify Behavior',
      description: 'Make changes to how your agent responds',
      icon: Edit3,
      color: 'blue',
      available: ['paused', 'idle'].includes(currentStatus),
    },
    {
      id: 'stop',
      label: 'Stop Agent',
      description: 'Permanently stop this agent (cannot be undone)',
      icon: StopCircle,
      color: 'red',
      available: !['stopped', 'failed'].includes(currentStatus),
      requiresConfirmation: true,
    },
  ];

  return (
    <div className="naive-control-panel">
      {/* Status Display */}
      <div className="status-section">
        <h3>Your Agent Status</h3>
        <div className="status-display">
          <StatusIndicator status={currentStatus} />
          <div className="status-info">
            <div className="status-label">
              {getStatusLabel(currentStatus)}
            </div>
            <div className="status-description">
              {getStatusDescription(currentStatus)}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-section">
        <h3>Quick Actions</h3>
        <div className="action-grid">
          {controlActions
            .filter(action => action.available)
            .map(action => (
            <button
              key={action.id}
              className={`action-button ${action.color}`}
              onClick={() => 
                action.requiresConfirmation 
                  ? setShowConfirmation(action.id)
                  : handleAction(action.id)
              }
            >
              <action.icon size={24} />
              <span className="action-label">{action.label}</span>
              <span className="action-description">{action.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* AI Assistant */}
      <div className="assistant-section">
        <button 
          className="assistant-trigger"
          onClick={() => setAssistantOpen(true)}
        >
          <HelpCircle size={16} />
          Need Help? Ask AI Assistant
        </button>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="recommendations-section">
          <h3>System Recommendations</h3>
          {recommendations.map(rec => (
            <RecommendationCard 
              key={rec.id} 
              recommendation={rec}
              onAccept={() => handleRecommendation(rec)}
            />
          ))}
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmation && (
        <ConfirmationDialog
          action={controlActions.find(a => a.id === showConfirmation)!}
          onConfirm={() => {
            handleAction(showConfirmation);
            setShowConfirmation(null);
          }}
          onCancel={() => setShowConfirmation(null)}
        />
      )}

      {/* AI Assistant Modal */}
      {assistantOpen && (
        <AIAssistantModal
          context={{ agentId, currentStatus }}
          onClose={() => setAssistantOpen(false)}
        />
      )}
    </div>
  );
};
```

### Guided Modification Interface

```typescript
export const GuidedModificationInterface: React.FC<{
  agentId: string;
  currentBehavior: AgentBehavior;
  onModificationComplete: (changes: BehaviorChange[]) => void;
}> = ({ agentId, currentBehavior, onModificationComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [modifications, setModifications] = useState<BehaviorChange[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<ModificationSuggestion[]>([]);

  const modificationSteps = [
    {
      title: "What would you like to change?",
      component: <ChangeSelectionStep />,
    },
    {
      title: "Describe the desired behavior",
      component: <BehaviorDescriptionStep />,
    },
    {
      title: "Review and test changes",
      component: <PreviewAndTestStep />,
    },
    {
      title: "Confirm modifications",
      component: <ConfirmationStep />,
    },
  ];

  return (
    <div className="guided-modification">
      <div className="modification-header">
        <h2>Modify Your Agent</h2>
        <ProgressIndicator 
          steps={modificationSteps.length} 
          currentStep={currentStep} 
        />
      </div>

      <div className="modification-content">
        <div className="step-content">
          {modificationSteps[currentStep].component}
        </div>

        <div className="ai-assistance">
          <h3>AI Suggestions</h3>
          {aiSuggestions.map(suggestion => (
            <SuggestionCard
              key={suggestion.id}
              suggestion={suggestion}
              onApply={() => applySuggestion(suggestion)}
            />
          ))}
        </div>
      </div>

      <div className="modification-actions">
        <button 
          disabled={currentStep === 0}
          onClick={() => setCurrentStep(currentStep - 1)}
        >
          Back
        </button>
        <button 
          onClick={() => 
            currentStep < modificationSteps.length - 1
              ? setCurrentStep(currentStep + 1)
              : onModificationComplete(modifications)
          }
        >
          {currentStep < modificationSteps.length - 1 ? 'Next' : 'Apply Changes'}
        </button>
      </div>
    </div>
  );
};
```

## Technical Reviewer Control Interface

### Advanced Control Dashboard

```typescript
interface TechnicalControlDashboardProps {
  agentId: string;
  metrics: AgentMetrics;
  logs: LogEntry[];
  onInterventionTrigger: (intervention: InterventionAction) => void;
}

export const TechnicalControlDashboard: React.FC<TechnicalControlDashboardProps> = ({
  agentId,
  metrics,
  logs,
  onInterventionTrigger
}) => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('1h');
  const [alertThresholds, setAlertThresholds] = useState<AlertThresholds>();
  const [interventionHistory, setInterventionHistory] = useState<Intervention[]>([]);

  return (
    <div className="technical-control-dashboard">
      {/* Real-time Metrics */}
      <div className="metrics-section">
        <div className="metrics-header">
          <h3>Real-time Performance</h3>
          <TimeRangeSelector 
            selected={selectedTimeRange}
            onChange={setSelectedTimeRange}
          />
        </div>
        
        <div className="metrics-grid">
          <MetricCard
            title="Response Time"
            value={metrics.averageResponseTime}
            unit="ms"
            trend={metrics.responseTimeTrend}
            threshold={alertThresholds?.responseTime}
          />
          <MetricCard
            title="Success Rate"
            value={metrics.successRate}
            unit="%"
            trend={metrics.successRateTrend}
            threshold={alertThresholds?.successRate}
          />
          <MetricCard
            title="Token Usage"
            value={metrics.tokenUsage}
            unit="tokens/min"
            trend={metrics.tokenUsageTrend}
            threshold={alertThresholds?.tokenUsage}
          />
          <MetricCard
            title="Error Rate"
            value={metrics.errorRate}
            unit="%"
            trend={metrics.errorRateTrend}
            threshold={alertThresholds?.errorRate}
            alertOnHigh={true}
          />
        </div>
      </div>

      {/* Control Actions */}
      <div className="control-actions-section">
        <h3>Control Actions</h3>
        <div className="action-groups">
          
          {/* Immediate Controls */}
          <div className="action-group">
            <h4>Immediate Actions</h4>
            <div className="action-buttons">
              <ControlButton
                icon={PauseCircle}
                label="Pause"
                onClick={() => onInterventionTrigger({ type: 'pause' })}
                variant="warning"
              />
              <ControlButton
                icon={StopCircle}
                label="Emergency Stop"
                onClick={() => onInterventionTrigger({ type: 'emergency_stop' })}
                variant="danger"
                requiresConfirmation
              />
              <ControlButton
                icon={RotateCcw}
                label="Restart"
                onClick={() => onInterventionTrigger({ type: 'restart' })}
                variant="secondary"
              />
            </div>
          </div>

          {/* Configuration Controls */}
          <div className="action-group">
            <h4>Configuration</h4>
            <div className="config-controls">
              <ThresholdControl
                label="Rate Limit"
                value={metrics.rateLimit}
                onChange={(value) => updateRateLimit(value)}
                unit="req/min"
              />
              <ThresholdControl
                label="Max Tokens"
                value={metrics.maxTokens}
                onChange={(value) => updateMaxTokens(value)}
                unit="tokens"
              />
              <ModelSelector
                currentModel={metrics.currentModel}
                onModelChange={(model) => changeModel(model)}
              />
            </div>
          </div>

          {/* Advanced Controls */}
          <div className="action-group">
            <h4>Advanced Controls</h4>
            <div className="advanced-controls">
              <button 
                className="control-button-secondary"
                onClick={() => openDebugConsole()}
              >
                <Terminal size={16} />
                Debug Console
              </button>
              <button 
                className="control-button-secondary"
                onClick={() => exportLogs()}
              >
                <Download size={16} />
                Export Logs
              </button>
              <button 
                className="control-button-secondary"
                onClick={() => openPrompEngineering()}
              >
                <Edit3 size={16} />
                Prompt Engineering
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Live Logs */}
      <div className="logs-section">
        <div className="logs-header">
          <h3>Live System Logs</h3>
          <div className="log-controls">
            <LogLevelFilter />
            <button onClick={() => clearLogs()}>Clear</button>
            <button onClick={() => pauseLogs()}>
              {logsPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>
        <LiveLogViewer logs={logs} />
      </div>

      {/* Intervention History */}
      <div className="history-section">
        <h3>Recent Interventions</h3>
        <InterventionTimeline interventions={interventionHistory} />
      </div>
    </div>
  );
};
```

### Code-Level Control Interface

```typescript
export const CodeLevelControl: React.FC<{
  agentId: string;
  sourceCode: string;
  onCodeUpdate: (newCode: string) => void;
}> = ({ agentId, sourceCode, onCodeUpdate }) => {
  const [activeTab, setActiveTab] = useState<'editor' | 'diff' | 'test'>('editor');
  const [pendingChanges, setPendingChanges] = useState<string>('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);

  return (
    <div className="code-level-control">
      <div className="code-control-header">
        <div className="tab-nav">
          <button 
            className={activeTab === 'editor' ? 'active' : ''}
            onClick={() => setActiveTab('editor')}
          >
            <Code size={16} />
            Editor
          </button>
          <button 
            className={activeTab === 'diff' ? 'active' : ''}
            onClick={() => setActiveTab('diff')}
          >
            <GitCompare size={16} />
            Changes
          </button>
          <button 
            className={activeTab === 'test' ? 'active' : ''}
            onClick={() => setActiveTab('test')}
          >
            <TestTube size={16} />
            Test
          </button>
        </div>
        
        <div className="code-actions">
          <button 
            onClick={() => runTests()}
            disabled={!pendingChanges}
          >
            <Play size={14} />
            Test Changes
          </button>
          <button 
            onClick={() => applyChanges()}
            disabled={!pendingChanges || testResults.some(t => !t.passed)}
          >
            <Check size={14} />
            Apply Changes
          </button>
        </div>
      </div>

      <div className="code-control-content">
        {activeTab === 'editor' && (
          <CodeEditor
            value={sourceCode}
            onChange={setPendingChanges}
            language="typescript"
            theme="dark"
            options={{
              minimap: { enabled: false },
              wordWrap: 'on',
              lineNumbers: 'on',
              folding: true,
            }}
          />
        )}

        {activeTab === 'diff' && (
          <DiffViewer
            oldValue={sourceCode}
            newValue={pendingChanges || sourceCode}
            splitView={true}
          />
        )}

        {activeTab === 'test' && (
          <TestRunner
            code={pendingChanges || sourceCode}
            results={testResults}
            onRunTests={runTests}
          />
        )}
      </div>

      <div className="code-control-sidebar">
        <div className="validation-panel">
          <h4>Validation</h4>
          <ValidationResults 
            code={pendingChanges || sourceCode}
            agentId={agentId}
          />
        </div>

        <div className="security-panel">
          <h4>Security Scan</h4>
          <SecurityAnalysis 
            code={pendingChanges || sourceCode}
          />
        </div>

        <div className="performance-panel">
          <h4>Performance Impact</h4>
          <PerformanceAnalysis 
            oldCode={sourceCode}
            newCode={pendingChanges || sourceCode}
          />
        </div>
      </div>
    </div>
  );
};
```

## Emergency Control System

### Global Emergency Dashboard

```typescript
interface EmergencyControlState {
  activeAlerts: EmergencyAlert[];
  systemHealth: SystemHealthStatus;
  emergencyContacts: EmergencyContact[];
  escalationProcedures: EscalationProcedure[];
}

export const EmergencyControlDashboard: React.FC = () => {
  const [emergencyState, setEmergencyState] = useState<EmergencyControlState>();
  const [emergencyMode, setEmergencyMode] = useState<'normal' | 'warning' | 'critical' | 'emergency'>('normal');
  
  const emergencyActions = [
    {
      id: 'system_pause',
      label: 'Pause All Agents',
      description: 'Immediately pause all running agents system-wide',
      severity: 'high',
      icon: PauseCircle,
      color: 'orange',
    },
    {
      id: 'emergency_stop',
      label: 'Emergency Stop',
      description: 'Stop all agents and prevent new deployments',
      severity: 'critical',
      icon: AlertTriangle,
      color: 'red',
      requiresDoubleConfirmation: true,
    },
    {
      id: 'isolation_mode',
      label: 'Isolation Mode',
      description: 'Isolate problematic agents from external systems',
      severity: 'high',
      icon: Shield,
      color: 'red',
    },
    {
      id: 'rollback_all',
      label: 'System Rollback',
      description: 'Rollback all agents to last known good state',
      severity: 'critical',
      icon: RotateCcw,
      color: 'purple',
      requiresDoubleConfirmation: true,
    },
  ];

  return (
    <div className={`emergency-dashboard mode-${emergencyMode}`}>
      <div className="emergency-header">
        <div className="system-status">
          <SystemHealthIndicator health={emergencyState?.systemHealth} />
          <h1>Emergency Control Center</h1>
        </div>
        
        <div className="emergency-mode-selector">
          <select 
            value={emergencyMode}
            onChange={(e) => setEmergencyMode(e.target.value as any)}
          >
            <option value="normal">Normal Operations</option>
            <option value="warning">Warning Level</option>
            <option value="critical">Critical Level</option>
            <option value="emergency">Emergency Mode</option>
          </select>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="alerts-section">
        <h2>Active Alerts</h2>
        <div className="alerts-grid">
          {emergencyState?.activeAlerts.map(alert => (
            <EmergencyAlertCard 
              key={alert.id} 
              alert={alert}
              onAcknowledge={() => acknowledgeAlert(alert.id)}
              onEscalate={() => escalateAlert(alert.id)}
            />
          ))}
        </div>
      </div>

      {/* Emergency Actions */}
      <div className="emergency-actions">
        <h2>Emergency Actions</h2>
        <div className="actions-grid">
          {emergencyActions.map(action => (
            <EmergencyActionButton
              key={action.id}
              action={action}
              onExecute={() => executeEmergencyAction(action)}
              disabled={emergencyMode === 'normal' && action.severity === 'critical'}
            />
          ))}
        </div>
      </div>

      {/* System Overview */}
      <div className="system-overview">
        <SystemOverviewPanel 
          health={emergencyState?.systemHealth}
          activeAgents={getActiveAgents()}
          systemMetrics={getSystemMetrics()}
        />
      </div>

      {/* Communication Center */}
      <div className="communication-center">
        <h2>Emergency Communication</h2>
        <EmergencyCommunicationPanel 
          contacts={emergencyState?.emergencyContacts}
          procedures={emergencyState?.escalationProcedures}
        />
      </div>
    </div>
  );
};
```

### Circuit Breaker Pattern Implementation

```typescript
class AgentCircuitBreaker {
  private failureCount = 0;
  private lastFailureTime: Date | null = null;
  private state: 'closed' | 'open' | 'half-open' = 'closed';
  private readonly failureThreshold = 5;
  private readonly recoveryTimeoutMs = 60000; // 1 minute
  private readonly successThreshold = 3; // for half-open state

  async execute<T>(operation: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (this.shouldAttemptRecovery()) {
        this.state = 'half-open';
      } else {
        throw new Error('Circuit breaker is OPEN');
      }
    }

    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess(): void {
    this.failureCount = 0;
    this.lastFailureTime = null;
    this.state = 'closed';
  }

  private onFailure(): void {
    this.failureCount++;
    this.lastFailureTime = new Date();

    if (this.failureCount >= this.failureThreshold) {
      this.state = 'open';
      this.triggerEmergencyAlert();
    }
  }

  private shouldAttemptRecovery(): boolean {
    return (
      this.lastFailureTime !== null &&
      Date.now() - this.lastFailureTime.getTime() > this.recoveryTimeoutMs
    );
  }

  private triggerEmergencyAlert(): void {
    // Trigger emergency notification
    emitEmergencyAlert({
      type: 'circuit_breaker_open',
      severity: 'high',
      message: 'Agent circuit breaker triggered due to repeated failures',
      timestamp: new Date(),
    });
  }
}
```

## Human-in-the-Loop Workflows

### Approval Workflow Interface

```typescript
interface ApprovalWorkflowProps {
  requestId: string;
  approvalType: 'deployment' | 'modification' | 'high_risk_action';
  requestDetails: ApprovalRequest;
  requiredApprovers: UserRole[];
  onApprovalDecision: (decision: ApprovalDecision) => void;
}

export const ApprovalWorkflow: React.FC<ApprovalWorkflowProps> = ({
  requestId,
  approvalType,
  requestDetails,
  requiredApprovers,
  onApprovalDecision
}) => {
  const [currentApprovals, setCurrentApprovals] = useState<Approval[]>([]);
  const [myDecision, setMyDecision] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [comments, setComments] = useState('');
  const { user } = useAuth();

  const canApprove = requiredApprovers.includes(user.role);
  const allApproved = requiredApprovers.every(role => 
    currentApprovals.some(approval => 
      approval.approverRole === role && approval.decision === 'approved'
    )
  );

  return (
    <div className="approval-workflow">
      <div className="approval-header">
        <h2>Approval Required: {approvalType}</h2>
        <div className="urgency-indicator">
          <UrgencyBadge level={requestDetails.urgencyLevel} />
        </div>
      </div>

      <div className="request-details">
        <h3>Request Details</h3>
        <RequestDetailsViewer request={requestDetails} />
      </div>

      <div className="risk-assessment">
        <h3>Risk Assessment</h3>
        <RiskIndicator 
          riskLevel={requestDetails.riskLevel}
          riskFactors={requestDetails.riskFactors}
        />
      </div>

      <div className="approval-status">
        <h3>Approval Progress</h3>
        <div className="approval-grid">
          {requiredApprovers.map(role => (
            <ApprovalStatusCard
              key={role}
              role={role}
              approval={currentApprovals.find(a => a.approverRole === role)}
              isCurrentUser={user.role === role}
            />
          ))}
        </div>
      </div>

      {canApprove && myDecision === 'pending' && (
        <div className="approval-actions">
          <h3>Your Decision</h3>
          <div className="decision-form">
            <textarea
              placeholder="Comments (optional)"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={3}
            />
            <div className="decision-buttons">
              <button
                className="approve-button"
                onClick={() => submitDecision('approved')}
              >
                <Check size={16} />
                Approve
              </button>
              <button
                className="reject-button"
                onClick={() => submitDecision('rejected')}
              >
                <X size={16} />
                Reject
              </button>
              <button
                className="escalate-button"
                onClick={() => escalateDecision()}
              >
                <ArrowUp size={16} />
                Escalate
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="approval-timeline">
        <h3>Timeline</h3>
        <ApprovalTimeline 
          approvals={currentApprovals}
          requestCreated={requestDetails.createdAt}
        />
      </div>
    </div>
  );
};
```

## Performance Monitoring Integration

### Real-time Control Metrics

```typescript
export const ControlMetricsDisplay: React.FC<{
  agentId: string;
  controlActions: ControlAction[];
}> = ({ agentId, controlActions }) => {
  const [metrics, setMetrics] = useState<ControlMetrics>();
  const [alertsConfig, setAlertsConfig] = useState<AlertConfiguration>();

  const metricsDashboard = [
    {
      category: 'Performance',
      metrics: [
        { name: 'Response Time', value: metrics?.responseTime, unit: 'ms' },
        { name: 'Throughput', value: metrics?.throughput, unit: 'req/sec' },
        { name: 'Success Rate', value: metrics?.successRate, unit: '%' },
      ],
    },
    {
      category: 'Resource Usage',
      metrics: [
        { name: 'CPU Usage', value: metrics?.cpuUsage, unit: '%' },
        { name: 'Memory Usage', value: metrics?.memoryUsage, unit: 'MB' },
        { name: 'Token Usage', value: metrics?.tokenUsage, unit: 'tokens/min' },
      ],
    },
    {
      category: 'Quality',
      metrics: [
        { name: 'Error Rate', value: metrics?.errorRate, unit: '%' },
        { name: 'User Satisfaction', value: metrics?.satisfaction, unit: '/5' },
        { name: 'Security Score', value: metrics?.securityScore, unit: '/100' },
      ],
    },
  ];

  return (
    <div className="control-metrics">
      <div className="metrics-header">
        <h3>Control Metrics</h3>
        <div className="metric-actions">
          <button onClick={() => openAlertsConfig()}>
            <Bell size={14} />
            Configure Alerts
          </button>
          <button onClick={() => exportMetrics()}>
            <Download size={14} />
            Export Data
          </button>
        </div>
      </div>

      <div className="metrics-dashboard">
        {metricsDashboard.map(category => (
          <div key={category.category} className="metric-category">
            <h4>{category.category}</h4>
            <div className="metrics-grid">
              {category.metrics.map(metric => (
                <MetricTile
                  key={metric.name}
                  name={metric.name}
                  value={metric.value}
                  unit={metric.unit}
                  threshold={alertsConfig?.[metric.name]}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="recent-actions">
        <h4>Recent Control Actions</h4>
        <ControlActionHistory actions={controlActions} />
      </div>
    </div>
  );
};
```

This comprehensive specification provides robust human control interfaces that ensure appropriate oversight, safety, and governance across all user types and system states in the AI Agent Factory platform.