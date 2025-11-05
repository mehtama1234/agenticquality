import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Bot, Shield, Award, Clock, BarChart2, 
  CheckCircle, AlertCircle, Info, ChevronRight,
  Briefcase, GraduationCap, Target, Zap
} from 'lucide-react';
import { ClaritySection, ClarityCard, ClarityBadge, ClarityMetric } from '@/components/ui/clarity';

interface WorkflowSkillsDisplayProps {
  workflowStages?: any[];
  showMockData?: boolean;
}

interface StageSkillRequirement {
  stageName: string;
  humanRequirements: {
    roles: {
      title: string;
      count: number;
      level: 'Senior' | 'Mid' | 'Junior';
      skills: string[];
      certifications?: string[];
      experience?: string;
    }[];
    totalHeadcount: number;
    criticalSkills: string[];
  };
  aiAgents: {
    name: string;
    type: 'Primary' | 'Support' | 'Quality';
    capabilities: string[];
    accuracy: number;
    specialization?: string;
  }[];
  qualityAgents: {
    name: string;
    checkType: string;
    threshold: number;
    frequency: string;
  }[];
  estimatedDuration: string;
  complexity: 'Low' | 'Medium' | 'High';
}

// Mock data for demonstration
const mockStageSkills: StageSkillRequirement[] = [
  {
    stageName: "Data Preparation & Validation",
    humanRequirements: {
      roles: [
        {
          title: "Data Engineer",
          count: 1,
          level: "Mid",
          skills: ["Python", "Data Validation", "Format Conversion"],
          experience: "3+ years"
        },
        {
          title: "QA Specialist",
          count: 1,
          level: "Junior",
          skills: ["Quality Assurance", "Testing Protocols"],
          experience: "1+ years"
        }
      ],
      totalHeadcount: 2,
      criticalSkills: ["DICOM Processing", "Medical Data Standards"]
    },
    aiAgents: [
      {
        name: "FormatValidationAgent",
        type: "Primary",
        capabilities: ["JPEG Validation", "DICOM Compliance", "Size Optimization"],
        accuracy: 99.5,
        specialization: "Medical Imaging"
      }
    ],
    qualityAgents: [
      {
        name: "DataIntegrityChecker",
        checkType: "Completeness",
        threshold: 100,
        frequency: "Every file"
      }
    ],
    estimatedDuration: "10 min/batch",
    complexity: "Low"
  },
  {
    stageName: "Annotation Execution",
    humanRequirements: {
      roles: [
        {
          title: "Senior Medical Annotator",
          count: 3,
          level: "Senior",
          skills: ["Medical Terminology", "Radiology", "Annotation Tools"],
          certifications: ["Medical Annotation Certified"],
          experience: "5+ years"
        },
        {
          title: "Medical Annotator",
          count: 5,
          level: "Mid",
          skills: ["Medical Knowledge", "Attention to Detail", "Tool Proficiency"],
          experience: "2+ years"
        }
      ],
      totalHeadcount: 8,
      criticalSkills: ["Clinical Knowledge", "Radiology Expertise", "95% Accuracy History"]
    },
    aiAgents: [
      {
        name: "MedicalAnnotationAssistant",
        type: "Primary",
        capabilities: ["Anatomical Recognition", "Anomaly Detection", "Measurement"],
        accuracy: 94.2,
        specialization: "Radiology"
      },
      {
        name: "EdgeCaseDetector",
        type: "Support",
        capabilities: ["Ambiguity Detection", "Confidence Scoring"],
        accuracy: 88.5
      }
    ],
    qualityAgents: [
      {
        name: "AccuracyMonitor",
        checkType: "Annotation Quality",
        threshold: 95,
        frequency: "Real-time"
      },
      {
        name: "ConsistencyChecker",
        checkType: "Inter-annotator Agreement",
        threshold: 90,
        frequency: "Per batch"
      }
    ],
    estimatedDuration: "30 min/case",
    complexity: "High"
  },
  {
    stageName: "Quality Control & Validation",
    humanRequirements: {
      roles: [
        {
          title: "Lead QA Reviewer",
          count: 1,
          level: "Senior",
          skills: ["Quality Management", "Statistical Analysis", "Medical Knowledge"],
          certifications: ["Six Sigma", "Medical QA"],
          experience: "7+ years"
        },
        {
          title: "QA Reviewer",
          count: 2,
          level: "Mid",
          skills: ["Quality Review", "Error Detection", "Documentation"],
          experience: "3+ years"
        }
      ],
      totalHeadcount: 3,
      criticalSkills: ["Statistical Sampling", "Error Pattern Recognition", "Audit Trails"]
    },
    aiAgents: [
      {
        name: "QualityAssessmentAI",
        type: "Primary",
        capabilities: ["Statistical Analysis", "Error Detection", "Trend Analysis"],
        accuracy: 96.8,
        specialization: "Medical QA"
      }
    ],
    qualityAgents: [
      {
        name: "ThresholdValidator",
        checkType: "Accuracy Threshold",
        threshold: 95,
        frequency: "Every annotation"
      },
      {
        name: "SamplingValidator",
        checkType: "Statistical Sampling",
        threshold: 98,
        frequency: "10% sample"
      }
    ],
    estimatedDuration: "15 min/batch",
    complexity: "Medium"
  }
];

export const WorkflowSkillsDisplay: React.FC<WorkflowSkillsDisplayProps> = ({
  workflowStages,
  showMockData = true
}) => {
  const [selectedStage, setSelectedStage] = useState(0);
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');

  const stageSkills = showMockData ? mockStageSkills : [];
  const currentStage = stageSkills[selectedStage];

  // Calculate totals
  const totals = {
    humanCount: stageSkills.reduce((acc, stage) => 
      acc + stage.humanRequirements.totalHeadcount, 0
    ),
    aiAgentCount: stageSkills.reduce((acc, stage) => 
      acc + stage.aiAgents.length, 0
    ),
    qualityGates: stageSkills.reduce((acc, stage) => 
      acc + stage.qualityAgents.length, 0
    ),
    totalDuration: stageSkills.reduce((acc, stage) => {
      const minutes = parseInt(stage.estimatedDuration.match(/\d+/)?.[0] || '0');
      return acc + minutes;
    }, 0)
  };

  return (
    <ClaritySection
      title="Workflow Skills & Team Requirements"
      description="Complete breakdown of human expertise, AI agents, and quality controls needed at each stage"
      icon={<Users />}
    >
      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <ClarityMetric
          label="Total Team Size"
          value={totals.humanCount.toString()}
          icon={<Users className="w-5 h-5" />}
        />
        
        <ClarityMetric
          label="AI Agents"
          value={totals.aiAgentCount.toString()}
          icon={<Bot className="w-5 h-5" />}
        />
        
        <ClarityMetric
          label="Quality Gates"
          value={totals.qualityGates.toString()}
          icon={<Shield className="w-5 h-5" />}
        />
        
        <ClarityMetric
          label="Total Duration"
          value={`~${totals.totalDuration}`}
          icon={<Clock className="w-5 h-5" />}
        />
      </div>

      {/* View Mode Toggle */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('overview')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === 'overview' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-muted hover:bg-muted/80'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setViewMode('detailed')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === 'detailed' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-muted hover:bg-muted/80'
            }`}
          >
            Detailed View
          </button>
        </div>

        <ClarityBadge variant="info">
          <Info className="w-3 h-3 mr-1" />
          Skills extracted from guidelines
        </ClarityBadge>
      </div>

      {viewMode === 'overview' ? (
        /* Overview Mode - All Stages Summary */
        <div className="space-y-4">
          {stageSkills.map((stage, index) => (
            <motion.div
              key={stage.stageName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ClarityCard
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => {
                  setSelectedStage(index);
                  setViewMode('detailed');
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`
                      w-10 h-10 rounded-lg flex items-center justify-center
                      ${stage.complexity === 'High' ? 'bg-purple-100' : 
                        stage.complexity === 'Medium' ? 'bg-purple-100' : 'bg-purple-100'}
                    `}>
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold">{stage.stageName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {stage.estimatedDuration} • Complexity: {stage.complexity}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {/* Human Requirements */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Users className="w-4 h-4 text-primary" />
                      Human Team
                    </div>
                    <div className="text-2xl font-bold">
                      {stage.humanRequirements.totalHeadcount}
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      {stage.humanRequirements.roles.map(role => (
                        <div key={role.title}>
                          {role.count} {role.title}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Agents */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Bot className="w-4 h-4 text-primary" />
                      AI Agents
                    </div>
                    <div className="text-2xl font-bold">
                      {stage.aiAgents.length}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Avg accuracy: {(stage.aiAgents.reduce((acc, agent) => 
                        acc + agent.accuracy, 0) / stage.aiAgents.length).toFixed(1)}%
                    </div>
                  </div>

                  {/* Quality Gates */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Shield className="w-4 h-4 text-primary" />
                      Quality Gates
                    </div>
                    <div className="text-2xl font-bold">
                      {stage.qualityAgents.length}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stage.qualityAgents[0]?.threshold}% threshold
                    </div>
                  </div>
                </div>

                {/* Critical Skills */}
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Critical Skills Required:</p>
                      <p className="text-sm text-muted-foreground">
                        {stage.humanRequirements.criticalSkills.join(', ')}
                      </p>
                    </div>
                  </div>
                </div>
              </ClarityCard>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Detailed View - Single Stage Deep Dive */
        <div className="space-y-6">
          {/* Stage Selector */}
          <div className="flex gap-2 p-1 bg-muted rounded-lg">
            {stageSkills.map((stage, index) => (
              <button
                key={stage.stageName}
                onClick={() => setSelectedStage(index)}
                className={`
                  flex-1 px-4 py-2 rounded-md transition-colors text-sm
                  ${selectedStage === index 
                    ? 'bg-background shadow-sm' 
                    : 'hover:bg-background/50'}
                `}
              >
                {stage.stageName}
              </button>
            ))}
          </div>

          {currentStage && (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.stageName}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Human Requirements Detail */}
                <ClarityCard>
                  <div className="flex items-center gap-3 mb-6">
                    <Users className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-semibold">Human Team Requirements</h3>
                    <ClarityBadge variant="secondary">
                      {currentStage.humanRequirements.totalHeadcount} people
                    </ClarityBadge>
                  </div>

                  <div className="space-y-4">
                    {currentStage.humanRequirements.roles.map((role, idx) => (
                      <div key={idx} className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-medium flex items-center gap-2">
                              {role.title}
                              <ClarityBadge size="small" variant={
                                role.level === 'Senior' ? 'warning' : 
                                role.level === 'Mid' ? 'info' : 'secondary'
                              }>
                                {role.level}
                              </ClarityBadge>
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {role.count} {role.count === 1 ? 'person' : 'people'} needed
                            </p>
                          </div>
                          {role.experience && (
                            <span className="text-sm text-muted-foreground">
                              {role.experience}
                            </span>
                          )}
                        </div>

                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-2">
                            {role.skills.map(skill => (
                              <span key={skill} className="px-2 py-1 bg-background rounded-md text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                          
                          {role.certifications && (
                            <div className="flex items-center gap-2 mt-2">
                              <Award className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                Certifications: {role.certifications.join(', ')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </ClarityCard>

                {/* AI Agents Detail */}
                <ClarityCard>
                  <div className="flex items-center gap-3 mb-6">
                    <Bot className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-semibold">AI Agent Assignments</h3>
                    <ClarityBadge variant="secondary">
                      {currentStage.aiAgents.length} agents
                    </ClarityBadge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentStage.aiAgents.map((agent, idx) => (
                      <div key={idx} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-medium">{agent.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {agent.type} Agent
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-primary">
                              {agent.accuracy}%
                            </div>
                            <div className="text-xs text-muted-foreground">accuracy</div>
                          </div>
                        </div>

                        {agent.specialization && (
                          <ClarityBadge size="small" variant="info" className="mb-2">
                            {agent.specialization}
                          </ClarityBadge>
                        )}

                        <div className="space-y-1">
                          <p className="text-xs font-medium text-muted-foreground">Capabilities:</p>
                          <div className="flex flex-wrap gap-1">
                            {agent.capabilities.map(cap => (
                              <span key={cap} className="px-2 py-0.5 bg-muted rounded text-xs">
                                {cap}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ClarityCard>

                {/* Quality Gates Detail */}
                <ClarityCard>
                  <div className="flex items-center gap-3 mb-6">
                    <Shield className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-semibold">Quality Control Points</h3>
                    <ClarityBadge variant="secondary">
                      {currentStage.qualityAgents.length} checkpoints
                    </ClarityBadge>
                  </div>

                  <div className="space-y-3">
                    {currentStage.qualityAgents.map((qa, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-success" />
                          <div>
                            <h4 className="font-medium">{qa.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {qa.checkType} • {qa.frequency}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">{qa.threshold}%</div>
                          <div className="text-xs text-muted-foreground">threshold</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ClarityCard>

                {/* Cost Estimation (Future Enhancement) */}
                <div className="p-4 bg-primary/10 rounded-lg flex items-center gap-3">
                  <Target className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium">Resource Planning Insight</p>
                    <p className="text-sm text-muted-foreground">
                      This stage requires {currentStage.humanRequirements.totalHeadcount} skilled professionals 
                      supported by {currentStage.aiAgents.length} AI agents to maintain quality standards.
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      )}
    </ClaritySection>
  );
};