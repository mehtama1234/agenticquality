import React, { useState, useCallback, useEffect, useRef } from 'react';
import { 
  SparklesIcon,
  CheckIcon,
  XMarkIcon,
  QuestionMarkCircleIcon,
  LightBulbIcon,
  EyeIcon,
  ClockIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

interface CaseData {
  id: string;
  patientInfo: string;
  aiConfidence: number;
  findings: string[];
  suggestions: string[];
  similarCases: number;
  processingTime: string;
}

interface AnnotationState {
  currentCase: number;
  totalCases: number;
  completedCases: number;
  timeSpent: number;
}

const mockCases: CaseData[] = [
  {
    id: 'case-001',
    patientInfo: '45-year-old male presenting with chest pain',
    aiConfidence: 94,
    findings: [
      'Clear lung boundaries detected',
      'Normal cardiac silhouette',
      'No obvious infiltrates visible',
      'Good inspiratory effort'
    ],
    suggestions: [
      'No abnormalities detected',
      'Consider routine follow-up',
      'Patient education on chest pain'
    ],
    similarCases: 247,
    processingTime: '3.2s'
  },
  {
    id: 'case-002',
    patientInfo: '72-year-old female with persistent cough',
    aiConfidence: 78,
    findings: [
      'Possible consolidation in right lower lobe',
      'Air bronchograms present',
      'Moderate density opacity',
      'Patient positioning adequate'
    ],
    suggestions: [
      'Pneumonia vs atelectasis differential',
      'Clinical correlation recommended',
      'Consider follow-up imaging'
    ],
    similarCases: 89,
    processingTime: '4.1s'
  },
  {
    id: 'case-003',
    patientInfo: '28-year-old athlete with shortness of breath',
    aiConfidence: 91,
    findings: [
      'Excellent lung expansion',
      'Normal vascular markings',
      'No pleural effusion',
      'Clear costophrenic angles'
    ],
    suggestions: [
      'Normal chest X-ray',
      'Consider pulmonary function tests',
      'Exercise-induced symptoms evaluation'
    ],
    similarCases: 156,
    processingTime: '2.8s'
  }
];

export function RealTimeAIAssistance() {
  const [annotationState, setAnnotationState] = useState<AnnotationState>({
    currentCase: 0,
    totalCases: mockCases.length,
    completedCases: 0,
    timeSpent: 0,
  });
  
  const [showSimilarCases, setShowSimilarCases] = useState(false);
  const [showAIReasoning, setShowAIReasoning] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<'positive' | 'negative' | null>(null);
  
  const timerRef = useRef<NodeJS.Timeout>();

  const currentCase = mockCases[annotationState.currentCase];

  // Start timer when component mounts
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setAnnotationState(prev => ({ ...prev, timeSpent: prev.timeSpent + 1 }));
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleCaseAction = useCallback((action: 'approve' | 'modify' | 'reject') => {
    setIsProcessing(true);
    
    setTimeout(() => {
      setAnnotationState(prev => {
        const nextCase = (prev.currentCase + 1) % prev.totalCases;
        const completed = prev.currentCase === prev.totalCases - 1 ? 0 : prev.completedCases + 1;
        
        return {
          ...prev,
          currentCase: nextCase,
          completedCases: completed,
        };
      });
      
      setIsProcessing(false);
      setFeedback(null);
      setShowSimilarCases(false);
      setShowAIReasoning(false);
    }, 1500);
  }, []);

  const handleFeedback = useCallback((type: 'positive' | 'negative') => {
    setFeedback(type);
    
    // Simulate learning feedback
    setTimeout(() => {
      setFeedback(null);
    }, 3000);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 bg-green-100 border-green-300';
    if (confidence >= 70) return 'text-blue-600 bg-blue-100 border-blue-300';
    if (confidence >= 50) return 'text-orange-600 bg-orange-100 border-orange-300';
    return 'text-red-600 bg-red-100 border-red-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">AI-Assisted Annotation</h1>
            <p className="text-sm text-slate-600">Real-time intelligent assistance for radiologists</p>
          </div>
          
          {/* Progress Stats */}
          <div className="flex items-center space-x-6 text-sm">
            <div className="text-center">
              <div className="font-semibold text-slate-900">
                {annotationState.completedCases}/{annotationState.totalCases}
              </div>
              <div className="text-slate-600">Cases</div>
            </div>
            
            <div className="text-center">
              <div className="font-semibold text-slate-900">
                {formatTime(annotationState.timeSpent)}
              </div>
              <div className="text-slate-600">Time</div>
            </div>
            
            <div className="text-center">
              <div className="font-semibold text-green-600">
                {Math.round((annotationState.completedCases / annotationState.totalCases) * 100)}%
              </div>
              <div className="text-slate-600">Complete</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Image Viewer */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              {/* Case Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Case {annotationState.currentCase + 1} of {annotationState.totalCases}
                  </h2>
                  <p className="text-sm text-slate-600">{currentCase.patientInfo}</p>
                </div>
                
                {/* AI Confidence Indicator */}
                <div className={`px-4 py-2 rounded-xl border-2 font-medium ${getConfidenceColor(currentCase.aiConfidence)}`}>
                  <div className="flex items-center space-x-2">
                    <SparklesIcon className="w-5 h-5" />
                    <span>{currentCase.aiConfidence}% Confidence</span>
                  </div>
                </div>
              </div>

              {/* Mock X-ray Viewer */}
              <div className="relative bg-slate-900 rounded-xl aspect-square mb-6 flex items-center justify-center">
                <div className="text-6xl text-slate-600">🫁</div>
                
                {/* AI Overlays */}
                {currentCase.aiConfidence < 90 && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-orange-500/20 border-2 border-orange-400 rounded-lg w-24 h-16 flex items-center justify-center">
                      <span className="text-orange-400 text-xs font-medium">AI Highlight</span>
                    </div>
                  </div>
                )}
                
                {/* Processing Overlay */}
                {isProcessing && (
                  <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                    <div className="bg-white rounded-lg p-6 text-center">
                      <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-3"></div>
                      <div className="font-medium text-slate-900">Processing...</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => handleCaseAction('approve')}
                  disabled={isProcessing}
                  className="flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <CheckIcon className="w-5 h-5" />
                  <span>Approve</span>
                </button>
                
                <button
                  onClick={() => handleCaseAction('modify')}
                  disabled={isProcessing}
                  className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <AdjustmentsHorizontalIcon className="w-5 h-5" />
                  <span>Modify</span>
                </button>
                
                <button
                  onClick={() => handleCaseAction('reject')}
                  disabled={isProcessing}
                  className="flex items-center justify-center space-x-2 px-4 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <XMarkIcon className="w-5 h-5" />
                  <span>Reject</span>
                </button>
              </div>
            </div>
          </div>

          {/* AI Assistance Panel */}
          <div className="space-y-6">
            {/* AI Findings */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <SparklesIcon className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-slate-900">AI Findings</h3>
              </div>
              
              <div className="space-y-3">
                {currentCase.findings.map((finding, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                    <CheckIcon className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-slate-700">{finding}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 flex items-center space-x-2 text-xs text-slate-500">
                <ClockIcon className="w-4 h-4" />
                <span>Processed in {currentCase.processingTime}</span>
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <LightBulbIcon className="w-6 h-6 text-orange-500" />
                <h3 className="text-lg font-semibold text-slate-900">Suggestions</h3>
              </div>
              
              <div className="space-y-3">
                {currentCase.suggestions.map((suggestion, index) => (
                  <div key={index} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <span className="text-sm text-orange-800">{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contextual Help */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <QuestionMarkCircleIcon className="w-6 h-6 text-purple-600" />
                <h3 className="text-lg font-semibold text-slate-900">Context</h3>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={() => setShowSimilarCases(!showSimilarCases)}
                  className="w-full flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors duration-200"
                >
                  <div className="flex items-center space-x-2">
                    <EyeIcon className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-800">
                      Similar Cases ({currentCase.similarCases})
                    </span>
                  </div>
                  <div className={`transform transition-transform duration-200 ${showSimilarCases ? 'rotate-180' : ''}`}>
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                {showSimilarCases && (
                  <div className="p-3 bg-purple-25 border border-purple-100 rounded-lg">
                    <div className="text-xs text-purple-700">
                      Found {currentCase.similarCases} similar cases in database with matching patterns and demographics.
                    </div>
                  </div>
                )}
                
                <button
                  onClick={() => setShowAIReasoning(!showAIReasoning)}
                  className="w-full flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                >
                  <div className="flex items-center space-x-2">
                    <AcademicCapIcon className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">
                      AI Reasoning
                    </span>
                  </div>
                  <div className={`transform transition-transform duration-200 ${showAIReasoning ? 'rotate-180' : ''}`}>
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                {showAIReasoning && (
                  <div className="p-3 bg-blue-25 border border-blue-100 rounded-lg">
                    <div className="text-xs text-blue-700 space-y-2">
                      <div>• Dense opacity pattern matches pneumonia training examples</div>
                      <div>• Air bronchogram presence increases confidence by 15%</div>
                      <div>• Patient age/symptoms align with typical presentations</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Feedback Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <ShieldCheckIcon className="w-6 h-6 text-green-600" />
                <h3 className="text-lg font-semibold text-slate-900">Feedback</h3>
              </div>
              
              {feedback === null ? (
                <div>
                  <p className="text-sm text-slate-600 mb-3">
                    How helpful was the AI assistance for this case?
                  </p>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleFeedback('positive')}
                      className="flex items-center space-x-2 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors duration-200"
                    >
                      <HandThumbUpIcon className="w-4 h-4" />
                      <span className="text-sm">Helpful</span>
                    </button>
                    
                    <button
                      onClick={() => handleFeedback('negative')}
                      className="flex items-center space-x-2 px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-200"
                    >
                      <HandThumbDownIcon className="w-4 h-4" />
                      <span className="text-sm">Not Helpful</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="animate-fadeIn">
                  <div className={`p-3 rounded-lg border ${
                    feedback === 'positive' 
                      ? 'bg-green-50 border-green-200 text-green-800' 
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}>
                    <div className="text-sm font-medium mb-1">
                      {feedback === 'positive' ? 'Thank you!' : 'Thanks for the feedback!'}
                    </div>
                    <div className="text-xs">
                      {feedback === 'positive' 
                        ? 'This feedback helps improve our AI models.'
                        : 'We\'ll use this to make our AI assistance better.'
                      }
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}