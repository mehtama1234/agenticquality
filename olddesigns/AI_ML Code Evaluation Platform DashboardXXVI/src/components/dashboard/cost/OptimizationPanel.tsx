import { useState } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { ScrollArea } from '../../ui/scroll-area';
import { Separator } from '../../ui/separator';
import { 
  Lightbulb, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  ExternalLink,
  TrendingDown,
  Zap,
  Star
} from 'lucide-react';

interface Optimization {
  id: string;
  title: string;
  description: string;
  potentialSavings: number;
  savingsPercentage: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
}

interface OptimizationPanelProps {
  optimizations: Optimization[];
}

export function OptimizationPanel({ optimizations }: OptimizationPanelProps) {
  const [appliedOptimizations, setAppliedOptimizations] = useState<Set<string>>(new Set());

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-success bg-success/10';
      case 'Medium':
        return 'text-warning bg-warning/10';
      case 'Hard':
        return 'text-destructive bg-destructive/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return <CheckCircle className="h-3 w-3" />;
      case 'Medium':
        return <Clock className="h-3 w-3" />;
      case 'Hard':
        return <AlertTriangle className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Model Selection':
        return <Star className="h-3 w-3" />;
      case 'Infrastructure':
        return <Zap className="h-3 w-3" />;
      case 'Optimization':
        return <TrendingDown className="h-3 w-3" />;
      default:
        return <Lightbulb className="h-3 w-3" />;
    }
  };

  const handleApplyOptimization = async (optimizationId: string) => {
    try {
      // In a real implementation, this would call the API
      const response = await fetch('http://localhost:47890/api/v1/costs/optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          optimization_id: optimizationId,
          action: 'apply'
        }),
      });

      if (response.ok) {
        setAppliedOptimizations(prev => new Set([...prev, optimizationId]));
      }
    } catch (error) {
      console.error('Failed to apply optimization:', error);
      // For demo, just mark as applied
      setAppliedOptimizations(prev => new Set([...prev, optimizationId]));
    }
  };

  const handleLearnMore = (optimizationId: string) => {
    // In a real implementation, this would open documentation or details
    console.log('Learn more about optimization:', optimizationId);
  };

  const totalPotentialSavings = optimizations.reduce((sum, opt) => sum + opt.potentialSavings, 0);
  const appliedSavings = optimizations
    .filter(opt => appliedOptimizations.has(opt.id))
    .reduce((sum, opt) => sum + opt.potentialSavings, 0);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-warning/10 rounded-lg">
            <Lightbulb className="h-4 w-4 text-warning" />
          </div>
          <div>
            <h3 className="text-base font-medium text-foreground">Optimization</h3>
            <p className="text-xs text-muted-foreground">Cost-saving recommendations</p>
          </div>
        </div>
        
        <Badge variant="outline" className="gap-1">
          <TrendingDown className="h-3 w-3" />
          {optimizations.length} tips
        </Badge>
      </div>

      {/* Summary */}
      <div className="mb-6 p-4 bg-muted/20 rounded-lg">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-medium text-foreground">
              {formatCurrency(totalPotentialSavings)}
            </div>
            <div className="text-xs text-muted-foreground">Total Potential</div>
          </div>
          <div>
            <div className="text-lg font-medium text-success">
              {formatCurrency(appliedSavings)}
            </div>
            <div className="text-xs text-muted-foreground">Applied Savings</div>
          </div>
        </div>
      </div>

      <ScrollArea className="h-80">
        <div className="space-y-4">
          {optimizations.map((optimization, index) => {
            const isApplied = appliedOptimizations.has(optimization.id);
            
            return (
              <div key={optimization.id}>
                <div className={`p-4 rounded-lg border transition-colors ${
                  isApplied 
                    ? 'border-success bg-success/5' 
                    : 'border-border hover:bg-muted/50'
                }`}>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-muted/20 rounded">
                        {getCategoryIcon(optimization.category)}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {optimization.category}
                      </Badge>
                    </div>
                    
                    <Badge 
                      variant="outline" 
                      className={`text-xs gap-1 ${getDifficultyColor(optimization.difficulty)}`}
                    >
                      {getDifficultyIcon(optimization.difficulty)}
                      {optimization.difficulty}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-foreground mb-2">
                      {optimization.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-3">
                      {optimization.description}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-medium text-success">
                          {formatCurrency(optimization.potentialSavings)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ({optimization.savingsPercentage}% savings)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {isApplied ? (
                      <Badge variant="default" className="gap-1 text-xs">
                        <CheckCircle className="h-3 w-3" />
                        Applied
                      </Badge>
                    ) : (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleApplyOptimization(optimization.id)}
                          className="h-7 px-3 text-xs"
                        >
                          Apply
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleLearnMore(optimization.id)}
                          className="h-7 px-3 text-xs gap-1"
                        >
                          Learn More
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                
                {index < optimizations.length - 1 && (
                  <Separator className="my-4" />
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {optimizations.length === 0 && (
        <div className="text-center py-8">
          <Lightbulb className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-base font-medium text-foreground mb-2">No optimizations available</h3>
          <p className="text-sm text-muted-foreground">
            Your current setup is already optimized
          </p>
        </div>
      )}
    </Card>
  );
}