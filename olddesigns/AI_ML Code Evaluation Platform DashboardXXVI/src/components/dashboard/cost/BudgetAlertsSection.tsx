import { useState } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { ScrollArea } from '../../ui/scroll-area';
import { Separator } from '../../ui/separator';
import { 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  Bell,
  X,
  Settings,
  Plus
} from 'lucide-react';

interface BudgetAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  threshold: number;
  currentSpend: number;
  budgetRemaining: number;
}

interface BudgetAlertsSectionProps {
  alerts: BudgetAlert[];
}

export function BudgetAlertsSection({ alerts }: BudgetAlertsSectionProps) {
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4" />;
      case 'warning':
        return <AlertCircle className="h-4 w-4" />;
      case 'info':
        return <Info className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'border-destructive bg-destructive/5 text-destructive';
      case 'warning':
        return 'border-warning bg-warning/5 text-warning';
      case 'info':
        return 'border-primary bg-primary/5 text-primary';
      default:
        return 'border-muted bg-muted/5 text-muted-foreground';
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'critical':
        return 'destructive';
      case 'warning':
        return 'default';
      case 'info':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const handleDismissAlert = (alertId: string) => {
    setDismissedAlerts(prev => new Set([...prev, alertId]));
  };

  const handleSetBudget = () => {
    // In a real implementation, this would open a budget configuration modal
    console.log('Opening budget configuration...');
  };

  const handleCreateAlert = () => {
    // In a real implementation, this would open an alert creation form
    console.log('Creating new budget alert...');
  };

  const visibleAlerts = alerts.filter(alert => !dismissedAlerts.has(alert.id));
  const criticalCount = visibleAlerts.filter(alert => alert.type === 'critical').length;
  const warningCount = visibleAlerts.filter(alert => alert.type === 'warning').length;

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-destructive/10 rounded-lg">
            <Bell className="h-4 w-4 text-destructive" />
          </div>
          <div>
            <h3 className="text-base font-medium text-foreground">Budget Alerts</h3>
            <p className="text-xs text-muted-foreground">Threshold notifications</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {criticalCount > 0 && (
            <Badge variant="destructive" className="text-xs">
              {criticalCount} critical
            </Badge>
          )}
          {warningCount > 0 && (
            <Badge variant="default" className="text-xs">
              {warningCount} warning
            </Badge>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={handleSetBudget}
          className="gap-2 text-xs h-8"
        >
          <Settings className="h-3 w-3" />
          Set Budget
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCreateAlert}
          className="gap-2 text-xs h-8"
        >
          <Plus className="h-3 w-3" />
          Add Alert
        </Button>
      </div>

      <ScrollArea className="h-80">
        <div className="space-y-4">
          {visibleAlerts.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-base font-medium text-foreground mb-2">No active alerts</h3>
              <p className="text-sm text-muted-foreground">
                All budgets are within normal thresholds
              </p>
            </div>
          ) : (
            visibleAlerts.map((alert, index) => (
              <div key={alert.id}>
                <div className={`p-4 rounded-lg border ${getAlertColor(alert.type)}`}>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getAlertIcon(alert.type)}
                      <Badge variant={getBadgeVariant(alert.type)} className="text-xs">
                        {alert.type.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDismissAlert(alert.id)}
                      className="h-6 w-6 p-0 hover:bg-background/50"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Content */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-foreground mb-2">
                      {alert.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-3">
                      {alert.message}
                    </p>
                  </div>

                  {/* Progress and Details */}
                  {alert.type !== 'info' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Current Spend</span>
                        <span className="font-medium text-foreground">
                          {formatCurrency(alert.currentSpend)}
                        </span>
                      </div>
                      
                      <Progress 
                        value={alert.threshold} 
                        className="h-2"
                      />
                      
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {alert.threshold}% of budget used
                        </span>
                        <span className={`font-medium ${
                          alert.budgetRemaining < 100 ? 'text-destructive' : 'text-foreground'
                        }`}>
                          {formatCurrency(alert.budgetRemaining)} remaining
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Info type alerts just show the savings potential */}
                  {alert.type === 'info' && alert.budgetRemaining > 0 && (
                    <div className="mt-3 p-2 bg-background/50 rounded">
                      <div className="text-xs">
                        <span className="text-muted-foreground">Potential savings: </span>
                        <span className="font-medium text-success">
                          {formatCurrency(alert.budgetRemaining)}/month
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                
                {index < visibleAlerts.length - 1 && (
                  <Separator className="my-4" />
                )}
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Summary Footer */}
      {visibleAlerts.length > 0 && (
        <div className="mt-6 pt-4 border-t">
          <div className="text-xs text-muted-foreground text-center">
            {visibleAlerts.length} active alert{visibleAlerts.length !== 1 ? 's' : ''} • 
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      )}
    </Card>
  );
}