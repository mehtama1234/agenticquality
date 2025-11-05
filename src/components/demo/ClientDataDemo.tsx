/**
 * Client Data Demo Page
 *
 * Comprehensive demonstration of the centralized client data container
 * and how to easily switch between different client use cases.
 */

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import {
  Building2,
  FileText,
  Users,
  Clock,
  DollarSign,
  TrendingUp,
  BarChart3,
  CheckCircle,
  RefreshCw,
  Database,
  Zap,
  Target,
  ArrowRight
} from 'lucide-react';
import {
  getClientProjects,
  getClientProject,
  getRealProjects,
  getDemoProjects,
  ClientProject
} from '../../data/clientDemoData';
import { ClientDataProvider, useClientData, ClientProjectSelector, ClientDataQuickActions } from '../../contexts/ClientDataContext';

// Demo Content Component
function ClientDataDemoContent() {
  const { activeProject, availableProjects, isRealProject } = useClientData();
  const [selectedTab, setSelectedTab] = useState('overview');

  if (!activeProject) {
    return (
      <div className="text-center py-12">
        <Database className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Project Selected</h3>
        <p className="text-muted-foreground">Use the project selector above to choose a client project</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Project Header */}
      <Card className={`${isRealProject() ? 'border-purple-200 bg-purple-50 dark:bg-purple-950/20' : ''}`}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                {isRealProject() && '🏆'}
                {activeProject.name}
              </CardTitle>
              <CardDescription className="mt-2">
                {activeProject.description}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline">{activeProject.industry}</Badge>
              <Badge variant="outline">{activeProject.complexity}</Badge>
              {isRealProject() && (
                <Badge className="bg-purple-600">Real Enterprise Data</Badge>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Business Metrics (for real projects) */}
      {isRealProject() && activeProject.businessMetrics && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Business Impact Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                <DollarSign className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-600">
                  {activeProject.businessMetrics.costSavings.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Cost Savings</div>
                <div className="text-xs text-purple-600 mt-1">
                  {activeProject.businessMetrics.costSavings.includes('annually') ? 'per year' : 'total'}
                </div>
              </div>

              <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-600">
                  {activeProject.businessMetrics.timeReduction.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Time Reduction</div>
                <div className="text-xs text-green-600 mt-1">
                  {activeProject.businessMetrics.timeReduction.includes('→') ? 'process acceleration' : 'efficiency gain'}
                </div>
              </div>

              <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-600">
                  {activeProject.businessMetrics.accuracyTarget.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Accuracy Target</div>
                <div className="text-xs text-blue-600 mt-1">
                  quality maintained
                </div>
              </div>

              <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                <Zap className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-600">
                  {activeProject.businessMetrics.throughputIncrease.split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground">Throughput Increase</div>
                <div className="text-xs text-orange-600 mt-1">
                  capacity expansion
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Detailed Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
          <TabsTrigger value="agents">Agents</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Duration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeProject.workflow.totalDuration} min</div>
                <div className="text-sm text-muted-foreground">Total workflow time</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Agents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeProject.workflow.expectedAgents}</div>
                <div className="text-sm text-muted-foreground">
                  {activeProject.workflow.steps.reduce((ai, step) => ai + (step.agents?.filter(a => a.type === 'ai').length || 0), 0)} AI + {' '}
                  {activeProject.workflow.steps.reduce((human, step) => human + (step.agents?.filter(a => a.type === 'human').length || 0), 0)} Human
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeProject.workflow.accuracy}</div>
                <div className="text-sm text-muted-foreground">Target accuracy rate</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Project Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Industry:</span>
                  <span className="ml-2 font-medium">{activeProject.industry}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Complexity:</span>
                  <span className="ml-2 font-medium">{activeProject.complexity}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Steps:</span>
                  <span className="ml-2 font-medium">{activeProject.workflow.expectedSteps}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Data Source:</span>
                  <span className="ml-2 font-medium">
                    {activeProject.metadata.textLength.toLocaleString()} characters
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Confidence:</span>
                  <span className="ml-2 font-medium">{Math.round(activeProject.metadata.confidence * 100)}%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Extraction Date:</span>
                  <span className="ml-2 font-medium">{activeProject.metadata.extractionDate}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-4">
          <div className="space-y-3">
            {activeProject.workflow.steps.map((step, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <span className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      {step.name}
                    </h4>
                    <div className="flex gap-2">
                      <Badge variant="outline">{step.duration} min</Badge>
                      <Badge variant="outline">{step.automationLevel}% automated</Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-muted-foreground">Automation Level:</span>
                      <Progress value={step.automationLevel} className="mt-1" />
                    </div>

                    {step.currentTask && (
                      <div className="text-sm bg-blue-50 dark:bg-blue-950/20 p-2 rounded">
                        <span className="text-blue-600 font-medium">Current Task:</span> {step.currentTask}
                        {step.queueSize && step.queueSize > 0 && (
                          <span className="ml-2 text-orange-600">({step.queueSize} in queue)</span>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Inputs:</span>
                        <ul className="mt-1 space-y-1">
                          {step.inputs.map((input, idx) => (
                            <li key={idx} className="text-xs bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded">
                              {input}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Outputs:</span>
                        <ul className="mt-1 space-y-1">
                          {step.outputs.map((output, idx) => (
                            <li key={idx} className="text-xs bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded">
                              {output}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="agents" className="space-y-4">
          <div className="grid gap-4">
            {/* AI Agents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  🤖 AI Agents ({activeProject.workflow.steps.reduce((count, step) => count + (step.agents?.filter(a => a.type === 'ai').length || 0), 0)})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {activeProject.workflow.steps.flatMap(step =>
                    step.agents?.filter(agent => agent.type === 'ai') || []
                  ).map((agent, idx) => (
                    <div key={idx} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{agent.name}</span>
                        <Badge
                          className={
                            agent.status === 'active' ? 'bg-green-600' :
                            agent.status === 'processing' ? 'bg-blue-600' : 'bg-gray-600'
                          }
                        >
                          {agent.status}
                        </Badge>
                      </div>
                      {agent.specialization && (
                        <div className="text-xs text-muted-foreground">
                          Specialization: {agent.specialization}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Human Agents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  👥 Human Specialists ({activeProject.workflow.steps.reduce((count, step) => count + (step.agents?.filter(a => a.type === 'human').length || 0), 0)})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {activeProject.workflow.steps.flatMap(step =>
                    step.agents?.filter(agent => agent.type === 'human') || []
                  ).map((agent, idx) => (
                    <div key={idx} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{agent.name}</span>
                        <Badge
                          className={
                            agent.status === 'active' ? 'bg-green-600' :
                            agent.status === 'processing' ? 'bg-orange-600' : 'bg-gray-600'
                          }
                        >
                          {agent.status}
                        </Badge>
                      </div>
                      {agent.specialization && (
                        <div className="text-xs text-muted-foreground">
                          Specialization: {agent.specialization}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="requirements" className="space-y-4">
          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Workflow Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeProject.extractedSections.workflowSteps.map((req, idx) => (
                    <div key={req.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h5 className="font-medium text-sm">{req.title}</h5>
                        <div className="flex gap-2">
                          <Badge variant="outline" className="text-xs">
                            Page {req.sourcePage}
                          </Badge>
                          <Badge variant={req.validated ? "default" : "secondary"} className="text-xs">
                            {req.validated ? <CheckCircle className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                            {req.validated ? 'Validated' : 'Pending'}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{req.content}</p>
                      <div className="text-xs text-muted-foreground">
                        Confidence: {Math.round(req.confidence * 100)}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quality Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeProject.extractedSections.qualityRequirements.map((req, idx) => (
                    <div key={req.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h5 className="font-medium text-sm">{req.title}</h5>
                        <Badge variant="outline" className="text-xs">
                          Page {req.sourcePage}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{req.content}</p>
                      <div className="text-xs bg-blue-50 dark:bg-blue-950/20 p-2 rounded">
                        <span className="font-medium">Quote:</span> "{req.guidelineQuote}"
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Statistics Panel
function ClientDataStatistics() {
  const allProjects = getClientProjects();
  const realProjects = getRealProjects();
  const demoProjects = getDemoProjects();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Data Container Statistics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{allProjects.length}</div>
            <div className="text-sm text-muted-foreground">Total Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{realProjects.length}</div>
            <div className="text-sm text-muted-foreground">Real Enterprise</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{demoProjects.length}</div>
            <div className="text-sm text-muted-foreground">Demo Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {allProjects.reduce((sum, p) => sum + p.workflow.expectedAgents, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total Agents</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Main Demo Component
export function ClientDataDemo() {
  return (
    <ClientDataProvider>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Client Data Container Demo</h1>
          <p className="text-muted-foreground">
            Centralized demo data management for easy client use case switching
          </p>
        </div>

        {/* Statistics */}
        <ClientDataStatistics />

        {/* Project Selector */}
        <ClientProjectSelector />

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Switch between different client scenarios with one click
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ClientDataQuickActions />
          </CardContent>
        </Card>

        {/* Main Demo Content */}
        <ClientDataDemoContent />
      </div>
    </ClientDataProvider>
  );
}