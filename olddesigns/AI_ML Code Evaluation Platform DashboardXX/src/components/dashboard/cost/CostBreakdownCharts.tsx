import { useState } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  PieChart as PieChartIcon, 
  BarChart3, 
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

interface ModelBreakdown {
  model: string;
  cost: number;
  percentage: number;
}

interface DailyTrend {
  date: string;
  cost: number;
  transactions: number;
}

interface CostBreakdownChartsProps {
  modelBreakdown: ModelBreakdown[];
  dailyTrend: DailyTrend[];
  chartTitle?: string;
}

const CHART_COLORS = [
  'var(--color-primary)',
  'var(--color-accent)', 
  'var(--color-success)',
  'var(--color-warning)',
  'var(--color-muted)'
];

export function CostBreakdownCharts({ modelBreakdown, dailyTrend, chartTitle }: CostBreakdownChartsProps) {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Custom tooltip for pie chart
  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <div className="font-medium text-foreground">{data.model}</div>
          <div className="text-sm text-muted-foreground">
            {formatCurrency(data.cost)} ({data.percentage}%)
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for bar chart
  const BarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <div className="font-medium text-foreground">{formatDate(label)}</div>
          <div className="text-sm text-muted-foreground">
            Cost: {formatCurrency(payload[0].value)}
          </div>
          <div className="text-sm text-muted-foreground">
            Transactions: {payload[0].payload.transactions.toLocaleString()}
          </div>
        </div>
      );
    }
    return null;
  };

  // Handle pie slice click
  const handlePieClick = (data: any) => {
    setSelectedModel(selectedModel === data.model ? null : data.model);
  };

  // Get filtered daily data by selected model (for demo purposes)
  const getFilteredDailyData = () => {
    if (!selectedModel) return dailyTrend;
    
    // In a real implementation, this would filter by actual model data
    return dailyTrend.map(day => ({
      ...day,
      cost: day.cost * (modelBreakdown.find(m => m.model === selectedModel)?.percentage || 0) / 100
    }));
  };

  // Detect anomalies in daily trend
  const detectAnomalies = () => {
    const avgCost = dailyTrend.reduce((sum, day) => sum + day.cost, 0) / dailyTrend.length;
    const threshold = avgCost * 1.5; // 50% above average
    
    return dailyTrend.filter(day => day.cost > threshold).length;
  };

  const anomalyCount = detectAnomalies();

  return (
    <div className="space-y-6">
      {/* Model Cost Breakdown */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <PieChartIcon className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">{chartTitle || 'Cost by Model'}</h3>
              <p className="text-xs text-muted-foreground">
                {selectedModel ? `Showing ${selectedModel} usage` : 'Click a slice to filter'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={chartType === 'pie' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('pie')}
              className="h-8 px-3"
            >
              <PieChartIcon className="h-3 w-3" />
            </Button>
            <Button
              variant={chartType === 'bar' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('bar')}
              className="h-8 px-3"
            >
              <BarChart3 className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart */}
          <div className="lg:col-span-2">
            <ResponsiveContainer width="100%" height={300}>
              {chartType === 'pie' ? (
                <PieChart>
                  <Pie
                    data={modelBreakdown}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="cost"
                    onClick={handlePieClick}
                    className="cursor-pointer"
                  >
                    {modelBreakdown.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                        stroke={selectedModel === entry.model ? 'var(--foreground)' : 'none'}
                        strokeWidth={selectedModel === entry.model ? 2 : 0}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                  <Legend />
                </PieChart>
              ) : (
                <BarChart data={modelBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis 
                    dataKey="model" 
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickFormatter={formatCurrency}
                  />
                  <Tooltip content={<PieTooltip />} />
                  <Bar 
                    dataKey="cost" 
                    fill="var(--color-primary)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Model List */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Models</h4>
            <div className="space-y-2">
              {modelBreakdown.map((model, index) => (
                <div 
                  key={model.model}
                  className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedModel === model.model 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => handlePieClick(model)}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                    />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {model.model}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {model.percentage}% of total
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-foreground">
                    {formatCurrency(model.cost)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Daily Spending Trend */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <BarChart3 className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">Daily Spending Trend</h3>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </div>
          </div>
          
          {anomalyCount > 0 && (
            <Badge variant="outline" className="gap-1 text-warning">
              <AlertTriangle className="h-3 w-3" />
              {anomalyCount} anomal{anomalyCount === 1 ? 'y' : 'ies'}
            </Badge>
          )}
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={getFilteredDailyData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickFormatter={formatDate}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="var(--muted-foreground)"
              fontSize={11}
              tickFormatter={formatCurrency}
            />
            <Tooltip content={<BarTooltip />} />
            <Bar 
              dataKey="cost" 
              fill="var(--color-accent)"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>

        {selectedModel && (
          <div className="mt-4 p-3 bg-muted/20 rounded-lg">
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="h-4 w-4 text-accent" />
              <span className="text-foreground">
                Filtered view showing estimated {selectedModel} usage
              </span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}