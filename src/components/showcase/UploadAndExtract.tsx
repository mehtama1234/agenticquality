import React, { useState, useCallback, useRef, useEffect } from 'react';
import { 
  CloudArrowUpIcon,
  DocumentTextIcon,
  SparklesIcon,
  CheckCircleIcon,
  ClockIcon,
  CpuChipIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ArrowRightIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

interface UploadAndExtractProps {
  onComplete: () => void;
}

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

interface UploadState {
  stage: 'upload' | 'analyzing' | 'extracting' | 'reviewing' | 'complete';
  progress: number;
  file?: File;
  requirements: Requirement[];
  currentRequirement?: string;
  animationKey: number;
}

const sampleRequirements: Requirement[] = [
  {
    id: '1',
    category: 'Quality Standards',
    text: 'Must achieve 95% sensitivity for pneumonia detection',
    source: 'Section 2.1',
    confidence: 0.95,
    status: 'extracted',
    guidelineQuote: '"All pneumonia detection models must demonstrate a minimum sensitivity of 95% on the validation dataset..."',
    rationale: 'Critical quality threshold identified from validation requirements',
    agentsNeeded: ['AG-001: Medical Vision Agent', 'AG-015: Quality Validator'],
    impact: {
      timeReduction: '80%',
      accuracy: '95%+',
      volume: '90% reduction'
    }
  },
  {
    id: '2', 
    category: 'Human Oversight',
    text: 'Radiologist must validate complex cases',
    source: 'Section 3.4',
    confidence: 0.88,
    status: 'extracted',
    guidelineQuote: '"Complex cases scoring below 85% confidence require mandatory radiologist review..."',
    rationale: 'Human-in-the-loop requirement for edge cases',
    agentsNeeded: ['AG-025: Human Routing Agent'],
    impact: {
      timeReduction: '60%',
      accuracy: '98%+',
      volume: '15% require human review'
    }
  },
  {
    id: '3',
    category: 'Performance', 
    text: 'Processing time target: <15 minutes per scan',
    source: 'Section 4.2',
    confidence: 0.92,
    status: 'extracted',
    guidelineQuote: '"System must process each scan within 15 minutes to meet clinical workflow requirements..."',
    rationale: 'Performance SLA extracted from operational requirements',
    agentsNeeded: ['AG-008: Performance Monitor'],
    impact: {
      timeReduction: '85%',
      accuracy: 'N/A',
      volume: 'Real-time processing'
    }
  }
];

const sampleGuidelines = [
  {
    title: "Pneumonia Detection Guidelines",
    subtitle: "Medical Imaging Standards",
    icon: "🫁",
    domain: "Medical",
    color: "red"
  },
  {
    title: "Document Verification Rules", 
    subtitle: "Financial Compliance",
    icon: "💼",
    domain: "Financial",
    color: "blue"
  },
  {
    title: "Call Quality Guidelines",
    subtitle: "Audio Processing Standards", 
    icon: "🎧",
    domain: "Audio",
    color: "green"
  }
];

const extractionMessages = [
  "Analyzing document structure...",
  "Identifying quality requirements...",
  "Extracting performance criteria...",
  "Finding human oversight rules...",
  "Mapping AI capabilities...",
  "Calculating confidence scores...",
  "Generating requirement categories...",
  "Cross-referencing guidelines..."
];

export function UploadAndExtract({ onComplete }: UploadAndExtractProps) {
  const [uploadState, setUploadState] = useState<UploadState>({
    stage: 'upload',
    progress: 0,
    requirements: [],
    animationKey: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [expandedReq, setExpandedReq] = useState<string | null>(null);
  const [editingReq, setEditingReq] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      startProcessing(files[0]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      startProcessing(files[0]);
    }
  }, []);

  const startProcessing = useCallback((file: File) => {
    setUploadState(prev => ({
      ...prev,
      stage: 'analyzing',
      file,
      progress: 0,
      animationKey: Date.now(),
    }));
  }, []);

  // Simulation of processing stages
  useEffect(() => {
    if (uploadState.stage === 'analyzing') {
      const interval = setInterval(() => {
        setUploadState(prev => {
          const newProgress = Math.min(prev.progress + 2, 100);
          if (newProgress === 100) {
            setTimeout(() => {
              setUploadState(current => ({
                ...current,
                stage: 'extracting',
                progress: 0,
              }));
            }, 500);
          }
          return { ...prev, progress: newProgress };
        });
      }, 50);
      return () => clearInterval(interval);
    }

    if (uploadState.stage === 'extracting') {
      const interval = setInterval(() => {
        setUploadState(prev => {
          const newProgress = Math.min(prev.progress + 1.5, 100);
          const messageIndex = Math.floor((newProgress / 100) * extractionMessages.length);
          const currentRequirement = extractionMessages[Math.min(messageIndex, extractionMessages.length - 1)];
          
          if (newProgress === 100) {
            setTimeout(() => {
              setUploadState(current => ({
                ...current,
                stage: 'reviewing',
                requirements: sampleRequirements,
                progress: 0,
              }));
            }, 500);
          }
          return { ...prev, progress: newProgress, currentRequirement };
        });
      }, 80);
      return () => clearInterval(interval);
    }
  }, [uploadState.stage]);

  const handleApproveRequirement = (req: Requirement) => {
    setUploadState(prev => ({
      ...prev,
      requirements: prev.requirements.map(r => 
        r.id === req.id ? { ...r, status: 'approved' } : r
      )
    }));
  };

  const handleEditRequirement = (req: Requirement) => {
    setEditingReq(req.id);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-600 bg-green-50';
    if (confidence >= 0.7) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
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

  const allRequirementsApproved = uploadState.requirements.every(req => req.status === 'approved');

  if (uploadState.stage === 'upload') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Upload Your Guidelines
            </h1>
            <p className="text-xl text-gray-600">
              Transform your annotation guidelines into intelligent AI workflows
            </p>
          </div>

          {/* Upload Area */}
          <div
            className={`relative border-2 border-dashed rounded-2xl p-16 text-center transition-all duration-300 ${
              isDragging
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400 bg-white'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <CloudArrowUpIcon className="w-20 h-20 text-gray-400 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              Drop your guidelines here
            </h3>
            <p className="text-gray-600 mb-8">
              Or click to browse your files
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
            >
              <DocumentTextIcon className="w-5 h-5 mr-2" />
              Choose File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileSelect}
            />
          </div>

          {/* Sample Guidelines */}
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
              Or try a sample guideline
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {sampleGuidelines.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => startProcessing(new File([], sample.title))}
                  className="p-6 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-200 text-left group"
                >
                  <div className="text-3xl mb-3">{sample.icon}</div>
                  <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
                    {sample.title}
                  </h4>
                  <p className="text-sm text-gray-600">{sample.subtitle}</p>
                  <div className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium
                    ${sample.color === 'red' ? 'bg-red-100 text-red-700' :
                      sample.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'}`}>
                    {sample.domain}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (uploadState.stage === 'analyzing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <DocumentTextIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Analyzing Your Guidelines
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our AI is reading and understanding your document...
            </p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
              <div 
                className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${uploadState.progress}%` }}
              />
            </div>
            <p className="text-lg font-medium text-gray-700">
              {uploadState.progress}% complete
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (uploadState.stage === 'extracting') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <SparklesIcon className="w-10 h-10 text-white animate-pulse" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Extracting Requirements
              </h2>
              <p className="text-xl text-gray-600">
                Identifying key requirements and mapping to AI capabilities...
              </p>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
              <div 
                className="bg-gradient-to-r from-green-600 to-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${uploadState.progress}%` }}
              />
            </div>

            {uploadState.currentRequirement && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <p className="text-lg font-medium text-gray-900">
                    {uploadState.currentRequirement}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (uploadState.stage === 'reviewing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Review Extracted Requirements
            </h1>
            <p className="text-xl text-gray-600">
              Verify and approve the requirements we found in your guidelines
            </p>
          </div>

          {/* Requirements Grid */}
          <div className="space-y-6 mb-12">
            {uploadState.requirements.map((requirement) => (
              <div
                key={requirement.id}
                className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 ${
                  requirement.status === 'approved' ? 'border-2 border-green-200' : 'border border-gray-200'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        {getStatusIcon(requirement.status)}
                        <span className="text-sm font-medium text-gray-500">
                          {requirement.category} • {requirement.source}
                        </span>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getConfidenceColor(requirement.confidence)}`}>
                          {Math.round(requirement.confidence * 100)}% confidence
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {requirement.text}
                      </h3>
                      <button
                        onClick={() => setExpandedReq(expandedReq === requirement.id ? null : requirement.id)}
                        className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                      >
                        {expandedReq === requirement.id ? (
                          <ChevronDownIcon className="w-4 h-4 mr-1" />
                        ) : (
                          <ChevronRightIcon className="w-4 h-4 mr-1" />
                        )}
                        View details
                      </button>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleEditRequirement(requirement)}
                        className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        <PencilIcon className="w-4 h-4 inline mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleApproveRequirement(requirement)}
                        disabled={requirement.status === 'approved'}
                        className={`px-6 py-2 text-sm rounded-lg transition-all ${
                          requirement.status === 'approved'
                            ? 'bg-green-100 text-green-700 cursor-not-allowed'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {requirement.status === 'approved' ? (
                          <>
                            <CheckCircleIcon className="w-4 h-4 inline mr-1" />
                            Approved
                          </>
                        ) : (
                          'Approve'
                        )}
                      </button>
                    </div>
                  </div>

                  {expandedReq === requirement.id && (
                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Guideline Quote</h4>
                          <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 italic">
                            {requirement.guidelineQuote}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">AI Rationale</h4>
                          <p className="text-sm text-gray-700">{requirement.rationale}</p>
                        </div>
                      </div>
                      
                      <div className="mt-6">
                        <h4 className="font-medium text-gray-900 mb-3">Required AI Agents</h4>
                        <div className="flex flex-wrap gap-2">
                          {requirement.agentsNeeded?.map((agent, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                            >
                              {agent}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6">
                        <h4 className="font-medium text-gray-900 mb-3">Expected Impact</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">
                              {requirement.impact?.timeReduction}
                            </div>
                            <div className="text-xs text-gray-600">Time Reduction</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">
                              {requirement.impact?.accuracy}
                            </div>
                            <div className="text-xs text-gray-600">Accuracy</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">
                              {requirement.impact?.volume}
                            </div>
                            <div className="text-xs text-gray-600">Volume Impact</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="text-center">
            {allRequirementsApproved ? (
              <button
                onClick={onComplete}
                className="inline-flex items-center px-12 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 text-lg font-semibold"
              >
                Create AI Agents
                <ArrowRightIcon className="w-6 h-6 ml-2" />
              </button>
            ) : (
              <div className="text-gray-600">
                <p className="mb-4">Please review and approve all requirements to continue</p>
                <div className="text-sm">
                  {uploadState.requirements.filter(r => r.status === 'approved').length} of{' '}
                  {uploadState.requirements.length} requirements approved
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}