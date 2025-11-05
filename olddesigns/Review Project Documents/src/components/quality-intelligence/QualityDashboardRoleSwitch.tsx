import { useState } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Users, 
  User, 
  Settings,
  Briefcase,
  CheckCircle,
  Clock
} from 'lucide-react';
import { QualityDashboardManager } from './QualityDashboardManager';
import { QualityDashboardWorker } from './QualityDashboardWorker';
import { QualityDashboardEngineer } from './QualityDashboardEngineer';

type UserRole = 'manager' | 'worker' | 'engineer';

interface RoleConfig {
  id: UserRole;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  badgeText: string;
}

const roleConfigs: RoleConfig[] = [
  {
    id: 'manager',
    name: 'Manager',
    description: 'Team performance, alerts, high-level metrics',
    icon: Briefcase,
    color: 'var(--primary)',
    bgColor: 'var(--primary-subtle)',
    badgeText: 'Marcus View'
  },
  {
    id: 'worker',
    name: 'Worker',
    description: 'Personal tasks, daily goals, my accuracy stats',
    icon: User,
    color: 'var(--confidence-high)',
    bgColor: 'var(--confidence-high-subtle)',
    badgeText: 'Jane View'
  },
  {
    id: 'engineer',
    name: 'Engineer',
    description: 'System health, API metrics, error logs, performance',
    icon: Settings,
    color: 'var(--info)',
    bgColor: 'var(--info-subtle)',
    badgeText: 'Tech View'
  }
];

export function QualityDashboardRoleSwitch() {
  const [activeRole, setActiveRole] = useState<UserRole>('manager');

  const renderDashboard = () => {
    switch (activeRole) {
      case 'manager':
        return <QualityDashboardManager />;
      case 'worker':
        return <QualityDashboardWorker />;
      case 'engineer':
        return <QualityDashboardEngineer />;
      default:
        return <QualityDashboardManager />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Role Switcher Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-heading-section" style={{ color: 'var(--primary)' }}>
              Quality Dashboard
            </h1>
            <p className="text-muted-foreground">
              Switch views to see information relevant to each role
            </p>
          </div>
          
          {/* Live Status Badge */}
          <Badge className="flex items-center gap-2" style={{
            background: 'var(--confidence-high-subtle)',
            color: 'var(--confidence-high)',
            border: '1px solid var(--confidence-high)',
            padding: '8px 16px',
            borderRadius: 'var(--radius-xl)'
          }}>
            <div className="realtime-activity-dot" />
            Live Updates
          </Badge>
        </div>

        {/* Role Toggle Buttons */}
        <div className="flex items-center gap-2 p-2 glass-morphism-subtle rounded-xl">
          {roleConfigs.map((role) => {
            const isActive = activeRole === role.id;
            const Icon = role.icon;
            
            return (
              <Button
                key={role.id}
                size="lg"
                variant={isActive ? "default" : "ghost"}
                onClick={() => setActiveRole(role.id)}
                className={`
                  flex-1 min-w-0 flex items-center justify-center gap-3 px-4 py-3 text-sm transition-all duration-300
                  ${isActive 
                    ? 'button-primary-sophisticated shadow-md' 
                    : 'hover-sophisticated text-muted-foreground hover:text-foreground'
                  }
                `}
                style={isActive ? {
                  background: `linear-gradient(135deg, ${role.color} 0%, ${role.color}dd 100%)`,
                  color: 'white'
                } : {}}
              >
                <div className={`
                  icon-container icon-container-sm transition-all duration-300
                  ${isActive 
                    ? 'bg-white/20 text-white' 
                    : 'bg-muted text-muted-foreground'
                  }
                `}>
                  <Icon className="w-4 h-4" />
                </div>
                
                <div className="flex flex-col items-start min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{role.name}</span>
                    {isActive && (
                      <Badge 
                        className="text-xs px-2 py-0.5 bg-white/20 text-white border-white/30"
                      >
                        {role.badgeText}
                      </Badge>
                    )}
                  </div>
                  <span className={`text-xs truncate w-full ${
                    isActive ? 'text-white/80' : 'text-muted-foreground'
                  }`}>
                    {role.description}
                  </span>
                </div>
              </Button>
            );
          })}
        </div>

        {/* Role Context Info */}
        <div className="glass-morphism-card p-4">
          <div className="flex items-center gap-3">
            <div className="icon-container icon-container-md" style={{
              background: roleConfigs.find(r => r.id === activeRole)?.bgColor,
              color: roleConfigs.find(r => r.id === activeRole)?.color
            }}>
              <Users className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-label">Current View:</span>
                <span className="font-medium text-foreground">
                  {roleConfigs.find(r => r.id === activeRole)?.name} Dashboard
                </span>
              </div>
              <p className="text-caption mt-1">
                {roleConfigs.find(r => r.id === activeRole)?.description}
              </p>
            </div>
            
            {/* Quick Stats for Current Role */}
            <div className="flex items-center gap-4 text-sm">
              {activeRole === 'manager' && (
                <>
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary">4</div>
                    <div className="text-xs text-muted-foreground">Team Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-warning">3</div>
                    <div className="text-xs text-muted-foreground">Active Issues</div>
                  </div>
                </>
              )}
              
              {activeRole === 'worker' && (
                <>
                  <div className="text-center">
                    <div className="text-lg font-bold text-confidence-high">47</div>
                    <div className="text-xs text-muted-foreground">Tasks Done</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary">91.2%</div>
                    <div className="text-xs text-muted-foreground">My Accuracy</div>
                  </div>
                </>
              )}
              
              {activeRole === 'engineer' && (
                <>
                  <div className="text-center">
                    <div className="text-lg font-bold text-confidence-high">99.2%</div>
                    <div className="text-xs text-muted-foreground">System Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-info">156ms</div>
                    <div className="text-xs text-muted-foreground">Avg Response</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Role-Specific Dashboard */}
      <div className="animate-in fade-in-50 duration-300">
        {renderDashboard()}
      </div>
    </div>
  );
}