import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { AICorrectionDialog } from './AICorrectionDialog';
import { toast } from 'sonner@2.0.3';
import { 
  Brain, 
  AlertTriangle, 
  CheckCircle, 
  MessageSquare,
  FileText,
  TrendingUp,
  Users,
  Clock,
  Eye,
  ThumbsDown,
  Lightbulb,
  Target
} from 'lucide-react';

interface AIDecision {
  id: string;
  type: string;
  content: string;
  confidence: number;
  context?: string;
  reasoning: string[];
  timestamp: string;
  status: 'pending' | 'approved' | 'corrected' | 'learning';
}

interface CorrectionHistory {
  id: string;
  decisionId: string;
  reason: string;
  userCorrection: string;
  actionType: 'learn' | 'fix-only';
  appliedToSimilar: boolean;
  timestamp: string;
  impactCount?: number;
}

export function AICorrectionDemo() {
  const [selectedDecision, setSelectedDecision] = useState<AIDecision | null>(null);
  const [correctionDialogOpen, setCorrectionDialogOpen] = useState(false);
  const [decisions, setDecisions] = useState<AIDecision[]>([
    {
      id: 'dec-001',
      type: 'Quality Classification',
      content: 'Classified document as "Low Priority" with automated processing recommended',
      confidence: 87,
      context: 'PDF document: Medical Device Safety Report - FDA Submission',
      reasoning: [
        'Document contains standard safety reporting language',
        'No critical severity indicators detected',
        'Processing volume suggests routine submission'
      ],
      timestamp: '2 min ago',
      status: 'pending'
    },
    {
      id: 'dec-002',
      type: 'Extraction Priority',
      content: 'Marked 12 sections as "Standard Priority" for manual review',
      confidence: 94,
      context: 'Clinical Trial Protocol - Phase III Oncology Study',
      reasoning: [
        'Standard protocol sections identified',
        'No novel endpoints detected',
        'Regulatory pathway appears conventional'
      ],
      timestamp: '5 min ago',
      status: 'corrected'
    },
    {
      id: 'dec-003',
      type: 'Compliance Assessment',
      content: 'Risk level: Medium - Additional validation required',
      confidence: 72,
      context: 'Regulatory Submission - EU GDPR Data Processing Agreement',
      reasoning: [
        'Some non-standard clauses identified',
        'Cross-border data transfer provisions present',
        'Consent mechanisms appear adequate'
      ],
      timestamp: '8 min ago',
      status: 'learning'
    },
    {
      id: 'dec-004',
      type: 'Annotation Confidence',
      content: 'Tagged 95% of guidelines as "Established Standards"',
      confidence: 98,
      context: 'Healthcare Quality Guidelines - Joint Commission Standards',
      reasoning: [
        'High alignment with existing knowledge base',
        'Standard healthcare terminology detected',
        'Established regulatory framework references'
      ],
      timestamp: '12 min ago',
      status: 'approved'
    }
  ]);

  const [corrections, setCorrections] = useState<CorrectionHistory[]>([
    {
      id: 'corr-001',
      decisionId: 'dec-002',
      reason: 'Domain Knowledge Gap',
      userCorrection: 'This is a breakthrough CAR-T therapy protocol requiring "High Priority" classification due to novel biomarker endpoints',
      actionType: 'learn',
      appliedToSimilar: true,
      timestamp: '3 min ago',
      impactCount: 15
    },
    {
      id: 'corr-002',
      decisionId: 'dec-003',
      reason: 'Regulatory Requirements',
      userCorrection: 'EU GDPR submissions always require "High Risk" classification regardless of content analysis',
      actionType: 'learn',
      appliedToSimilar: true,
      timestamp: '6 min ago',
      impactCount: 8
    }
  ]);

  const handleCorrection = (decision: AIDecision) => {
    setSelectedDecision(decision);
    setCorrectionDialogOpen(true);
  };

  const handleSubmitCorrection = (correction: any) => {
    if (!selectedDecision) return;

    // Update decision status
    setDecisions(prev => prev.map(d => 
      d.id === selectedDecision.id 
        ? { ...d, status: correction.actionType === 'learn' ? 'learning' : 'corrected' }
        : d
    ));

    // Add to correction history
    const newCorrection: CorrectionHistory = {
      id: `corr-${Date.now()}`,
      decisionId: selectedDecision.id,
      reason: correction.reason.label,
      userCorrection: correction.userCorrection,
      actionType: correction.actionType,
      appliedToSimilar: correction.applyToSimilar,
      timestamp: 'Just now',
      impactCount: correction.actionType === 'learn' && correction.applyToSimilar ? Math.floor(Math.random() * 20) + 5 : undefined
    };

    setCorrections(prev => [newCorrection, ...prev]);

    // Show learning impact
    if (correction.actionType === 'learn') {
      setTimeout(() => {
        toast.success('AI learning applied successfully', {
          description: `${newCorrection.impactCount || 0} similar cases will be improved automatically`
        });
      }, 2000);
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return { 
          color: 'text-warning', 
          bg: 'bg-warning-subtle', 
          label: 'Pending Review',
          icon: Clock
        };
      case 'approved':
        return { 
          color: 'text-confidence-high', 
          bg: 'bg-confidence-high-subtle', 
          label: 'Approved',
          icon: CheckCircle
        };
      case 'corrected':
        return { 
          color: 'text-info', 
          bg: 'bg-info-subtle', 
          label: 'Corrected',
          icon: Target
        };
      case 'learning':
        return { 
          color: 'text-insight', 
          bg: 'bg-insight-subtle', 
          label: 'Learning Applied',
          icon: Lightbulb
        };
      default:
        return { 
          color: 'text-muted-foreground', 
          bg: 'bg-muted', 
          label: 'Unknown',
          icon: Eye
        };
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-confidence-high';
    if (confidence >= 70) return 'text-confidence-medium';
    return 'text-confidence-low';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading-section" style={{ color: 'var(--primary)' }}>
            AI Correction & Learning System
          </h2>
          <p className="text-muted-foreground">
            Systematic improvement through human expertise feedback
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-morphism-card p-4 text-center">
          <div className="metric-primary text-primary">{decisions.length}</div>
          <div className="text-sm text-muted-foreground">AI Decisions</div>
        </Card>
        
        <Card className="glass-morphism-card p-4 text-center">
          <div className="metric-insight">{corrections.length}</div>
          <div className="text-sm text-muted-foreground">Corrections Made</div>
        </Card>
        
        <Card className="glass-morphism-card p-4 text-center">
          <div className="metric-success">{corrections.filter(c => c.actionType === 'learn').length}</div>
          <div className="text-sm text-muted-foreground">Learning Applied</div>
        </Card>
        
        <Card className="glass-morphism-card p-4 text-center">
          <div className="metric-warning">{corrections.reduce((sum, c) => sum + (c.impactCount || 0), 0)}</div>
          <div className="text-sm text-muted-foreground">Cases Improved</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Decisions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-primary" />
            <h3 className="text-heading-subsection">Recent AI Decisions</h3>
          </div>
          
          <div className="space-y-4">
            {decisions.map((decision) => {
              const statusConfig = getStatusConfig(decision.status);
              const StatusIcon = statusConfig.icon;
              
              return (
                <Card key={decision.id} className="glass-morphism-enhanced hover-sophisticated">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {decision.type}
                          </Badge>
                          <Badge className={`text-xs ${statusConfig.bg} ${statusConfig.color}`}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {statusConfig.label}
                          </Badge>
                        </div>
                        <CardTitle className="text-base">{decision.content}</CardTitle>
                      </div>
                      
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getConfidenceColor(decision.confidence)}`}>
                          {decision.confidence}%
                        </div>
                        <div className="text-xs text-muted-foreground">confidence</div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {decision.context && (
                      <div className="text-sm text-muted-foreground bg-subtle-neutral p-3 rounded-lg">
                        <div className="font-medium mb-1">Context:</div>
                        {decision.context}
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      <div className="text-sm font-medium">AI Reasoning:</div>
                      <div className="space-y-1">
                        {decision.reasoning.map((reason, index) => (
                          <div key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                            <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                            {reason}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <div className="text-xs text-muted-foreground">{decision.timestamp}</div>
                      
                      <div className="flex gap-2">
                        {decision.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCorrection(decision)}
                              className="flex items-center gap-1"
                            >
                              <ThumbsDown className="w-3 h-3" />
                              Correct AI
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="flex items-center gap-1"
                            >
                              <CheckCircle className="w-3 h-3" />
                              Approve
                            </Button>
                          </>
                        )}
                        
                        {decision.status !== 'pending' && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            View Details
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Correction History */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-insight" />
            <h3 className="text-heading-subsection">Learning History</h3>
          </div>
          
          <div className="space-y-3">
            {corrections.map((correction) => (
              <Card key={correction.id} className="glass-morphism-card p-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge 
                      className={`text-xs ${
                        correction.actionType === 'learn' 
                          ? 'bg-confidence-high-subtle text-confidence-high' 
                          : 'bg-info-subtle text-info'
                      }`}
                    >
                      {correction.actionType === 'learn' ? 'Learning Applied' : 'Fixed Only'}
                    </Badge>
                    {correction.impactCount && (
                      <Badge variant="outline" className="text-xs">
                        +{correction.impactCount} cases
                      </Badge>
                    )}
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium mb-1">Reason:</div>
                    <div className="text-xs text-muted-foreground">{correction.reason}</div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium mb-1">Correction:</div>
                    <div className="text-xs text-muted-foreground">{correction.userCorrection}</div>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{correction.timestamp}</span>
                    {correction.appliedToSimilar && (
                      <div className="flex items-center gap-1">
                        <Lightbulb className="w-3 h-3" />
                        <span>Learning Pattern</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
            
            {corrections.length === 0 && (
              <Card className="glass-morphism-card p-6 text-center">
                <MessageSquare className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">
                  No corrections yet. Start teaching AI to improve its decisions.
                </div>
              </Card>
            )}
          </div>

          {/* Learning Impact Summary */}
          <Card className="glass-morphism-enhanced p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-insight" />
                <span className="font-medium text-insight">Learning Impact</span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Cases Automatically Improved:</span>
                  <span className="font-medium">{corrections.reduce((sum, c) => sum + (c.impactCount || 0), 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Learning Patterns Created:</span>
                  <span className="font-medium">{corrections.filter(c => c.appliedToSimilar).length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Knowledge Domains Enhanced:</span>
                  <span className="font-medium">{new Set(corrections.map(c => c.reason)).size}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Correction Dialog */}
      <AICorrectionDialog
        open={correctionDialogOpen}
        onOpenChange={setCorrectionDialogOpen}
        aiDecision={selectedDecision || {
          id: '',
          type: '',
          content: '',
          confidence: 0
        }}
        onSubmitCorrection={handleSubmitCorrection}
      />
    </div>
  );
}