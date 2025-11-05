import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Brain, Sparkles, Loader2, Database, Code, Terminal, TestTube, 
  User, Eye, GitBranch 
} from 'lucide-react';

export const LiveAIAgentCreation: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<string>('weather-detector');

  const buildingAgents = [
    {
      id: 'weather-detector',
      name: 'Weather Edge Case Detector',
      requestedBy: 'Tesla Engineering Team',
      targetWorkflow: 'Tesla Fleet Vision QA',
      purpose: 'Improve snow/rain recognition accuracy in autonomous driving scenarios',
      progress: 84,
      eta: '3 min 24 sec',
      currentStep: 'Neural architecture optimization',
      codeGenerated: 23847,
      testsCreated: 156,
      status: 'generating'
    },
    {
      id: 'emr-adapter',
      name: 'Epic EMR Integration Adapter',
      requestedBy: 'Dr. Sarah Chen',
      targetWorkflow: 'Emergency Radiology Pipeline',
      purpose: 'Seamless integration with Epic EMR system for automated report delivery',
      progress: 67,
      eta: '7 min 12 sec',
      currentStep: 'FHIR API integration testing',
      codeGenerated: 15623,
      testsCreated: 89,
      status: 'testing'
    },
    {
      id: 'privilege-detector',
      name: 'Legal Privilege Detector v2',
      requestedBy: 'Senior Partners',
      targetWorkflow: 'Legal Document Review',
      purpose: 'Enhanced attorney-client privilege detection with 95%+ accuracy',
      progress: 23,
      eta: '15 min 45 sec',
      currentStep: 'Training data preparation',
      codeGenerated: 7891,
      testsCreated: 34,
      status: 'initializing'
    }
  ];

  const deployedAgents = [
    { category: 'Healthcare AI Agents', count: 34, accuracy: '96.8%', uptime: '99.9%' },
    { category: 'Financial AI Agents', count: 28, accuracy: '98.7%', uptime: '99.8%' },
    { category: 'Manufacturing AI Agents', count: 23, accuracy: '94.3%', uptime: '99.7%' },
    { category: 'Legal AI Agents', count: 18, accuracy: '87.3%', uptime: '99.9%' }
  ];

  const selectedAgentData = buildingAgents.find(a => a.id === selectedAgent);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Brain className="h-6 w-6 text-purple-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-purple-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-4xl font-medium text-gray-900 mb-2">
                  Live AI Agent Creation
                </h1>
                <p className="text-xl text-gray-600">Behind-the-scenes AI development and deployment</p>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-3xl font-mono text-purple-600 font-medium">
                {buildingAgents.length} Building
              </div>
              <div className="text-sm text-gray-500">
                {deployedAgents.reduce((sum, cat) => sum + cat.count, 0)} Deployed
              </div>
            </div>
          </div>

          {/* Live Building Alert */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="h-5 w-5 text-purple-600 animate-spin" />
              <span className="font-medium text-purple-900">🔥 LIVE AI AGENT CREATION IN PROGRESS</span>
            </div>
            <div className="text-sm text-purple-700">
              Advanced AI code generation system automatically building custom agents based on workflow requirements and user specifications.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Building Agents List */}
          <div className="lg:col-span-1">
            <Card className="border border-gray-200 mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Loader2 className="h-5 w-5 text-purple-600 animate-spin" />
                  <span>Building Now</span>
                  <Badge className="bg-purple-100 text-purple-700">
                    {buildingAgents.length} Active
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {buildingAgents.map((agent) => (
                    <div
                      key={agent.id}
                      className={`p-3 rounded-lg cursor-pointer transition-all border ${
                        selectedAgent === agent.id 
                          ? 'bg-purple-50 border-purple-200' 
                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                      }`}
                      onClick={() => setSelectedAgent(agent.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-gray-900 text-sm">{agent.name}</div>
                        <Badge className={`text-xs ${
                          agent.status === 'generating' ? 'bg-blue-100 text-blue-700' :
                          agent.status === 'testing' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {agent.status}
                        </Badge>
                      </div>
                      <div className="text-xs text-gray-600 mb-2">{agent.currentStep}</div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{agent.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-purple-500 transition-all duration-300"
                          style={{ width: `${agent.progress}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">ETA: {agent.eta}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Agent Library Summary */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-blue-600" />
                  <span>Agent Library</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {deployedAgents.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{category.category}</div>
                        <div className="text-xs text-gray-600">{category.count} agents deployed</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-green-600">{category.accuracy}</div>
                        <div className="text-xs text-blue-600">{category.uptime}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Building Process */}
          <div className="lg:col-span-2">
            {selectedAgentData && (
              <div className="space-y-6">
                {/* Agent Header */}
                <Card className="border border-purple-200 bg-purple-50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">{selectedAgentData.name}</CardTitle>
                        <p className="text-gray-600">Requested by {selectedAgentData.requestedBy}</p>
                        <p className="text-sm text-gray-600 mt-1">Target: {selectedAgentData.targetWorkflow}</p>
                      </div>
                      <Badge className="bg-purple-500 text-white">
                        <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                        BUILDING
                      </Badge>
                    </div>
                    <div className="mt-4 p-3 bg-white border border-purple-200 rounded-lg">
                      <div className="font-medium text-purple-900 mb-1">Purpose:</div>
                      <div className="text-sm text-purple-700">{selectedAgentData.purpose}</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="text-lg font-medium text-purple-600">{selectedAgentData.progress}%</div>
                        <div className="text-xs text-gray-600">Complete</div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="text-lg font-medium text-blue-600">{selectedAgentData.eta}</div>
                        <div className="text-xs text-gray-600">ETA</div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="text-lg font-medium text-green-600">{selectedAgentData.testsCreated}</div>
                        <div className="text-xs text-gray-600">Tests Created</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Live Code Generation */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Code className="h-5 w-5 text-green-600" />
                      <span>Live Code Generation</span>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-black rounded-lg p-4 font-mono text-sm">
                      <div className="flex items-center space-x-2 mb-3 text-green-400">
                        <Terminal className="h-4 w-4" />
                        <span>AI Code Generator v3.2 - {selectedAgentData.currentStep}</span>
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="text-green-400"># {selectedAgentData.name} - Neural Architecture</div>
                        <div className="text-blue-400">class WeatherEdgeCaseDetector(nn.Module):</div>
                        <div className="text-white ml-4">def __init__(self, weather_types=7):</div>
                        <div className="text-white ml-8">super().__init__()</div>
                        <div className="text-white ml-8">self.backbone = efficientnet_v2_l(pretrained=True)</div>
                        <div className="text-green-400"># Enhanced attention mechanism for edge cases</div>
                        <div className="text-white ml-8">self.weather_attention = MultiHeadAttention(2048, 16)</div>
                        <div className="text-yellow-400 animate-pulse"># [GENERATING...] Advanced snow pattern recognition module</div>
                        <div className="text-gray-500">━━━━━━━━━━━━━━━━━━━━ Generating: {selectedAgentData.codeGenerated.toLocaleString()} lines</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      <div className="p-3 bg-green-50 rounded-lg text-center">
                        <div className="text-lg font-medium text-green-600">{selectedAgentData.codeGenerated.toLocaleString()}</div>
                        <div className="text-xs text-gray-600">Lines Generated</div>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg text-center">
                        <div className="text-lg font-medium text-blue-600">47</div>
                        <div className="text-xs text-gray-600">Functions Created</div>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg text-center">
                        <div className="text-lg font-medium text-purple-600">94%</div>
                        <div className="text-xs text-gray-600">Code Quality</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Testing & Validation */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TestTube className="h-5 w-5 text-yellow-600" />
                      <span>Automated Testing Suite</span>
                      <Badge className="bg-yellow-100 text-yellow-700">
                        {selectedAgentData.testsCreated} Tests Running
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { test: 'Snow recognition accuracy', status: 'running', result: '92.3%' },
                        { test: 'Rain detection precision', status: 'passed', result: '96.7%' },
                        { test: 'Edge case validation', status: 'running', result: '89.1%' },
                        { test: 'Performance benchmarks', status: 'queued', result: 'Pending' }
                      ].map((test, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${
                              test.status === 'passed' ? 'bg-green-500' :
                              test.status === 'running' ? 'bg-blue-500 animate-pulse' :
                              'bg-gray-400'
                            }`}></div>
                            <span className="text-sm font-medium text-gray-900">{test.test}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className={`text-sm ${
                              test.status === 'passed' ? 'text-green-600' :
                              test.status === 'running' ? 'text-blue-600' :
                              'text-gray-600'
                            }`}>
                              {test.result}
                            </span>
                            <Badge className={`text-xs ${
                              test.status === 'passed' ? 'bg-green-100 text-green-700' :
                              test.status === 'running' ? 'bg-blue-100 text-blue-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {test.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* AI Engineer Review */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-5 w-5 text-orange-600" />
                      <span>AI Engineer Review</span>
                      <Badge className="bg-orange-100 text-orange-700">Review Pending</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <User className="h-4 w-4 text-orange-600" />
                          <span className="font-medium text-orange-900">Alex Kim - Senior AI Engineer</span>
                        </div>
                        <div className="text-sm text-orange-700">
                          Assigned for architecture review and performance optimization once initial training completes.
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <Button size="sm" variant="outline" className="font-medium">
                          <Eye className="h-4 w-4 mr-2" />
                          Review Code
                        </Button>
                        <Button size="sm" variant="outline" className="font-medium">
                          <GitBranch className="h-4 w-4 mr-2" />
                          Version Control
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};