import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  Brain, 
  ChevronDown, 
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Info,
  ExternalLink,
  Edit3,
  Flag,
  Eye,
  Lightbulb,
  Target,
  ArrowRight,
  Layers,
  BookOpen,
  MessageCircle
} from "lucide-react";

interface ReasoningStep {
  id: string;
  order: number;
  description: {
    simple: string;
    business: string;
    technical: string;
  };
  confidence: number;
  evidence: string[];
  alternatives: string[];
  corrections?: {
    original: string;
    corrected: string;
    explanation: string;
    contributorName: string;
    timestamp: string;
  }[];
}

interface ChainOfThoughtData {
  id: string;
  decisionId: string;
  overallConfidence: number;
  steps: ReasoningStep[];
  metadata: {
    modelVersion: string;
    processingTime: number;
    featuresUsed: string[];
  };
}

interface ChainOfThoughtReasoningCardProps {
  data: ChainOfThoughtData;
  explanationLevel?: 'simple' | 'business' | 'technical';
  onCorrection?: (stepId: string, correction: any) => void;
  onFlagForReview?: (stepId: string, reason: string) => void;
  className?: string;
}

export function ChainOfThoughtReasoningCard({ 
  data, 
  explanationLevel = 'business',
  onCorrection,
  onFlagForReview,
  className = ""
}: ChainOfThoughtReasoningCardProps) {
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());
  const [currentLevel, setCurrentLevel] = useState<'simple' | 'business' | 'technical'>(explanationLevel);
  const [showMetadata, setShowMetadata] = useState(false);
  const [editingStep, setEditingStep] = useState<string | null>(null);

  const toggleStep = (stepId: string) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId);
    } else {
      newExpanded.add(stepId);
    }
    setExpandedSteps(newExpanded);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'var(--confidence-high)';
    if (confidence >= 70) return 'var(--confidence-medium)';
    return 'var(--confidence-low)';
  };

  const getConfidenceClasses = (confidence: number) => {
    if (confidence >= 85) return 'glass-gradient-confidence-high';
    if (confidence >= 70) return 'glass-gradient-confidence-medium';
    return 'glass-gradient-confidence-low';
  };

  const getLevelIcon = (level: 'simple' | 'business' | 'technical') => {
    switch (level) {
      case 'simple': return <Eye className="w-4 h-4" />;
      case 'business': return <Target className="w-4 h-4" />;
      case 'technical': return <Layers className="w-4 h-4" />;
    }
  };

  const getLevelDescription = (level: 'simple' | 'business' | 'technical') => {
    switch (level) {
      case 'simple': return 'Plain language explanation';
      case 'business': return 'Business logic and rules';
      case 'technical': return 'Technical details and features';
    }
  };

  return (
    <Card className={`glass-morphism-enhanced ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              className="icon-container icon-container-lg"
              style={{ 
                background: `${getConfidenceColor(data.overallConfidence)}20`,
                color: getConfidenceColor(data.overallConfidence),
                border: `1px solid ${getConfidenceColor(data.overallConfidence)}`
              }}
            >
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-heading-subsection">AI Reasoning Chain</CardTitle>
              <p className="text-sm text-muted-foreground">
                Decision ID: {data.decisionId} • {data.steps.length} reasoning steps
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge 
              className="flex items-center gap-1 px-3 py-1"
              style={{
                background: `${getConfidenceColor(data.overallConfidence)}20`,
                color: getConfidenceColor(data.overallConfidence),
                border: `1px solid ${getConfidenceColor(data.overallConfidence)}`
              }}
            >
              <CheckCircle className="w-4 h-4" />
              {data.overallConfidence}% Confidence
            </Badge>
            
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowMetadata(!showMetadata)}
              className="instant-feedback"
            >
              <Info className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Explanation Level Selector */}
        <div className="flex items-center gap-1 mt-4">
          <span className="text-sm text-muted-foreground mr-2">Explanation Level:</span>
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['simple', 'business', 'technical'] as const).map((level) => (
              <Button
                key={level}
                size="sm"
                variant={currentLevel === level ? "default" : "ghost"}
                onClick={() => setCurrentLevel(level)}
                className={`text-xs instant-feedback flex items-center gap-1 ${
                  currentLevel === level ? 'button-primary-sophisticated' : ''
                }`}
              >
                {getLevelIcon(level)}
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Metadata Panel */}
        {showMetadata && (
          <div className="mt-4 p-3 bg-subtle-neutral animate-in slide-in-from-top-1">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Model Version:</span>
                <div className="font-medium">{data.metadata.modelVersion}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Processing Time:</span>
                <div className="font-medium">{data.metadata.processingTime}ms</div>
              </div>
              <div>
                <span className="text-muted-foreground">Features Used:</span>
                <div className="font-medium">{data.metadata.featuresUsed.length} features</div>
              </div>
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Overall Confidence Progress */}
        <div className="p-3 bg-subtle-info">
          <div className="flex justify-between text-sm mb-2">
            <span>Overall Decision Confidence</span>
            <span style={{ color: getConfidenceColor(data.overallConfidence) }}>
              {data.overallConfidence}%
            </span>
          </div>
          <div className="confidence-bar-sophisticated h-3">
            <div 
              className="confidence-fill-sophisticated"
              style={{ 
                width: `${data.overallConfidence}%`,
                background: getConfidenceColor(data.overallConfidence)
              }}
            />
          </div>
        </div>

        {/* Reasoning Steps */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Lightbulb className="w-4 h-4" />
            <span>Reasoning Steps ({getLevelDescription(currentLevel)})</span>
          </div>

          {data.steps.map((step, index) => {
            const isExpanded = expandedSteps.has(step.id);
            const isEditing = editingStep === step.id;
            const stepConfidenceColor = getConfidenceColor(step.confidence);
            
            return (
              <Card 
                key={step.id}
                className={`${getConfidenceClasses(step.confidence)} hover-sophisticated transition-all duration-200`}
              >
                <CardHeader className="pb-2">
                  <div 
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleStep(step.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        <Badge className="text-xs px-2 py-1" style={{
                          background: `${stepConfidenceColor}20`,
                          color: stepConfidenceColor,
                          border: `1px solid ${stepConfidenceColor}`
                        }}>
                          Step {step.order}
                        </Badge>
                      </div>
                      <span className="text-sm font-medium">
                        {step.description[currentLevel]}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-xs" style={{ color: stepConfidenceColor }}>
                        {step.confidence}%
                      </span>
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ background: stepConfidenceColor }}
                      />
                    </div>
                  </div>
                </CardHeader>

                {isExpanded && (
                  <CardContent className="pt-0 animate-in slide-in-from-top-1">
                    <div className="space-y-3">
                      {/* Step Confidence Bar */}
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Step Confidence</span>
                          <span style={{ color: stepConfidenceColor }}>
                            {step.confidence}%
                          </span>
                        </div>
                        <div className="confidence-bar-sophisticated h-2">
                          <div 
                            className="confidence-fill-sophisticated"
                            style={{ 
                              width: `${step.confidence}%`,
                              background: stepConfidenceColor
                            }}
                          />
                        </div>
                      </div>

                      {/* Evidence */}
                      {step.evidence.length > 0 && (
                        <div>
                          <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            Evidence
                          </h5>
                          <div className="space-y-1">
                            {step.evidence.map((evidence, idx) => (
                              <div key={idx} className="text-xs p-2 bg-subtle-neutral border-l-2 border-info">
                                {evidence}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Alternatives Considered */}
                      {step.alternatives.length > 0 && (
                        <div>
                          <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                            <ArrowRight className="w-3 h-3" />
                            Alternatives Considered
                          </h5>
                          <div className="space-y-1">
                            {step.alternatives.map((alternative, idx) => (
                              <div key={idx} className="text-xs p-2 bg-subtle-warning border-l-2 border-warning">
                                {alternative}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Previous Corrections */}
                      {step.corrections && step.corrections.length > 0 && (
                        <div>
                          <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            Previous Corrections
                          </h5>
                          <div className="space-y-2">
                            {step.corrections.map((correction, idx) => (
                              <div key={idx} className="p-2 bg-subtle-success border border-success">
                                <div className="text-xs">
                                  <div className="flex justify-between mb-1">
                                    <span className="font-medium">{correction.contributorName}</span>
                                    <span className="text-muted-foreground">{correction.timestamp}</span>
                                  </div>
                                  <div className="mb-1">
                                    <span className="text-muted-foreground">Original:</span> {correction.original}
                                  </div>
                                  <div className="mb-1">
                                    <span className="text-muted-foreground">Corrected:</span> {correction.corrected}
                                  </div>
                                  <div className="text-success">
                                    <span className="font-medium">Explanation:</span> {correction.explanation}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pt-2 border-t">
                        {onCorrection && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingStep(isEditing ? null : step.id)}
                            className="text-xs instant-feedback"
                          >
                            <Edit3 className="w-3 h-3 mr-1" />
                            {isEditing ? 'Cancel' : 'Correct'}
                          </Button>
                        )}
                        
                        {onFlagForReview && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onFlagForReview(step.id, "Needs expert review")}
                            className="text-xs instant-feedback"
                          >
                            <Flag className="w-3 h-3 mr-1" />
                            Flag for Review
                          </Button>
                        )}
                        
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-xs instant-feedback ml-auto"
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          View Source
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        {/* Chain Summary */}
        <div className="mt-4 p-3 bg-subtle-neutral">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>Chain completed successfully</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>
                Avg. Confidence: <strong style={{ color: getConfidenceColor(data.overallConfidence) }}>
                  {(data.steps.reduce((sum, step) => sum + step.confidence, 0) / data.steps.length).toFixed(1)}%
                </strong>
              </span>
              <span>
                Processing: <strong>{data.metadata.processingTime}ms</strong>
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Mock data generator for development/testing
export function generateMockChainOfThoughtData(): ChainOfThoughtData {
  return {
    id: "chain-001",
    decisionId: "decision-2847",
    overallConfidence: 87.3,
    steps: [
      {
        id: "step-001",
        order: 1,
        description: {
          simple: "I looked at the chest X-ray and found a dark area in the lower right lung",
          business: "Automated analysis detected opacity in right lower lobe, triggering pneumonia detection protocol",
          technical: "Convolutional neural network identified 94.2% probability of infiltrate in RLL region using ResNet-50 features"
        },
        confidence: 94.2,
        evidence: [
          "Opacity density measurement: 0.73 (normal: <0.4)",
          "Pattern consistency with infectious process: 89%",
          "Location typical for pneumonia: Right lower lobe"
        ],
        alternatives: [
          "Atelectasis (15% probability)",
          "Pleural effusion (8% probability)",
          "Artifact/motion blur (3% probability)"
        ]
      },
      {
        id: "step-002", 
        order: 2,
        description: {
          simple: "I checked if this pattern really looks like pneumonia",
          business: "Cross-referenced finding against clinical patterns and patient history to confirm pneumonia diagnosis",
          technical: "Applied ensemble model with clinical rule engine, weighted by patient age (67) and symptoms (fever, cough)"
        },
        confidence: 78.9,
        evidence: [
          "Patient symptoms align with pneumonia (fever 101.2°F, productive cough)",
          "Age factor (67) increases pneumonia likelihood",
          "No recent chest surgery or trauma history"
        ],
        alternatives: [
          "COVID-19 pneumonia (differential consideration)",
          "Aspiration pneumonia (given patient age)",
          "Post-infectious changes (less likely given acute symptoms)"
        ],
        corrections: [
          {
            original: "Pattern matches pneumonia",
            corrected: "This is motion artifact, not pneumonia",
            explanation: "The opacity shows characteristic streaking pattern of motion artifact. Patient movement during imaging creates this appearance.",
            contributorName: "Dr. Chen",
            timestamp: "2 hours ago"
          }
        ]
      },
      {
        id: "step-003",
        order: 3,
        description: {
          simple: "I decided how serious this pneumonia is",
          business: "Severity assessment based on opacity extent and patient risk factors to guide treatment urgency",
          technical: "Opacity volume calculation: 12.3% of lung field, severity score: 2.4/5.0 using WHO-COVID severity index"
        },
        confidence: 82.1,
        evidence: [
          "Opacity covers approximately 12% of right lung field",
          "No signs of cavitation or complications",
          "Patient vitals stable (O2 sat 96% on room air)"
        ],
        alternatives: [
          "Severe pneumonia (ruled out - limited extent)",
          "Mild pneumonia (possible, but evidence suggests moderate)",
          "Complicated pneumonia (no evidence of complications)"
        ]
      }
    ],
    metadata: {
      modelVersion: "CXR-Analysis-v2.4.1",
      processingTime: 847,
      featuresUsed: [
        "opacity_detection",
        "pattern_recognition", 
        "clinical_correlation",
        "severity_assessment",
        "differential_analysis"
      ]
    }
  };
}