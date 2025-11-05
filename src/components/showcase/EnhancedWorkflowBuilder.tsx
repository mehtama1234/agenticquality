import React, { useState, useEffect } from 'react';
import {
  PlayIcon,
  PauseIcon,
  CheckCircleIcon,
  ClockIcon,
  UserIcon,
  EyeIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  ArrowRightIcon,
  DocumentTextIcon,
  SparklesIcon,
  BoltIcon,
  CpuChipIcon,
  ExclamationTriangleIcon,
  BeakerIcon
} from '@heroicons/react/24/outline';
import { CodeGenerationPanel } from './CodeGenerationPanel';

interface EnhancedWorkflowBuilderProps {
  onComplete?: () => void;
}

interface CaseData {
  id: string;
  patientId: string;
  type: 'chest_xray';
  timestamp: string;
  priority: 'normal' | 'urgent';
  status: 'processing' | 'human_review' | 'completed' | 'failed';
  confidence?: number;
  aiPrediction?: string;
  humanReviewer?: string;
  processingTime: number; // in seconds
  route: 'ai_direct' | 'human_review' | 'quality_check';
}

interface WorkflowStep {
  id: string;
  name: string;
  agent: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  status: 'waiting' | 'processing' | 'completed' | 'failed';
  duration: number;
  confidence?: number;
  output?: string;
}

const SAMPLE_CASES: CaseData[] = [
  {
    id: 'case-001',
    patientId: 'P-2024-001',
    type: 'chest_xray',
    timestamp: '2024-01-02 14:23',
    priority: 'normal',
    status: 'processing',
    processingTime: 0,
    route: 'ai_direct'
  },
  {
    id: 'case-002', 
    patientId: 'P-2024-002',
    type: 'chest_xray',
    timestamp: '2024-01-02 14:24',
    priority: 'urgent',
    status: 'processing',
    processingTime: 0,
    route: 'ai_direct'
  },
  {
    id: 'case-003',
    patientId: 'P-2024-003',
    type: 'chest_xray',
    timestamp: '2024-01-02 14:25',
    priority: 'normal',
    status: 'processing',
    processingTime: 0,
    route: 'ai_direct'
  }
];

export function EnhancedWorkflowBuilder({ onComplete }: EnhancedWorkflowBuilderProps) {
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);
  const [cases, setCases] = useState<CaseData[]>(SAMPLE_CASES);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [completedCases, setCompletedCases] = useState(0);
  const [totalTimeReduction, setTotalTimeReduction] = useState(0);
  const [showCodeGeneration, setShowCodeGeneration] = useState(false);

  // Auto-start simulation after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSimulationRunning(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Simulation logic
  useEffect(() => {
    if (!isSimulationRunning) return;

    const interval = setInterval(() => {
      setCases(prevCases => {
        return prevCases.map(caseItem => {
          if (caseItem.status === 'completed' || caseItem.status === 'failed') {
            return caseItem;
          }

          const newProcessingTime = caseItem.processingTime + 1;
          let newStatus = caseItem.status;
          let newConfidence = caseItem.confidence;
          let newAiPrediction = caseItem.aiPrediction;
          let newRoute = caseItem.route;
          let newHumanReviewer = caseItem.humanReviewer;

          // Step 1: Medical Vision Agent (2-4 seconds)
          if (newProcessingTime >= 2 && newProcessingTime <= 4 && !newConfidence) {
            newConfidence = Math.random() * 30 + 70; // 70-100% confidence
            newAiPrediction = newConfidence > 85 ? 'No pneumonia detected' : 'Possible pneumonia - low confidence';
          }

          // Step 2: Route decision (4-5 seconds)
          if (newProcessingTime >= 4 && newProcessingTime <= 5 && newConfidence) {
            if (newConfidence < 85) {
              newStatus = 'human_review';
              newRoute = 'human_review';
              newHumanReviewer = 'Dr. Smith (Radiologist)';
            } else {
              newRoute = 'quality_check';
            }
          }

          // Step 3: Quality check or human review (5-8 seconds)
          if (newProcessingTime >= 7) {
            if (newRoute === 'quality_check' || (newRoute === 'human_review' && newProcessingTime >= 10)) {
              newStatus = 'completed';
              // Update metrics
              setCompletedCases(prev => prev + 1);
              setTotalTimeReduction(prev => prev + (newProcessingTime < 900 ? 900 - newProcessingTime : 0)); // Old process: 15 minutes
            }
          }

          return {
            ...caseItem,
            processingTime: newProcessingTime,
            status: newStatus,
            confidence: newConfidence,
            aiPrediction: newAiPrediction,
            route: newRoute,
            humanReviewer: newHumanReviewer
          };
        });
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isSimulationRunning]);

  const getWorkflowSteps = (caseItem: CaseData): WorkflowStep[] => {
    const steps: WorkflowStep[] = [
      {
        id: 'step-1',
        name: 'Medical Vision Agent',
        agent: 'AG-001',
        icon: EyeIcon,
        color: 'blue',
        status: caseItem.processingTime >= 2 ? 'completed' : caseItem.processingTime >= 1 ? 'processing' : 'waiting',
        duration: 2,
        confidence: caseItem.confidence,
        output: caseItem.aiPrediction
      },
      {
        id: 'step-2',
        name: caseItem.route === 'human_review' ? 'Human Review' : 'Quality Validator',
        agent: caseItem.route === 'human_review' ? 'AG-025' : 'AG-015',
        icon: caseItem.route === 'human_review' ? UserIcon : CheckCircleIcon,
        color: caseItem.route === 'human_review' ? 'orange' : 'green',
        status: caseItem.processingTime >= 7 ? 'completed' : caseItem.processingTime >= 4 ? 'processing' : 'waiting',
        duration: caseItem.route === 'human_review' ? 6 : 3,
        confidence: caseItem.route === 'human_review' ? 98 : 95
      },
      {
        id: 'step-3',
        name: 'PACS Integration',
        agent: 'Custom-003',
        icon: CpuChipIcon,
        color: 'purple',
        status: caseItem.status === 'completed' ? 'completed' : caseItem.processingTime >= 6 ? 'processing' : 'waiting',
        duration: 1,
        confidence: 100
      }
    ];

    return steps;
  };

  const formatTime = (seconds: number) => {
    return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Intelligent Workflow in Action
          </h1>
          <p className="text-xl text-gray-600">
            Watch your deployed agents process real medical cases with human-AI collaboration
          </p>
        </div>

        {/* Simulation Controls & Metrics */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSimulationRunning(!isSimulationRunning)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  isSimulationRunning 
                    ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                {isSimulationRunning ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
                <span>{isSimulationRunning ? 'Pause' : 'Start'} Simulation</span>
              </button>
              
              <button 
                onClick={() => setShowCodeGeneration(!showCodeGeneration)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  showCodeGeneration ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <CpuChipIcon className="w-4 h-4" />
                <span>{showCodeGeneration ? 'Hide' : 'Show'} Code</span>
              </button>
              
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span>Live Processing: Mercy Hospital Radiology</span>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{completedCases}</div>
                <div className="text-xs text-gray-600">Cases Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{Math.round(totalTimeReduction / 60)}min</div>
                <div className="text-xs text-gray-600">Time Saved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {cases.filter(c => c.route === 'human_review').length}
                </div>
                <div className="text-xs text-gray-600">Human Reviews</div>
              </div>
            </div>
          </div>

          {/* Workflow Overview */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Intelligent Workflow Steps:</h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <EyeIcon className="w-4 h-4 text-blue-600" />
                <span>1. Medical Vision Agent (2s)</span>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-gray-400" />
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">2. Confidence Check (&lt;85% → Human Review)</span>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-gray-400" />
              <div className="flex items-center space-x-2">
                <UserIcon className="w-4 h-4 text-orange-600" />
                <CheckCircleIcon className="w-4 h-4 text-green-600" />
                <span>3. Human Review OR Quality Check</span>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-gray-400" />
              <div className="flex items-center space-x-2">
                <CpuChipIcon className="w-4 h-4 text-purple-600" />
                <span>4. PACS Integration</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Case Processing */}
        <div className="grid lg:grid-cols-3 gap-6">
          {cases.map((caseItem) => {
            const steps = getWorkflowSteps(caseItem);
            const isSelected = selectedCase === caseItem.id;

            return (
              <div
                key={caseItem.id}
                className={`bg-white rounded-xl shadow-lg border-2 transition-all duration-300 cursor-pointer ${
                  isSelected ? 'border-blue-300 shadow-blue-100' : 'border-gray-200 hover:border-gray-300'
                } ${caseItem.status === 'completed' ? 'ring-2 ring-green-200' : ''}`}
                onClick={() => setSelectedCase(isSelected ? null : caseItem.id)}
              >
                {/* Case Header */}
                <div className={`p-4 rounded-t-xl ${
                  caseItem.status === 'completed' ? 'bg-green-50' :
                  caseItem.status === 'human_review' ? 'bg-orange-50' :
                  caseItem.status === 'processing' ? 'bg-blue-50' : 'bg-gray-50'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{caseItem.patientId}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        caseItem.priority === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {caseItem.priority}
                      </span>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      caseItem.status === 'completed' ? 'bg-green-500' :
                      caseItem.status === 'human_review' ? 'bg-orange-500' :
                      caseItem.status === 'processing' ? 'bg-blue-500 animate-pulse' : 'bg-gray-400'
                    }`} />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Chest X-Ray • {caseItem.timestamp}</span>
                    <span>Processing: {formatTime(caseItem.processingTime)}</span>
                  </div>

                  {caseItem.confidence && (
                    <div className="mt-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span>AI Confidence</span>
                        <span className={`font-medium ${
                          caseItem.confidence >= 85 ? 'text-green-600' : 'text-orange-600'
                        }`}>
                          {Math.round(caseItem.confidence)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            caseItem.confidence >= 85 ? 'bg-green-500' : 'bg-orange-500'
                          }`}
                          style={{ width: `${caseItem.confidence}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Workflow Steps */}
                <div className="p-4">
                  <div className="space-y-3">
                    {steps.map((step, idx) => {
                      const Icon = step.icon;
                      
                      return (
                        <div key={step.id} className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            step.status === 'completed' ? `bg-${step.color}-100` :
                            step.status === 'processing' ? `bg-${step.color}-100 animate-pulse` :
                            'bg-gray-100'
                          }`}>
                            <Icon className={`w-4 h-4 ${
                              step.status === 'completed' ? `text-${step.color}-600` :
                              step.status === 'processing' ? `text-${step.color}-600` :
                              'text-gray-400'
                            }`} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className={`text-sm font-medium ${
                                step.status === 'waiting' ? 'text-gray-400' : 'text-gray-900'
                              }`}>
                                {step.name}
                              </span>
                              {step.status === 'completed' && (
                                <CheckCircleIcon className="w-4 h-4 text-green-500" />
                              )}
                              {step.status === 'processing' && (
                                <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
                              )}
                            </div>
                            
                            {step.output && (
                              <div className="text-xs text-gray-600 mt-1">
                                {step.output}
                              </div>
                            )}
                            
                            {step.status === 'processing' && caseItem.humanReviewer && (
                              <div className="text-xs text-orange-600 mt-1">
                                → {caseItem.humanReviewer}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {caseItem.status === 'completed' && (
                    <div className="mt-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-green-600 font-medium">✓ Case Completed</span>
                        <span className="text-gray-600">
                          Total: {formatTime(caseItem.processingTime)} 
                          <span className="text-green-600 ml-1">
                            (saved {Math.round((900 - caseItem.processingTime) / 60)}min)
                          </span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary & Next Steps */}
        <div className="mt-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl shadow-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Your Intelligent Workflow is Live!</h2>
          <p className="text-lg mb-6 opacity-90">
            AI agents and human experts working together for optimal patient care
          </p>
          
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div>
              <div className="text-3xl font-bold">75%</div>
              <div className="text-sm opacity-80">Time Reduction</div>
            </div>
            <div>
              <div className="text-3xl font-bold">15%</div>
              <div className="text-sm opacity-80">Cases Need Human Review</div>
            </div>
            <div>
              <div className="text-3xl font-bold">2min</div>
              <div className="text-sm opacity-80">Average Processing Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold">98%</div>
              <div className="text-sm opacity-80">Accuracy Maintained</div>
            </div>
          </div>

          {onComplete && (
            <button
              onClick={onComplete}
              className="inline-flex items-center px-8 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-200 font-semibold"
            >
              View Business Results & ROI
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
    <CodeGenerationPanel 
      stage="workflow_execution" 
      isVisible={showCodeGeneration} 
      onToggle={() => setShowCodeGeneration(!showCodeGeneration)} 
    />
    </>
  );
}