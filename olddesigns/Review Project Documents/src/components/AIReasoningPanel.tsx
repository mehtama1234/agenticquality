import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { AICorrectionDialog } from './AICorrectionDialog';
import { toast } from 'sonner@2.0.3';
import { 
  Brain, 
  ChevronDown, 
  ChevronUp, 
  ThumbsUp, 
  ThumbsDown, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  Target,
  TrendingUp,
  Eye,
  BookOpen,
  Search
} from 'lucide-react';

interface ConfidenceFactors {
  sourceQuality: {
    score: number;
    description: string;
    details: string[];
  };
  dataConsistency: {
    score: number;
    description: string;
    details: string[];
  };
  contextRelevance: {
    score: number;
    description: string;
    details: string[];
  };
  historicalAccuracy: {
    score: number;
    description: string;
    details: string[];
  };
}

interface AIReasoningData {
  decision: string;
  confidence: number;
  plainEnglishExplanation: string;
  keyFactors: string[];
  confidenceBreakdown: ConfidenceFactors;
  supportingEvidence: {
    type: 'direct_quote' | 'pattern_match' | 'inference' | 'cross_reference';
    source: string;
    relevance: number;
    text: string;
  }[];
  uncertaintyFactors: string[];
  alternativeInterpretations?: string[];
}

interface AIReasoningPanelProps {
  reasoning: AIReasoningData;
  position?: 'tooltip' | 'inline' | 'sidebar';
  onDisagree?: (feedback: string) => void;
  onAgree?: () => void;
  size?: 'sm' | 'md' | 'lg';
  enableAdvancedCorrection?: boolean;
}

export function AIReasoningPanel({ 
  reasoning, 
  position = 'tooltip', 
  onDisagree, 
  onAgree,
  size = 'md',
  enableAdvancedCorrection = true
}: AIReasoningPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [correctionDialogOpen, setCorrectionDialogOpen] = useState(false);

  const getConfidenceColor = (score: number) => {
    if (score >= 85) return 'text-confidence-high';
    if (score >= 70) return 'text-confidence-medium';
    return 'text-confidence-low';
  };

  const getConfidenceBgColor = (score: number) => {
    if (score >= 85) return 'bg-confidence-high-subtle';
    if (score >= 70) return 'bg-confidence-medium-subtle';
    return 'bg-confidence-low-subtle';
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleDisagree = () => {
    if (enableAdvancedCorrection) {
      setCorrectionDialogOpen(true);
      setShowFeedback(false);
    } else if (onDisagree && feedbackText.trim()) {
      onDisagree(feedbackText);
      toast.success('Feedback submitted. AI will learn from this correction.');
      setShowFeedback(false);
      setFeedbackText('');
    }
  };

  const handleCorrectionSubmit = (correction: any) => {
    if (onDisagree) {
      onDisagree(`${correction.reason.label}: ${correction.userCorrection}`);
    }
    // Additional logic for handling structured correction data could go here
  };

  const handleAgree = () => {
    if (onAgree) {
      onAgree();
      toast.success('Positive feedback recorded.');
    }
  };

  const panelSize = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl'
  }[size];

  return (
    <div className="relative">
      {/* Why? Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className={`text-2xs gap-1 h-7 px-2 ${
          isOpen ? 'bg-primary-subtle border-primary text-primary' : 'hover-sophisticated'
        }`}
      >
        <Brain className="w-3 h-3" />
        Why?
        {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </Button>

      {/* Reasoning Panel */}
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleContent>
          <Card className={`mt-3 p-6 space-y-6 card-sophisticated ${panelSize} ${
            position === 'tooltip' ? 'absolute z-50 shadow-xl' : ''
          }`}>
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="icon-container icon-container-sm bg-primary text-primary-foreground">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-heading-subsection">AI Reasoning</h4>
                  <p className="text-caption">Understanding this decision</p>
                </div>
              </div>
              
              <div className={`text-right`}>
                <div className={`text-2xl font-weight-semibold ${getConfidenceColor(reasoning.confidence)}`}>
                  {reasoning.confidence}%
                </div>
                <div className="text-caption">Confidence</div>
              </div>
            </div>

            {/* Plain English Explanation */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-label">Simple Explanation</span>
              </div>
              <div className="bg-subtle-neutral p-4 rounded-lg">
                <p className="text-body-small leading-relaxed">
                  {reasoning.plainEnglishExplanation}
                </p>
              </div>
            </div>

            {/* Key Factors */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-insight" />
                <span className="text-label">Key Decision Factors</span>
              </div>
              <div className="grid gap-2">
                {reasoning.keyFactors.map((factor, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-insight mt-2 flex-shrink-0" />
                    <span className="text-body-small">{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Confidence Breakdown */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-confidence-high" />
                <span className="text-label">Confidence Breakdown</span>
              </div>
              
              <div className="grid gap-4">
                {Object.entries(reasoning.confidenceBreakdown).map(([key, factor]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-body-small capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-2xs font-weight-medium ${getConfidenceColor(factor.score)}`}>
                          {factor.score}%
                        </span>
                        <div className={`w-2 h-2 rounded-full ${getConfidenceBgColor(factor.score)}`} />
                      </div>
                    </div>
                    
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          factor.score >= 85 ? 'bg-confidence-high' :
                          factor.score >= 70 ? 'bg-confidence-medium' : 'bg-confidence-low'
                        }`}
                        style={{ width: `${factor.score}%` }}
                      />
                    </div>
                    
                    <p className="text-2xs text-muted-foreground ml-2">
                      {factor.description}
                    </p>

                    {/* Expandable Details */}
                    <Collapsible>
                      <CollapsibleTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-2xs h-6 px-2 hover-sophisticated"
                          onClick={() => toggleSection(key)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Details
                          {expandedSections[key] ? 
                            <ChevronUp className="w-3 h-3 ml-1" /> : 
                            <ChevronDown className="w-3 h-3 ml-1" />
                          }
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="ml-4 mt-2 space-y-1">
                          {factor.details.map((detail, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <div className="w-1 h-1 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                              <span className="text-2xs text-muted-foreground">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                ))}
              </div>
            </div>

            {/* Supporting Evidence */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-chart-1" />
                <span className="text-label">Supporting Evidence</span>
              </div>
              <div className="space-y-3">
                {reasoning.supportingEvidence.map((evidence, index) => (
                  <div key={index} className="glass-morphism-card p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-2xs">
                        {evidence.type.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <span className="text-2xs text-muted-foreground">Relevance:</span>
                        <span className={`text-2xs font-weight-medium ${getConfidenceColor(evidence.relevance)}`}>
                          {evidence.relevance}%
                        </span>
                      </div>
                    </div>
                    <p className="text-2xs text-muted-foreground italic">"{evidence.text}"</p>
                    <span className="text-2xs text-muted-foreground">— {evidence.source}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Uncertainty Factors */}
            {reasoning.uncertaintyFactors.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  <span className="text-label">Uncertainty Factors</span>
                </div>
                <div className="bg-warning-ghost p-3 rounded-lg space-y-2">
                  {reasoning.uncertaintyFactors.map((factor, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-warning mt-2 flex-shrink-0" />
                      <span className="text-2xs text-warning-foreground">{factor}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Alternative Interpretations */}
            {reasoning.alternativeInterpretations && reasoning.alternativeInterpretations.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-info" />
                  <span className="text-label">Alternative Interpretations</span>
                </div>
                <div className="bg-info-ghost p-3 rounded-lg space-y-2">
                  {reasoning.alternativeInterpretations.map((interpretation, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-info mt-2 flex-shrink-0" />
                      <span className="text-2xs text-info-foreground">{interpretation}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Feedback Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-label">Is this reasoning helpful?</span>
              </div>
              
              {!showFeedback ? (
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={handleAgree}
                    className="flex-1 gap-2 hover-sophisticated"
                  >
                    <ThumbsUp className="w-3 h-3" />
                    Yes, helpful
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={enableAdvancedCorrection ? handleDisagree : () => setShowFeedback(true)}
                    className="flex-1 gap-2 hover-sophisticated"
                  >
                    <ThumbsDown className="w-3 h-3" />
                    {enableAdvancedCorrection ? 'Correct AI' : 'Disagree'}
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <textarea
                    placeholder="Tell us what the AI got wrong or how it could improve..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="w-full p-3 text-2xs bg-input-background border border-border rounded-lg resize-none h-20 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={handleDisagree}
                      disabled={!feedbackText.trim()}
                      className="button-primary-sophisticated flex-1"
                    >
                      Submit Feedback
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => {
                        setShowFeedback(false);
                        setFeedbackText('');
                      }}
                      className="hover-sophisticated"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </CollapsibleContent>
      </Collapsible>

      {/* Advanced Correction Dialog */}
      {enableAdvancedCorrection && (
        <AICorrectionDialog
          open={correctionDialogOpen}
          onOpenChange={setCorrectionDialogOpen}
          aiDecision={{
            id: 'reasoning-decision',
            type: 'AI Reasoning',
            content: reasoning.decision,
            confidence: reasoning.confidence,
            context: reasoning.plainEnglishExplanation
          }}
          onSubmitCorrection={handleCorrectionSubmit}
        />
      )}
    </div>
  );
}

// Quick access button for inline use
export function AIReasoningButton({ 
  reasoning, 
  onFeedback 
}: { 
  reasoning: AIReasoningData; 
  onFeedback?: (feedback: string) => void;
}) {
  return (
    <AIReasoningPanel 
      reasoning={reasoning}
      position="tooltip"
      size="md"
      onDisagree={onFeedback}
    />
  );
}