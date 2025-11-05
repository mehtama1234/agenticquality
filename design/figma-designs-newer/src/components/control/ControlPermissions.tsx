import { UserRole } from '../pages/HumanControlDashboard';

// Control permission types
export interface ControlPermission {
  action: 'pause' | 'stop' | 'modify' | 'approve' | 'reject' | 'escalate' | 'emergency_stop' | 'view_code' | 'edit_code' | 'deploy' | 'rollback';
  scope: 'agent' | 'workflow' | 'project' | 'system';
  conditions: PermissionCondition[];
}

export interface PermissionCondition {
  type: 'time_window' | 'approval_required' | 'escalation_path' | 'confirmation_required';
  value: any;
}

export interface EscalationRule {
  trigger: 'timeout' | 'error_threshold' | 'security_alert' | 'manual' | 'circuit_breaker';
  targetLevel: 'user' | 'reviewer' | 'admin' | 'emergency';
  autoEscalate: boolean;
  timeoutMinutes: number;
  conditions: string[];
}

export interface OverrideCapability {
  action: string;
  canOverride: boolean;
  requiresJustification: boolean;
  requiresApproval: boolean;
  escalationRequired: boolean;
}

// Permission matrix based on user roles
export const PERMISSION_MATRIX: Record<UserRole, ControlPermission[]> = {
  NAIVE_USER: [
    {
      action: 'pause',
      scope: 'agent',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'modify',
      scope: 'agent',
      conditions: [
        { type: 'approval_required', value: 'TECHNICAL_REVIEWER' },
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'escalate',
      scope: 'workflow',
      conditions: []
    }
  ],
  
  TECHNICAL_REVIEWER: [
    {
      action: 'pause',
      scope: 'agent',
      conditions: []
    },
    {
      action: 'stop',
      scope: 'agent',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'modify',
      scope: 'agent',
      conditions: []
    },
    {
      action: 'view_code',
      scope: 'agent',
      conditions: []
    },
    {
      action: 'edit_code',
      scope: 'agent',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'approve',
      scope: 'workflow',
      conditions: []
    },
    {
      action: 'reject',
      scope: 'workflow',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'emergency_stop',
      scope: 'agent',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'escalate',
      scope: 'system',
      conditions: []
    }
  ],
  
  ADMIN: [
    {
      action: 'pause',
      scope: 'system',
      conditions: []
    },
    {
      action: 'stop',
      scope: 'system',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'emergency_stop',
      scope: 'system',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'modify',
      scope: 'system',
      conditions: []
    },
    {
      action: 'view_code',
      scope: 'system',
      conditions: []
    },
    {
      action: 'edit_code',
      scope: 'system',
      conditions: []
    },
    {
      action: 'deploy',
      scope: 'system',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'rollback',
      scope: 'system',
      conditions: [
        { type: 'confirmation_required', value: true }
      ]
    },
    {
      action: 'approve',
      scope: 'system',
      conditions: []
    },
    {
      action: 'reject',
      scope: 'system',
      conditions: []
    }
  ]
};

// Escalation rules for different scenarios
export const ESCALATION_RULES: Record<string, EscalationRule> = {
  high_error_rate: {
    trigger: 'error_threshold',
    targetLevel: 'reviewer',
    autoEscalate: true,
    timeoutMinutes: 5,
    conditions: ['error_rate > 10%', 'duration > 5 minutes']
  },
  
  security_alert: {
    trigger: 'security_alert',
    targetLevel: 'admin',
    autoEscalate: true,
    timeoutMinutes: 1,
    conditions: ['security_score < 70', 'anomaly_detected']
  },
  
  circuit_breaker_open: {
    trigger: 'circuit_breaker',
    targetLevel: 'reviewer',
    autoEscalate: true,
    timeoutMinutes: 0,
    conditions: ['circuit_breaker_state == open', 'failure_count >= 5']
  },
  
  approval_timeout: {
    trigger: 'timeout',
    targetLevel: 'admin',
    autoEscalate: true,
    timeoutMinutes: 30,
    conditions: ['approval_pending > 30 minutes', 'priority == high']
  },
  
  manual_escalation: {
    trigger: 'manual',
    targetLevel: 'admin',
    autoEscalate: false,
    timeoutMinutes: 0,
    conditions: []
  }
};

// Override capabilities for emergency situations
export const OVERRIDE_CAPABILITIES: Record<UserRole, OverrideCapability[]> = {
  NAIVE_USER: [
    {
      action: 'emergency_pause',
      canOverride: false,
      requiresJustification: true,
      requiresApproval: true,
      escalationRequired: true
    }
  ],
  
  TECHNICAL_REVIEWER: [
    {
      action: 'emergency_stop',
      canOverride: true,
      requiresJustification: true,
      requiresApproval: false,
      escalationRequired: false
    },
    {
      action: 'skip_approval',
      canOverride: true,
      requiresJustification: true,
      requiresApproval: false,
      escalationRequired: true
    }
  ],
  
  ADMIN: [
    {
      action: 'system_override',
      canOverride: true,
      requiresJustification: true,
      requiresApproval: false,
      escalationRequired: false
    },
    {
      action: 'emergency_deploy',
      canOverride: true,
      requiresJustification: true,
      requiresApproval: false,
      escalationRequired: false
    }
  ]
};

// Permission checking utilities
export class PermissionChecker {
  static hasPermission(
    userRole: UserRole,
    action: string,
    scope: string,
    context?: any
  ): boolean {
    const userPermissions = PERMISSION_MATRIX[userRole] || [];
    return userPermissions.some(permission => 
      permission.action === action && 
      permission.scope === scope
    );
  }

  static getPermissionConditions(
    userRole: UserRole,
    action: string,
    scope: string
  ): PermissionCondition[] {
    const userPermissions = PERMISSION_MATRIX[userRole] || [];
    const permission = userPermissions.find(p => 
      p.action === action && p.scope === scope
    );
    return permission?.conditions || [];
  }

  static canOverride(
    userRole: UserRole,
    action: string
  ): OverrideCapability | null {
    const userOverrides = OVERRIDE_CAPABILITIES[userRole] || [];
    return userOverrides.find(override => override.action === action) || null;
  }

  static shouldEscalate(
    scenario: string,
    context: any
  ): EscalationRule | null {
    const rule = ESCALATION_RULES[scenario];
    if (!rule) return null;

    // Check if conditions are met
    const conditionsMet = rule.conditions.every(condition => {
      // Simple condition evaluation (in production, this would be more sophisticated)
      return this.evaluateCondition(condition, context);
    });

    return conditionsMet ? rule : null;
  }

  private static evaluateCondition(condition: string, context: any): boolean {
    // Simple condition parser for demonstration
    // In production, this would use a proper expression evaluator
    try {
      // Replace context variables
      let evaluableCondition = condition;
      Object.keys(context).forEach(key => {
        evaluableCondition = evaluableCondition.replace(
          new RegExp(key, 'g'), 
          context[key]
        );
      });
      
      // Basic evaluation (simplified)
      if (evaluableCondition.includes('>')) {
        const [left, right] = evaluableCondition.split('>').map(s => s.trim());
        return parseFloat(left) > parseFloat(right);
      }
      
      if (evaluableCondition.includes('<')) {
        const [left, right] = evaluableCondition.split('<').map(s => s.trim());
        return parseFloat(left) < parseFloat(right);
      }
      
      if (evaluableCondition.includes('==')) {
        const [left, right] = evaluableCondition.split('==').map(s => s.trim());
        return left === right;
      }
      
      return true;
    } catch {
      return false;
    }
  }

  static getRequiredApprovers(
    userRole: UserRole,
    action: string,
    scope: string
  ): UserRole[] {
    const conditions = this.getPermissionConditions(userRole, action, scope);
    const approvalConditions = conditions.filter(c => c.type === 'approval_required');
    return approvalConditions.map(c => c.value as UserRole);
  }

  static requiresConfirmation(
    userRole: UserRole,
    action: string,
    scope: string
  ): boolean {
    const conditions = this.getPermissionConditions(userRole, action, scope);
    return conditions.some(c => c.type === 'confirmation_required' && c.value === true);
  }
}

// Role-based UI component visibility
export const getRoleBasedVisibility = (userRole: UserRole) => {
  return {
    showEmergencyControls: userRole === 'ADMIN' || userRole === 'TECHNICAL_REVIEWER',
    showCodeEditor: userRole === 'ADMIN' || userRole === 'TECHNICAL_REVIEWER',
    showAdvancedMetrics: userRole === 'ADMIN' || userRole === 'TECHNICAL_REVIEWER',
    showSystemWideControls: userRole === 'ADMIN',
    showApprovalInterface: userRole === 'ADMIN' || userRole === 'TECHNICAL_REVIEWER',
    showEscalationOptions: true, // All users can escalate
    showSimplifiedControls: userRole === 'NAIVE_USER',
    showGuidedAssistance: userRole === 'NAIVE_USER',
    maxAgentsVisible: userRole === 'NAIVE_USER' ? 3 : undefined,
    showRiskIndicators: userRole !== 'NAIVE_USER'
  };
};

// Control action validation
export const validateControlAction = (
  userRole: UserRole,
  action: string,
  scope: string,
  agentId?: string,
  context?: any
) => {
  const hasPermission = PermissionChecker.hasPermission(userRole, action, scope, context);
  
  if (!hasPermission) {
    return {
      allowed: false,
      reason: 'Insufficient permissions',
      escalationAvailable: true,
      requiredRole: getMinimumRequiredRole(action, scope)
    };
  }

  const conditions = PermissionChecker.getPermissionConditions(userRole, action, scope);
  const requiresConfirmation = conditions.some(c => c.type === 'confirmation_required');
  const requiresApproval = conditions.some(c => c.type === 'approval_required');

  return {
    allowed: true,
    requiresConfirmation,
    requiresApproval,
    approvers: requiresApproval ? PermissionChecker.getRequiredApprovers(userRole, action, scope) : [],
    conditions
  };
};

// Helper to determine minimum required role for an action
const getMinimumRequiredRole = (action: string, scope: string): UserRole => {
  const roles: UserRole[] = ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'];
  
  for (const role of roles) {
    if (PermissionChecker.hasPermission(role, action, scope)) {
      return role;
    }
  }
  
  return 'ADMIN'; // Default to highest permission level
};

// Emergency override system
export class EmergencyOverride {
  static canActivate(
    userRole: UserRole,
    emergencyType: 'security' | 'performance' | 'system_failure' | 'data_loss'
  ): boolean {
    switch (emergencyType) {
      case 'security':
        return userRole === 'ADMIN' || userRole === 'TECHNICAL_REVIEWER';
      case 'system_failure':
        return userRole === 'ADMIN';
      case 'performance':
        return userRole === 'ADMIN' || userRole === 'TECHNICAL_REVIEWER';
      case 'data_loss':
        return userRole === 'ADMIN';
      default:
        return false;
    }
  }

  static getOverrideActions(emergencyType: string) {
    const overrideActions: Record<string, string[]> = {
      security: ['isolate_agent', 'revoke_permissions', 'emergency_stop', 'audit_log'],
      performance: ['throttle_requests', 'scale_resources', 'circuit_breaker'],
      system_failure: ['failover', 'rollback', 'emergency_maintenance'],
      data_loss: ['backup_restore', 'transaction_rollback', 'data_recovery']
    };

    return overrideActions[emergencyType] || [];
  }
}

// Audit trail for control actions
export interface ControlActionAudit {
  id: string;
  timestamp: Date;
  userRole: UserRole;
  userId: string;
  action: string;
  scope: string;
  agentId?: string;
  reason: string;
  approved: boolean;
  approvedBy?: string;
  overridden: boolean;
  escalated: boolean;
  emergencyContext?: string;
  result: 'success' | 'failure' | 'pending';
  metadata: Record<string, any>;
}

export class AuditLogger {
  static logControlAction(audit: Omit<ControlActionAudit, 'id' | 'timestamp'>): string {
    const auditId = `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const fullAudit: ControlActionAudit = {
      ...audit,
      id: auditId,
      timestamp: new Date()
    };

    // In production, this would persist to a database
    console.log('Control Action Audit:', fullAudit);
    
    return auditId;
  }

  static getAuditTrail(filters?: Partial<ControlActionAudit>): ControlActionAudit[] {
    // In production, this would query from a database
    return [];
  }
}