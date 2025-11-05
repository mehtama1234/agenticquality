import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Activity, AlertTriangle, Workflow, Bot, Users, User } from 'lucide-react';

export const WorkflowIntelligenceCenter: React.FC = () => {
  const [selectedWorkflow, setSelectedWorkflow] = useState<string>('mercy-radiology');

  const workflows = [
    {
      id: 'mercy-radiology',
      name: 'Emergency Radiology AI Pipeline',
      industry: 'Healthcare',
      status: 'active',
      stuck: false,
      stuckStage: null,
      stuckReason: null,
      progress: 87,
      aiAgents: [
        { name: 'DICOM Parser Pro', status: 'active', processing: '47 scans', confidence: 99.2 },
        { name: 'ClearVision Enhancer', status: 'active', processing: '47 scans', confidence: 97.8 },
        { name: 'TraumaNet Detector', status: 'active', processing: '47 scans', confidence: 96.3 },
        { name: 'Priority Scorer', status: 'waiting', processing: '0 scans', confidence: null }
      ],
      humans: [
        { name: 'Dr. Sarah Chen', role: 'Lead Radiologist', status: 'reviewing', workload: '12 scans pending' },
        { name: 'Mike Torres', role: 'Quality Specialist', status: 'validating', workload: '8 scans pending' }
      ],
      metrics: { processed: '3,247 today', quality: '96.8%', avgTime: '0.4 sec' }
    },
    {
      id: 'tesla-vision',
      name: 'Tesla Fleet Vision QA',
      industry: 'Automotive',
      status: 'blocked',
      stuck: true,
      stuckStage: 'Weather Edge Cases',
      stuckReason: 'Snow recognition accuracy dropped to 84% - below 90% threshold',
      progress: 73,
      aiAgents: [
        { name: 'FleetCollector v4.0', status: 'active', processing: '2.8K frames', confidence: 99.1 },
        { name: 'EdgeFinder Neural', status: 'degraded', processing: '1.2K frames', confidence: 84.3 },
        { name: 'ObjectNet v5.1', status: 'paused', processing: '0 frames', confidence: null },
        { name: 'SafetyValidator', status: 'waiting', processing: '0 frames', confidence: null }
      ],
      humans: [
        { name: 'Alex Kim', role: 'AI Engineer', status: 'investigating', workload: 'Model retraining' },
        { name: 'Safety Team', role: 'Validation Experts', status: 'standby', workload: '2.1K frames queued' }
      ],
      metrics: { processed: '127M today', quality: '91.2%', avgTime: '12ms' }
    },
    {
      id: 'jpmorgan-fraud',
      name: 'Real-Time Fraud Detection',
      industry: 'Finance',
      status: 'active',
      stuck: false,
      stuckStage: null,
      stuckReason: null,
      progress: 96,
      aiAgents: [
        { name: 'StreamProcessor v3.0', status: 'active', processing: '45.2M txns', confidence: 99.8 },
        { name: 'FraudNet v4.2', status: 'active', processing: '45.2M txns', confidence: 97.8 },
        { name: 'InvestigateAI Pro', status: 'active', processing: '847 cases', confidence: 94.2 }
      ],
      humans: [
        { name: 'Lisa Park', role: 'Senior Analyst', status: 'reviewing', workload: '23 high-risk cases' },
        { name: 'Fraud Team', role: 'Investigators', status: 'active', workload: '156 cases today' }
      ],
      metrics: { processed: '45.2M today', quality: '98.7%', avgTime: '67ms' }
    },
    {
      id: 'legal-discovery',
      name: 'Legal Document Review',
      industry: 'Legal',
      status: 'blocked',
      stuck: true,
      stuckStage: 'Privilege Detection',
      stuckReason: 'AI model needs partner approval for retraining - accuracy 87.3% below required 90%',
      progress: 45,
      aiAgents: [
        { name: 'OCR Master v2.0', status: 'active', processing: '89K docs', confidence: 95.1 },
        { name: 'LegalGuard AI', status: 'blocked', processing: '0 docs', confidence: 87.3 },
        { name: 'RelevanceNet Pro', status: 'paused', processing: '0 docs', confidence: null }
      ],
      humans: [
        { name: 'Senior Partners', role: 'Legal Review', status: 'approval needed', workload: 'AI update review' },
        { name: 'Document Team', role: 'Paralegals', status: 'standby', workload: '12.8K docs queued' }
      ],
      metrics: { processed: '89K today', quality: '87.3%', avgTime: '1.8 sec' }
    }
  ];

  const selectedWorkflowData = workflows.find(w => w.id === selectedWorkflow);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <Activity className="h-6 w-6 text-red-600" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-4xl font-medium text-gray-900 mb-2">
                  Workflow Intelligence Center
                </h1>
                <p className="text-xl text-gray-600">Real-time visibility into workflow status and bottlenecks</p>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-3xl font-mono text-red-600 font-medium">
                2 Blocked
              </div>
              <div className="text-sm text-gray-500">
                4 Total Workflows
              </div>
            </div>
          </div>

          {/* Critical Alerts */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-red-600 animate-pulse" />
              <span className="font-medium text-red-900">🚨 CRITICAL WORKFLOW ISSUES DETECTED</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-sm">
                <span className="font-medium text-red-900">Tesla Vision QA:</span>
                <span className="text-red-700 ml-2">Snow recognition accuracy at 84% - blocking production</span>
              </div>
              <div className="text-sm">
                <span className="font-medium text-red-900">Legal Document Review:</span>
                <span className="text-red-700 ml-2">Partner approval required - 12.8K documents queued</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Workflow List */}
          <div className="lg:col-span-1">
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Workflow className="h-5 w-5 text-blue-600" />
                  <span>Live Workflows</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {workflows.map((workflow) => (
                    <div
                      key={workflow.id}
                      className={`p-4 rounded-lg cursor-pointer transition-all border ${
                        selectedWorkflow === workflow.id 
                          ? 'bg-blue-50 border-blue-200' 
                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                      } ${workflow.stuck ? 'ring-2 ring-red-200 bg-red-50' : ''}`}
                      onClick={() => setSelectedWorkflow(workflow.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-gray-900">{workflow.name}</div>
                        <div className="flex items-center space-x-2">
                          {workflow.stuck ? (
                            <Badge className="bg-red-500 text-white animate-pulse">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              BLOCKED
                            </Badge>
                          ) : (
                            <Badge className="bg-green-500 text-white">
                              <Activity className="h-3 w-3 mr-1" />
                              ACTIVE
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">{workflow.industry}</div>
                      {workflow.stuck && (
                        <div className="text-sm text-red-700 bg-red-100 p-2 rounded">
                          <strong>Stuck at:</strong> {workflow.stuckStage}
                        </div>
                      )}
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>Progress</span>
                          <span>{workflow.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all ${
                              workflow.stuck ? 'bg-red-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${workflow.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Workflow View */}
          <div className="lg:col-span-2">
            {selectedWorkflowData && (
              <div className="space-y-6">
                {/* Workflow Header */}
                <Card className={`border ${selectedWorkflowData.stuck ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">{selectedWorkflowData.name}</CardTitle>
                        <p className="text-gray-600">{selectedWorkflowData.industry} Industry</p>
                      </div>
                      <Badge className={selectedWorkflowData.stuck ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}>
                        {selectedWorkflowData.stuck ? 'BLOCKED' : 'ACTIVE'}
                      </Badge>
                    </div>
                    {selectedWorkflowData.stuck && (
                      <div className="mt-4 p-3 bg-red-100 border border-red-200 rounded-lg">
                        <div className="font-medium text-red-900 mb-1">⚠️ Workflow Blocked</div>
                        <div className="text-sm text-red-700">
                          <strong>Stage:</strong> {selectedWorkflowData.stuckStage}
                        </div>
                        <div className="text-sm text-red-700">
                          <strong>Reason:</strong> {selectedWorkflowData.stuckReason}
                        </div>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="text-lg font-medium text-blue-600">{selectedWorkflowData.metrics.processed}</div>
                        <div className="text-xs text-gray-600">Processed Today</div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="text-lg font-medium text-green-600">{selectedWorkflowData.metrics.quality}</div>
                        <div className="text-xs text-gray-600">Quality Score</div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border">
                        <div className="text-lg font-medium text-purple-600">{selectedWorkflowData.metrics.avgTime}</div>
                        <div className="text-xs text-gray-600">Avg Processing</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Agents Status */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Bot className="h-5 w-5 text-blue-600" />
                      <span>AI Agents Status</span>
                      <Badge className="bg-blue-100 text-blue-700">
                        {selectedWorkflowData.aiAgents.length} Agents
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedWorkflowData.aiAgents.map((agent, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${
                              agent.status === 'active' ? 'bg-green-500 animate-pulse' :
                              agent.status === 'degraded' ? 'bg-orange-500 animate-pulse' :
                              agent.status === 'blocked' ? 'bg-red-500 animate-pulse' :
                              'bg-gray-400'
                            }`}></div>
                            <div>
                              <div className="font-medium text-gray-900">{agent.name}</div>
                              <div className="text-sm text-gray-600">{agent.processing}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={
                              agent.status === 'active' ? 'bg-green-100 text-green-700' :
                              agent.status === 'degraded' ? 'bg-orange-100 text-orange-700' :
                              agent.status === 'blocked' ? 'bg-red-100 text-red-700' :
                              'bg-gray-100 text-gray-700'
                            }>
                              {agent.status}
                            </Badge>
                            {agent.confidence && (
                              <div className={`text-xs mt-1 ${
                                agent.confidence >= 95 ? 'text-green-600' :
                                agent.confidence >= 90 ? 'text-orange-600' :
                                'text-red-600'
                              }`}>
                                {agent.confidence}% confident
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Human Team Status */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-green-600" />
                      <span>Human Team Status</span>
                      <Badge className="bg-green-100 text-green-700">
                        {selectedWorkflowData.humans.length} Team Members
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedWorkflowData.humans.map((human, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              human.status === 'reviewing' ? 'bg-blue-100' :
                              human.status === 'validating' ? 'bg-green-100' :
                              human.status === 'investigating' ? 'bg-orange-100' :
                              human.status === 'approval needed' ? 'bg-red-100' :
                              'bg-gray-100'
                            }`}>
                              <User className={`h-4 w-4 ${
                                human.status === 'reviewing' ? 'text-blue-600' :
                                human.status === 'validating' ? 'text-green-600' :
                                human.status === 'investigating' ? 'text-orange-600' :
                                human.status === 'approval needed' ? 'text-red-600' :
                                'text-gray-600'
                              }`} />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{human.name}</div>
                              <div className="text-sm text-gray-600">{human.role}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={
                              human.status === 'reviewing' ? 'bg-blue-100 text-blue-700' :
                              human.status === 'validating' ? 'bg-green-100 text-green-700' :
                              human.status === 'investigating' ? 'bg-orange-100 text-orange-700' :
                              human.status === 'approval needed' ? 'bg-red-100 text-red-700' :
                              'bg-gray-100 text-gray-700'
                            }>
                              {human.status}
                            </Badge>
                            <div className="text-xs text-gray-500 mt-1">{human.workload}</div>
                          </div>
                        </div>
                      ))}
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