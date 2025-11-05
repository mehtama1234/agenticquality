import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { ErrorBoundary } from '../common/ErrorBoundary';
import {
  Target,
  BarChart3,
  DollarSign,
  Zap,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import ModelComparisonTable from '../common/ModelComparisonTable';

interface ModelSelectionPageProps {
  taskType?: string;
  onModelSelect?: (model: string) => void;
}

interface ModelData {
  name: string;
  successRate: number;
  security: 'yes' | 'sometimes' | 'rarely';
  cost: number;
  speed: string;
  bestFor: string;
  strengths: string[];
  weaknesses: string[];
  useCases: string[];
}

const models: ModelData[] = [
  {
    name: 'GPT-4',
    successRate: 95,
    security: 'yes',
    cost: 0.08,
    speed: '3-5s',
    bestFor: 'Critical code',
    strengths: [
      'Best at understanding complex requirements',
      'Excellent security practices',
      'Most reliable for production code'
    ],
    weaknesses: [
      'Higher cost per request',
      'Slower response time',
      'May be overkill for simple tasks'
    ],
    useCases: [
      'Authentication systems',
      'Payment processing',
      'Data validation'
    ]
  },
  {
    name: 'Claude-3',
    successRate: 85,
    security: 'sometimes',
    cost: 0.05,
    speed: '2-4s',
    bestFor: 'General tasks',
    strengths: [
      'Good balance of quality and cost',
      'Fast response times',
      'Handles most common patterns well'
    ],
    weaknesses: [
      'Inconsistent with security practices',
      'May miss edge cases',
      'Less reliable for complex logic'
    ],
    useCases: [
      'CRUD operations',
      'Basic validation',
      'Simple algorithms'
    ]
  },
  {
    name: 'GPT-3.5',
    successRate: 70,
    security: 'rarely',
    cost: 0.02,
    speed: '1s',
    bestFor: 'Simple tasks',
    strengths: [
      'Very fast responses',
      'Lowest cost option',
      'Good for basic functionality'
    ],
    weaknesses: [
      'Poor security awareness',
      'Limited complex reasoning',
      'Higher error rates'
    ],
    useCases: [
      'Basic formatting',
      'Simple calculations',
      'Template generation'
    ]
  }
];

type FilterType = 'performance' | 'cost' | 'speed';

export default function ModelSelectionPage({ 
  taskType = 'code generation and security validation',
  onModelSelect 
}: ModelSelectionPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType | null>(null);
  const [expandedModel, setExpandedModel] = useState<string | null>(null);
  const [priority, setPriority] = useState<string>('');
  const [showRecommendation, setShowRecommendation] = useState(true);

  const recommendedModel = models[0]; // GPT-4 as default recommendation



  const getSortedModels = () => {
    if (!activeFilter) return models;
    
    const sorted = [...models];
    switch (activeFilter) {
      case 'performance':
        return sorted.sort((a, b) => b.successRate - a.successRate);
      case 'cost':
        return sorted.sort((a, b) => a.cost - b.cost);
      case 'speed':
        return sorted.sort((a, b) => parseFloat(a.speed) - parseFloat(b.speed));
      default:
        return sorted;
    }
  };

  const getBestMatchForPriority = () => {
    switch (priority) {
      case 'accuracy':
        return models.find(m => m.successRate === Math.max(...models.map(m => m.successRate)));
      case 'cost':
        return models.find(m => m.cost === Math.min(...models.map(m => m.cost)));
      case 'speed':
        return models.find(m => m.speed === '1s');
      case 'security':
        return models.find(m => m.security === 'yes');
      default:
        return null;
    }
  };

  const totalCostFor100 = models.reduce((sum, model) => sum + (model.cost * 100), 0);

  if (!taskType) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-20">
          <BarChart3 className="h-12 w-12 text-muted mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-lg font-medium text-foreground mb-2">Select a task to see AI recommendations</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Choose what you're building and we'll show you which AI models work best for that specific task.
          </p>
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'task-selector' }));
            }}
            aria-label="Navigate to task selector"
          >
            Choose Task
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* PAGE HEADER */}
      <ErrorBoundary 
        fallbackTitle="Model selection header error" 
        fallbackMessage="The model selection header couldn't load. Try refreshing the page."
      >
        <div className="space-y-2">
          <h1 className="text-xl font-medium text-[#1A1A1A]">
            Pick the best AI for: {taskType}
          </h1>
          <p className="text-sm font-normal text-[#6B7280]">
            We tested how each AI handles tasks like yours
          </p>
        </div>
      </ErrorBoundary>

      {/* SECTION 1: Model Comparison */}
      <ErrorBoundary 
        fallbackTitle="Model comparison error" 
        fallbackMessage="Couldn't load AI models. Try refreshing or check your connection."
      >
        <ModelComparisonTable
          models={models}
          recommended={recommendedModel.name}
          taskType={taskType}
          onModelSelect={onModelSelect}
          showColumns={['successRate', 'security', 'cost', 'speed']}
        />
      </ErrorBoundary>

      {/* SECTION 2: Quick Filters - Mobile Responsive */}
      <ErrorBoundary 
        fallbackTitle="Filter options error" 
        fallbackMessage="The filter buttons couldn't load. You can still view the model comparison above."
      >
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-[#1A1A1A]">Quick Filters</h2>
          
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              className={`gap-2 border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] h-11 touch-target ${
                activeFilter === 'performance' 
                  ? 'border-[#0066CC] text-[#0066CC]' 
                  : 'text-[#1A1A1A]'
              }`}
              onClick={() => setActiveFilter(activeFilter === 'performance' ? null : 'performance')}
            >
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Best Performance</span>
              <span className="sm:hidden">Performance</span>
            </Button>
            
            <Button
              variant="outline"
              className={`gap-2 border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] h-11 touch-target ${
                activeFilter === 'cost' 
                  ? 'border-[#0066CC] text-[#0066CC]' 
                  : 'text-[#1A1A1A]'
              }`}
              onClick={() => setActiveFilter(activeFilter === 'cost' ? null : 'cost')}
            >
              <DollarSign className="h-4 w-4" />
              <span className="hidden sm:inline">Lowest Cost</span>
              <span className="sm:hidden">Cost</span>
            </Button>
            
            <Button
              variant="outline"
              className={`gap-2 border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] h-11 touch-target ${
                activeFilter === 'speed' 
                  ? 'border-[#0066CC] text-[#0066CC]' 
                  : 'text-[#1A1A1A]'
              }`}
              onClick={() => setActiveFilter(activeFilter === 'speed' ? null : 'speed')}
            >
              <Zap className="h-4 w-4" />
              <span className="hidden sm:inline">Fastest Speed</span>
              <span className="sm:hidden">Speed</span>
            </Button>
          </div>
        </div>
      </ErrorBoundary>

      {/* SECTION 3: Detailed Comparison */}
      <ErrorBoundary 
        fallbackTitle="Detailed comparison error" 
        fallbackMessage="The detailed model information couldn't load. The comparison table above still shows the key metrics."
      >
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-[#1A1A1A]">Detailed Comparison</h2>
          
          <div className="space-y-2">
            {models.map((model) => (
              <ErrorBoundary 
                key={model.name}
                fallbackTitle={`${model.name} details error`}
                fallbackMessage={`Couldn't load details for ${model.name}. Try the comparison table above.`}
              >
                <Collapsible
                  open={expandedModel === model.name}
                  onOpenChange={(isOpen) => setExpandedModel(isOpen ? model.name : null)}
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2 text-left font-normal p-4 h-auto bg-white border border-[#E5E7EB] hover:bg-[#F9FAFB]"
                    >
                      {expandedModel === model.name ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                      <span className="text-[#1A1A1A]">{model.name} Details</span>
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="bg-[#FAFAFA] p-6 border border-t-0 border-[#E5E7EB] space-y-4">
                      <div>
                        <h4 className="font-medium text-[#1A1A1A] mb-2">Strengths:</h4>
                        <ul className="space-y-1">
                          {model.strengths.map((strength, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-[#1A1A1A]">
                              <span>•</span>
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-[#1A1A1A] mb-2">Weaknesses:</h4>
                        <ul className="space-y-1">
                          {model.weaknesses.map((weakness, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-[#1A1A1A]">
                              <span>•</span>
                              <span>{weakness}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-[#1A1A1A] mb-2">Common use cases:</h4>
                        <ul className="space-y-1">
                          {model.useCases.map((useCase, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-[#1A1A1A]">
                              <span>•</span>
                              <span>{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Button
                        variant="link"
                        className="text-[#0066CC] p-0 h-auto font-normal"
                      >
                        View Examples
                      </Button>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </ErrorBoundary>
            ))}
          </div>
        </div>
      </ErrorBoundary>

      {/* SECTION 4: Help Me Decide */}
      <ErrorBoundary 
        fallbackTitle="Decision helper error" 
        fallbackMessage="The decision helper couldn't load. You can still select a model from the comparison table above."
      >
        <div className="space-y-4">
          <Card className="bg-white border border-[#E5E7EB] shadow-none" style={{ padding: '24px' }}>
            <div className="space-y-4">
              <h2 className="text-lg font-medium text-[#1A1A1A]">Help Me Decide</h2>
              
              <div className="space-y-4">
                <p className="text-[#1A1A1A]">What matters most for this task?</p>
                
                <RadioGroup value={priority} onValueChange={setPriority}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="accuracy" id="accuracy" />
                    <Label htmlFor="accuracy" className="text-[#1A1A1A] font-normal">
                      Accuracy - I need it to work perfectly
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cost" id="cost" />
                    <Label htmlFor="cost" className="text-[#1A1A1A] font-normal">
                      Cost - I want to minimize spending
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="speed" id="speed" />
                    <Label htmlFor="speed" className="text-[#1A1A1A] font-normal">
                      Speed - I need quick responses
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="security" id="security" />
                    <Label htmlFor="security" className="text-[#1A1A1A] font-normal">
                      Security - This handles sensitive data
                    </Label>
                  </div>
                </RadioGroup>
                
                {priority && (
                  <div className="mt-4 p-4 bg-[#F0F9FF] rounded-lg border border-[#0066CC]/20">
                    <p className="text-sm text-[#1A1A1A] mb-2">
                      <strong>Best match:</strong> {getBestMatchForPriority()?.name}
                    </p>
                    <Button 
                      className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
                      onClick={() => {
                        const bestMatch = getBestMatchForPriority();
                        if (bestMatch) {
                          onModelSelect?.(bestMatch.name);
                        }
                      }}
                    >
                      Use {getBestMatchForPriority()?.name}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </ErrorBoundary>
    </div>
  );
}