import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  UserFeedbackIntegration,
  FixImplementationWizard,
  QualityScoreCalculator,
  RegressionPrevention
} from '../src/components/quality';
import {
  Wrench,
  Calculator,
  MessageSquare,
  Shield,
  Target,
  Zap,
  Star,
  TrendingUp
} from 'lucide-react';

export default function QualityManagementDemo() {
  const [showWizard, setShowWizard] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

  const handleFixIssue = (issueId: string) => {
    setSelectedIssue(issueId);
    setShowWizard(true);
  };

  const handleWizardComplete = (result: any) => {
    console.log('Fix implementation completed:', result);
    setShowWizard(false);
    setSelectedIssue(null);
  };

  const demoData = {
    userFeedback: {
      totalFeedback: 47,
      averageRating: 4.2,
      npsScore: 67,
      criticalIssues: 2,
      recentFeedback: [
        {
          id: 'fb-1',
          user: 'Sarah Chen',
          rating: 3,
          message: 'Dashboard loads slowly, especially the code analysis section.',
          status: 'investigating',
          priority: 'high'
        },
        {
          id: 'fb-2', 
          user: 'Mike Rodriguez',
          rating: 2,
          message: 'Error messages are unclear when analysis fails.',
          status: 'in-progress',
          priority: 'medium'
        }
      ]
    },
    qualityScore: {
      current: 87.3,
      target: 95.0,
      breakdown: {
        reliability: 92.1,
        performance: 85.4,
        ux: 82.7,
        security: 94.8
      },
      trend: 'up',
      improvement: 5.2
    },
    regressionPrevention: {
      qualityGates: 5,
      gatesPassed: 4,
      gatesFailed: 1,
      criticalChanges: 1,
      rollbackOptions: 3
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-xl text-foreground">Quality Management System</h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Comprehensive quality management with user feedback integration, automated fix workflows, 
            quality scoring, and regression prevention systems.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <MessageSquare className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-lg font-medium text-foreground">
                    {demoData.userFeedback.totalFeedback}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    User Feedback Items
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <Calculator className="h-4 w-4 text-success" />
                </div>
                <div>
                  <div className="text-lg font-medium text-success">
                    {demoData.qualityScore.current}/10
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Quality Score
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-warning/10">
                  <Shield className="h-4 w-4 text-warning" />
                </div>
                <div>
                  <div className="text-lg font-medium text-warning">
                    {demoData.regressionPrevention.gatesPassed}/{demoData.regressionPrevention.qualityGates}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Quality Gates
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <TrendingUp className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <div className="text-lg font-medium text-accent">
                    +{demoData.qualityScore.improvement}%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Score Improvement
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Demo Tabs */}
        <Tabs defaultValue="feedback" className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="feedback" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              User Feedback
            </TabsTrigger>
            <TabsTrigger value="calculator" className="gap-2">
              <Calculator className="h-4 w-4" />
              Quality Score
            </TabsTrigger>
            <TabsTrigger value="regression" className="gap-2">
              <Shield className="h-4 w-4" />
              Regression Prevention
            </TabsTrigger>
            <TabsTrigger value="workflow" className="gap-2">
              <Wrench className="h-4 w-4" />
              Fix Workflow
            </TabsTrigger>
          </TabsList>

          {/* User Feedback Integration Tab */}
          <TabsContent value="feedback" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  User Feedback Integration Demo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 rounded-lg border">
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(demoData.userFeedback.averageRating)
                                ? 'fill-warning text-warning'
                                : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-lg font-medium text-foreground">
                        {demoData.userFeedback.averageRating}/5
                      </div>
                      <div className="text-xs text-muted-foreground">Average Rating</div>
                    </div>
                    <div className="text-center p-4 rounded-lg border">
                      <div className="text-lg font-medium text-success">
                        {demoData.userFeedback.npsScore}
                      </div>
                      <div className="text-xs text-muted-foreground">NPS Score</div>
                    </div>
                    <div className="text-center p-4 rounded-lg border">
                      <div className="text-lg font-medium text-destructive">
                        {demoData.userFeedback.criticalIssues}
                      </div>
                      <div className="text-xs text-muted-foreground">Critical Issues</div>
                    </div>
                  </div>

                  <UserFeedbackIntegration
                    onViewAllFeedback={() => console.log('Viewing all feedback')}
                    onRespondToFeedback={(id) => console.log('Responding to feedback:', id)}
                    onTrackNPS={() => console.log('Tracking NPS')}
                    onUpdateStatus={(id, status) => console.log('Updating status:', id, status)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quality Score Calculator Tab */}
          <TabsContent value="calculator" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-primary" />
                  Quality Score Calculator Demo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-6 rounded-lg border bg-gradient-to-r from-primary/5 to-accent/5">
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <div className="text-3xl font-medium text-success mb-2">
                          {demoData.qualityScore.current}
                        </div>
                        <div className="text-sm text-muted-foreground">Current Score</div>
                      </div>
                      <div>
                        <div className="text-3xl font-medium text-muted-foreground mb-2">
                          {demoData.qualityScore.target}
                        </div>
                        <div className="text-sm text-muted-foreground">Target Score</div>
                      </div>
                    </div>
                  </div>

                  <QualityScoreCalculator
                    onConfigureWeights={() => console.log('Configuring weights')}
                    onViewRecommendations={(analysis) => console.log('Viewing recommendations:', analysis)}
                    onSetTargets={() => console.log('Setting targets')}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Regression Prevention Tab */}
          <TabsContent value="regression" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Regression Prevention Demo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 rounded-lg border">
                      <div className="text-lg font-medium text-success">
                        {demoData.regressionPrevention.gatesPassed}
                      </div>
                      <div className="text-xs text-muted-foreground">Gates Passed</div>
                    </div>
                    <div className="text-center p-4 rounded-lg border">
                      <div className="text-lg font-medium text-destructive">
                        {demoData.regressionPrevention.gatesFailed}
                      </div>
                      <div className="text-xs text-muted-foreground">Gates Failed</div>
                    </div>
                    <div className="text-center p-4 rounded-lg border">
                      <div className="text-lg font-medium text-destructive">
                        {demoData.regressionPrevention.criticalChanges}
                      </div>
                      <div className="text-xs text-muted-foreground">Critical Changes</div>
                    </div>
                    <div className="text-center p-4 rounded-lg border">
                      <div className="text-lg font-medium text-primary">
                        {demoData.regressionPrevention.rollbackOptions}
                      </div>
                      <div className="text-xs text-muted-foreground">Rollback Options</div>
                    </div>
                  </div>

                  <RegressionPrevention
                    onConfigureGates={() => console.log('Configuring gates')}
                    onRunTests={(type) => console.log('Running tests:', type)}
                    onInitiateRollback={(version) => console.log('Initiating rollback:', version)}
                    onViewReport={() => console.log('Viewing report')}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fix Implementation Workflow Tab */}
          <TabsContent value="workflow" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-primary" />
                  Fix Implementation Workflow Demo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-6 rounded-lg border bg-gradient-to-r from-warning/5 to-destructive/5">
                    <h3 className="text-lg font-medium text-foreground mb-4">
                      Sample Quality Issues
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg border bg-card">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="destructive" className="text-xs">Critical</Badge>
                          <Button
                            size="sm"
                            onClick={() => handleFixIssue('api-timeout')}
                            className="gap-2"
                          >
                            <Wrench className="h-3 w-3" />
                            Fix Now
                          </Button>
                        </div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          API Timeout Issues
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          Analysis endpoints timing out causing user frustration
                        </p>
                      </div>
                      
                      <div className="p-4 rounded-lg border bg-card">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="warning" className="text-xs">High</Badge>
                          <Button
                            size="sm"
                            onClick={() => handleFixIssue('error-messages')}
                            className="gap-2"
                          >
                            <Wrench className="h-3 w-3" />
                            Fix Now
                          </Button>
                        </div>
                        <h4 className="text-sm font-medium text-foreground mb-1">
                          Unclear Error Messages
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          Generic error messages confusing users
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center p-8 border-2 border-dashed border-muted-foreground/20 rounded-lg">
                    <Wrench className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      Fix Implementation Wizard
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Click "Fix Now" on any issue above to see the step-by-step fix implementation wizard
                    </p>
                    <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Target className="h-3 w-3" />
                        <span>Strategy Selection</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-3 w-3" />
                        <span>Code Review</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-3 w-3" />
                        <span>Testing</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-3 w-3" />
                        <span>Deployment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Feature Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Quality Management Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">User Feedback</span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 pl-6">
                  <li>• Real-time feedback collection</li>
                  <li>• NPS score tracking</li>
                  <li>• Priority classification</li>
                  <li>• Response management</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-success" />
                  <span className="text-sm font-medium">Quality Scoring</span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 pl-6">
                  <li>• Weighted metric calculation</li>
                  <li>• Gap analysis</li>
                  <li>• Target setting</li>
                  <li>• Trend tracking</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-warning" />
                  <span className="text-sm font-medium">Regression Prevention</span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 pl-6">
                  <li>• Quality gates</li>
                  <li>• Breaking change detection</li>
                  <li>• Automated testing</li>
                  <li>• Rollback mechanisms</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">Fix Workflows</span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 pl-6">
                  <li>• Step-by-step guidance</li>
                  <li>• Strategy selection</li>
                  <li>• Code review</li>
                  <li>• Validation & deployment</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fix Implementation Wizard Modal */}
      {showWizard && selectedIssue && (
        <FixImplementationWizard
          isOpen={showWizard}
          onClose={() => setShowWizard(false)}
          issueId={selectedIssue}
          issueTitle={selectedIssue === 'api-timeout' ? 'API Timeout Issues' : 'Unclear Error Messages'}
          onComplete={handleWizardComplete}
        />
      )}
    </div>
  );
}