import { useState, useMemo } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Label } from '../../ui/label';
import { Slider } from '../../ui/slider';
import { Input } from '../../ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../../ui/table';
import { 
  DollarSign, 
  Calculator, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  Eye,
  Zap,
  Clock,
  Target,
  AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface Model {
  id: string;
  name: string;
  provider: string;
  version: string;
  description: string;
  pricing: {
    inputTokens: number;
    outputTokens: number;
    currency: string;
  };
  capabilities: {
    contextWindow: number;
    maxOutputTokens: number;
    supportedModalities: string[];
    languages: string[];
  };
  performance: {
    overallScore: number;
    reasoning: number;
    coding: number;
    creative: number;
    speed: number;
  };
  useCases: string[];
  popularityScore: number;
  releaseDate: string;
  status: 'stable' | 'beta' | 'preview';
}

interface CostCalculatorProps {
  models: Model[];
  onModelSelect: (modelId: string) => void;
}

interface UsageProfile {
  inputTokensPerMonth: number;
  outputTokensPerMonth: number;
  requestsPerMonth: number;
  averageInputLength: number;
  averageOutputLength: number;
}

const CHART_COLORS = ['var(--color-primary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-destructive)'];

export function CostCalculator({ models, onModelSelect }: CostCalculatorProps) {
  const [usage, setUsage] = useState<UsageProfile>({
    inputTokensPerMonth: 100000,
    outputTokensPerMonth: 50000,
    requestsPerMonth: 1000,
    averageInputLength: 100,
    averageOutputLength: 50
  });

  const [selectedModels, setSelectedModels] = useState<string[]>(
    models.slice(0, 4).map(m => m.id)
  );

  const [viewMode, setViewMode] = useState<'simple' | 'detailed'>('simple');
  const [timeframe, setTimeframe] = useState<'monthly' | 'yearly'>('monthly');

  // Calculate costs for all models
  const modelCosts = useMemo(() => {
    return models.map(model => {
      const inputCost = (usage.inputTokensPerMonth / 1000) * model.pricing.inputTokens;
      const outputCost = (usage.outputTokensPerMonth / 1000) * model.pricing.outputTokens;
      const totalMonthlyCost = inputCost + outputCost;
      const totalYearlyCost = totalMonthlyCost * 12;

      // Calculate cost per request
      const costPerRequest = totalMonthlyCost / usage.requestsPerMonth;

      // Calculate efficiency score (performance per dollar)
      const efficiencyScore = model.performance.overallScore / (totalMonthlyCost || 1);

      return {
        ...model,
        costs: {
          inputCost,
          outputCost,
          totalMonthlyCost,
          totalYearlyCost,
          costPerRequest,
          efficiencyScore
        }
      };
    }).sort((a, b) => a.costs.totalMonthlyCost - b.costs.totalMonthlyCost);
  }, [models, usage]);

  const selectedModelCosts = modelCosts.filter(m => selectedModels.includes(m.id));

  // Prepare chart data
  const chartData = selectedModelCosts.map(model => ({
    name: model.name,
    cost: timeframe === 'monthly' ? model.costs.totalMonthlyCost : model.costs.totalYearlyCost,
    input: timeframe === 'monthly' ? model.costs.inputCost : model.costs.inputCost * 12,
    output: timeframe === 'monthly' ? model.costs.outputCost : model.costs.outputCost * 12
  }));

  const pieData = selectedModelCosts.map((model, index) => ({
    name: model.name,
    value: timeframe === 'monthly' ? model.costs.totalMonthlyCost : model.costs.totalYearlyCost,
    color: CHART_COLORS[index % CHART_COLORS.length]
  }));

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const getValueColor = (value: number, isEfficiency = false) => {
    if (isEfficiency) {
      if (value >= 20) return 'text-success';
      if (value >= 10) return 'text-warning';
      return 'text-destructive';
    } else {
      if (value <= 50) return 'text-success';
      if (value <= 200) return 'text-warning';
      return 'text-destructive';
    }
  };

  const handleModelToggle = (modelId: string) => {
    setSelectedModels(prev => {
      if (prev.includes(modelId)) {
        return prev.filter(id => id !== modelId);
      } else if (prev.length < 5) {
        return [...prev, modelId];
      }
      return prev;
    });
  };

  const calculateROI = (model: typeof modelCosts[0]) => {
    // Simple ROI calculation based on performance vs cost
    const performanceValue = model.performance.overallScore * 10; // Assume $10 value per performance point
    const monthlyCost = model.costs.totalMonthlyCost;
    return ((performanceValue - monthlyCost) / monthlyCost) * 100;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage Calculator */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Calculator className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">Usage Calculator</h3>
              <p className="text-sm text-muted-foreground">Estimate your monthly usage</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Input Tokens per Month</Label>
              <div className="space-y-2">
                <Input
                  type="number"
                  value={usage.inputTokensPerMonth}
                  onChange={(e) => setUsage(prev => ({ 
                    ...prev, 
                    inputTokensPerMonth: parseInt(e.target.value) || 0 
                  }))}
                  placeholder="100000"
                />
                <Slider
                  value={[usage.inputTokensPerMonth]}
                  onValueChange={(value) => setUsage(prev => ({ 
                    ...prev, 
                    inputTokensPerMonth: value[0] 
                  }))}
                  max={1000000}
                  step={10000}
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Output Tokens per Month</Label>
              <div className="space-y-2">
                <Input
                  type="number"
                  value={usage.outputTokensPerMonth}
                  onChange={(e) => setUsage(prev => ({ 
                    ...prev, 
                    outputTokensPerMonth: parseInt(e.target.value) || 0 
                  }))}
                  placeholder="50000"
                />
                <Slider
                  value={[usage.outputTokensPerMonth]}
                  onValueChange={(value) => setUsage(prev => ({ 
                    ...prev, 
                    outputTokensPerMonth: value[0] 
                  }))}
                  max={500000}
                  step={5000}
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Requests per Month</Label>
              <div className="space-y-2">
                <Input
                  type="number"
                  value={usage.requestsPerMonth}
                  onChange={(e) => setUsage(prev => ({ 
                    ...prev, 
                    requestsPerMonth: parseInt(e.target.value) || 0 
                  }))}
                  placeholder="1000"
                />
                <Slider
                  value={[usage.requestsPerMonth]}
                  onValueChange={(value) => setUsage(prev => ({ 
                    ...prev, 
                    requestsPerMonth: value[0] 
                  }))}
                  max={100000}
                  step={100}
                  className="w-full"
                />
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total tokens/month:</span>
                <span className="font-medium text-foreground">
                  {(usage.inputTokensPerMonth + usage.outputTokensPerMonth).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-muted-foreground">Avg request size:</span>
                <span className="font-medium text-foreground">
                  {Math.round((usage.inputTokensPerMonth + usage.outputTokensPerMonth) / usage.requestsPerMonth || 0)} tokens
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Cost Comparison Chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <BarChart3 className="h-4 w-4 text-accent" />
              </div>
              <div>
                <h3 className="text-base font-medium text-foreground">Cost Comparison</h3>
                <p className="text-sm text-muted-foreground">Compare costs across models</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={timeframe === 'monthly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTimeframe('monthly')}
              >
                Monthly
              </Button>
              <Button
                variant={timeframe === 'yearly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTimeframe('yearly')}
              >
                Yearly
              </Button>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value) => `$${value.toFixed(0)}`}
                />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(value), 'Cost']}
                  labelStyle={{ color: 'var(--foreground)' }}
                  contentStyle={{ 
                    backgroundColor: 'var(--background)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey="cost" 
                  fill="var(--color-primary)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Model Selection */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-medium text-foreground">Select Models to Compare</h3>
            <p className="text-sm text-muted-foreground">Choose up to 5 models for comparison</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'simple' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('simple')}
            >
              Simple
            </Button>
            <Button
              variant={viewMode === 'detailed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('detailed')}
            >
              Detailed
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mb-6">
          {modelCosts.slice(0, 8).map(model => (
            <Card
              key={model.id}
              className={`p-3 cursor-pointer transition-all ${
                selectedModels.includes(model.id)
                  ? 'ring-2 ring-primary bg-primary/5'
                  : 'hover:bg-muted/50'
              }`}
              onClick={() => handleModelToggle(model.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-foreground">{model.name}</h4>
                <div className={`text-xs font-medium ${getValueColor(model.costs.totalMonthlyCost)}`}>
                  {formatCurrency(timeframe === 'monthly' ? model.costs.totalMonthlyCost : model.costs.totalYearlyCost)}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">{model.provider}</div>
              <div className="flex items-center justify-between mt-2">
                <div className="text-xs text-muted-foreground">
                  {model.performance.overallScore}/100 score
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatCurrency(model.costs.costPerRequest)}/req
                </div>
              </div>
            </Card>
          ))}
        </div>

        {selectedModels.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Calculator className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Select models to see cost comparison</p>
          </div>
        )}
      </Card>

      {/* Detailed Comparison Table */}
      {selectedModels.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-medium text-foreground">Detailed Cost Analysis</h3>
              <p className="text-sm text-muted-foreground">
                {timeframe === 'monthly' ? 'Monthly' : 'Yearly'} costs for selected models
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Model</TableHead>
                  <TableHead>Input Cost</TableHead>
                  <TableHead>Output Cost</TableHead>
                  <TableHead>Total Cost</TableHead>
                  <TableHead>Cost/Request</TableHead>
                  <TableHead>Efficiency</TableHead>
                  <TableHead>ROI</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedModelCosts.map(model => {
                  const roi = calculateROI(model);
                  return (
                    <TableRow key={model.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{model.name}</div>
                          <div className="text-xs text-muted-foreground">{model.provider}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatCurrency(timeframe === 'monthly' ? model.costs.inputCost : model.costs.inputCost * 12)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatCurrency(timeframe === 'monthly' ? model.costs.outputCost : model.costs.outputCost * 12)}
                      </TableCell>
                      <TableCell>
                        <div className={`text-sm font-medium ${getValueColor(model.costs.totalMonthlyCost)}`}>
                          {formatCurrency(timeframe === 'monthly' ? model.costs.totalMonthlyCost : model.costs.totalYearlyCost)}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatCurrency(model.costs.costPerRequest)}
                      </TableCell>
                      <TableCell>
                        <div className={`text-sm font-medium ${getValueColor(model.costs.efficiencyScore, true)}`}>
                          {model.costs.efficiencyScore.toFixed(1)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className={`flex items-center gap-1 text-sm ${roi >= 0 ? 'text-success' : 'text-destructive'}`}>
                          {roi >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {roi.toFixed(0)}%
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onModelSelect(model.id)}
                          className="gap-1"
                        >
                          <Eye className="h-3 w-3" />
                          Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/20 rounded-lg">
            <div className="flex items-center gap-2 text-sm">
              <Target className="h-4 w-4 text-success" />
              <span className="text-muted-foreground">Efficiency:</span>
              <span className="font-medium">Performance per dollar spent</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">ROI:</span>
              <span className="font-medium">Return on investment estimate</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="h-4 w-4 text-warning" />
              <span className="text-muted-foreground">Total:</span>
              <span className="font-medium">
                {formatCurrency(
                  selectedModelCosts.reduce((sum, m) => 
                    sum + (timeframe === 'monthly' ? m.costs.totalMonthlyCost : m.costs.totalYearlyCost), 0
                  )
                )}
              </span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}