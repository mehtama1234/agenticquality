import { useState, useEffect } from 'react';
import * as React from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { 
  CheckCircle2,
  RotateCcw,
  Compass,
  Navigation,
  Route,
  ArrowRight,
  ChevronRight,
  History,
  Eye,
  Bot,
  Zap,
  Shield,
  Target,
  DollarSign,
  Timer,
  Code,
  Brain,
  FileSearch,
  MessageSquare,
  Gauge,
  Award,
  Plus,
  Wrench,
  AlertCircle
} from 'lucide-react';
import { useModelRecommendations, ModelRecommendation } from './hooks/useModelRecommendations';

// Decision Tree Data
const decisionTree = {
  start: {
    question: "What's your primary goal?",
    options: [
      { text: "Maximum Accuracy", next: "accuracy", icon: Target },
      { text: "Cost Efficiency", next: "cost", icon: DollarSign },
      { text: "Speed & Performance", next: "speed", icon: Zap },
      { text: "Security Analysis", next: "security", icon: Shield },
      { text: "Code Generation", next: "coding", icon: Code }
    ]
  },
  accuracy: {
    question: "What type of analysis is most important?",
    options: [
      { text: "Complex Reasoning", next: "reasoning", icon: Brain },
      { text: "Code Review", next: "code_review", icon: FileSearch },
      { text: "General Analysis", next: "general", icon: MessageSquare }
    ]
  },
  cost: {
    question: "What's your budget priority?",
    options: [
      { text: "Lowest cost per token", next: "ultra_budget", icon: DollarSign },
      { text: "Good value balance", next: "value", icon: Gauge },
      { text: "Quality over cost", next: "quality_budget", icon: Award }
    ]
  },
  speed: {
    question: "How fast do you need responses?",
    options: [
      { text: "Under 2 seconds", next: "ultra_fast", icon: Zap },
      { text: "Under 5 seconds", next: "fast", icon: Timer },
      { text: "Quality over speed", next: "balanced_speed", icon: Gauge }
    ]
  },
  security: {
    question: "What security aspect matters most?",
    options: [
      { text: "Vulnerability Detection", next: "vuln_detection", icon: Shield },
      { text: "Code Safety", next: "code_safety", icon: CheckCircle2 },
      { text: "Compliance Checking", next: "compliance", icon: FileSearch }
    ]
  },
  coding: {
    question: "What programming task?",
    options: [
      { text: "New Code Creation", next: "code_creation", icon: Plus },
      { text: "Code Optimization", next: "code_optimization", icon: Wrench },
      { text: "Bug Fixing", next: "bug_fixing", icon: AlertCircle }
    ]
  },
  // Final recommendations
  reasoning: {
    result: {
      model: "Claude-3 Opus",
      reason: "Best for complex reasoning tasks with superior logical thinking capabilities.",
      confidence: 95,
      metrics: { accuracy: 91, reasoning: 94, cost: 25 }
    }
  },
  code_review: {
    result: {
      model: "GPT-4 Turbo",
      reason: "Excellent at detailed code analysis with comprehensive understanding of multiple languages.",
      confidence: 92,
      metrics: { accuracy: 89, code_understanding: 93, cost: 60 }
    }
  },
  general: {
    result: {
      model: "GPT-4",
      reason: "Most well-rounded model for general analysis tasks across all domains.",
      confidence: 88,
      metrics: { accuracy: 87, versatility: 92, cost: 45 }
    }
  },
  ultra_budget: {
    result: {
      model: "Gemini Pro",
      reason: "Most cost-effective option while maintaining decent quality for most tasks.",
      confidence: 85,
      metrics: { cost_efficiency: 95, accuracy: 80, speed: 85 }
    }
  },
  value: {
    result: {
      model: "Claude-3 Sonnet",
      reason: "Perfect balance of quality and cost, excellent for regular production use.",
      confidence: 91,
      metrics: { value: 92, accuracy: 85, cost: 70 }
    }
  },
  quality_budget: {
    result: {
      model: "Claude-3 Opus",
      reason: "Highest quality available, worth the premium for critical applications.",
      confidence: 94,
      metrics: { quality: 95, accuracy: 91, cost: 25 }
    }
  },
  ultra_fast: {
    result: {
      model: "GPT-3.5 Turbo",
      reason: "Fastest response times with good enough quality for real-time applications.",
      confidence: 87,
      metrics: { speed: 95, response_time: 1.8, cost: 85 }
    }
  },
  fast: {
    result: {
      model: "Gemini Pro",
      reason: "Fast responses with good quality and excellent cost efficiency.",
      confidence: 89,
      metrics: { speed: 85, response_time: 3.2, cost: 90 }
    }
  },
  balanced_speed: {
    result: {
      model: "GPT-4 Turbo",
      reason: "Good balance of speed and quality for production applications.",
      confidence: 90,
      metrics: { speed: 78, quality: 89, balance: 92 }
    }
  },
  vuln_detection: {
    result: {
      model: "Claude-3 Sonnet",
      reason: "Excellent at identifying security vulnerabilities with detailed explanations.",
      confidence: 93,
      metrics: { security: 92, vulnerability_detection: 95, accuracy: 85 }
    }
  },
  code_safety: {
    result: {
      model: "Claude-3 Opus",
      reason: "Best at ensuring code safety and identifying potential risks.",
      confidence: 94,
      metrics: { safety: 96, risk_assessment: 93, accuracy: 91 }
    }
  },
  compliance: {
    result: {
      model: "GPT-4",
      reason: "Strong at compliance checking with broad knowledge of standards.",
      confidence: 88,
      metrics: { compliance: 90, standards_knowledge: 92, accuracy: 87 }
    }
  },
  code_creation: {
    result: {
      model: "GPT-4 Turbo",
      reason: "Excellent at generating clean, well-structured code across languages.",
      confidence: 91,
      metrics: { code_generation: 93, creativity: 89, efficiency: 87 }
    }
  },
  code_optimization: {
    result: {
      model: "Claude-3 Sonnet",
      reason: "Great at optimizing existing code while maintaining readability.",
      confidence: 89,
      metrics: { optimization: 91, maintainability: 88, performance: 85 }
    }
  },
  bug_fixing: {
    result: {
      model: "GPT-4",
      reason: "Superior debugging capabilities with detailed error analysis.",
      confidence: 90,
      metrics: { debugging: 92, error_analysis: 94, accuracy: 87 }
    }
  }
};

// Quick preset recommendations
const quickPresets = [
  {
    id: "security",
    title: "Best for Security Analysis",
    subtitle: "Vulnerability detection & code safety",
    icon: Shield,
    model: "Claude-3 Sonnet",
    reasoning: "Superior security analysis with detailed vulnerability explanations",
    metrics: { security: 92, accuracy: 85, cost: 70 },
    color: "text-[#DC2626]"
  },
  {
    id: "cost",
    title: "Most Cost Effective", 
    subtitle: "Budget-friendly with good quality",
    icon: DollarSign,
    model: "Gemini Pro",
    reasoning: "Best value for money with 95% cost efficiency rating",
    metrics: { cost_efficiency: 95, accuracy: 80, speed: 85 },
    color: "text-[#059669]"
  },
  {
    id: "accuracy",
    title: "Highest Accuracy",
    subtitle: "Maximum precision for critical tasks",
    icon: Target,
    model: "GPT-4",
    reasoning: "Industry-leading accuracy across all evaluation dimensions",
    metrics: { accuracy: 87, reliability: 95, versatility: 92 },
    color: "text-[#0066CC]"
  },
  {
    id: "speed",
    title: "Fastest Response",
    subtitle: "Real-time applications & quick results",
    icon: Zap,
    model: "GPT-3.5 Turbo",
    reasoning: "Sub-2 second response times with reliable performance",
    metrics: { speed: 95, response_time: 1.8, availability: 99 },
    color: "text-[#D97706]"
  }
];

interface GPSNavigatorProps {
  onModelSelect?: (model: string) => void;
  onCompareModels?: (models: string[]) => void;
}

export function GPSNavigator({ onModelSelect, onCompareModels }: GPSNavigatorProps) {
  const [currentStep, setCurrentStep] = useState('start');
  const [navigationPath, setNavigationPath] = useState<string[]>(['start']);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  
  const { recentRecommendations, saveRecommendation } = useModelRecommendations();

  const handleStepChange = (nextStep: string) => {
    setCurrentStep(nextStep);
    setNavigationPath(prev => [...prev, nextStep]);
  };

  const startOver = () => {
    setCurrentStep('start');
    setNavigationPath(['start']);
    setSelectedPreset(null);
  };

  const handlePresetSelect = (preset: typeof quickPresets[0]) => {
    setSelectedPreset(preset.id);
    const recommendation: ModelRecommendation = {
      model: preset.model,
      reason: preset.reasoning,
      confidence: 90,
      metrics: preset.metrics,
      timestamp: new Date().toISOString(),
      source: 'preset'
    };
    saveRecommendation(recommendation);
  };

  const currentNode = decisionTree[currentStep as keyof typeof decisionTree];
  const isResult = 'result' in currentNode;

  if (isResult && currentNode.result) {
    const recommendation: ModelRecommendation = {
      ...currentNode.result,
      timestamp: new Date().toISOString(),
      source: 'decision_tree',
      path: navigationPath
    };
    
    // Save recommendation when result is shown
    useEffect(() => {
      saveRecommendation(recommendation);
    }, []);

    return (
      <Card className="p-6">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#059669]/10 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-[#059669]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1A1A1A]">Recommendation Found</h3>
                <p className="text-sm text-[#6B7280]">Based on your requirements</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={startOver}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Start Over
            </Button>
          </div>

          {/* Navigation Path */}
          <div className="flex items-center gap-2 text-sm text-[#6B7280] flex-wrap">
            <Compass className="h-4 w-4" />
            <span>Path:</span>
            {navigationPath.map((step, index) => (
              <React.Fragment key={step}>
                {index > 0 && <ChevronRight className="h-3 w-3" />}
                <span className="px-2 py-1 bg-[#E5E7EB] rounded text-xs">
                  {step === 'start' ? 'Start' : step.replace('_', ' ')}
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* Recommendation */}
          <div className="bg-gradient-to-r from-[#0066CC]/5 to-[#0066CC]/10 p-6 rounded-lg border border-[#E5E7EB]">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-lg font-semibold text-[#0066CC]">
                  {recommendation.model}
                </h4>
                <p className="text-[#0052A3] mt-1">
                  {recommendation.reason}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-[#0066CC]">
                  {recommendation.confidence}%
                </div>
                <div className="text-xs text-[#6B7280]">Confidence</div>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(recommendation.metrics).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="font-semibold text-lg text-[#1A1A1A]">{value}%</div>
                  <div className="text-xs text-[#6B7280] capitalize">
                    {key.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <Button 
                className="flex-1 bg-[#0066CC] hover:bg-[#0052A3] text-[#FFFFFF]"
                onClick={() => onModelSelect?.(recommendation.model)}
              >
                Select This Model
              </Button>
              <Button 
                variant="outline"
                onClick={() => onCompareModels?.([recommendation.model])}
              >
                Compare Options
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0066CC]/10 rounded-lg">
              <Navigation className="h-5 w-5 text-[#0066CC]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1A1A1A]">AI Model GPS</h3>
              <p className="text-sm text-[#6B7280]">Find the perfect model for your use case</p>
            </div>
          </div>
          {navigationPath.length > 1 && (
            <Button variant="outline" size="sm" onClick={startOver}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Start Over
            </Button>
          )}
        </div>

        {/* Quick Presets */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2 text-[#1A1A1A]">
            <Zap className="h-4 w-4" />
            Quick Presets
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {quickPresets.map((preset) => (
              <Button
                key={preset.id}
                variant={selectedPreset === preset.id ? "default" : "outline"}
                className="p-4 h-auto justify-start"
                onClick={() => handlePresetSelect(preset)}
              >
                <div className="flex items-center gap-3 w-full">
                  <preset.icon className={`h-5 w-5 ${preset.color}`} />
                  <div className="text-left flex-1">
                    <div className="font-medium text-[#1A1A1A]">{preset.title}</div>
                    <div className="text-xs text-[#6B7280]">{preset.subtitle}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </div>
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Decision Tree */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2 text-[#1A1A1A]">
            <Route className="h-4 w-4" />
            Interactive Decision Tree
          </h4>
          
          {currentNode && 'question' in currentNode && (
            <div className="space-y-4">
              <div className="text-center p-4 bg-[#E5E7EB]/50 rounded-lg">
                <h5 className="font-medium mb-2 text-[#1A1A1A]">{currentNode.question}</h5>
                <p className="text-sm text-[#6B7280]">Choose the option that best fits your needs</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentNode.options.map((option) => (
                  <Button
                    key={option.next}
                    variant="outline"
                    className="p-4 h-auto justify-start hover:bg-[#0066CC]/5"
                    onClick={() => handleStepChange(option.next)}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <option.icon className="h-5 w-5 text-[#0066CC]" />
                      <span className="text-left flex-1 text-[#1A1A1A]">{option.text}</span>
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recent Recommendations */}
        {recentRecommendations.length > 0 && (
          <>
            <Separator />
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2 text-[#1A1A1A]">
                <History className="h-4 w-4" />
                Recent Recommendations
              </h4>
              <div className="space-y-2">
                {recentRecommendations.slice(0, 3).map((rec, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-[#E5E7EB]/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Bot className="h-4 w-4 text-[#6B7280]" />
                      <div>
                        <div className="font-medium text-sm text-[#1A1A1A]">{rec.model}</div>
                        <div className="text-xs text-[#6B7280]">
                          {rec.source === 'preset' ? 'Quick Preset' : 'Decision Tree'} • {rec.confidence}% confidence
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}