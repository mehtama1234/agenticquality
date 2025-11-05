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
  ChartBarIcon,
  BoltIcon,
  EyeIcon,
  UserIcon,
  PlayIcon,
  BeakerIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';
import { CodeGenerationPanel } from './CodeGenerationPanel';

interface EnhancedUploadAndExtractWithCodeProps {
  onComplete: () => void;
}

interface ExtractionBox {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  progress: number;
  status: 'waiting' | 'processing' | 'complete';
  color: string;
  items: string[];
}

interface UploadState {
  stage: 'upload' | 'analyzing' | 'parallel_extraction' | 'complete';
  progress: number;
  extractionBoxes: ExtractionBox[];
  animationKey: number;
  file?: File;
}

const initialExtractionBoxes: ExtractionBox[] = [
  {
    id: 'workflow',
    title: 'Workflow Steps',
    subtitle: 'Converting guidelines to logic',
    icon: RocketLaunchIcon,
    progress: 0,
    status: 'waiting',
    color: 'blue',
    items: []
  },
  {
    id: 'quality',
    title: 'Quality Requirements',
    subtitle: 'Performance & compliance',
    icon: ChartBarIcon,
    progress: 0,
    status: 'waiting',
    color: 'green',
    items: []
  },
  {
    id: 'agents',
    title: 'Agent Matching',
    subtitle: 'Library & custom needs',
    icon: SparklesIcon,
    progress: 0,
    status: 'waiting',
    color: 'purple',
    items: []
  },
  {
    id: 'compliance',
    title: 'Compliance Mapping',
    subtitle: 'Regulatory requirements',
    icon: ShieldCheckIcon,
    progress: 0,
    status: 'waiting',
    color: 'orange',
    items: []
  }
];

const sampleGuidelines = [
  {
    title: "Pneumonia Detection Guidelines",
    subtitle: "Medical Imaging Standards - Mercy Hospital",
    icon: "🫁",
    domain: "Medical",
    color: "red"
  },
  {
    title: "Document Processing Rules", 
    subtitle: "Financial Compliance - Goldman Sachs",
    icon: "💼",
    domain: "Financial",
    color: "blue"
  },
  {
    title: "Customer Support Guidelines",
    subtitle: "AI-Assisted Service - Amazon",
    icon: "🎧",
    domain: "Support",
    color: "green"
  }
];

export function EnhancedUploadAndExtractWithCode({ onComplete }: EnhancedUploadAndExtractWithCodeProps) {
  const [uploadState, setUploadState] = useState<UploadState>({
    stage: 'upload',
    progress: 0,
    extractionBoxes: initialExtractionBoxes,
    animationKey: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [showCodeGeneration, setShowCodeGeneration] = useState(false);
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
      animationKey: prev.animationKey + 1
    }));
    setShowCodeGeneration(true); // Auto-show code generation
  }, []);

  // Analyzing stage effect
  useEffect(() => {
    if (uploadState.stage !== 'analyzing') return;

    const timer = setTimeout(() => {
      setUploadState(prev => ({
        ...prev,
        stage: 'parallel_extraction',
        extractionBoxes: prev.extractionBoxes.map(box => ({
          ...box,
          status: 'processing',
          progress: 5
        }))
      }));
    }, 3000);

    return () => clearTimeout(timer);
  }, [uploadState.stage]);

  // Parallel extraction effect
  useEffect(() => {
    if (uploadState.stage !== 'parallel_extraction') return;

    const interval = setInterval(() => {
      setUploadState(prev => {
        const updatedBoxes = prev.extractionBoxes.map(box => {
          if (box.status === 'processing') {
            const increment = Math.random() * 8 + 2; // Random progress between 2-10
            const newProgress = Math.min(box.progress + increment, 100);
            
            // Add items as progress increases
            const newItems = [...box.items];
            if (newProgress > 25 && newItems.length === 0) {
              newItems.push(getFirstItem(box.id));
            }
            if (newProgress > 50 && newItems.length === 1) {
              newItems.push(getSecondItem(box.id));
            }
            if (newProgress > 75 && newItems.length === 2) {
              newItems.push(getThirdItem(box.id));
            }
            
            return { 
              ...box, 
              progress: newProgress, 
              status: newProgress >= 100 ? 'complete' : 'processing',
              items: newItems
            };
          }
          return box;
        });

        // Check if all boxes are complete
        const allComplete = updatedBoxes.every(box => box.status === 'complete');
        if (allComplete) {
          setTimeout(() => {
            setUploadState(prev => ({ ...prev, stage: 'complete' }));
          }, 1500);
        }

        return { ...prev, extractionBoxes: updatedBoxes };
      });
    }, 500);

    return () => clearInterval(interval);
  }, [uploadState.stage]);

  const getFirstItem = (boxId: string) => {
    const items = {
      workflow: 'Human Review Node (< 85% confidence)',
      quality: '95% accuracy requirement detected',
      agents: 'Medical Vision Agent (AG-001) - Perfect match',
      compliance: 'HIPAA compliance requirements'
    };
    return items[boxId as keyof typeof items] || 'Processing...';
  };

  const getSecondItem = (boxId: string) => {
    const items = {
      workflow: 'Performance SLA Gate (4 min timeout)',
      quality: '15 minute processing time limit',
      agents: 'Quality Validator (AG-015) - Ready',
      compliance: 'Medical device regulation (FDA)'
    };
    return items[boxId as keyof typeof items] || 'Processing...';
  };

  const getThirdItem = (boxId: string) => {
    const items = {
      workflow: 'Quality Validation Step',
      quality: 'Sensitivity threshold: 95%+',
      agents: 'Human Routing Agent (AG-025) - Ready',
      compliance: 'Data retention policies'
    };
    return items[boxId as keyof typeof items] || 'Processing...';
  };

  if (uploadState.stage === 'upload') {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Transform Guidelines into Intelligent Workflows
              </h1>
              <p className="text-xl text-gray-600">
                Watch AI extract workflow steps, quality requirements, and select optimal agents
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
                Upload Your Guidelines
              </h3>
              <p className="text-gray-600 mb-8">
                See intelligent workflow extraction in action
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
                Or try a sample guideline to see the intelligence in action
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
                        'bg-green-100 text-green-700'}`}
                    >
                      {sample.domain}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <CodeGenerationPanel 
          stage="upload" 
          isVisible={showCodeGeneration} 
          onToggle={() => setShowCodeGeneration(!showCodeGeneration)} 
        />
      </>
    );
  }

  if (uploadState.stage === 'analyzing') {
    return (
      <>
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
                AI is reading and understanding your document structure...
              </p>
              
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600"></div>
                <span className="text-gray-700 font-medium">Processing document content</span>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <MagnifyingGlassIcon className="w-6 h-6 text-blue-600 mb-2" />
                  <h4 className="font-medium text-blue-900 mb-1">Content Analysis</h4>
                  <p className="text-sm text-blue-700">Extracting key requirements and rules</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <PencilIcon className="w-6 h-6 text-purple-600 mb-2" />
                  <h4 className="font-medium text-purple-900 mb-1">Workflow Mapping</h4>
                  <p className="text-sm text-purple-700">Converting rules to workflow steps</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <SparklesIcon className="w-6 h-6 text-green-600 mb-2" />
                  <h4 className="font-medium text-green-900 mb-1">AI Agent Selection</h4>
                  <p className="text-sm text-green-700">Matching requirements to available agents</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CodeGenerationPanel 
          stage="analyzing" 
          isVisible={showCodeGeneration} 
          onToggle={() => setShowCodeGeneration(!showCodeGeneration)} 
        />
      </>
    );
  }

  if (uploadState.stage === 'parallel_extraction') {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                AI Intelligence Extraction in Progress
              </h1>
              <p className="text-xl text-gray-600">
                Parallel processing of your guidelines across multiple intelligence layers
              </p>
            </div>

            {/* Parallel Extraction Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {uploadState.extractionBoxes.map((box) => {
                const Icon = box.icon;
                const statusColor = box.status === 'complete' ? 'green' : 
                                  box.status === 'processing' ? box.color : 'gray';
                
                return (
                  <div
                    key={box.id}
                    className={`bg-white rounded-xl shadow-lg p-6 border-2 transition-all duration-300 ${
                      box.status === 'complete' ? 'border-green-200 shadow-green-100' :
                      box.status === 'processing' ? `border-${box.color}-200 shadow-lg` :
                      'border-gray-200'
                    }`}
                  >
                    {/* Header */}
                    <div className="text-center mb-4">
                      <div className={`w-12 h-12 bg-${statusColor}-100 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                        box.status === 'processing' ? 'animate-pulse' : ''
                      }`}>
                        <Icon className={`w-6 h-6 text-${statusColor}-600`} />
                      </div>
                      <h3 className="font-semibold text-gray-900">{box.title}</h3>
                      <p className="text-sm text-gray-600">{box.subtitle}</p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r from-${statusColor}-500 to-${statusColor}-600 h-2 rounded-full transition-all duration-300`}
                          style={{ width: `${box.progress}%` }}
                        />
                      </div>
                      <div className="text-center mt-2">
                        <span className={`text-sm font-medium text-${statusColor}-600`}>
                          {Math.round(box.progress)}%
                        </span>
                        {box.status === 'complete' && (
                          <span className="ml-2 text-xs text-green-600">✓ Complete</span>
                        )}
                      </div>
                    </div>

                    {/* Discovered Items */}
                    <div className="space-y-2 min-h-[120px]">
                      {box.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center text-xs text-gray-700 animate-fadeIn"
                        >
                          <CheckCircleIcon className={`w-3 h-3 text-${statusColor}-500 mr-2 flex-shrink-0`} />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                      {box.status === 'processing' && box.items.length === 0 && (
                        <div className="flex items-center justify-center h-20">
                          <div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-600"></div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Overall Status */}
            <div className="text-center">
              <div className="inline-flex items-center space-x-4 bg-white rounded-lg shadow-lg p-4">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-300 border-t-blue-600"></div>
                <span className="text-gray-700 font-medium">
                  Processing {uploadState.extractionBoxes.filter(b => b.status === 'complete').length} of {uploadState.extractionBoxes.length} completed
                </span>
              </div>
            </div>
          </div>
        </div>
        <CodeGenerationPanel 
          stage="parallel_extraction" 
          isVisible={showCodeGeneration} 
          onToggle={() => setShowCodeGeneration(!showCodeGeneration)} 
        />
      </>
    );
  }

  // Complete stage
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Intelligence Extraction Complete
            </h1>
            <p className="text-xl text-gray-600">
              Your guidelines have been transformed into intelligent workflow components
            </p>
          </div>

          {/* Success Summary */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">4</div>
              <div className="text-sm text-gray-600">Workflow steps identified</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">6</div>
              <div className="text-sm text-gray-600">Quality requirements extracted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">3</div>
              <div className="text-sm text-gray-600">AI agents recommended</div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-green-600 to-blue-600 rounded-xl shadow-xl text-white p-8">
            <h2 className="text-2xl font-bold mb-4">Ready to Create Your AI Agents</h2>
            <p className="text-lg mb-6 opacity-90">
              Your workflow intelligence has been extracted. Now let's deploy the perfect AI agents.
            </p>
            <button
              onClick={onComplete}
              className="inline-flex items-center px-8 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-200 font-semibold"
            >
              Create AI Agents
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
      <CodeGenerationPanel 
        stage="complete" 
        isVisible={showCodeGeneration} 
        onToggle={() => setShowCodeGeneration(!showCodeGeneration)} 
      />
    </>
  );
}