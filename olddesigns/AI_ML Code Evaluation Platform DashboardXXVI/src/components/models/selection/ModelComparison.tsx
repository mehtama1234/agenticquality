import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../../ui/table';
import { 
  GitCompare, 
  X, 
  CheckCircle, 
  XCircle,
  DollarSign,
  Clock,
  Cpu,
  BarChart3,
  Zap,
  Eye,
  Download
} from 'lucide-react';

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

interface ModelComparisonProps {
  models: Model[];
  onModelSelect: (modelId: string) => void;
  onRemoveFromComparison: (modelId: string) => void;
}

export function ModelComparison({ models, onModelSelect, onRemoveFromComparison }: ModelComparisonProps) {
  const formatPrice = (price: number) => {
    return `$${(price * 1000).toFixed(3)}`;
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-success bg-success/10';
    if (score >= 80) return 'text-warning bg-warning/10';
    if (score >= 70) return 'text-accent bg-accent/10';
    return 'text-muted-foreground bg-muted/10';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return 'text-success bg-success/10';
      case 'beta':
        return 'text-warning bg-warning/10';
      case 'preview':
        return 'text-accent bg-accent/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const getBestValue = (models: Model[], getValue: (model: Model) => number, higher = true) => {
    if (models.length === 0) return null;
    const values = models.map(getValue);
    return higher ? Math.max(...values) : Math.min(...values);
  };

  const isHighlighted = (value: number, bestValue: number | null, higher = true) => {
    if (bestValue === null) return false;
    return higher ? value === bestValue : value === bestValue;
  };

  const exportComparison = () => {
    const csvContent = [
      ['Feature', ...models.map(m => m.name)].join(','),
      ['Provider', ...models.map(m => m.provider)].join(','),
      ['Status', ...models.map(m => m.status)].join(','),
      ['Input Price (/1K)', ...models.map(m => formatPrice(m.pricing.inputTokens))].join(','),
      ['Output Price (/1K)', ...models.map(m => formatPrice(m.pricing.outputTokens))].join(','),
      ['Context Window', ...models.map(m => m.capabilities.contextWindow.toLocaleString())].join(','),
      ['Max Output', ...models.map(m => m.capabilities.maxOutputTokens.toLocaleString())].join(','),
      ['Overall Score', ...models.map(m => m.performance.overallScore)].join(','),
      ['Reasoning', ...models.map(m => m.performance.reasoning)].join(','),
      ['Coding', ...models.map(m => m.performance.coding)].join(','),
      ['Creative', ...models.map(m => m.performance.creative)].join(','),
      ['Speed', ...models.map(m => m.performance.speed)].join(','),
      ['Popularity', ...models.map(m => `${m.popularityScore}%`)].join(',')
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'model-comparison.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Calculate best values for highlighting
  const bestInputPrice = getBestValue(models, m => m.pricing.inputTokens, false);
  const bestOutputPrice = getBestValue(models, m => m.pricing.outputTokens, false);
  const bestContextWindow = getBestValue(models, m => m.capabilities.contextWindow, true);
  const bestMaxOutput = getBestValue(models, m => m.capabilities.maxOutputTokens, true);
  const bestOverallScore = getBestValue(models, m => m.performance.overallScore, true);
  const bestReasoning = getBestValue(models, m => m.performance.reasoning, true);
  const bestCoding = getBestValue(models, m => m.performance.coding, true);
  const bestCreative = getBestValue(models, m => m.performance.creative, true);
  const bestSpeed = getBestValue(models, m => m.performance.speed, true);
  const bestPopularity = getBestValue(models, m => m.popularityScore, true);

  if (models.length === 0) {
    return null;
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <GitCompare className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-medium text-foreground">Model Comparison</h3>
            <p className="text-sm text-muted-foreground">
              Side-by-side feature comparison of {models.length} model{models.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={exportComparison}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-48 font-medium">Feature</TableHead>
              {models.map(model => (
                <TableHead key={model.id} className="text-center min-w-48">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground">{model.name}</div>
                        <div className="text-xs text-muted-foreground">{model.provider}</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemoveFromComparison(model.id)}
                        className="h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onModelSelect(model.id)}
                      className="w-full gap-1"
                    >
                      <Eye className="h-3 w-3" />
                      Details
                    </Button>
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Basic Info */}
            <TableRow>
              <TableCell className="font-medium">Status</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <Badge className={getStatusColor(model.status)}>
                    {model.status}
                  </Badge>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">Version</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center text-sm">
                  v{model.version}
                </TableCell>
              ))}
            </TableRow>

            {/* Pricing */}
            <TableRow>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Input Price (/1K tokens)
                </div>
              </TableCell>
              {models.map(model => (
                <TableCell 
                  key={model.id} 
                  className={`text-center text-sm font-medium ${
                    isHighlighted(model.pricing.inputTokens, bestInputPrice, false) 
                      ? 'text-success bg-success/10 rounded' 
                      : ''
                  }`}
                >
                  {formatPrice(model.pricing.inputTokens)}
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Output Price (/1K tokens)
                </div>
              </TableCell>
              {models.map(model => (
                <TableCell 
                  key={model.id} 
                  className={`text-center text-sm font-medium ${
                    isHighlighted(model.pricing.outputTokens, bestOutputPrice, false) 
                      ? 'text-success bg-success/10 rounded' 
                      : ''
                  }`}
                >
                  {formatPrice(model.pricing.outputTokens)}
                </TableCell>
              ))}
            </TableRow>

            {/* Capabilities */}
            <TableRow>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4" />
                  Context Window
                </div>
              </TableCell>
              {models.map(model => (
                <TableCell 
                  key={model.id} 
                  className={`text-center text-sm font-medium ${
                    isHighlighted(model.capabilities.contextWindow, bestContextWindow, true) 
                      ? 'text-success bg-success/10 rounded' 
                      : ''
                  }`}
                >
                  {model.capabilities.contextWindow.toLocaleString()} tokens
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Max Output Tokens
                </div>
              </TableCell>
              {models.map(model => (
                <TableCell 
                  key={model.id} 
                  className={`text-center text-sm font-medium ${
                    isHighlighted(model.capabilities.maxOutputTokens, bestMaxOutput, true) 
                      ? 'text-success bg-success/10 rounded' 
                      : ''
                  }`}
                >
                  {model.capabilities.maxOutputTokens.toLocaleString()}
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">Supported Modalities</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <div className="flex flex-wrap gap-1 justify-center">
                    {model.capabilities.supportedModalities.map(modality => (
                      <Badge key={modality} variant="secondary" className="text-xs">
                        {modality}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
              ))}
            </TableRow>

            {/* Performance Scores */}
            <TableRow>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Overall Score
                </div>
              </TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <Badge 
                    className={`${getPerformanceColor(model.performance.overallScore)} ${
                      isHighlighted(model.performance.overallScore, bestOverallScore, true) 
                        ? 'ring-2 ring-success' 
                        : ''
                    }`}
                  >
                    {model.performance.overallScore}/100
                  </Badge>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">Reasoning</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <div 
                    className={`inline-flex items-center px-2 py-1 rounded text-sm ${
                      getPerformanceColor(model.performance.reasoning)
                    } ${
                      isHighlighted(model.performance.reasoning, bestReasoning, true) 
                        ? 'ring-2 ring-success' 
                        : ''
                    }`}
                  >
                    {model.performance.reasoning}/100
                  </div>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">Coding</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <div 
                    className={`inline-flex items-center px-2 py-1 rounded text-sm ${
                      getPerformanceColor(model.performance.coding)
                    } ${
                      isHighlighted(model.performance.coding, bestCoding, true) 
                        ? 'ring-2 ring-success' 
                        : ''
                    }`}
                  >
                    {model.performance.coding}/100
                  </div>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">Creative</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <div 
                    className={`inline-flex items-center px-2 py-1 rounded text-sm ${
                      getPerformanceColor(model.performance.creative)
                    } ${
                      isHighlighted(model.performance.creative, bestCreative, true) 
                        ? 'ring-2 ring-success' 
                        : ''
                    }`}
                  >
                    {model.performance.creative}/100
                  </div>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Speed
                </div>
              </TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <div 
                    className={`inline-flex items-center px-2 py-1 rounded text-sm ${
                      getPerformanceColor(model.performance.speed)
                    } ${
                      isHighlighted(model.performance.speed, bestSpeed, true) 
                        ? 'ring-2 ring-success' 
                        : ''
                    }`}
                  >
                    {model.performance.speed}/100
                  </div>
                </TableCell>
              ))}
            </TableRow>

            {/* Other Info */}
            <TableRow>
              <TableCell className="font-medium">Popularity</TableCell>
              {models.map(model => (
                <TableCell 
                  key={model.id} 
                  className={`text-center text-sm ${
                    isHighlighted(model.popularityScore, bestPopularity, true) 
                      ? 'font-semibold text-success' 
                      : ''
                  }`}
                >
                  {model.popularityScore}%
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">Use Cases</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center">
                  <div className="flex flex-wrap gap-1 justify-center">
                    {model.useCases.slice(0, 3).map(useCase => (
                      <Badge key={useCase} variant="outline" className="text-xs">
                        {useCase}
                      </Badge>
                    ))}
                    {model.useCases.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{model.useCases.length - 3}
                      </Badge>
                    )}
                  </div>
                </TableCell>
              ))}
            </TableRow>

            <TableRow>
              <TableCell className="font-medium">Languages</TableCell>
              {models.map(model => (
                <TableCell key={model.id} className="text-center text-sm">
                  {model.capabilities.languages.length} languages
                </TableCell>
              ))}
            </TableRow>
          </TableBody>
        </Table>
      </div>

      <div className="mt-6 p-4 bg-muted/20 rounded-lg">
        <div className="flex items-start gap-2 text-sm">
          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
          <div>
            <span className="font-medium text-foreground">Best values</span>
            <span className="text-muted-foreground"> are highlighted in green. Click any model name to view detailed specifications and reviews.</span>
          </div>
        </div>
      </div>
    </Card>
  );
}