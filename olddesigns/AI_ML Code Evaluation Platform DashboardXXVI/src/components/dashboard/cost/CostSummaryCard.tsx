import { Card } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Target,
  PiggyBank
} from 'lucide-react';

interface CostSummaryData {
  totalSpend: number;
  projectedCost: number;
  budgetUtilized: number;
  savingsPotential: number;
  trend: 'up' | 'down';
  trendPercentage: number;
}

interface CostSummaryCardProps {
  data: CostSummaryData;
}

export function CostSummaryCard({ data }: CostSummaryCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getBudgetStatusColor = (utilization: number) => {
    if (utilization >= 90) return 'text-destructive';
    if (utilization >= 75) return 'text-warning';
    return 'text-success';
  };

  const getBudgetProgressColor = (utilization: number) => {
    if (utilization >= 90) return 'bg-destructive';
    if (utilization >= 75) return 'bg-warning';
    return 'bg-success';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Current Month Spend */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <DollarSign className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Current Month</span>
          </div>
          <div className="flex items-center gap-1">
            {data.trend === 'up' ? (
              <TrendingUp className="h-3 w-3 text-destructive" />
            ) : (
              <TrendingDown className="h-3 w-3 text-success" />
            )}
            <span className={`text-xs ${data.trend === 'up' ? 'text-destructive' : 'text-success'}`}>
              {data.trendPercentage}%
            </span>
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="text-xl font-medium text-foreground">
            {formatCurrency(data.totalSpend)}
          </div>
          <div className="text-xs text-muted-foreground">
            Total spend this month
          </div>
        </div>
      </Card>

      {/* Projected Cost */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Target className="h-4 w-4 text-accent" />
            </div>
            <span className="text-sm text-muted-foreground">Projected</span>
          </div>
          <Badge variant="outline" className="text-xs">
            Month End
          </Badge>
        </div>
        
        <div className="space-y-1">
          <div className="text-xl font-medium text-foreground">
            {formatCurrency(data.projectedCost)}
          </div>
          <div className="text-xs text-muted-foreground">
            Expected monthly total
          </div>
        </div>
      </Card>

      {/* Budget Utilization */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-warning/10 rounded-lg">
              <Target className="h-4 w-4 text-warning" />
            </div>
            <span className="text-sm text-muted-foreground">Budget Used</span>
          </div>
          <Badge 
            variant="outline" 
            className={`text-xs ${getBudgetStatusColor(data.budgetUtilized)}`}
          >
            {data.budgetUtilized >= 90 ? 'Critical' : data.budgetUtilized >= 75 ? 'Warning' : 'Good'}
          </Badge>
        </div>
        
        <div className="space-y-3">
          <div className="text-xl font-medium text-foreground">
            {data.budgetUtilized.toFixed(1)}%
          </div>
          <Progress 
            value={data.budgetUtilized} 
            className="h-2"
            style={{
              background: 'var(--muted)'
            } as React.CSSProperties}
          />
          <div className="text-xs text-muted-foreground">
            of monthly budget
          </div>
        </div>
      </Card>

      {/* Savings Potential */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <PiggyBank className="h-4 w-4 text-success" />
            </div>
            <span className="text-sm text-muted-foreground">Savings</span>
          </div>
          <Badge variant="outline" className="text-xs text-success">
            Available
          </Badge>
        </div>
        
        <div className="space-y-1">
          <div className="text-xl font-medium text-foreground">
            {formatCurrency(data.savingsPotential)}
          </div>
          <div className="text-xs text-muted-foreground">
            Potential monthly savings
          </div>
        </div>
      </Card>
    </div>
  );
}