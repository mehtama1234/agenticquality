import React, { useState, useEffect } from 'react';
import {
  DocumentTextIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowRightIcon,
  SparklesIcon,
  ChartBarIcon,
  ClockIcon,
  ShieldCheckIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  LightBulbIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline';

interface Requirement {
  id: string;
  category: string;
  text: string;
  source: string;
  confidence: number;
  status: 'extracted' | 'reviewed' | 'approved' | 'edited';
  guidelineQuote?: string;
  rationale?: string;
  agentsNeeded?: string[];
  impact?: {
    timeReduction?: string;
    accuracy?: string;
    volume?: string;
  };
}

interface CategoryGroup {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  requirements: Requirement[];
}

interface RequirementCardProps {
  requirement: Requirement;
  onEdit: (req: Requirement) => void;
  onApprove: (req: Requirement) => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

const RequirementCard: React.FC<RequirementCardProps> = ({
  requirement,
  onEdit,
  onApprove,
  isExpanded,
  onToggleExpand
}) => {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-600 bg-green-50';
    if (confidence >= 0.7) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusIcon = () => {
    switch (requirement.status) {
      case 'approved':
        return <CheckCircleIcon className="w-5 h-5 text-green-600" />;
      case 'reviewed':
        return <MagnifyingGlassIcon className="w-5 h-5 text-blue-600" />;
      case 'edited':
        return <PencilIcon className="w-5 h-5 text-purple-600" />;
      default:
        return <SparklesIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 ${
      requirement.status === 'approved' ? 'border-2 border-green-200' : 'border border-gray-200'
    }`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-3 flex-1">
            {getStatusIcon()}
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-2">{requirement.text}</h4>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-gray-500">Source: {requirement.source}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(requirement.confidence)}`}>
                  {Math.round(requirement.confidence * 100)}% confidence
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onToggleExpand}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isExpanded ? (
              <ChevronDownIcon className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronRightIcon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4">
            {requirement.guidelineQuote && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <DocumentTextIcon className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Guideline Quote:</div>
                    <div className="text-sm text-gray-700 italic">"{requirement.guidelineQuote}"</div>
                  </div>
                </div>
              </div>
            )}

            {requirement.rationale && (
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <LightBulbIcon className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-blue-600 mb-1">AI Rationale:</div>
                    <div className="text-sm text-blue-800">{requirement.rationale}</div>
                  </div>
                </div>
              </div>
            )}

            {requirement.agentsNeeded && requirement.agentsNeeded.length > 0 && (
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <CpuChipIcon className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-xs font-medium text-purple-600 mb-2">AI Agents Required:</div>
                    <div className="flex flex-wrap gap-2">
                      {requirement.agentsNeeded.map((agent, idx) => (
                        <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-medium">
                          {agent}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {requirement.impact && (
              <div className="grid grid-cols-3 gap-3">
                {requirement.impact.timeReduction && (
                  <div className="bg-green-50 rounded-lg p-3 text-center">
                    <ClockIcon className="w-5 h-5 text-green-600 mx-auto mb-1" />
                    <div className="text-xs text-gray-600">Time Saved</div>
                    <div className="text-sm font-bold text-green-700">{requirement.impact.timeReduction}</div>
                  </div>
                )}
                {requirement.impact.accuracy && (
                  <div className="bg-blue-50 rounded-lg p-3 text-center">
                    <ShieldCheckIcon className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                    <div className="text-xs text-gray-600">Accuracy</div>
                    <div className="text-sm font-bold text-blue-700">{requirement.impact.accuracy}</div>
                  </div>
                )}
                {requirement.impact.volume && (
                  <div className="bg-purple-50 rounded-lg p-3 text-center">
                    <ChartBarIcon className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                    <div className="text-xs text-gray-600">Volume</div>
                    <div className="text-sm font-bold text-purple-700">{requirement.impact.volume}</div>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => onEdit(requirement)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Edit Requirement
              </button>
              {requirement.status !== 'approved' && (
                <button
                  onClick={() => onApprove(requirement)}
                  className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Approve
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface RequirementExtractionFlowProps {
  onComplete: () => void;
  guidelineFile?: File;
}

export function RequirementExtractionFlow({ onComplete, guidelineFile }: RequirementExtractionFlowProps) {
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState(0);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [expandedRequirements, setExpandedRequirements] = useState<Set<string>>(new Set());
  const [editingRequirement, setEditingRequirement] = useState<Requirement | null>(null);

  // Mock requirements data
  const mockRequirements: Requirement[] = [
    {
      id: '1',
      category: 'Data Quality',
      text: 'All medical images must be annotated with 95%+ accuracy for diagnostic regions',
      source: 'Section 2.1 - Quality Standards',
      confidence: 0.95,
      status: 'extracted',
      guidelineQuote: 'Medical annotations require a minimum accuracy threshold of 95% for all diagnostic regions including lesions, abnormalities, and anatomical landmarks.',
      rationale: 'High accuracy is critical for medical diagnosis to ensure patient safety and regulatory compliance.',
      agentsNeeded: ['Medical Image Segmentation Agent', 'Quality Validation Agent'],
      impact: {
        timeReduction: '65%',
        accuracy: '96.5%',
        volume: '10,000/day'
      }
    },
    {
      id: '2',
      category: 'Processing Speed',
      text: 'Real-time processing required for emergency room chest X-rays (<30 seconds)',
      source: 'Section 3.4 - Performance Requirements',
      confidence: 0.88,
      status: 'extracted',
      guidelineQuote: 'Emergency department workflow requires chest X-ray preliminary analysis within 30 seconds of image acquisition.',
      rationale: 'Fast turnaround is essential for emergency medical decisions.',
      agentsNeeded: ['Fast Inference Agent', 'Priority Queue Manager'],
      impact: {
        timeReduction: '80%',
        accuracy: '94%',
        volume: '500/hour'
      }
    },
    {
      id: '3',
      category: 'Compliance',
      text: 'HIPAA compliance required for all patient data handling',
      source: 'Section 1.3 - Regulatory Requirements',
      confidence: 0.99,
      status: 'extracted',
      guidelineQuote: 'All systems must maintain HIPAA compliance with encrypted storage, audit logging, and access controls.',
      rationale: 'Legal requirement for handling protected health information in the United States.',
      agentsNeeded: ['Privacy Protection Agent', 'Audit Logger Agent'],
      impact: {
        timeReduction: 'N/A',
        accuracy: '100%',
        volume: 'All data'
      }
    }
  ];

  useEffect(() => {
    // Simulate extraction process
    if (isExtracting) {
      const interval = setInterval(() => {
        setExtractionProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsExtracting(false);
            setRequirements(mockRequirements);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [isExtracting]);

  const startExtraction = () => {
    setIsExtracting(true);
    setExtractionProgress(0);
  };

  const handleEdit = (requirement: Requirement) => {
    setEditingRequirement(requirement);
  };

  const handleApprove = (requirement: Requirement) => {
    setRequirements(prev => 
      prev.map(req => 
        req.id === requirement.id 
          ? { ...req, status: 'approved' as const }
          : req
      )
    );
  };

  const handleApproveAll = () => {
    setRequirements(prev => 
      prev.map(req => ({ ...req, status: 'approved' as const }))
    );
  };

  const toggleExpand = (reqId: string) => {
    setExpandedRequirements(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reqId)) {
        newSet.delete(reqId);
      } else {
        newSet.add(reqId);
      }
      return newSet;
    });
  };

  // Group requirements by category
  const groupedRequirements: CategoryGroup[] = [
    {
      name: 'Data Quality',
      icon: ShieldCheckIcon,
      color: 'blue',
      requirements: requirements.filter(r => r.category === 'Data Quality')
    },
    {
      name: 'Processing Speed',
      icon: ClockIcon,
      color: 'green',
      requirements: requirements.filter(r => r.category === 'Processing Speed')
    },
    {
      name: 'Compliance',
      icon: DocumentTextIcon,
      color: 'purple',
      requirements: requirements.filter(r => r.category === 'Compliance')
    }
  ];

  const approvedCount = requirements.filter(r => r.status === 'approved').length;
  const totalCount = requirements.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mb-4">
            <DocumentTextIcon className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Requirement Extraction
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our AI analyzes your guidelines to extract requirements, identify needed agents, and estimate impact
          </p>
        </div>

        {/* Extraction Process */}
        {!requirements.length ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-center mb-8">
                <DocumentTextIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {guidelineFile ? `Ready to analyze: ${guidelineFile.name}` : 'Guidelines uploaded successfully'}
                </h3>
                <p className="text-gray-600">
                  Click below to start the AI extraction process
                </p>
              </div>

              {isExtracting ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Extracting requirements...</span>
                    <span>{extractionProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                      style={{ width: `${extractionProgress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                    <SparklesIcon className="w-4 h-4 animate-pulse" />
                    <span>AI is analyzing your guidelines...</span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={startExtraction}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <SparklesIcon className="w-5 h-5" />
                  <span>Start AI Extraction</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Progress Bar */}
            <div className="mb-8 bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-6 h-6 text-green-600" />
                  <span className="text-lg font-semibold text-gray-900">
                    {approvedCount} of {totalCount} requirements approved
                  </span>
                </div>
                {approvedCount < totalCount && (
                  <button
                    onClick={handleApproveAll}
                    className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Approve All
                  </button>
                )}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-green-500 transition-all duration-300"
                  style={{ width: `${(approvedCount / totalCount) * 100}%` }}
                />
              </div>
            </div>

            {/* Requirements by Category */}
            <div className="space-y-8">
              {groupedRequirements.map((group, idx) => (
                <div key={idx}>
                  {group.requirements.length > 0 && (
                    <>
                      <div className="flex items-center space-x-3 mb-4">
                        <group.icon className={`w-6 h-6 text-${group.color}-600`} />
                        <h3 className="text-xl font-semibold text-gray-900">
                          {group.name}
                        </h3>
                        <span className="text-sm text-gray-500">
                          ({group.requirements.length} requirements)
                        </span>
                      </div>
                      <div className="space-y-4">
                        {group.requirements.map(req => (
                          <RequirementCard
                            key={req.id}
                            requirement={req}
                            onEdit={handleEdit}
                            onApprove={handleApprove}
                            isExpanded={expandedRequirements.has(req.id)}
                            onToggleExpand={() => toggleExpand(req.id)}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Continue Button */}
            {approvedCount === totalCount && (
              <div className="mt-12 text-center">
                <button
                  onClick={onComplete}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2 mx-auto"
                >
                  <span>Continue to Agent Creation</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Edit Modal */}
      {editingRequirement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Requirement</h3>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg resize-none h-32"
              defaultValue={editingRequirement.text}
            />
            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={() => setEditingRequirement(null)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleApprove(editingRequirement);
                  setEditingRequirement(null);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Save & Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}