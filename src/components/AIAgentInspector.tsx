import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Slider } from './ui/slider';
import { 
  X, 
  Brain, 
  Eye, 
  Target, 
  CheckCircle, 
  TrendingUp,
  Play,
  Wrench,
  TestTube,
  BarChart3
} from 'lucide-react';

interface AIAgent {
  id: string;
  name: string;
  purpose: string;
  type: string;
  performance: {
    accuracy: number;
    speed: string;
    confidence: number;
    throughput: string;
  };
  reasoning: {
    steps: Array<{
      id: string;
      title: string;
      description: string;
      input: string;
      output: string;
      confidence: number;
      type: 'analysis' | 'decision' | 'prediction' | 'classification';
    }>;
    trainingData: {
      samples: number;
      sources: string[];
      lastUpdated: string;
    };
  };
  settings: {
    sensitivity: number;
    conservativeness: number;
    speed_vs_accuracy: number;
    human_review_threshold: number;
    explanation_detail: number;
  };
  examples: Array<{
    input: string;
    expectedOutput: string;
    actualOutput: string;
    confidence: number;
    reasoning: string;
    wasCorrect: boolean;
  }>;
}

export const AIAgentInspector: React.FC<{
  agent: AIAgent;
  onClose: () => void;
  onUpdate: (settings: any) => void;
}> = ({ agent, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('how-it-thinks');
  const [settings, setSettings] = useState(agent.settings);
  const [isTestingChanges, setIsTestingChanges] = useState(false);
  const [showReasoningFlow, setShowReasoningFlow] = useState(false);

  const getStepColor = (type: string) => {
    switch (type) {
      case 'analysis': return 'from-blue-500 to-blue-600';
      case 'decision': return 'from-green-500 to-green-600';
      case 'prediction': return 'from-purple-500 to-purple-600';
      case 'classification': return 'from-orange-500 to-orange-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStepIcon = (type: string) => {
    switch (type) {
      case 'analysis': return Eye;
      case 'decision': return Target;
      case 'prediction': return TrendingUp;
      case 'classification': return BarChart3;
      default: return Brain;
    }
  };

  const updateSetting = (key: string, value: number) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const testChanges = () => {
    setIsTestingChanges(true);
    setTimeout(() => {
      setIsTestingChanges(false);
      onUpdate(settings);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-hidden">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 border-b border-gray-200 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-lg">
              <Brain className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                🧠 {agent.name} - AI Brain Inspector
              </h1>
              <p className="text-xl text-gray-600">
                {agent.purpose} • {agent.type}
              </p>
            </div>
          </div>
          
          <Button onClick={onClose} variant="outline" size="lg">
            <X className="h-5 w-5 mr-2" />
            Close Inspector
          </Button>
        </div>
      </div>

      <div className="flex h-full pt-0">
        {/* MAIN CONTENT */}
        <div className="flex-1 overflow-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="how-it-thinks" className="text-base font-medium">
                🧠 How It Thinks
              </TabsTrigger>
              <TabsTrigger value="examples" className="text-base font-medium">
                📋 See Examples
              </TabsTrigger>
              <TabsTrigger value="tune-performance" className="text-base font-medium">
                ⚡ Tune Performance
              </TabsTrigger>
            </TabsList>

            {/* HOW IT THINKS TAB */}
            <TabsContent value="how-it-thinks" className="space-y-6">
              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Brain className="h-8 w-8 text-blue-600" />
                    <span>🧠 Step-by-Step Thinking Process</span>
                    <Button
                      onClick={() => setShowReasoningFlow(!showReasoningFlow)}
                      variant="outline"
                      size="sm"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {showReasoningFlow ? 'Pause' : 'Watch AI Think'}
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {agent.reasoning.steps.map((step, index) => {
                      const StepIcon = getStepIcon(step.type);
                      const isActive = showReasoningFlow;
                      
                      return (
                        <div key={step.id} className="relative">
                          <div className={`flex items-start space-x-4 p-6 rounded-xl border-2 transition-all ${
                            isActive 
                              ? 'border-blue-400 bg-blue-100 shadow-lg' 
                              : 'border-gray-200 bg-white'
                          }`}>
                            <div className={`w-12 h-12 bg-gradient-to-br ${getStepColor(step.type)} rounded-xl flex items-center justify-center shadow-lg`}>
                              <StepIcon className="h-6 w-6 text-white" />
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="text-xl font-bold text-gray-900">
                                  Step {index + 1}: {step.title}
                                </h4>
                                <Badge className={`${
                                  step.confidence >= 90 ? 'bg-green-500' :
                                  step.confidence >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                                } text-white text-sm px-3 py-1`}>
                                  {step.confidence}% confident
                                </Badge>
                              </div>
                              
                              <p className="text-lg text-gray-700 mb-4">{step.description}</p>
                              
                              <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                  <div className="text-sm font-medium text-gray-700 mb-2">📥 What I See:</div>
                                  <div className="text-sm text-gray-900 font-mono bg-white p-2 rounded border">
                                    {step.input}
                                  </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                  <div className="text-sm font-medium text-gray-700 mb-2">📤 What I Think:</div>
                                  <div className="text-sm text-gray-900 font-mono bg-white p-2 rounded border">
                                    {step.output}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* EXAMPLES TAB */}
            <TabsContent value="examples" className="space-y-6">
              <Card className="border-2 border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <TestTube className="h-8 w-8 text-green-600" />
                    <span>📋 Real Examples: See How It Performs</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-gray-600 text-lg">Examples of AI reasoning and performance would be shown here.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TUNE PERFORMANCE TAB */}
            <TabsContent value="tune-performance" className="space-y-6">
              <Card className="border-2 border-purple-200 bg-purple-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Wrench className="h-8 w-8 text-purple-600" />
                    <span>⚡ Tune AI Performance - Simple Controls</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">🎯 How Sensitive Should It Be?</h4>
                          <p className="text-gray-600">Higher = catches more issues, but might flag normal things</p>
                        </div>
                        <Badge variant="outline" className="text-lg px-4 py-2">
                          {settings.sensitivity > 75 ? 'Very Sensitive' :
                           settings.sensitivity > 50 ? 'Balanced' : 'Less Sensitive'}
                        </Badge>
                      </div>
                      <div className="space-y-4">
                        <Slider
                          value={[settings.sensitivity]}
                          onValueChange={([value]) => updateSetting('sensitivity', value)}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Might miss some issues</span>
                          <span className="font-medium">Current: {settings.sensitivity}%</span>
                          <span>Catches everything</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">🧪 Test Your Changes</h4>
                          <p className="text-gray-600">See how these settings would perform on recent examples</p>
                        </div>
                        <Button
                          onClick={testChanges}
                          disabled={isTestingChanges}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-4 font-bold"
                        >
                          {isTestingChanges ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Testing Changes...
                            </>
                          ) : (
                            <>
                              <TestTube className="h-5 w-5 mr-2" />
                              🚀 Test These Settings
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* SIDEBAR */}
        <div className="w-80 bg-gray-50 border-l border-gray-200 p-6 overflow-y-auto">
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg">⚡ Quick Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Overall Health:</span>
                  <Badge className="bg-green-500 text-white">Excellent</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Last Tuned:</span>
                  <span className="text-gray-900">2 days ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Items Processed:</span>
                  <span className="text-gray-900">2.3M today</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

interface AIAgent {
  id: string;
  name: string;
  purpose: string;
  type: string;
  performance: {
    accuracy: number;
    speed: string;
    confidence: number;
    throughput: string;
  };
  reasoning: {
    steps: Array<{
      id: string;
      title: string;
      description: string;
      input: string;
      output: string;
      confidence: number;
      type: 'analysis' | 'decision' | 'prediction' | 'classification';
    }>;
    trainingData: {
      samples: number;
      sources: string[];
      lastUpdated: string;
    };
  };
  settings: {
    sensitivity: number;
    conservativeness: number;
    speed_vs_accuracy: number;
    human_review_threshold: number;
    explanation_detail: number;
  };
  examples: Array<{
    input: string;
    expectedOutput: string;
    actualOutput: string;
    confidence: number;
    reasoning: string;
    wasCorrect: boolean;
  }>;
}

export const AIAgentInspector: React.FC<{
  agent: AIAgent;
  onClose: () => void;
  onUpdate: (settings: any) => void;
}> = ({ agent, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('how-it-thinks');
  const [settings, setSettings] = useState(agent.settings);
  const [isTestingChanges, setIsTestingChanges] = useState(false);
  const [showReasoningFlow, setShowReasoningFlow] = useState(false);
  const [selectedExample, setSelectedExample] = useState(0);

  const getStepColor = (type: string) => {
    switch (type) {
      case 'analysis': return 'from-blue-500 to-blue-600';
      case 'decision': return 'from-green-500 to-green-600';
      case 'prediction': return 'from-purple-500 to-purple-600';
      case 'classification': return 'from-orange-500 to-orange-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStepIcon = (type: string) => {
    switch (type) {
      case 'analysis': return Eye;
      case 'decision': return Target;
      case 'prediction': return TrendingUp;
      case 'classification': return BarChart3;
      default: return Brain;
    }
  };

  const updateSetting = (key: string, value: number) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const testChanges = () => {
    setIsTestingChanges(true);
    // Simulate testing
    setTimeout(() => {
      setIsTestingChanges(false);
      onUpdate(settings);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-hidden">
      {/* HEADER - Clear AI Brain Identity */}
      <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 border-b border-gray-200 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-lg">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                🧠 {agent.name} - AI Brain Inspector
              </h1>
              <p className="text-xl text-gray-600">
                {agent.purpose} • {agent.type}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Performance Indicators */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                <div className={`text-2xl font-bold ${
                  agent.performance.accuracy >= 95 ? 'text-green-600' :
                  agent.performance.accuracy >= 85 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {agent.performance.accuracy}%
                </div>
                <div className="text-xs text-gray-600">Accuracy</div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                <div className="text-2xl font-bold text-blue-600">
                  {agent.performance.speed}
                </div>
                <div className="text-xs text-gray-600">Speed</div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-gray-200 shadow-sm">
                <div className={`text-2xl font-bold ${
                  agent.performance.confidence >= 90 ? 'text-green-600' :
                  agent.performance.confidence >= 70 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {agent.performance.confidence}%
                </div>
                <div className="text-xs text-gray-600">Confidence</div>
              </div>
            </div>
            
            <Button onClick={onClose} variant="outline" size="lg">
              <X className="h-5 w-5 mr-2" />
              Close Inspector
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-full pt-0">
        {/* MAIN CONTENT */}
        <div className="flex-1 overflow-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="how-it-thinks" className="text-base font-medium">
                🧠 How It Thinks
              </TabsTrigger>
              <TabsTrigger value="examples" className="text-base font-medium">
                📋 See Examples
              </TabsTrigger>
              <TabsTrigger value="tune-performance" className="text-base font-medium">
                ⚡ Tune Performance
              </TabsTrigger>
              <TabsTrigger value="training-data" className="text-base font-medium">
                📚 Training Data
              </TabsTrigger>
            </TabsList>

            {/* HOW IT THINKS TAB */}
            <TabsContent value="how-it-thinks" className="space-y-6">
              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Brain className="h-8 w-8 text-blue-600" />
                    <span>🧠 Step-by-Step Thinking Process</span>
                    <Button
                      onClick={() => setShowReasoningFlow(!showReasoningFlow)}
                      variant="outline"
                      size="sm"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {showReasoningFlow ? 'Pause' : 'Watch AI Think'}
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {agent.reasoning.steps.map((step, index) => {
                      const StepIcon = getStepIcon(step.type);
                      const isActive = showReasoningFlow && index <= (showReasoningFlow ? agent.reasoning.steps.length : 0);
                      
                      return (
                        <div key={step.id} className="relative">
                          {/* Connection Line */}
                          {index < agent.reasoning.steps.length - 1 && (
                            <div className="absolute left-6 top-16 w-0.5 h-20 bg-gray-300"></div>
                          )}
                          
                          <div className={`flex items-start space-x-4 p-6 rounded-xl border-2 transition-all ${
                            isActive 
                              ? 'border-blue-400 bg-blue-100 shadow-lg' 
                              : 'border-gray-200 bg-white'
                          }`}>
                            {/* Step Icon */}
                            <div className={`w-12 h-12 bg-gradient-to-br ${getStepColor(step.type)} rounded-xl flex items-center justify-center shadow-lg ${
                              isActive ? 'animate-pulse' : ''
                            }`}>
                              <StepIcon className="h-6 w-6 text-white" />
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="text-xl font-bold text-gray-900">
                                  Step {index + 1}: {step.title}
                                </h4>
                                <Badge className={`${
                                  step.confidence >= 90 ? 'bg-green-500' :
                                  step.confidence >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                                } text-white text-sm px-3 py-1`}>
                                  {step.confidence}% confident
                                </Badge>
                              </div>
                              
                              <p className="text-lg text-gray-700 mb-4">{step.description}</p>
                              
                              <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                  <div className="text-sm font-medium text-gray-700 mb-2">📥 What I See:</div>
                                  <div className="text-sm text-gray-900 font-mono bg-white p-2 rounded border">
                                    {step.input}
                                  </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                  <div className="text-sm font-medium text-gray-700 mb-2">📤 What I Think:</div>
                                  <div className="text-sm text-gray-900 font-mono bg-white p-2 rounded border">
                                    {step.output}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* EXAMPLES TAB */}
            <TabsContent value="examples" className="space-y-6">
              <Card className="border-2 border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <TestTube className="h-8 w-8 text-green-600" />
                    <span>📋 Real Examples: See How It Performs</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4 mb-6">
                    {agent.examples.map((example, index) => (
                      <Button
                        key={index}
                        onClick={() => setSelectedExample(index)}
                        variant={selectedExample === index ? "default" : "outline"}
                        className={`${
                          example.wasCorrect 
                            ? 'border-green-300 hover:bg-green-50' 
                            : 'border-red-300 hover:bg-red-50'
                        }`}
                      >
                        Example {index + 1}
                        {example.wasCorrect ? (
                          <CheckCircle className="h-4 w-4 ml-2 text-green-600" />
                        ) : (
                          <AlertCircle className="h-4 w-4 ml-2 text-red-600" />
                        )}
                      </Button>
                    ))}
                  </div>

                  {agent.examples[selectedExample] && (
                    <div className="space-y-6">
                      <div className={`p-6 rounded-xl border-2 ${
                        agent.examples[selectedExample].wasCorrect 
                          ? 'border-green-300 bg-green-100' 
                          : 'border-red-300 bg-red-100'
                      }`}>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-xl font-bold text-gray-900">
                            Example {selectedExample + 1} Results
                          </h4>
                          <div className="flex items-center space-x-3">
                            <Badge className={`${
                              agent.examples[selectedExample].wasCorrect 
                                ? 'bg-green-500' : 'bg-red-500'
                            } text-white text-lg px-4 py-2`}>
                              {agent.examples[selectedExample].wasCorrect ? '✅ CORRECT' : '❌ INCORRECT'}
                            </Badge>
                            <Badge variant="outline" className="text-lg px-4 py-2">
                              {agent.examples[selectedExample].confidence}% confident
                            </Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-6">
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <div className="text-base font-medium text-gray-700 mb-3">📥 Input Given:</div>
                            <div className="text-base text-gray-900 p-3 bg-gray-50 rounded border">
                              {agent.examples[selectedExample].input}
                            </div>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <div className="text-base font-medium text-gray-700 mb-3">🎯 Should Have Said:</div>
                            <div className="text-base text-gray-900 p-3 bg-gray-50 rounded border">
                              {agent.examples[selectedExample].expectedOutput}
                            </div>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <div className="text-base font-medium text-gray-700 mb-3">🤖 Actually Said:</div>
                            <div className={`text-base p-3 rounded border ${
                              agent.examples[selectedExample].wasCorrect 
                                ? 'text-green-900 bg-green-50 border-green-200' 
                                : 'text-red-900 bg-red-50 border-red-200'
                            }`}>
                              {agent.examples[selectedExample].actualOutput}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 bg-white rounded-lg p-4 border border-gray-200">
                          <div className="text-base font-medium text-gray-700 mb-3">🧠 AI's Reasoning:</div>
                          <div className="text-base text-gray-900 leading-relaxed">
                            {agent.examples[selectedExample].reasoning}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* TUNE PERFORMANCE TAB */}
            <TabsContent value="tune-performance" className="space-y-6">
              <Card className="border-2 border-purple-200 bg-purple-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Wrench className="h-8 w-8 text-purple-600" />
                    <span>⚡ Tune AI Performance - Simple Controls</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {/* Sensitivity Control */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">🎯 How Sensitive Should It Be?</h4>
                          <p className="text-gray-600">Higher = catches more issues, but might flag normal things</p>
                        </div>
                        <Badge variant="outline" className="text-lg px-4 py-2">
                          {settings.sensitivity > 75 ? 'Very Sensitive' :
                           settings.sensitivity > 50 ? 'Balanced' : 'Less Sensitive'}
                        </Badge>
                      </div>
                      <div className="space-y-4">
                        <Slider
                          value={[settings.sensitivity]}
                          onValueChange={([value]) => updateSetting('sensitivity', value)}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Might miss some issues</span>
                          <span className="font-medium">Current: {settings.sensitivity}%</span>
                          <span>Catches everything</span>
                        </div>
                      </div>
                    </div>

                    {/* Speed vs Accuracy */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">⚡ Speed vs Accuracy Trade-off</h4>
                          <p className="text-gray-600">Faster processing or more careful analysis?</p>
                        </div>
                        <Badge variant="outline" className="text-lg px-4 py-2">
                          {settings.speed_vs_accuracy > 75 ? 'Speed Focused' :
                           settings.speed_vs_accuracy > 25 ? 'Balanced' : 'Accuracy Focused'}
                        </Badge>
                      </div>
                      <div className="space-y-4">
                        <Slider
                          value={[settings.speed_vs_accuracy]}
                          onValueChange={([value]) => updateSetting('speed_vs_accuracy', value)}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>More Accurate (Slower)</span>
                          <span className="font-medium">Current: {settings.speed_vs_accuracy}%</span>
                          <span>Faster (Less Careful)</span>
                        </div>
                      </div>
                    </div>

                    {/* Human Review Threshold */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">👥 When Should Humans Review?</h4>
                          <p className="text-gray-600">Set confidence threshold for human review</p>
                        </div>
                        <Badge variant="outline" className="text-lg px-4 py-2">
                          {settings.human_review_threshold > 80 ? 'Very Careful' :
                           settings.human_review_threshold > 60 ? 'Balanced' : 'AI Decides More'}
                        </Badge>
                      </div>
                      <div className="space-y-4">
                        <Slider
                          value={[settings.human_review_threshold]}
                          onValueChange={([value]) => updateSetting('human_review_threshold', value)}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>AI decides most things</span>
                          <span className="font-medium">Review when < {settings.human_review_threshold}% confident</span>
                          <span>Humans review often</span>
                        </div>
                      </div>
                    </div>

                    {/* Test Changes Button */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">🧪 Test Your Changes</h4>
                          <p className="text-gray-600">See how these settings would perform on recent examples</p>
                        </div>
                        <Button
                          onClick={testChanges}
                          disabled={isTestingChanges}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-4 font-bold"
                        >
                          {isTestingChanges ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Testing Changes...
                            </>
                          ) : (
                            <>
                              <TestTube className="h-5 w-5 mr-2" />
                              🚀 Test These Settings
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TRAINING DATA TAB */}
            <TabsContent value="training-data" className="space-y-6">
              <Card className="border-2 border-orange-200 bg-orange-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Database className="h-8 w-8 text-orange-600" />
                    <span>📚 What This AI Learned From</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Training Overview */}
                    <div className="grid grid-cols-3 gap-6">
                      <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                        <div className="text-3xl font-bold text-orange-600 mb-2">
                          {agent.reasoning.trainingData.samples.toLocaleString()}
                        </div>
                        <div className="text-lg text-gray-700">Training Examples</div>
                        <div className="text-sm text-gray-600 mt-1">
                          More examples = smarter AI
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-2">
                          {agent.reasoning.trainingData.sources.length}
                        </div>
                        <div className="text-lg text-gray-700">Data Sources</div>
                        <div className="text-sm text-gray-600 mt-1">
                          Diverse sources = better AI
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                          {agent.reasoning.trainingData.lastUpdated}
                        </div>
                        <div className="text-lg text-gray-700">Last Updated</div>
                        <div className="text-sm text-gray-600 mt-1">
                          Fresh data = current AI
                        </div>
                      </div>
                    </div>

                    {/* Data Sources */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                      <h4 className="text-xl font-bold text-gray-900 mb-4">📂 Where the Training Data Came From:</h4>
                      <div className="space-y-3">
                        {agent.reasoning.trainingData.sources.map((source, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                              <Database className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">{source}</div>
                              <div className="text-sm text-gray-600">
                                Contributed to AI's understanding of patterns and decisions
                              </div>
                            </div>
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                      <h4 className="text-xl font-bold text-blue-900 mb-4">💡 Recommendations to Improve This AI:</h4>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <TrendingUp className="h-6 w-6 text-green-600 mt-1" />
                          <div>
                            <div className="font-medium text-blue-900">Add More Recent Examples</div>
                            <div className="text-blue-700">Training with latest data would improve accuracy by ~3-5%</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <Target className="h-6 w-6 text-orange-600 mt-1" />
                          <div>
                            <div className="font-medium text-blue-900">Focus on Edge Cases</div>
                            <div className="text-blue-700">More examples of unusual situations would reduce human review needs</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <Sparkles className="h-6 w-6 text-purple-600 mt-1" />
                          <div>
                            <div className="font-medium text-blue-900">Quality Over Quantity</div>
                            <div className="text-blue-700">Current training set is well-balanced and comprehensive</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* SIDEBAR - Quick Actions & Status */}
        <div className="w-80 bg-gray-50 border-l border-gray-200 p-6 overflow-y-auto">
          <div className="space-y-6">
            {/* Quick Status */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg">⚡ Quick Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Overall Health:</span>
                    <Badge className="bg-green-500 text-white">Excellent</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Last Tuned:</span>
                    <span className="text-gray-900">2 days ago</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Items Processed:</span>
                    <span className="text-gray-900">2.3M today</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg">🚀 Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Monitor className="h-4 w-4 mr-2" />
                    View Live Performance
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset to Defaults
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Get Expert Help
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Performance Trends */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg">📈 Recent Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 text-sm">Accuracy:</span>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-green-600 font-medium">+2.1%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 text-sm">Speed:</span>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-green-600 font-medium">+15%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 text-sm">Human Reviews:</span>
                    <div className="flex items-center space-x-1">
                      <TrendingDown className="h-4 w-4 text-green-500" />
                      <span className="text-green-600 font-medium">-12%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};