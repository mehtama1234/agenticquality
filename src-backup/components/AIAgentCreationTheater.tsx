import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { 
  X, 
  Brain, 
  Sparkles, 
  Play, 
  CheckCircle, 
  AlertCircle, 
  Cpu, 
  Database, 
  TestTube, 
  Users,
  Eye,
  Building,
  Rocket,
  Activity,
  FileCode,
  Network,
  Shield
} from 'lucide-react';

interface BuildingBlock {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  isAssembled: boolean;
  description: string;
  size: number;
}

interface TestResult {
  test: string;
  result: 'pass' | 'fail' | 'running';
  details: string;
  score?: number;
}

export const AIAgentCreationTheater: React.FC<{
  onClose: () => void;
}> = ({ onClose }) => {
  const [buildingStage, setBuildingStage] = useState<'assembling' | 'testing' | 'complete'>('assembling');
  const [progress, setProgress] = useState(0);
  const [testInput, setTestInput] = useState('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [buildingBlocks, setBuildingBlocks] = useState<BuildingBlock[]>([]);
  const [currentTask, setCurrentTask] = useState('Initializing AI architecture...');
  const [linesGenerated, setLinesGenerated] = useState(0);
  const [functionsCreated, setFunctionsCreated] = useState(0);
  const [testsGenerated, setTestsGenerated] = useState(0);

  const initialBlocks: BuildingBlock[] = [
    { 
      id: 'core', 
      name: 'Neural Core', 
      icon: Brain, 
      color: 'from-purple-500 to-purple-700', 
      x: 50, y: 50, 
      targetX: 350, targetY: 200, 
      isAssembled: false,
      description: 'Deep learning transformer architecture',
      size: 60
    },
    { 
      id: 'vision', 
      name: 'Computer Vision', 
      icon: Eye, 
      color: 'from-blue-500 to-blue-700', 
      x: 650, y: 80, 
      targetX: 400, targetY: 150, 
      isAssembled: false,
      description: 'Advanced image pattern recognition',
      size: 50
    },
    { 
      id: 'processor', 
      name: 'Data Engine', 
      icon: Cpu, 
      color: 'from-green-500 to-green-700', 
      x: 50, y: 400, 
      targetX: 300, targetY: 200, 
      isAssembled: false,
      description: 'High-speed tensor processing',
      size: 55
    },
    { 
      id: 'memory', 
      name: 'Knowledge Base', 
      icon: Database, 
      color: 'from-orange-500 to-orange-700', 
      x: 650, y: 380, 
      targetX: 400, targetY: 250, 
      isAssembled: false,
      description: 'Contextual memory systems',
      size: 45
    }
  ];

  const taskProgression = [
    { threshold: 5, task: '🧠 Initializing neural architecture foundations...' },
    { threshold: 15, task: '🔍 Loading pre-trained vision models...' },
    { threshold: 30, task: '⚡ Configuring high-speed processing pipelines...' },
    { threshold: 45, task: '🎯 Training pattern recognition algorithms...' },
    { threshold: 60, task: '🔧 Optimizing inference performance...' },
    { threshold: 75, task: '🌐 Establishing secure API connections...' },
    { threshold: 85, task: '🧪 Running comprehensive validation tests...' },
    { threshold: 95, task: '🚀 Finalizing deployment configuration...' },
    { threshold: 100, task: '✅ AI Helper construction complete!' }
  ];

  useEffect(() => {
    if (buildingStage === 'assembling') {
      setBuildingBlocks(initialBlocks);
      
      // Animate progress and metrics
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + 1.2;
          
          // Update metrics based on progress
          setLinesGenerated(Math.floor(newProgress * 473.82));
          setFunctionsCreated(Math.floor(newProgress * 1.56));
          setTestsGenerated(Math.floor(newProgress * 0.89));
          
          // Update current task
          const currentTaskInfo = taskProgression.reverse().find(t => newProgress >= t.threshold);
          if (currentTaskInfo) {
            setCurrentTask(currentTaskInfo.task);
          }
          
          if (newProgress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => setBuildingStage('testing'), 2000);
            return 100;
          }
          return newProgress;
        });
      }, 80);

      // Animate building blocks assembly
      const animationInterval = setInterval(() => {
        setBuildingBlocks(prev => prev.map(block => {
          if (!block.isAssembled) {
            const newX = block.x + (block.targetX - block.x) * 0.06;
            const newY = block.y + (block.targetY - block.y) * 0.06;
            const isAssembled = Math.abs(newX - block.targetX) < 10 && Math.abs(newY - block.targetY) < 10;
            
            return {
              ...block,
              x: isAssembled ? block.targetX : newX,
              y: isAssembled ? block.targetY : newY,
              isAssembled
            };
          }
          return block;
        }));
      }, 50);

      return () => {
        clearInterval(progressInterval);
        clearInterval(animationInterval);
      };
    }
  }, [buildingStage]);

  const runTest = () => {
    if (!testInput.trim()) {
      setTestInput('Analyze medical scan patterns and detect anomalies in emergency radiology workflow');
    }
    
    const testCases: TestResult[] = [
      { test: 'Pattern Recognition Accuracy', result: 'running', details: 'Testing on 50,000 medical scan samples...', score: 0 },
      { test: 'Real-time Processing Speed', result: 'running', details: 'Measuring inference latency under load...', score: 0 },
      { test: 'Edge Case Handling', result: 'running', details: 'Evaluating rare condition detection...', score: 0 },
      { test: 'Integration Compatibility', result: 'running', details: 'Testing hospital system integration...', score: 0 },
      { test: 'Safety Validation', result: 'running', details: 'Verifying medical safety protocols...', score: 0 }
    ];
    
    setTestResults(testCases);
    
    // Simulate test execution with realistic results
    testCases.forEach((test, index) => {
      setTimeout(() => {
        setTestResults(prev => prev.map((t, i) => {
          if (i === index) {
            const scores = [98, 96, 94, 99, 97]; // Mostly high scores
            return {
              ...t,
              result: 'pass',
              details: `✅ Passed with ${scores[index]}% success rate`,
              score: scores[index]
            };
          }
          return t;
        }));
      }, (index + 1) * 1500);
    });
    
    // Move to completion after tests
    setTimeout(() => {
      setBuildingStage('complete');
    }, testCases.length * 1500 + 1000);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-50 overflow-hidden">
      {/* HEADER */}
      <div className="bg-black/40 backdrop-blur-sm border-b border-purple-500/30 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <Brain className="h-10 w-10 text-white" />
              </div>
              {buildingStage === 'assembling' && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full animate-ping"></div>
              )}
            </div>
            <div>
              <h1 className="text-5xl font-bold text-white mb-2">
                🎭 AI CREATION THEATER
              </h1>
              <p className="text-2xl text-purple-200">
                Watch Intelligence Being Born - Live Assembly Process
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-purple-500/20 text-purple-200 border border-purple-400/50 text-lg px-4 py-2">
              <Building className="h-5 w-5 mr-2" />
              LIVE CONSTRUCTION
            </Badge>
            <Button onClick={onClose} variant="outline" className="border-purple-400/50 text-purple-200 hover:bg-purple-500/20">
              <X className="h-5 w-5 mr-2" />
              Close Theater
            </Button>
          </div>
        </div>
      </div>
      
      <div className="flex h-full pt-0">
        {/* MAIN STAGE */}
        <div className="flex-1 overflow-auto p-8">
          {buildingStage === 'assembling' && (
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* BUILDING ANIMATION */}
                <Card className="border border-purple-400/30 bg-black/40 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3 text-white">
                      <Sparkles className="h-6 w-6 text-purple-400 animate-spin" />
                      <span className="text-2xl">🧬 LIVE AI ASSEMBLY</span>
                      <Badge className="bg-purple-500/30 text-purple-200 animate-pulse">BUILDING NOW</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-96 bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl overflow-hidden border border-purple-500/30">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-black/50 rounded-lg p-3 backdrop-blur-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-bold text-purple-200">Assembly Progress</span>
                            <span className="text-sm text-purple-300">{Math.round(progress)}%</span>
                          </div>
                          <Progress value={progress} className="h-3 bg-purple-900/50" />
                          <div className="mt-2 text-xs text-purple-300 animate-pulse">
                            {currentTask}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* LIVE METRICS */}
                <Card className="border border-blue-400/30 bg-black/40 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3 text-white">
                      <Activity className="h-6 w-6 text-blue-400" />
                      <span className="text-2xl">⚡ LIVE BUILD METRICS</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-green-400 animate-pulse">
                          {linesGenerated.toLocaleString()}
                        </div>
                        <div className="text-sm text-green-300 mt-1">LINES OF CODE</div>
                        <div className="text-xs text-green-400 mt-1">+{Math.floor(progress * 4.7)}/sec</div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-blue-400 animate-pulse">
                          {functionsCreated}
                        </div>
                        <div className="text-sm text-blue-300 mt-1">FUNCTIONS</div>
                        <div className="text-xs text-blue-400 mt-1">AI Generated</div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-purple-400 animate-pulse">
                          {testsGenerated}
                        </div>
                        <div className="text-sm text-purple-300 mt-1">TEST CASES</div>
                        <div className="text-xs text-purple-400 mt-1">Auto-Generated</div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-orange-400 animate-pulse">
                          {Math.floor(progress * 0.23)}
                        </div>
                        <div className="text-sm text-orange-300 mt-1">INTEGRATIONS</div>
                        <div className="text-xs text-orange-400 mt-1">API Endpoints</div>
                      </div>
                    </div>
                    
                    {/* Component Status */}
                    <div className="space-y-3">
                      <h4 className="font-bold text-white mb-3 text-lg">🔧 Component Assembly Status</h4>
                      {buildingBlocks.map(block => (
                        <div key={block.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-gray-600/30">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded-full ${
                              block.isAssembled 
                                ? 'bg-green-400 animate-pulse shadow-lg shadow-green-400/50' 
                                : 'bg-gray-500 animate-ping'
                            }`}></div>
                            <span className="text-sm text-gray-200 font-medium">{block.name}</span>
                            <span className="text-xs text-gray-400">{block.description}</span>
                          </div>
                          {block.isAssembled ? (
                            <CheckCircle className="h-5 w-5 text-green-400" />
                          ) : (
                            <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {buildingStage === 'testing' && (
            <div className="max-w-4xl mx-auto">
              <Card className="border border-blue-400/30 bg-black/40 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-white">
                    <TestTube className="h-6 w-6 text-blue-400" />
                    <span className="text-3xl">🧪 AI VALIDATION THEATER</span>
                    <Badge className="bg-blue-500/30 text-blue-200 animate-pulse">TESTING LIVE</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div>
                      <label className="text-lg font-bold text-white mb-3 block">
                        🎯 Test Scenario Description
                      </label>
                      <Textarea
                        value={testInput}
                        onChange={(e) => setTestInput(e.target.value)}
                        placeholder="Describe what you want your AI helper to accomplish..."
                        className="min-h-20 bg-white/10 border-purple-400/30 text-white text-lg"
                      />
                    </div>
                    
                    <div className="flex space-x-4">
                      <Button onClick={runTest} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-4 font-bold">
                        <Play className="h-5 w-5 mr-2" />
                        🚀 RUN VALIDATION SUITE
                      </Button>
                      <Button variant="outline" className="border-purple-400/50 text-purple-200 hover:bg-purple-500/20 text-lg px-8 py-4">
                        <Users className="h-5 w-5 mr-2" />
                        Request Expert Review
                      </Button>
                    </div>

                    {testResults.length > 0 && (
                      <div className="space-y-4">
                        <h4 className="font-bold text-white text-2xl">⚡ Live Test Results</h4>
                        {testResults.map((result, index) => (
                          <div
                            key={index}
                            className={`flex items-start space-x-4 p-5 rounded-xl border transition-all ${
                              result.result === 'pass' 
                                ? 'bg-green-500/20 border-green-400/50' 
                                : result.result === 'fail'
                                ? 'bg-red-500/20 border-red-400/50'
                                : 'bg-blue-500/20 border-blue-400/50'
                            }`}
                          >
                            {result.result === 'pass' ? (
                              <CheckCircle className="h-6 w-6 text-green-400 mt-1" />
                            ) : result.result === 'fail' ? (
                              <AlertCircle className="h-6 w-6 text-red-400 mt-1" />
                            ) : (
                              <div className="h-6 w-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mt-1"></div>
                            )}
                            <div className="flex-1">
                              <div className="font-bold text-white text-lg">{result.test}</div>
                              <div className="text-gray-300 mt-1">{result.details}</div>
                              {result.score && (
                                <div className={`text-lg font-bold mt-2 ${
                                  result.score >= 95 ? 'text-green-400' : 'text-blue-400'
                                }`}>
                                  🎯 Score: {result.score}%
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {buildingStage === 'complete' && (
            <div className="max-w-4xl mx-auto">
              <Card className="border border-green-400/50 bg-gradient-to-br from-green-900/40 to-blue-900/40 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-white">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                    <span className="text-4xl">🎉 AI HELPER READY!</span>
                    <Badge className="bg-green-500/30 text-green-200 text-lg px-4 py-2">DEPLOYMENT READY</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div className="bg-white/10 border border-green-400/30 rounded-xl p-6">
                      <h4 className="font-bold text-white text-2xl mb-4">🤖 Medical Pattern Analysis AI</h4>
                      <p className="text-green-200 text-lg mb-6">
                        Your AI helper has been successfully created, tested, and validated. 
                        It's ready for immediate deployment into your medical workflow to solve the bottleneck.
                      </p>
                      <div className="grid grid-cols-4 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-400">97.2%</div>
                          <div className="text-sm text-green-300">Accuracy</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-400">0.3s</div>
                          <div className="text-sm text-blue-300">Speed</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-purple-400">3.1K/hr</div>
                          <div className="text-sm text-purple-300">Throughput</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-orange-400">Ready</div>
                          <div className="text-sm text-orange-300">Status</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white text-xl px-8 py-4 font-bold">
                        <Rocket className="h-6 w-6 mr-2" />
                        🚀 DEPLOY TO WORKFLOW
                      </Button>
                      <Button variant="outline" className="border-green-400/50 text-green-200 hover:bg-green-500/20 text-xl px-8 py-4">
                        <FileCode className="h-6 w-6 mr-2" />
                        Save as Template
                      </Button>
                      <Button variant="outline" onClick={onClose} className="border-purple-400/50 text-purple-200 hover:bg-purple-500/20 text-xl px-8 py-4">
                        Close Theater
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="w-80 bg-black/60 backdrop-blur-sm border-l border-purple-500/30 p-6 overflow-y-auto">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Network className="h-6 w-6 text-purple-400" />
              <span>🏭 AI Agent Library</span>
            </h3>
            <div className="space-y-3">
              {[
                { name: 'Medical Pattern AI', count: 34, color: 'text-green-400' },
                { name: 'Financial Fraud AI', count: 28, color: 'text-blue-400' },
                { name: 'Quality Control AI', count: 23, color: 'text-purple-400' },
                { name: 'Document Analysis AI', count: 18, color: 'text-orange-400' }
              ].map((category, index) => (
                <div key={index} className="bg-white/5 border border-gray-600/30 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white font-medium">{category.name}</span>
                    <Badge className={`${category.color} bg-transparent border border-current`}>
                      {category.count}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BuildingBlock {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  isAssembled: boolean;
  description: string;
  size: number;
}

interface TestResult {
  test: string;
  result: 'pass' | 'fail' | 'running';
  details: string;
  score?: number;
}

export const AIAgentCreationTheater: React.FC<{
  onClose: () => void;
}> = ({ onClose }) => {
  const [buildingStage, setBuildingStage] = useState<'assembling' | 'testing' | 'complete' | 'intervention'>('assembling');
  const [progress, setProgress] = useState(0);
  const [testInput, setTestInput] = useState('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [buildingBlocks, setBuildingBlocks] = useState<BuildingBlock[]>([]);
  const [currentTask, setCurrentTask] = useState('Initializing AI architecture...');
  const [linesGenerated, setLinesGenerated] = useState(0);
  const [functionsCreated, setFunctionsCreated] = useState(0);
  const [testsGenerated, setTestsGenerated] = useState(0);

  const initialBlocks: BuildingBlock[] = [
    { 
      id: 'core', 
      name: 'Neural Core', 
      icon: Brain, 
      color: 'from-purple-500 to-purple-700', 
      x: 50, y: 50, 
      targetX: 350, targetY: 200, 
      isAssembled: false,
      description: 'Deep learning transformer architecture',
      size: 60
    },
    { 
      id: 'vision', 
      name: 'Computer Vision', 
      icon: Eye, 
      color: 'from-blue-500 to-blue-700', 
      x: 650, y: 80, 
      targetX: 400, targetY: 150, 
      isAssembled: false,
      description: 'Advanced image pattern recognition',
      size: 50
    },
    { 
      id: 'processor', 
      name: 'Data Engine', 
      icon: Cpu, 
      color: 'from-green-500 to-green-700', 
      x: 50, y: 400, 
      targetX: 300, targetY: 200, 
      isAssembled: false,
      description: 'High-speed tensor processing',
      size: 55
    },
    { 
      id: 'memory', 
      name: 'Knowledge Base', 
      icon: Database, 
      color: 'from-orange-500 to-orange-700', 
      x: 650, y: 380, 
      targetX: 400, targetY: 250, 
      isAssembled: false,
      description: 'Contextual memory systems',
      size: 45
    },
    { 
      id: 'network', 
      name: 'Neural Network', 
      icon: Network, 
      color: 'from-indigo-500 to-indigo-700', 
      x: 350, y: 50, 
      targetX: 350, targetY: 180, 
      isAssembled: false,
      description: 'Interconnected processing layers',
      size: 40
    },
    { 
      id: 'security', 
      name: 'Security Layer', 
      icon: Shield, 
      color: 'from-red-500 to-red-700', 
      x: 350, y: 420, 
      targetX: 380, targetY: 220, 
      isAssembled: false,
      description: 'AI safety and validation',
      size: 35
    }
  ];

  const taskProgression = [
    { threshold: 5, task: '🧠 Initializing neural architecture foundations...' },
    { threshold: 15, task: '🔍 Loading pre-trained vision models...' },
    { threshold: 30, task: '⚡ Configuring high-speed processing pipelines...' },
    { threshold: 45, task: '🎯 Training pattern recognition algorithms...' },
    { threshold: 60, task: '🔧 Optimizing inference performance...' },
    { threshold: 75, task: '🌐 Establishing secure API connections...' },
    { threshold: 85, task: '🧪 Running comprehensive validation tests...' },
    { threshold: 95, task: '🚀 Finalizing deployment configuration...' },
    { threshold: 100, task: '✅ AI Helper construction complete!' }
  ];

  useEffect(() => {
    if (buildingStage === 'assembling') {
      setBuildingBlocks(initialBlocks);
      
      // Animate progress and metrics
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + 1.2;
          
          // Update metrics based on progress
          setLinesGenerated(Math.floor(newProgress * 473.82));
          setFunctionsCreated(Math.floor(newProgress * 1.56));
          setTestsGenerated(Math.floor(newProgress * 0.89));
          
          // Update current task
          const currentTaskInfo = taskProgression.reverse().find(t => newProgress >= t.threshold);
          if (currentTaskInfo) {
            setCurrentTask(currentTaskInfo.task);
          }
          
          if (newProgress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => setBuildingStage('testing'), 2000);
            return 100;
          }
          return newProgress;
        });
      }, 80);

      // Animate building blocks assembly
      const animationInterval = setInterval(() => {
        setBuildingBlocks(prev => prev.map(block => {
          if (!block.isAssembled) {
            const newX = block.x + (block.targetX - block.x) * 0.06;
            const newY = block.y + (block.targetY - block.y) * 0.06;
            const isAssembled = Math.abs(newX - block.targetX) < 10 && Math.abs(newY - block.targetY) < 10;
            
            return {
              ...block,
              x: isAssembled ? block.targetX : newX,
              y: isAssembled ? block.targetY : newY,
              isAssembled
            };
          }
          return block;
        }));
      }, 50);

      return () => {
        clearInterval(progressInterval);
        clearInterval(animationInterval);
      };
    }
  }, [buildingStage]);

  const runTest = () => {
    if (!testInput.trim()) {
      setTestInput('Analyze medical scan patterns and detect anomalies in emergency radiology workflow');
    }
    
    const testCases: TestResult[] = [
      { test: 'Pattern Recognition Accuracy', result: 'running', details: 'Testing on 50,000 medical scan samples...', score: 0 },
      { test: 'Real-time Processing Speed', result: 'running', details: 'Measuring inference latency under load...', score: 0 },
      { test: 'Edge Case Handling', result: 'running', details: 'Evaluating rare condition detection...', score: 0 },
      { test: 'Integration Compatibility', result: 'running', details: 'Testing hospital system integration...', score: 0 },
      { test: 'Safety Validation', result: 'running', details: 'Verifying medical safety protocols...', score: 0 }
    ];
    
    setTestResults(testCases);
    
    // Simulate test execution with realistic results
    testCases.forEach((test, index) => {
      setTimeout(() => {
        setTestResults(prev => prev.map((t, i) => {
          if (i === index) {
            const scores = [98, 96, 94, 99, 97]; // Mostly high scores
            return {
              ...t,
              result: 'pass',
              details: `✅ Passed with ${scores[index]}% success rate`,
              score: scores[index]
            };
          }
          return t;
        }));
      }, (index + 1) * 1500);
    });
    
    // Move to completion after tests
    setTimeout(() => {
      setBuildingStage('complete');
    }, testCases.length * 1500 + 1000);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-50 overflow-hidden">
      {/* DRAMATIC HEADER */}
      <div className="bg-black/40 backdrop-blur-sm border-b border-purple-500/30 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <Brain className="h-10 w-10 text-white" />
              </div>
              {buildingStage === 'assembling' && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full animate-ping"></div>
              )}
            </div>
            <div>
              <h1 className="text-5xl font-bold text-white mb-2">
                🎭 AI CREATION THEATER
              </h1>
              <p className="text-2xl text-purple-200">
                Watch Intelligence Being Born - Live Assembly Process
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-purple-500/20 text-purple-200 border border-purple-400/50 text-lg px-4 py-2">
              <Building className="h-5 w-5 mr-2" />
              LIVE CONSTRUCTION
            </Badge>
            <Button onClick={onClose} variant="outline" className="border-purple-400/50 text-purple-200 hover:bg-purple-500/20">
              <X className="h-5 w-5 mr-2" />
              Close Theater
            </Button>
          </div>
        </div>
      </div>
      
      <div className="flex h-full pt-0">
        {/* MAIN STAGE - The Drama Unfolds */}
        <div className="flex-1 overflow-auto p-8">
          {buildingStage === 'assembling' && (
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* BUILDING ANIMATION - The Main Attraction */}
                <Card className="border border-purple-400/30 bg-black/40 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3 text-white">
                      <Sparkles className="h-6 w-6 text-purple-400 animate-spin" />
                      <span className="text-2xl">🧬 LIVE AI ASSEMBLY</span>
                      <Badge className="bg-purple-500/30 text-purple-200 animate-pulse">BUILDING NOW</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-96 bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl overflow-hidden border border-purple-500/30">
                      {/* Animated Building Blocks */}
                      <svg className="absolute inset-0 w-full h-full">
                        {/* Energy Field Background */}
                        <circle
                          cx="350"
                          cy="200"
                          r="120"
                          fill="none"
                          stroke="rgba(168, 85, 247, 0.3)"
                          strokeWidth="2"
                          className="animate-pulse"
                        />
                        <circle
                          cx="350"
                          cy="200"
                          r="80"
                          fill="none"
                          stroke="rgba(59, 130, 246, 0.4)"
                          strokeWidth="1"
                          className="animate-ping"
                        />
                        
                        {/* Building Blocks */}
                        {buildingBlocks.map((block) => {
                          const IconComponent = block.icon;
                          return (
                            <g key={block.id}>
                              <defs>
                                <linearGradient id={`gradient-${block.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor={block.color.split(' ')[1]} />
                                  <stop offset="100%" stopColor={block.color.split(' ')[3]} />
                                </linearGradient>
                              </defs>
                              <circle
                                cx={block.x}
                                cy={block.y}
                                r={block.size / 2}
                                fill={`url(#gradient-${block.id})`}
                                className={`transition-all duration-300 ${
                                  block.isAssembled ? 'animate-pulse shadow-2xl' : ''
                                }`}
                                filter="drop-shadow(0 8px 16px rgba(0,0,0,0.5))"
                              />
                              <foreignObject
                                x={block.x - block.size / 4}
                                y={block.y - block.size / 4}
                                width={block.size / 2}
                                height={block.size / 2}
                              >
                                <IconComponent className="h-full w-full text-white" />
                              </foreignObject>
                              <text
                                x={block.x}
                                y={block.y + block.size / 2 + 20}
                                textAnchor="middle"
                                className="text-xs font-bold fill-purple-200"
                              >
                                {block.name}
                              </text>
                            </g>
                          );
                        })}
                        
                        {/* Connection Energy Beams */}
                        {buildingBlocks.filter(b => b.isAssembled).length > 1 && (
                          <g className="stroke-purple-400 stroke-2 opacity-70">
                            {buildingBlocks.filter(b => b.isAssembled).map((block, index, assembled) => {
                              return assembled.map((otherBlock, otherIndex) => {
                                if (index >= otherIndex) return null;
                                return (
                                  <line
                                    key={`${block.id}-${otherBlock.id}`}
                                    x1={block.x}
                                    y1={block.y}
                                    x2={otherBlock.x}
                                    y2={otherBlock.y}
                                    className="animate-pulse"
                                    strokeDasharray="3,3"
                                  />
                                );
                              });
                            })}
                          </g>
                        )}
                      </svg>
                      
                      {/* Progress Indicator */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-black/50 rounded-lg p-3 backdrop-blur-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-bold text-purple-200">Assembly Progress</span>
                            <span className="text-sm text-purple-300">{Math.round(progress)}%</span>
                          </div>
                          <Progress value={progress} className="h-3 bg-purple-900/50" />
                          <div className="mt-2 text-xs text-purple-300 animate-pulse">
                            {currentTask}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* LIVE METRICS - The Numbers Tell the Story */}
                <Card className="border border-blue-400/30 bg-black/40 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3 text-white">
                      <Activity className="h-6 w-6 text-blue-400" />
                      <span className="text-2xl">⚡ LIVE BUILD METRICS</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-green-400 animate-pulse">
                          {linesGenerated.toLocaleString()}
                        </div>
                        <div className="text-sm text-green-300 mt-1">LINES OF CODE</div>
                        <div className="text-xs text-green-400 mt-1">+{Math.floor(progress * 4.7)}/sec</div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-blue-400 animate-pulse">
                          {functionsCreated}
                        </div>
                        <div className="text-sm text-blue-300 mt-1">FUNCTIONS</div>
                        <div className="text-xs text-blue-400 mt-1">AI Generated</div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-purple-400 animate-pulse">
                          {testsGenerated}
                        </div>
                        <div className="text-sm text-purple-300 mt-1">TEST CASES</div>
                        <div className="text-xs text-purple-400 mt-1">Auto-Generated</div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-400/30 rounded-xl p-6 text-center">
                        <div className="text-4xl font-bold text-orange-400 animate-pulse">
                          {Math.floor(progress * 0.23)}
                        </div>
                        <div className="text-sm text-orange-300 mt-1">INTEGRATIONS</div>
                        <div className="text-xs text-orange-400 mt-1">API Endpoints</div>
                      </div>
                    </div>
                    
                    {/* Component Status */}
                    <div className="space-y-3">
                      <h4 className="font-bold text-white mb-3 text-lg">🔧 Component Assembly Status</h4>
                      {buildingBlocks.map(block => (
                        <div key={block.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-gray-600/30">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded-full ${
                              block.isAssembled 
                                ? 'bg-green-400 animate-pulse shadow-lg shadow-green-400/50' 
                                : 'bg-gray-500 animate-ping'
                            }`}></div>
                            <span className="text-sm text-gray-200 font-medium">{block.name}</span>
                            <span className="text-xs text-gray-400">{block.description}</span>
                          </div>
                          {block.isAssembled ? (
                            <CheckCircle className="h-5 w-5 text-green-400" />
                          ) : (
                            <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {buildingStage === 'testing' && (
            <div className="max-w-4xl mx-auto">
              <Card className="border border-blue-400/30 bg-black/40 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-white">
                    <TestTube className="h-6 w-6 text-blue-400" />
                    <span className="text-3xl">🧪 AI VALIDATION THEATER</span>
                    <Badge className="bg-blue-500/30 text-blue-200 animate-pulse">TESTING LIVE</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div>
                      <Label className="text-lg font-bold text-white mb-3 block">
                        🎯 Test Scenario Description
                      </Label>
                      <Textarea
                        value={testInput}
                        onChange={(e) => setTestInput(e.target.value)}
                        placeholder="Describe what you want your AI helper to accomplish..."
                        className="min-h-20 bg-white/10 border-purple-400/30 text-white text-lg"
                      />
                    </div>
                    
                    <div className="flex space-x-4">
                      <Button onClick={runTest} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-4 font-bold">
                        <Play className="h-5 w-5 mr-2" />
                        🚀 RUN VALIDATION SUITE
                      </Button>
                      <Button variant="outline" className="border-purple-400/50 text-purple-200 hover:bg-purple-500/20 text-lg px-8 py-4">
                        <Users className="h-5 w-5 mr-2" />
                        Request Expert Review
                      </Button>
                    </div>

                    {testResults.length > 0 && (
                      <div className="space-y-4">
                        <h4 className="font-bold text-white text-2xl">⚡ Live Test Results</h4>
                        {testResults.map((result, index) => (
                          <div
                            key={index}
                            className={`flex items-start space-x-4 p-5 rounded-xl border transition-all ${
                              result.result === 'pass' 
                                ? 'bg-green-500/20 border-green-400/50' 
                                : result.result === 'fail'
                                ? 'bg-red-500/20 border-red-400/50'
                                : 'bg-blue-500/20 border-blue-400/50'
                            }`}
                          >
                            {result.result === 'pass' ? (
                              <CheckCircle className="h-6 w-6 text-green-400 mt-1" />
                            ) : result.result === 'fail' ? (
                              <AlertCircle className="h-6 w-6 text-red-400 mt-1" />
                            ) : (
                              <div className="h-6 w-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mt-1"></div>
                            )}
                            <div className="flex-1">
                              <div className="font-bold text-white text-lg">{result.test}</div>
                              <div className="text-gray-300 mt-1">{result.details}</div>
                              {result.score && (
                                <div className={`text-lg font-bold mt-2 ${
                                  result.score >= 95 ? 'text-green-400' : 'text-blue-400'
                                }`}>
                                  🎯 Score: {result.score}%
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {buildingStage === 'complete' && (
            <div className="max-w-4xl mx-auto">
              <Card className="border border-green-400/50 bg-gradient-to-br from-green-900/40 to-blue-900/40 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-white">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                    <span className="text-4xl">🎉 AI HELPER READY!</span>
                    <Badge className="bg-green-500/30 text-green-200 text-lg px-4 py-2">DEPLOYMENT READY</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div className="bg-white/10 border border-green-400/30 rounded-xl p-6">
                      <h4 className="font-bold text-white text-2xl mb-4">🤖 Medical Pattern Analysis AI</h4>
                      <p className="text-green-200 text-lg mb-6">
                        Your AI helper has been successfully created, tested, and validated. 
                        It's ready for immediate deployment into your medical workflow to solve the bottleneck.
                      </p>
                      <div className="grid grid-cols-4 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-400">97.2%</div>
                          <div className="text-sm text-green-300">Accuracy</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-400">0.3s</div>
                          <div className="text-sm text-blue-300">Speed</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-purple-400">3.1K/hr</div>
                          <div className="text-sm text-purple-300">Throughput</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-orange-400">Ready</div>
                          <div className="text-sm text-orange-300">Status</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white text-xl px-8 py-4 font-bold">
                        <Rocket className="h-6 w-6 mr-2" />
                        🚀 DEPLOY TO WORKFLOW
                      </Button>
                      <Button variant="outline" className="border-green-400/50 text-green-200 hover:bg-green-500/20 text-xl px-8 py-4">
                        <FileCode className="h-6 w-6 mr-2" />
                        Save as Template
                      </Button>
                      <Button variant="outline" onClick={onClose} className="border-purple-400/50 text-purple-200 hover:bg-purple-500/20 text-xl px-8 py-4">
                        Close Theater
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* SIDEBAR - AI Agent Library & Quick Actions */}
        <div className="w-80 bg-black/60 backdrop-blur-sm border-l border-purple-500/30 p-6 overflow-y-auto">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Layers className="h-6 w-6 text-purple-400" />
              <span>🏭 AI AGENT FACTORY</span>
            </h3>
            <div className="text-sm text-purple-200 mb-6">
              127 production agents • 3 building • 2 testing
            </div>
            
            <div className="space-y-3">
              {[
                { name: 'Medical Scan Analyzer', status: 'deployed', accuracy: '96.8%', category: 'Healthcare' },
                { name: 'Weather Edge Detector', status: 'building', progress: 73, category: 'Automotive' },
                { name: 'Fraud Pattern Scanner', status: 'deployed', accuracy: '98.7%', category: 'Finance' },
                { name: 'Document Classifier', status: 'testing', progress: 89, category: 'Legal' },
                { name: 'Quality Inspector', status: 'building', progress: 45, category: 'Manufacturing' }
              ].map((agent, index) => (
                <Card key={index} className="border border-purple-400/30 bg-white/5 backdrop-blur-sm">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-sm text-white line-clamp-1">
                        {agent.name}
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        agent.status === 'deployed' ? 'bg-green-400' :
                        agent.status === 'building' ? 'bg-yellow-400 animate-pulse' :
                        'bg-blue-400 animate-pulse'
                      }`}></div>
                    </div>
                    <div className="text-xs text-gray-400 mb-2">{agent.category}</div>
                    {agent.status === 'deployed' && agent.accuracy && (
                      <div className="text-xs text-green-400 font-bold">
                        ✅ {agent.accuracy} accuracy
                      </div>
                    )}
                    {(agent.status === 'building' || agent.status === 'testing') && agent.progress && (
                      <div className="mt-2">
                        <Progress value={agent.progress} className="h-1 bg-purple-900/50" />
                        <div className="text-xs text-purple-300 mt-1">
                          {agent.progress}% complete
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="border-t border-purple-500/30 pt-6">
            <h4 className="font-bold text-white mb-4 flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-400" />
              <span>Quick Actions</span>
            </h4>
            <div className="space-y-3">
              <Button variant="outline" size="sm" className="w-full justify-start border-purple-400/50 text-purple-200 hover:bg-purple-500/20">
                <TrendingUp className="h-4 w-4 mr-2" />
                Performance Analytics
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start border-blue-400/50 text-blue-200 hover:bg-blue-500/20">
                <Monitor className="h-4 w-4 mr-2" />
                System Monitoring
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start border-green-400/50 text-green-200 hover:bg-green-500/20">
                <Users className="h-4 w-4 mr-2" />
                Expert Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};