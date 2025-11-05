import { useState, useEffect } from 'react';
import { 
  Check, 
  X, 
  ArrowUp, 
  Clock, 
  AlertTriangle, 
  Shield, 
  Users, 
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  Eye,
  Edit3,
  Play,
  HelpCircle,
  Lightbulb,
  Zap,
  Target,
  BookOpen
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Separator } from '../ui/separator';
import { Label } from '../ui/label';
import { UserRole } from '../pages/HumanControlDashboard';

// Types for approval workflow
export interface ApprovalRequest {
  id: string;
  type: 'deployment' | 'modification' | 'high_risk_action' | 'emergency_change';
  title: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  riskFactors: string[];
  urgencyLevel: 'low' | 'medium' | 'high' | 'urgent';
  requiredApprovers: UserRole[];
  requestedBy: string;
  createdAt: Date;
  estimatedImpact: string;
  rollbackPlan: string;
  testingCompleted: boolean;
}

export interface Approval {
  id: string;
  approvalRequestId: string;
  approverRole: UserRole;
  approverName: string;
  decision: 'approved' | 'rejected' | 'pending';
  comments: string;
  timestamp: Date;
  conditions?: string[];
}

// Guided Modification Interface
export const GuidedModificationInterface: React.FC<{
  agentId: string;
  currentBehavior: any;
  onModificationComplete: (changes: any[]) => void;
  onCancel: () => void;
}> = ({ agentId, currentBehavior, onModificationComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [modifications, setModifications] = useState<any[]>([]);
  const [selectedChangeType, setSelectedChangeType] = useState('');
  const [behaviorDescription, setBehaviorDescription] = useState('');
  const [expectedOutcome, setExpectedOutcome] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);

  const modificationSteps = [
    {
      title: "What would you like to change?",
      description: "Select the type of modification you want to make"
    },
    {
      title: "Describe the desired behavior",
      description: "Explain how you want your agent to behave differently"
    },
    {
      title: "Review AI suggestions",
      description: "Consider these AI-generated improvements"
    },
    {
      title: "Preview and test changes",
      description: "See how your changes will affect the agent"
    },
    {
      title: "Confirm modifications",
      description: "Apply the changes to your agent"
    }
  ];

  const changeTypes = [
    {
      id: 'response_style',
      label: 'Response Style',
      description: 'Change how the agent communicates',
      icon: MessageSquare,
      examples: ['More formal', 'More friendly', 'More concise']
    },
    {
      id: 'handling_rules',
      label: 'Handling Rules',
      description: 'Modify what the agent can and cannot do',
      icon: Shield,
      examples: ['New escalation rules', 'Different approval thresholds', 'Updated policies']
    },
    {
      id: 'knowledge_base',
      label: 'Knowledge Base',
      description: 'Update the information the agent uses',
      icon: BookOpen,
      examples: ['New product info', 'Updated procedures', 'Recent policy changes']
    },
    {
      id: 'performance',
      label: 'Performance Settings',
      description: 'Adjust speed and accuracy settings',
      icon: Zap,
      examples: ['Faster responses', 'More thorough analysis', 'Different priority handling']
    }
  ];

  useEffect(() => {
    // Generate AI suggestions based on current selections
    if (selectedChangeType && behaviorDescription) {
      const mockSuggestions = [
        {
          id: '1',
          title: 'Improve response clarity',
          description: 'Add examples and explanations to make responses clearer',
          impact: 'medium',
          effort: 'low'
        },
        {
          id: '2',
          title: 'Add confirmation steps',
          description: 'Include confirmation for important actions',
          impact: 'high',
          effort: 'medium'
        }
      ];
      setAiSuggestions(mockSuggestions);
    }
  }, [selectedChangeType, behaviorDescription]);

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {changeTypes.map(type => (
                <Card 
                  key={type.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedChangeType === type.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedChangeType(type.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <type.icon className="h-6 w-6 text-primary mt-1" />
                      <div className="flex-1">
                        <h3 className="font-semibold">{type.label}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {type.description}
                        </p>
                        <div className="text-xs text-muted-foreground">
                          Examples: {type.examples.join(', ')}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="behavior">Describe the change you want</Label>
              <Textarea
                id="behavior"
                placeholder="Example: I want my agent to ask customers for their order number before helping with returns..."
                value={behaviorDescription}
                onChange={(e) => setBehaviorDescription(e.target.value)}
                rows={4}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="outcome">What outcome do you expect?</Label>
              <Textarea
                id="outcome"
                placeholder="Example: This will help reduce confusion and speed up the return process..."
                value={expectedOutcome}
                onChange={(e) => setExpectedOutcome(e.target.value)}
                rows={3}
                className="mt-2"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              <h3 className="font-semibold">AI Suggestions</h3>
            </div>
            {aiSuggestions.map(suggestion => (
              <Card key={suggestion.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold">{suggestion.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {suggestion.description}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">
                          Impact: {suggestion.impact}
                        </Badge>
                        <Badge variant="outline">
                          Effort: {suggestion.effort}
                        </Badge>
                      </div>
                    </div>
                    <Button 
                      size="sm"
                      onClick={() => {
                        setModifications([...modifications, suggestion]);
                      }}
                    >
                      Apply
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Preview of Changes</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <strong>Change Type:</strong> {changeTypes.find(t => t.id === selectedChangeType)?.label}
                </div>
                <div>
                  <strong>Description:</strong> {behaviorDescription}
                </div>
                <div>
                  <strong>Expected Outcome:</strong> {expectedOutcome}
                </div>
                {modifications.length > 0 && (
                  <div>
                    <strong>AI Suggestions Applied:</strong> {modifications.length}
                  </div>
                )}
              </div>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="h-5 w-5" />
                  Test Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-green-50 border border-green-200 p-3 rounded">
                  <div className="text-sm">
                    <div className="font-medium text-green-800">✓ Simulation successful</div>
                    <div className="text-green-600 mt-1">
                      Your changes look good! The agent will now ask for order numbers before processing returns.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Ready to Apply Changes</h3>
              <p className="text-muted-foreground">
                Your modifications have been reviewed and are ready to be applied to your agent.
              </p>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>• Modified {changeTypes.find(t => t.id === selectedChangeType)?.label.toLowerCase()}</div>
                  <div>• Applied {modifications.length} AI suggestions</div>
                  <div>• Passed all safety checks</div>
                  <div>• Ready for deployment</div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const canContinue = () => {
    switch (currentStep) {
      case 0:
        return selectedChangeType !== '';
      case 1:
        return behaviorDescription.trim() !== '';
      case 2:
      case 3:
        return true;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Indicator */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Step {currentStep + 1} of {modificationSteps.length}</span>
          <span>{Math.round(((currentStep + 1) / modificationSteps.length) * 100)}%</span>
        </div>
        <Progress value={((currentStep + 1) / modificationSteps.length) * 100} />
      </div>

      {/* Step Header */}
      <div>
        <h2 className="text-xl font-semibold">{modificationSteps[currentStep].title}</h2>
        <p className="text-muted-foreground">{modificationSteps[currentStep].description}</p>
      </div>

      {/* Step Content */}
      <Card>
        <CardContent className="p-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button 
          variant="outline"
          onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : onCancel()}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          {currentStep > 0 ? 'Back' : 'Cancel'}
        </Button>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setAiSuggestions([...aiSuggestions, {
              id: Date.now().toString(),
              title: 'Get AI Help',
              description: 'Let AI analyze your requirements and suggest improvements',
              impact: 'medium',
              effort: 'low'
            }])}
          >
            <HelpCircle className="h-4 w-4 mr-2" />
            Get AI Help
          </Button>

          <Button 
            onClick={() => {
              if (currentStep < modificationSteps.length - 1) {
                setCurrentStep(currentStep + 1);
              } else {
                onModificationComplete([
                  {
                    type: selectedChangeType,
                    description: behaviorDescription,
                    expectedOutcome,
                    suggestions: modifications
                  }
                ]);
              }
            }}
            disabled={!canContinue()}
          >
            {currentStep < modificationSteps.length - 1 ? (
              <>
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </>
            ) : (
              <>
                Apply Changes
                <Check className="h-4 w-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

// Approval Workflow Interface
export const ApprovalWorkflowInterface: React.FC<{
  request: ApprovalRequest;
  userRole: UserRole;
  currentUser: string;
  existingApprovals: Approval[];
  onDecision: (decision: 'approved' | 'rejected', comments: string, conditions?: string[]) => void;
  onEscalate: () => void;
}> = ({ request, userRole, currentUser, existingApprovals, onDecision, onEscalate }) => {
  const [decision, setDecision] = useState<'approved' | 'rejected' | null>(null);
  const [comments, setComments] = useState('');
  const [conditions, setConditions] = useState<string[]>([]);
  const [newCondition, setNewCondition] = useState('');

  const myApproval = existingApprovals.find(a => a.approverRole === userRole);
  const canApprove = request.requiredApprovers.includes(userRole) && !myApproval;
  
  const approvalProgress = request.requiredApprovers.map(role => ({
    role,
    approval: existingApprovals.find(a => a.approverRole === role),
    required: true
  }));

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'high':
        return 'bg-orange-500/10 text-orange-700 dark:text-orange-300';
      case 'critical':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      case 'high':
        return 'bg-orange-500/10 text-orange-700 dark:text-orange-300';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300';
      case 'low':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  const addCondition = () => {
    if (newCondition.trim()) {
      setConditions([...conditions, newCondition.trim()]);
      setNewCondition('');
    }
  };

  const removeCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Request Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                {request.title}
              </CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={getRiskColor(request.riskLevel)}>
                  {request.riskLevel} risk
                </Badge>
                <Badge className={getUrgencyColor(request.urgencyLevel)}>
                  {request.urgencyLevel} priority
                </Badge>
                <Badge variant="outline">{request.type}</Badge>
              </div>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div>Requested by {request.requestedBy}</div>
              <div>{request.createdAt.toLocaleString()}</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p>{request.description}</p>
        </CardContent>
      </Card>

      {/* Risk Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>Risk Factors</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {request.riskFactors.map(factor => (
                  <Badge key={factor} variant="outline" className="text-xs">
                    {factor}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Estimated Impact</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {request.estimatedImpact}
                </p>
              </div>
              <div>
                <Label>Rollback Plan</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {request.rollbackPlan}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Label>Testing Completed</Label>
              {request.testingCompleted ? (
                <Badge className="bg-green-500/10 text-green-700">
                  <Check className="h-3 w-3 mr-1" />
                  Yes
                </Badge>
              ) : (
                <Badge className="bg-red-500/10 text-red-700">
                  <X className="h-3 w-3 mr-1" />
                  No
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Approval Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Approval Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {approvalProgress.map(({ role, approval }) => (
              <div key={role} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{role.replace('_', ' ').toLowerCase()}</div>
                  {approval && (
                    <div className="text-sm text-muted-foreground">
                      {approval.decision} by {approval.approverName} at {approval.timestamp.toLocaleString()}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {approval ? (
                    approval.decision === 'approved' ? (
                      <Badge className="bg-green-500/10 text-green-700">
                        <Check className="h-3 w-3 mr-1" />
                        Approved
                      </Badge>
                    ) : (
                      <Badge className="bg-red-500/10 text-red-700">
                        <X className="h-3 w-3 mr-1" />
                        Rejected
                      </Badge>
                    )
                  ) : (
                    <Badge variant="outline">
                      <Clock className="h-3 w-3 mr-1" />
                      Pending
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Decision Interface */}
      {canApprove && (
        <Card>
          <CardHeader>
            <CardTitle>Your Decision</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Comments</Label>
              <Textarea
                placeholder="Add your comments and reasoning..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={3}
                className="mt-2"
              />
            </div>

            {decision === 'approved' && (
              <div>
                <Label>Conditions (optional)</Label>
                <div className="space-y-2 mt-2">
                  {conditions.map((condition, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Badge variant="outline" className="flex-1 justify-start">
                        {condition}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeCondition(index)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a condition..."
                      value={newCondition}
                      onChange={(e) => setNewCondition(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addCondition()}
                    />
                    <Button size="sm" onClick={addCondition}>
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <Separator />

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setDecision('approved')}
                className={decision === 'approved' ? 'ring-2 ring-green-500' : ''}
              >
                <Check className="h-4 w-4 mr-2" />
                Approve
              </Button>
              <Button
                variant="outline"
                onClick={() => setDecision('rejected')}
                className={decision === 'rejected' ? 'ring-2 ring-red-500' : ''}
              >
                <X className="h-4 w-4 mr-2" />
                Reject
              </Button>
              <Button variant="outline" onClick={onEscalate}>
                <ArrowUp className="h-4 w-4 mr-2" />
                Escalate
              </Button>
            </div>

            {decision && (
              <Button
                onClick={() => onDecision(decision, comments, conditions)}
                className="w-full"
                disabled={!comments.trim()}
              >
                Submit {decision === 'approved' ? 'Approval' : 'Rejection'}
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* My Previous Decision */}
      {myApproval && (
        <Card>
          <CardHeader>
            <CardTitle>Your Previous Decision</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge className={myApproval.decision === 'approved' ? 'bg-green-500/10 text-green-700' : 'bg-red-500/10 text-red-700'}>
                  {myApproval.decision}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  at {myApproval.timestamp.toLocaleString()}
                </span>
              </div>
              {myApproval.comments && (
                <p className="text-sm">{myApproval.comments}</p>
              )}
              {myApproval.conditions && myApproval.conditions.length > 0 && (
                <div>
                  <div className="text-sm font-medium">Conditions:</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {myApproval.conditions.map(condition => (
                      <Badge key={condition} variant="outline" className="text-xs">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};