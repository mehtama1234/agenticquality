import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { 
  Brain, 
  BookOpen, 
  Lightbulb, 
  Target, 
  AlertTriangle,
  CheckCircle,
  Zap,
  Users,
  FileText,
  Settings
} from 'lucide-react';

interface CorrectionReason {
  id: string;
  label: string;
  description: string;
  category: 'context' | 'data' | 'logic' | 'domain';
  icon: any;
}

interface AICorrectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  aiDecision: {
    id: string;
    type: string;
    content: string;
    confidence: number;
    context?: string;
  };
  onSubmitCorrection: (correction: {
    reason: CorrectionReason;
    applyToSimilar: boolean;
    teachingNote: string;
    actionType: 'learn' | 'fix-only';
    userCorrection: string;
  }) => void;
}

export function AICorrectionDialog({ 
  open, 
  onOpenChange, 
  aiDecision, 
  onSubmitCorrection 
}: AICorrectionDialogProps) {
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [applyToSimilar, setApplyToSimilar] = useState(false);
  const [teachingNote, setTeachingNote] = useState('');
  const [userCorrection, setUserCorrection] = useState('');

  const correctionReasons: CorrectionReason[] = [
    {
      id: 'missing-context',
      label: 'Missing Context',
      description: 'AI didn\'t have enough context about the situation',
      category: 'context',
      icon: BookOpen
    },
    {
      id: 'domain-knowledge',
      label: 'Domain Knowledge Gap',
      description: 'AI lacks specific domain expertise required',
      category: 'domain',
      icon: Brain
    },
    {
      id: 'data-quality',
      label: 'Poor Data Quality',
      description: 'Source data was incomplete, outdated, or incorrect',
      category: 'data',
      icon: AlertTriangle
    },
    {
      id: 'edge-case',
      label: 'Edge Case',
      description: 'Unusual scenario not covered in training',
      category: 'logic',
      icon: Target
    },
    {
      id: 'logical-error',
      label: 'Logical Reasoning Error',
      description: 'AI made an incorrect logical inference',
      category: 'logic',
      icon: Lightbulb
    },
    {
      id: 'regulatory-compliance',
      label: 'Regulatory Requirements',
      description: 'AI didn\'t consider regulatory or compliance factors',
      category: 'domain',
      icon: FileText
    },
    {
      id: 'user-preference',
      label: 'User Preference',
      description: 'Decision conflicts with user or organizational preferences',
      category: 'context',
      icon: Users
    },
    {
      id: 'configuration-issue',
      label: 'Configuration Problem',
      description: 'AI settings or parameters need adjustment',
      category: 'data',
      icon: Settings
    }
  ];

  const getReasonById = (id: string) => correctionReasons.find(r => r.id === id);

  const handleSubmit = (actionType: 'learn' | 'fix-only') => {
    const reason = getReasonById(selectedReason);
    if (!reason || !userCorrection.trim()) {
      toast.error('Please provide a reason and your correction');
      return;
    }

    onSubmitCorrection({
      reason,
      applyToSimilar,
      teachingNote: teachingNote.trim(),
      actionType,
      userCorrection: userCorrection.trim()
    });

    // Reset form
    setSelectedReason('');
    setApplyToSimilar(false);
    setTeachingNote('');
    setUserCorrection('');
    onOpenChange(false);

    // Show success message
    toast.success(
      actionType === 'learn' 
        ? 'AI learning from your correction...' 
        : 'Correction applied to this case only',
      {
        description: actionType === 'learn' 
          ? 'Similar cases will be improved automatically'
          : 'Enable learning to improve future decisions'
      }
    );
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'context': return 'text-chart-1';
      case 'data': return 'text-chart-2'; 
      case 'logic': return 'text-chart-3';
      case 'domain': return 'text-chart-4';
      default: return 'text-muted-foreground';
    }
  };

  const getCategoryBg = (category: string) => {
    switch (category) {
      case 'context': return 'bg-chart-1/10';
      case 'data': return 'bg-chart-2/10';
      case 'logic': return 'bg-chart-3/10';
      case 'domain': return 'bg-chart-4/10';
      default: return 'bg-muted';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-morphism-enhanced max-w-2xl max-h-[90vh] overflow-y-auto enhanced-scroll">
        <DialogHeader className="space-y-3">
          <DialogTitle className="flex items-center gap-2 text-heading-section">
            <div className="icon-container icon-container-sm" style={{ background: 'var(--warning-subtle)', color: 'var(--warning)' }}>
              <Brain className="w-5 h-5" />
            </div>
            Help AI Learn From This Correction
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Your feedback helps improve AI decisions for similar cases in the future.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* AI Decision Context */}
          <div className="bg-subtle-neutral p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {aiDecision.type}
              </Badge>
              <Badge 
                className={`text-xs ${
                  aiDecision.confidence >= 90 ? 'bg-confidence-high-subtle text-confidence-high' :
                  aiDecision.confidence >= 70 ? 'bg-confidence-medium-subtle text-confidence-medium' :
                  'bg-confidence-low-subtle text-confidence-low'
                }`}
              >
                {aiDecision.confidence}% confidence
              </Badge>
            </div>
            <div>
              <div className="text-sm font-medium mb-1">AI Decision:</div>
              <div className="text-sm text-muted-foreground">{aiDecision.content}</div>
            </div>
            {aiDecision.context && (
              <div>
                <div className="text-sm font-medium mb-1">Context:</div>
                <div className="text-sm text-muted-foreground">{aiDecision.context}</div>
              </div>
            )}
          </div>

          {/* Your Correction */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">What should the correct decision be?</Label>
            <Textarea
              placeholder="Provide the correct answer or decision..."
              value={userCorrection}
              onChange={(e) => setUserCorrection(e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          {/* Reason Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Why was the AI wrong?</Label>
            <Select value={selectedReason} onValueChange={setSelectedReason}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select the primary reason..." />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {correctionReasons.map((reason) => {
                  const IconComponent = reason.icon;
                  return (
                    <SelectItem key={reason.id} value={reason.id} className="py-3">
                      <div className="flex items-start gap-3 w-full">
                        <div className={`icon-container icon-container-sm ${getCategoryBg(reason.category)}`}>
                          <IconComponent className={`w-4 h-4 ${getCategoryColor(reason.category)}`} />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{reason.label}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {reason.description}
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>

            {selectedReason && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="outline" className="text-xs">
                  {getReasonById(selectedReason)?.category.toUpperCase()}
                </Badge>
                <span>{getReasonById(selectedReason)?.description}</span>
              </div>
            )}
          </div>

          {/* Apply to Similar Cases */}
          <div className="flex items-start space-x-3 p-4 bg-insight-subtle rounded-lg">
            <Checkbox
              id="apply-similar"
              checked={applyToSimilar}
              onCheckedChange={(checked) => setApplyToSimilar(checked as boolean)}
              className="mt-1"
            />
            <div className="space-y-1">
              <Label htmlFor="apply-similar" className="text-sm font-medium cursor-pointer">
                Apply to similar cases
              </Label>
              <p className="text-xs text-muted-foreground">
                Help AI improve decisions for similar situations in the future. This creates a learning pattern 
                that will be applied to comparable cases automatically.
              </p>
            </div>
          </div>

          {/* Teaching Note */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Additional teaching note 
              <span className="text-xs text-muted-foreground font-normal">(Optional)</span>
            </Label>
            <Textarea
              placeholder="Provide additional context, rules, or examples to help AI learn better..."
              value={teachingNote}
              onChange={(e) => setTeachingNote(e.target.value)}
              className="min-h-[60px]"
            />
            <p className="text-xs text-muted-foreground">
              Include specific rules, edge cases, or examples that would help AI make better decisions.
            </p>
          </div>

          <Separator />

          {/* Action Buttons */}
          <div className="space-y-4">
            <div className="text-sm font-medium">Choose your action:</div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Help AI Learn */}
              <div className="p-4 border border-confidence-high rounded-lg bg-confidence-high-subtle/30 hover-sophisticated">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-confidence-high" />
                    <span className="font-medium text-confidence-high">Help AI Learn</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Fixes this case AND teaches AI to handle similar situations better. 
                    Creates lasting improvement.
                  </p>
                  <Button
                    onClick={() => handleSubmit('learn')}
                    disabled={!selectedReason || !userCorrection.trim()}
                    className="w-full button-primary-sophisticated"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Apply & Teach AI
                  </Button>
                </div>
              </div>

              {/* Just Fix This One */}
              <div className="p-4 border border-muted rounded-lg bg-muted/30 hover-sophisticated">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">Just Fix This One</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Fixes only this specific case without teaching AI. 
                    No learning patterns created.
                  </p>
                  <Button
                    onClick={() => handleSubmit('fix-only')}
                    disabled={!selectedReason || !userCorrection.trim()}
                    variant="outline"
                    className="w-full"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Fix This Case Only
                  </Button>
                </div>
              </div>
            </div>

            {/* Learning Impact Preview */}
            {applyToSimilar && selectedReason && (
              <div className="p-3 bg-info-subtle rounded-lg border border-info">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-info mt-0.5" />
                  <div className="text-xs">
                    <div className="font-medium text-info mb-1">Learning Impact Preview:</div>
                    <div className="text-muted-foreground">
                      AI will improve handling of <strong>{getReasonById(selectedReason)?.category}</strong> issues, 
                      specifically related to <strong>{getReasonById(selectedReason)?.label.toLowerCase()}</strong>.
                      {teachingNote && " Additional context will be incorporated into future decisions."}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}