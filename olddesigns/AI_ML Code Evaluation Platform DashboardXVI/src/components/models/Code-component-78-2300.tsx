import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import {
  Target,
  Brain,
  CheckCircle2,
  AlertCircle,
  XCircle,
  DollarSign,
  Zap,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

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

  const getSecurityIcon = (security: string) => {
    switch (security) {
      case 'yes':
        return <CheckCircle2 className="h-4 w-4 text-[#059669]" />;
      case 'sometimes':
        return <AlertCircle className="h-4 w-4 text-[#D97706]" />;
      case 'rarely':
        return <XCircle className="h-4 w-4 text-[#DC2626]" />;
      default:
        return null;
    }
  };

  const getSecurityText = (security: string) => {
    switch (security) {
      case 'yes':
        return 'Yes';
      case 'sometimes':
        return 'Sometimes';
      case 'rarely':
        return 'Rarely';
      default:
        return '-';
    }
  };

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
          <Brain className="h-12 w-12 text-[#E5E7EB] mx-auto mb-4" />
          <h2 className="text-xl text-[#1A1A1A] mb-2">Select a task to see AI recommendations</h2>
          <p className="text-sm text-[#6B7280] mb-6">
            Choose what you're building and we'll show you which AI models work best for that specific task.
          </p>
          <Button 
            className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'task-selector' }));
            }}
          >
            Select a task
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* PAGE HEADER */}
      <div className="space-y-2">
        <h1 className="text-2xl font-normal text-[#1A1A1A]">
          Pick the best AI for: {taskType}
        </h1>
        <p className="text-sm font-normal text-[#6B7280]">
          We tested how each AI handles tasks like yours
        </p>
      </div>

      {/* SECTION 1: Recommendation Card */}
      {showRecommendation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="bg-white border-2 border-[#059669] shadow-none" style={{ padding: '24px' }}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-[#059669]" />
                <span className="text-lg font-medium text-[#059669]">Recommended</span>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-semibold text-[#1A1A1A]">{recommendedModel.name}</h2>
                <p className="text-lg text-[#6B7280]">Best for your task type</p>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-base font-medium text-[#1A1A1A]">Why we recommend this:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-[#1A1A1A]">
                    <span className="text-lg">•</span>
                    <span>Highest success rate ({recommendedModel.successRate}%)</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#1A1A1A]">
                    <span className="text-lg">•</span>
                    <span>Handles security correctly</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#1A1A1A]">
                    <span className="text-lg">•</span>
                    <span>Worth the extra cost for critical code</span>
                  </li>
                </ul>
              </div>
              
              <p className="text-[#6B7280]">
                Cost: ${recommendedModel.cost.toFixed(2)} per request • Speed: {recommendedModel.speed}
              </p>
              
              <div className="flex gap-4 pt-2">
                <Button 
                  className="bg-[#0066CC] hover:bg-[#0052A3] text-white"
                  onClick={() => onModelSelect?.(recommendedModel.name)}
                >
                  Use {recommendedModel.name}
                </Button>
                <Button 
                  variant="link" 
                  className="text-[#0066CC] p-0 h-auto font-normal"
                  onClick={() => setShowRecommendation(false)}
                >
                  Compare all options
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* SECTION 2: Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Model Comparison</h2>
        
        <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="text-left py-3 px-4 text-sm font-medium text-[#6B7280]">Model</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#6B7280]">Success Rate</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#6B7280]">Security</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#6B7280]">Cost</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#6B7280]">Speed</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-[#6B7280]">Best For</th>
              </tr>
            </thead>
            <tbody>
              {getSortedModels().map((model, index) => (
                <tr 
                  key={model.name}
                  className={`border-b border-[#E5E7EB] hover:bg-[#FAFAFA] cursor-pointer ${
                    index % 2 === 1 ? 'bg-[#FAFAFA]' : 'bg-white'
                  }`}
                  onClick={() => onModelSelect?.(model.name)}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-[#6B7280]" />
                      <span className="text-sm font-normal text-[#1A1A1A]">{model.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-normal text-[#1A1A1A]">{model.successRate}%</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {getSecurityIcon(model.security)}
                      <span className="text-sm font-normal text-[#1A1A1A]">
                        {getSecurityText(model.security)}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-normal text-[#1A1A1A]">${model.cost.toFixed(2)}</td>
                  <td className="py-3 px-4 text-sm font-normal text-[#1A1A1A]">{model.speed}</td>
                  <td className="py-3 px-4 text-sm font-normal text-[#1A1A1A]">{model.bestFor}</td>
                </tr>
              ))}
              <tr className="bg-[#F9FAFB]">
                <td className="py-3 px-4 text-xs font-normal text-[#6B7280]">Total for 100 requests:</td>
                <td className="py-3 px-4 text-xs font-normal text-[#6B7280]">-</td>
                <td className="py-3 px-4 text-xs font-normal text-[#6B7280]">-</td>
                <td className="py-3 px-4 text-xs font-normal text-[#6B7280]">${totalCostFor100.toFixed(2)}</td>
                <td className="py-3 px-4 text-xs font-normal text-[#6B7280]">-</td>
                <td className="py-3 px-4 text-xs font-normal text-[#6B7280]">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* SECTION 3: Quick Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Quick Filters</h2>
        
        <div className="flex gap-4">
          <Button
            variant="outline"
            className={`gap-2 border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] ${
              activeFilter === 'performance' 
                ? 'border-[#0066CC] text-[#0066CC]' 
                : 'text-[#1A1A1A]'
            }`}
            onClick={() => setActiveFilter(activeFilter === 'performance' ? null : 'performance')}
          >
            <Target className="h-4 w-4" />
            Best Performance
          </Button>
          
          <Button
            variant="outline"
            className={`gap-2 border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] ${
              activeFilter === 'cost' 
                ? 'border-[#0066CC] text-[#0066CC]' 
                : 'text-[#1A1A1A]'
            }`}
            onClick={() => setActiveFilter(activeFilter === 'cost' ? null : 'cost')}
          >
            <DollarSign className="h-4 w-4" />
            Lowest Cost
          </Button>
          
          <Button
            variant="outline"
            className={`gap-2 border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] ${
              activeFilter === 'speed' 
                ? 'border-[#0066CC] text-[#0066CC]' 
                : 'text-[#1A1A1A]'
            }`}
            onClick={() => setActiveFilter(activeFilter === 'speed' ? null : 'speed')}
          >
            <Zap className="h-4 w-4" />
            Fastest Speed
          </Button>
        </div>
      </motion.div>

      {/* SECTION 4: Detailed Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-xl font-medium text-[#1A1A1A]">Detailed Comparison</h2>
        
        <div className="space-y-2">
          {models.map((model) => (
            <Collapsible
              key={model.name}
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
                    View code examples
                  </Button>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </motion.div>

      {/* SECTION 5: Help Me Decide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="space-y-4"
      >
        <Card className="bg-white border border-[#E5E7EB] shadow-none" style={{ padding: '24px' }}>
          <div className="space-y-4">
            <h2 className="text-xl font-medium text-[#1A1A1A]">Help Me Decide</h2>
            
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
      </motion.div>
    </div>
  );
}