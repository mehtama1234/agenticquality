import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Slider } from "../ui/slider";
import { 
  ThumbsUp, 
  ThumbsDown,
  MessageSquare,
  Edit3,
  BookOpen,
  Zap,
  Brain,
  Award,
  Target,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  ArrowRight,
  Lightbulb,
  Star,
  Send,
  Undo2,
  RefreshCw
} from "lucide-react";

type FeedbackType = 'agreement' | 'correction' | 'edge_case' | 'teaching';
type FeedbackMode = 'quick' | 'detailed' | 'teaching' | 'batch';

interface FeedbackTarget {
  id: string;
  type: 'decision' | 'reasoning_step' | 'pattern';
  content: string;
  currentValue: any;
  confidence: number;
}

interface FeedbackData {
  targetId: string;
  type: FeedbackType;
  mode: FeedbackMode;
  agreement: boolean | null;
  confidenceAdjustment: number;
  correction?: {
    original: any;
    corrected: any;
    explanation: string;
    confidence: number;
  };
  edgeCase?: {
    scenario: string;
    guidance: string;
    examples: string[];
  };
  teaching?: {
    principle: string;
    examples: string[];
    references: string[];
  };
  batchContext?: {
    similarCases: string[];
    patternName: string;
  };
}

interface RLHFFeedbackInterfaceProps {
  target: FeedbackTarget;
  onSubmitFeedback: (feedback: FeedbackData) => void;
  onImpactPreview?: (feedback: FeedbackData) => Promise<any>;
  className?: string;
}

export function RLHFFeedbackInterface({ 
  target, 
  onSubmitFeedback,
  onImpactPreview,
  className = ""
}: RLHFFeedbackInterfaceProps) {
  const [feedbackMode, setFeedbackMode] = useState<FeedbackMode>('quick');
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('agreement');
  const [agreement, setAgreement] = useState<boolean | null>(null);
  const [confidenceAdjustment, setConfidenceAdjustment] = useState<number>(target.confidence);
  const [correctionText, setCorrectionText] = useState('');
  const [explanation, setExplanation] = useState('');
  const [edgeCaseScenario, setEdgeCaseScenario] = useState('');
  const [edgeCaseGuidance, setEdgeCaseGuidance] = useState('');
  const [teachingPrinciple, setTeachingPrinciple] = useState('');
  const [teachingExamples, setTeachingExamples] = useState<string[]>(['']);
  const [impactPreview, setImpactPreview] = useState<any>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [showImpactPreview, setShowImpactPreview] = useState(false);

  const handleQuickFeedback = (isPositive: boolean) => {
    setAgreement(isPositive);
    setFeedbackType('agreement');
    
    if (feedbackMode === 'quick') {
      const feedback: FeedbackData = {
        targetId: target.id,
        type: 'agreement',
        mode: 'quick',
        agreement: isPositive,
        confidenceAdjustment: isPositive ? Math.min(target.confidence + 5, 100) : Math.max(target.confidence - 10, 0)
      };
      onSubmitFeedback(feedback);
    }
  };

  const handleConfidenceChange = (value: number[]) => {
    setConfidenceAdjustment(value[0]);
  };

  const handlePreviewImpact = async () => {
    if (!onImpactPreview) return;
    
    setIsPreviewLoading(true);
    try {
      const feedback = buildFeedbackData();
      const preview = await onImpactPreview(feedback);
      setImpactPreview(preview);
      setShowImpactPreview(true);
    } catch (error) {
      console.error('Failed to generate impact preview:', error);
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const buildFeedbackData = (): FeedbackData => {
    const baseFeedback: FeedbackData = {
      targetId: target.id,
      type: feedbackType,
      mode: feedbackMode,
      agreement,
      confidenceAdjustment
    };

    switch (feedbackType) {
      case 'correction':
        baseFeedback.correction = {
          original: target.currentValue,
          corrected: correctionText,
          explanation,
          confidence: confidenceAdjustment
        };
        break;
      case 'edge_case':
        baseFeedback.edgeCase = {
          scenario: edgeCaseScenario,
          guidance: edgeCaseGuidance,
          examples: [explanation]
        };
        break;
      case 'teaching':
        baseFeedback.teaching = {
          principle: teachingPrinciple,
          examples: teachingExamples.filter(ex => ex.trim()),
          references: []
        };
        break;
    }

    return baseFeedback;
  };

  const handleSubmit = () => {
    const feedback = buildFeedbackData();
    onSubmitFeedback(feedback);
    
    // Reset form
    setAgreement(null);
    setConfidenceAdjustment(target.confidence);
    setCorrectionText('');
    setExplanation('');
    setEdgeCaseScenario('');
    setEdgeCaseGuidance('');
    setTeachingPrinciple('');
    setTeachingExamples(['']);
    setShowImpactPreview(false);
    setImpactPreview(null);
  };

  const getModeIcon = (mode: FeedbackMode) => {
    switch (mode) {
      case 'quick': return <Zap className="w-4 h-4" />;
      case 'detailed': return <Edit3 className="w-4 h-4" />;
      case 'teaching': return <BookOpen className="w-4 h-4" />;
      case 'batch': return <Users className="w-4 h-4" />;
    }
  };

  const getTypeIcon = (type: FeedbackType) => {
    switch (type) {
      case 'agreement': return <CheckCircle className="w-4 h-4" />;
      case 'correction': return <Edit3 className="w-4 h-4" />;
      case 'edge_case': return <AlertTriangle className="w-4 h-4" />;
      case 'teaching': return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <Card className={`glass-morphism-enhanced ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="icon-container icon-container-lg" style={{ 
              background: 'var(--pattern-rlhf-subtle)', 
              color: 'var(--pattern-rlhf)',
              border: '1px solid var(--pattern-rlhf)'
            }}>
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-heading-subsection">AI Feedback & Learning</CardTitle>
              <p className="text-sm text-muted-foreground">
                Help improve the AI through reinforcement learning
              </p>
            </div>
          </div>
          
          <Badge className="flex items-center gap-1" style={{
            background: 'var(--pattern-rlhf-subtle)',
            color: 'var(--pattern-rlhf)',
            border: '1px solid var(--pattern-rlhf)'
          }}>
            <Target className="w-4 h-4" />
            {target.type.toUpperCase()}
          </Badge>
        </div>

        {/* Target Content Display */}
        <div className="mt-4 p-3 bg-subtle-neutral">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Current Decision:</span>
            <Badge className="text-xs" style={{
              background: target.confidence >= 85 ? 'var(--confidence-high-subtle)' : 
                          target.confidence >= 70 ? 'var(--confidence-medium-subtle)' : 'var(--confidence-low-subtle)',
              color: target.confidence >= 85 ? 'var(--confidence-high)' : 
                     target.confidence >= 70 ? 'var(--confidence-medium)' : 'var(--confidence-low)',
              border: `1px solid ${target.confidence >= 85 ? 'var(--confidence-high)' : 
                                  target.confidence >= 70 ? 'var(--confidence-medium)' : 'var(--confidence-low)'}`
            }}>
              {target.confidence}% Confidence
            </Badge>
          </div>
          <div className="text-sm p-2 bg-card border border-border rounded">
            {target.content}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Feedback Mode Selection */}
        <div>
          <h4 className="text-sm font-medium mb-2">Feedback Mode</h4>
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['quick', 'detailed', 'teaching', 'batch'] as const).map((mode) => (
              <Button
                key={mode}
                size="sm"
                variant={feedbackMode === mode ? "default" : "ghost"}
                onClick={() => setFeedbackMode(mode)}
                className={`text-xs instant-feedback flex items-center gap-1 ${
                  feedbackMode === mode ? 'button-primary-sophisticated' : ''
                }`}
              >
                {getModeIcon(mode)}
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Quick Feedback Mode */}
        {feedbackMode === 'quick' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-3">Quick Agreement Assessment</h4>
              <div className="flex gap-3">
                <Button
                  size="lg"
                  variant={agreement === true ? "default" : "outline"}
                  onClick={() => handleQuickFeedback(true)}
                  className={`flex-1 instant-feedback ${agreement === true ? 'bg-confidence-high text-white' : ''}`}
                  style={agreement === true ? { 
                    background: 'var(--confidence-high)', 
                    borderColor: 'var(--confidence-high)' 
                  } : {}}
                >
                  <ThumbsUp className="w-5 h-5 mr-2" />
                  Agree
                </Button>
                <Button
                  size="lg"
                  variant={agreement === false ? "default" : "outline"}
                  onClick={() => handleQuickFeedback(false)}
                  className={`flex-1 instant-feedback ${agreement === false ? 'bg-destructive text-white' : ''}`}
                  style={agreement === false ? { 
                    background: 'var(--destructive)', 
                    borderColor: 'var(--destructive)' 
                  } : {}}
                >
                  <ThumbsDown className="w-5 h-5 mr-2" />
                  Disagree
                </Button>
              </div>
            </div>

            {agreement !== null && (
              <div className="space-y-3">
                <div>
                  <h5 className="text-sm font-medium mb-2">Confidence Adjustment</h5>
                  <div className="space-y-2">
                    <Slider
                      value={[confidenceAdjustment]}
                      onValueChange={handleConfidenceChange}
                      max={100}
                      min={0}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0%</span>
                      <span className="font-medium">{confidenceAdjustment}%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Detailed Feedback Mode */}
        {feedbackMode === 'detailed' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Feedback Type</h4>
              <div className="grid grid-cols-2 gap-2">
                {(['agreement', 'correction', 'edge_case'] as const).map((type) => (
                  <Button
                    key={type}
                    size="sm"
                    variant={feedbackType === type ? "default" : "outline"}
                    onClick={() => setFeedbackType(type)}
                    className={`instant-feedback flex items-center gap-2 ${
                      feedbackType === type ? 'button-primary-sophisticated' : ''
                    }`}
                  >
                    {getTypeIcon(type)}
                    {type.replace('_', ' ').charAt(0).toUpperCase() + type.replace('_', ' ').slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            {feedbackType === 'correction' && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Corrected Value</label>
                  <Input
                    value={correctionText}
                    onChange={(e) => setCorrectionText(e.target.value)}
                    placeholder="Enter the correct value..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Explanation</label>
                  <Textarea
                    value={explanation}
                    onChange={(e) => setExplanation(e.target.value)}
                    placeholder="Explain why this correction is needed..."
                    className="mt-1"
                    rows={3}
                  />
                </div>
              </div>
            )}

            {feedbackType === 'edge_case' && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Edge Case Scenario</label>
                  <Input
                    value={edgeCaseScenario}
                    onChange={(e) => setEdgeCaseScenario(e.target.value)}
                    placeholder="Describe the edge case scenario..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Guidance for Similar Cases</label>
                  <Textarea
                    value={edgeCaseGuidance}
                    onChange={(e) => setEdgeCaseGuidance(e.target.value)}
                    placeholder="How should the AI handle similar cases in the future?"
                    className="mt-1"
                    rows={3}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Teaching Mode */}
        {feedbackMode === 'teaching' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Teaching Session
              </h4>
              <p className="text-xs text-muted-foreground">
                Provide comprehensive guidance to improve AI understanding
              </p>
            </div>

            <div>
              <label className="text-sm font-medium">Core Principle</label>
              <Input
                value={teachingPrinciple}
                onChange={(e) => setTeachingPrinciple(e.target.value)}
                placeholder="What is the key principle the AI should learn?"
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Teaching Examples</label>
              {teachingExamples.map((example, index) => (
                <div key={index} className="flex gap-2 mt-2">
                  <Input
                    value={example}
                    onChange={(e) => {
                      const newExamples = [...teachingExamples];
                      newExamples[index] = e.target.value;
                      setTeachingExamples(newExamples);
                    }}
                    placeholder={`Example ${index + 1}...`}
                    className="flex-1"
                  />
                  {index === teachingExamples.length - 1 && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setTeachingExamples([...teachingExamples, ''])}
                    >
                      +
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Impact Preview */}
        {(feedbackMode === 'detailed' || feedbackMode === 'teaching') && onImpactPreview && (
          <div className="space-y-3">
            <Button
              onClick={handlePreviewImpact}
              disabled={isPreviewLoading}
              variant="outline"
              className="w-full instant-feedback"
            >
              {isPreviewLoading ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Lightbulb className="w-4 h-4 mr-2" />
              )}
              Preview Learning Impact
            </Button>

            {showImpactPreview && impactPreview && (
              <Card className="glass-gradient-insight">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Predicted Impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="metric-primary text-lg">{impactPreview.affectedCases || 47}</div>
                      <div className="text-xs text-muted-foreground">Similar Cases</div>
                    </div>
                    <div>
                      <div className="metric-primary text-lg">+{impactPreview.accuracyImprovement || 1.2}%</div>
                      <div className="text-xs text-muted-foreground">Accuracy Boost</div>
                    </div>
                    <div>
                      <div className="metric-primary text-lg">{impactPreview.timeToImpact || '24h'}</div>
                      <div className="text-xs text-muted-foreground">Time to Effect</div>
                    </div>
                  </div>
                  <div className="text-xs text-center text-muted-foreground mt-2">
                    Your feedback will help the AI learn and improve similar decisions
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Submit Actions */}
        <div className="flex gap-2 pt-4 border-t">
          <Button
            onClick={handleSubmit}
            className="flex-1 button-primary-sophisticated"
            disabled={
              (feedbackMode === 'detailed' && feedbackType === 'correction' && !correctionText) ||
              (feedbackMode === 'detailed' && feedbackType === 'edge_case' && !edgeCaseScenario) ||
              (feedbackMode === 'teaching' && !teachingPrinciple)
            }
          >
            <Send className="w-4 h-4 mr-2" />
            Submit Feedback
          </Button>
          
          <Button
            variant="outline"
            onClick={() => {
              setAgreement(null);
              setConfidenceAdjustment(target.confidence);
              setCorrectionText('');
              setExplanation('');
            }}
            className="instant-feedback"
          >
            <Undo2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Learning Contribution Stats */}
        <div className="mt-4 p-3 bg-subtle-success border border-success">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-success" />
              <span>Your contribution impact this week:</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span><strong>23</strong> feedback items</span>
              <span><strong>+1.7%</strong> accuracy improvement</span>
              <span><strong>156</strong> cases affected</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}