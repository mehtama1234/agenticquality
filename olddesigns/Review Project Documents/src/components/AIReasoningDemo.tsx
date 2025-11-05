import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AIReasoningButton } from './AIReasoningPanel';
import { Brain, Target, Users, Zap, FileText } from 'lucide-react';

// Demo data showcasing different types of AI decisions with reasoning
const demoAIDecisions = [
  {
    id: 'demo-accuracy',
    title: 'Medical Accuracy Requirement',
    decision: '95% accuracy threshold required for medical image classification',
    confidence: 94,
    context: 'High-stakes medical AI system',
    reasoning: {
      decision: '95% accuracy threshold required for medical image classification',
      confidence: 94,
      plainEnglishExplanation: 'I identified this as a hard requirement because the document uses mandatory language ("must achieve") and places it in a formal "Accuracy Requirements" section. Medical AI systems typically require very high accuracy due to patient safety concerns, and 95% is a common regulatory threshold.',
      keyFactors: [
        'Explicit numerical requirement (95%) stated in formal document',
        'Mandatory language ("must achieve") indicates non-negotiable requirement',
        'Located in dedicated "Accuracy Requirements" section',
        'Medical context requires high accuracy for patient safety'
      ],
      confidenceBreakdown: {
        sourceQuality: {
          score: 98,
          description: 'Direct quote from official medical guidelines',
          details: [
            'Clear, unambiguous statement',
            'Official document source',
            'Professional regulatory language'
          ]
        },
        dataConsistency: {
          score: 95,
          description: 'Consistent with medical AI standards',
          details: [
            'Matches FDA medical device requirements',
            'Aligns with industry best practices',
            'Similar to other healthcare AI thresholds'
          ]
        },
        contextRelevance: {
          score: 92,
          description: 'Highly relevant to medical AI systems',
          details: [
            'Core requirement for medical applications',
            'Critical for regulatory approval',
            'Essential for patient safety'
          ]
        },
        historicalAccuracy: {
          score: 88,
          description: 'Similar extractions validated by experts',
          details: [
            'Previous accuracy requirements correctly identified',
            'Medical domain extractions have high success rate',
            'Expert reviewers confirm pattern accuracy'
          ]
        }
      },
      supportingEvidence: [
        {
          type: 'direct_quote' as const,
          source: 'Medical Guidelines Document, Section 2.1',
          relevance: 98,
          text: 'All medical image classifications must achieve minimum 95% accuracy to ensure diagnostic reliability'
        }
      ],
      uncertaintyFactors: [
        'Could apply to different types of classifications differently',
        'May have exceptions for specific medical conditions'
      ]
    }
  },
  {
    id: 'demo-workflow',
    title: 'Three-Step Workflow Process',
    decision: 'AI screening → Expert review → Quality assurance workflow',
    confidence: 89,
    context: 'Process optimization decision',
    reasoning: {
      decision: 'AI screening → Expert review → Quality assurance workflow',
      confidence: 89,
      plainEnglishExplanation: 'I inferred this three-step workflow from multiple mentions of AI pre-screening, expert review requirements, and quality assurance checks. The document suggests this sequence would "reduce manual review time by 60%" while maintaining quality.',
      keyFactors: [
        'Multiple references to AI pre-screening reducing manual work',
        'Expert review requirement for critical decisions',
        'Quality assurance as final validation step',
        'Efficiency claims (60% time reduction) support this sequence'
      ],
      confidenceBreakdown: {
        sourceQuality: {
          score: 85,
          description: 'Inferred from multiple document sections',
          details: [
            'Information scattered across document',
            'Some inferential reasoning required',
            'Multiple supporting references'
          ]
        },
        dataConsistency: {
          score: 91,
          description: 'Matches typical AI-human collaboration patterns',
          details: [
            'Standard pattern in medical AI systems',
            'Follows established workflow best practices',
            'Consistent with hybrid AI-human approaches'
          ]
        },
        contextRelevance: {
          score: 94,
          description: 'Central to system operation design',
          details: [
            'Core workflow determines system architecture',
            'Affects staffing and resource allocation',
            'Critical for efficiency metrics'
          ]
        },
        historicalAccuracy: {
          score: 86,
          description: 'Workflow extractions moderately reliable',
          details: [
            'Process sequence extraction sometimes ambiguous',
            'Workflow patterns often require expert validation',
            'Success rate moderate for complex processes'
          ]
        }
      },
      supportingEvidence: [
        {
          type: 'inference' as const,
          source: 'Multiple workflow sections',
          relevance: 89,
          text: 'AI pre-screening should reduce manual review time by approximately 60% while maintaining quality standards'
        },
        {
          type: 'pattern_match' as const,
          source: 'Medical AI workflow literature',
          relevance: 82,
          text: 'Standard pattern: automated screening, expert review, quality validation'
        }
      ],
      uncertaintyFactors: [
        'Exact sequence order not explicitly stated',
        'Parallel vs. sequential steps unclear',
        'Exception handling workflows not defined'
      ],
      alternativeInterpretations: [
        'Could be parallel processes rather than sequential',
        'AI might continue learning during expert review phase',
        'Quality assurance might be integrated throughout'
      ]
    }
  },
  {
    id: 'demo-unclear',
    title: 'Resident Training Rule',
    decision: 'Residents can observe but not make final decisions',
    confidence: 73,
    context: 'Lower confidence extraction',
    reasoning: {
      decision: 'Residents can observe but not make final decisions',
      confidence: 73,
      plainEnglishExplanation: 'This rule was found in the personnel section, but I have lower confidence because the language is somewhat ambiguous. "May observe" and "final decisions" need clearer definition in the medical training context.',
      keyFactors: [
        'Clear distinction between observation and decision-making',
        'Specific mention of radiology residents',
        'Medical training supervision context',
        'Liability and responsibility considerations'
      ],
      confidenceBreakdown: {
        sourceQuality: {
          score: 80,
          description: 'Clear statement but context-dependent',
          details: [
            'Statement is direct but brief',
            'Located in personnel section',
            'Some ambiguity in scope'
          ]
        },
        dataConsistency: {
          score: 78,
          description: 'Typical of medical training protocols',
          details: [
            'Matches general supervision requirements',
            'Consistent with resident training standards',
            'Aligns with liability frameworks'
          ]
        },
        contextRelevance: {
          score: 65,
          description: 'May impact system access controls',
          details: [
            'Affects user role definitions',
            'Relevant for training workflows',
            'Important for audit trails'
          ]
        },
        historicalAccuracy: {
          score: 68,
          description: 'Personnel rule extraction variable success',
          details: [
            'Training rules often need expert interpretation',
            'Context-dependent regulations challenging',
            'Success rate lower for nuanced policies'
          ]
        }
      },
      supportingEvidence: [
        {
          type: 'direct_quote' as const,
          source: 'Personnel Guidelines, Section 4.2',
          relevance: 85,
          text: 'Radiology residents are permitted to observe the annotation process but may not make final diagnostic determinations'
        }
      ],
      uncertaintyFactors: [
        'Scope of "final decisions" unclear',
        'Observation permissions may vary by case type',
        'Training progression stages not defined',
        'Supervision level requirements unstated'
      ],
      alternativeInterpretations: [
        'Could refer only to diagnostic approval, not all decisions',
        'Might allow input/suggestions even if not final authority',
        'Could have different rules for different training levels'
      ]
    }
  }
];

export function AIReasoningDemo() {
  const handleFeedback = (decisionId: string, feedback: string) => {
    console.log(`Feedback for ${decisionId}:`, feedback);
    // In real implementation, this would update AI training data
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3">
          <div className="icon-container icon-container-lg bg-primary text-primary-foreground">
            <Brain className="w-6 h-6" />
          </div>
          <h1 className="text-heading-section">AI Reasoning Transparency</h1>
        </div>
        <p className="text-body-small text-muted-foreground max-w-2xl mx-auto">
          Every AI decision now includes a "Why?" button that explains the reasoning, 
          confidence factors, and allows you to provide feedback for continuous improvement.
        </p>
      </div>

      <div className="grid gap-6">
        {demoAIDecisions.map((decision) => (
          <Card key={decision.id} className="card-sophisticated p-6 space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className={`icon-container icon-container-md ${
                  decision.confidence >= 85 ? 'icon-confidence-high' :
                  decision.confidence >= 70 ? 'icon-confidence-medium' : 'icon-confidence-low'
                }`}>
                  {decision.id.includes('accuracy') && <Target className="w-4 h-4" />}
                  {decision.id.includes('workflow') && <Zap className="w-4 h-4" />}
                  {decision.id.includes('unclear') && <Users className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="text-heading-subsection mb-1">{decision.title}</h3>
                  <p className="text-caption text-muted-foreground">{decision.context}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-2xl font-weight-semibold ${
                  decision.confidence >= 85 ? 'text-confidence-high' :
                  decision.confidence >= 70 ? 'text-confidence-medium' : 'text-confidence-low'
                }`}>
                  {decision.confidence}%
                </div>
                <div className="text-caption text-muted-foreground">Confidence</div>
              </div>
            </div>

            {/* Decision Content */}
            <div className="bg-subtle-neutral p-4 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <p className="text-body-small font-weight-medium">
                    {decision.decision}
                  </p>
                </div>
                
                {/* AI Reasoning Button */}
                <AIReasoningButton 
                  reasoning={decision.reasoning}
                  onFeedback={(feedback) => handleFeedback(decision.id, feedback)}
                />
              </div>
            </div>

            {/* Confidence Indicator */}
            <div className="flex items-center gap-3">
              <span className="text-label">AI Confidence:</span>
              <div className="flex-1 bg-muted rounded-full h-2">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    decision.confidence >= 85 ? 'bg-confidence-high' :
                    decision.confidence >= 70 ? 'bg-confidence-medium' : 'bg-confidence-low'
                  }`}
                  style={{ width: `${decision.confidence}%` }}
                />
              </div>
              <Badge className={`${
                decision.confidence >= 85 ? 'bg-confidence-high text-white' :
                decision.confidence >= 70 ? 'bg-confidence-medium text-white' :
                'bg-confidence-low text-white'
              }`}>
                {decision.confidence >= 85 ? 'High' : decision.confidence >= 70 ? 'Medium' : 'Low'} Confidence
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      {/* Usage Instructions */}
      <Card className="glass-morphism-card p-6">
        <div className="flex items-start gap-4">
          <div className="icon-container icon-container-md bg-info text-info-foreground">
            <FileText className="w-4 h-4" />
          </div>
          <div className="space-y-3">
            <h4 className="text-heading-subsection">How to Use AI Reasoning</h4>
            <div className="space-y-2 text-body-small">
              <p><strong>Click "Why?"</strong> next to any AI decision to see detailed reasoning</p>
              <p><strong>Review confidence factors</strong> to understand what made the AI certain or uncertain</p>
              <p><strong>Provide feedback</strong> when the AI gets something wrong to improve future decisions</p>
              <p><strong>Use supporting evidence</strong> to verify the AI's interpretation with source material</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}