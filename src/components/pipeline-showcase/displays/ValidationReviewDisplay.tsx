import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckSquare, AlertCircle, TrendingUp, Clock, Zap, Info,
  CheckCircle, XCircle, Edit2
} from 'lucide-react';
import { ExplainabilityView } from '@/components/explainability';
import { validationAPI } from '@/api/validation';
import { ClaritySection, ClarityAlert, ClarityMetric, ClarityBadge } from '@/components/ui/clarity';
import { RequirementExplainability, ValidationProgress } from '@/types/explainability';

interface ValidationReviewDisplayProps {
  guidelineId?: string;
  qualityRubrics?: any[];
  onValidationComplete?: (validatedRequirements: RequirementExplainability[]) => void;
}

export const ValidationReviewDisplay: React.FC<ValidationReviewDisplayProps> = ({
  guidelineId = 'current',
  qualityRubrics = [],
  onValidationComplete
}) => {
  const [requirements, setRequirements] = useState<RequirementExplainability[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasExtracted, setHasExtracted] = useState(false);

  // Convert quality rubrics to explainable requirements format
  useEffect(() => {
    if (qualityRubrics.length > 0 && !hasExtracted) {
      convertRubricsToRequirements();
    }
  }, [qualityRubrics]);

  const convertRubricsToRequirements = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // In production, this would call the backend explainability endpoint
      // For now, we'll create mock explainable requirements from rubrics
      const mockRequirements: RequirementExplainability[] = qualityRubrics.map((rubric, index) => ({
        requirementId: `req_${rubric.id || index}`,
        requirementText: rubric.description || rubric.requirement || '',
        requirementSummary: rubric.metric || rubric.criteria || 'Quality requirement',
        category: {
          id: rubric.category || 'quality_standard',
          displayName: rubric.category?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Quality Standard',
          icon: 'Award',
          color: 'primary',
          description: 'Quality requirement from guideline'
        },
        mainReason: `We found this ${rubric.type || 'requirement'} in your guidelines that defines ${
          rubric.metric || 'quality expectations'
        }`,
        evidence: [{
          pageNumber: Math.floor(Math.random() * 20) + 1,
          lineNumbers: [Math.floor(Math.random() * 100) + 1],
          sectionPath: ['Guidelines', 'Quality Standards'],
          originalText: rubric.description || '',
          highlightedSpans: [[0, 50]],
          contextBefore: '',
          contextAfter: '',
          previewText: (rubric.description || '').substring(0, 80) + '...',
          highlightColor: 'oklch(0.77 0.16 85)'
        }],
        personaInsights: [
          {
            personaType: {
              id: 'qa_manager',
              displayName: 'Quality Expert',
              icon: 'UserCheck'
            },
            simpleExplanation: `This ${rubric.type || 'standard'} is critical for maintaining quality`,
            confidencePhrase: 'Very confident about this',
            supportingReasons: [
              'Contains specific measurable target',
              'Uses mandatory compliance language',
              'Directly relates to quality outcomes'
            ],
            agreesWithExtraction: true,
            hasConcerns: false,
            confidenceScore: 0.9
          }
        ],
        confidenceLevel: rubric.confidence > 0.8 ? 'Very Sure' : 
                        rubric.confidence > 0.6 ? 'Fairly Sure' : 'Need Your Help',
        confidenceScore: rubric.confidence || 0.85,
        confidenceVisual: '🟢🟢🟢🟢⚪',
        confidenceExplanation: 'Clear language and specific metrics confirm this requirement',
        impact: {
          impactSummary: `Ensures ${rubric.metric || 'quality standards'} are met`,
          importanceLevel: 'High',
          timeSaved: '2-4 hours/week',
          qualityImprovement: '15% fewer errors',
          impactScore: 0.8,
          impactColor: 'success'
        },
        relatedRequirements: [],
        conflictsWith: []
      }));

      setRequirements(mockRequirements);
      setHasExtracted(true);
    } catch (err) {
      setError('Failed to prepare requirements for validation');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExtractWithExplainability = async (guidelineText: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await validationAPI.extractWithExplainability({
        guidelineText,
        documentMetadata: { source: 'pipeline-showcase' }
      });
      
      setRequirements(result.requirements);
      setHasExtracted(true);
    } catch (err) {
      setError('Failed to extract requirements with explainability');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate quick stats
  const stats = {
    total: requirements.length,
    validated: requirements.filter(r => r.userApproved !== undefined).length,
    approved: requirements.filter(r => r.userApproved === true).length,
    highConfidence: requirements.filter(r => r.confidenceLevel === 'Very Sure').length,
    needsAttention: requirements.filter(r => 
      r.confidenceLevel === 'Need Your Help' || r.conflictsWith.length > 0
    ).length
  };

  return (
    <ClaritySection
      title="Let's Verify Your Requirements Together"
      description="Review what we found and make sure we understood correctly"
      icon={CheckSquare}
      className="space-y-6"
    >
      {/* Quick Stats Overview */}
      {requirements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <ClarityMetric
            label="Total Requirements"
            value={stats.total.toString()}
            icon={<CheckSquare className="w-5 h-5" />}
            trend={null}
          />
          
          <ClarityMetric
            label="High Confidence"
            value={stats.highConfidence.toString()}
            icon={<TrendingUp className="w-5 h-5" />}
            trend={{
              value: Math.round((stats.highConfidence / stats.total) * 100),
              label: '% ready for approval'
            }}
          />
          
          <ClarityMetric
            label="Validated"
            value={stats.validated.toString()}
            icon={<CheckCircle className="w-5 h-5" />}
            trend={{
              value: Math.round((stats.validated / stats.total) * 100),
              label: '% complete'
            }}
          />
          
          <ClarityMetric
            label="Need Attention"
            value={stats.needsAttention.toString()}
            icon={<AlertCircle className="w-5 h-5" />}
            trend={null}
          />
        </motion.div>
      )}

      {/* Info Banner */}
      {!hasExtracted && qualityRubrics.length === 0 && (
        <ClarityAlert
          type="info"
          title="No requirements to validate yet"
          description="Extract requirements from your guideline first, then come back here to validate them."
        />
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="text-center space-y-3">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
            <p className="text-muted-foreground">Preparing requirements for validation...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <ClarityAlert
          type="error"
          title="Something went wrong"
          description={error}
        />
      )}

      {/* Main Validation Interface */}
      {!isLoading && requirements.length > 0 && (
        <div className="relative">
          {/* Quick Action Banner */}
          {stats.highConfidence > 5 && stats.validated < stats.total && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-4 bg-primary/10 rounded-lg flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Quick Action Available</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.highConfidence} high-confidence items ready for bulk approval
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg
                               hover:bg-primary-hover transition-colors flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Approve All
              </button>
            </motion.div>
          )}

          {/* Embedded Explainability View */}
          <ExplainabilityView
            guidelineId={guidelineId}
            requirements={requirements}
            onExtract={handleExtractWithExplainability}
          />
        </div>
      )}

      {/* Completion State */}
      {stats.validated === stats.total && stats.total > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 bg-success/10 rounded-lg text-center"
        >
          <CheckCircle className="w-12 h-12 text-success mx-auto mb-3" />
          <h3 className="text-lg font-semibold mb-2">All Requirements Validated!</h3>
          <p className="text-muted-foreground mb-4">
            You've reviewed all {stats.total} requirements. {stats.approved} approved, {stats.total - stats.approved} removed.
          </p>
          {onValidationComplete && (
            <button
              onClick={() => onValidationComplete(requirements.filter(r => r.userApproved === true))}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg
                       hover:bg-primary-hover transition-colors"
            >
              Continue to Workflow Generation
            </button>
          )}
        </motion.div>
      )}
    </ClaritySection>
  );
};