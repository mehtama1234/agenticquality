import React, { useState, useCallback, useRef } from 'react';
import { 
  CloudArrowUpIcon,
  DocumentTextIcon,
  SparklesIcon,
  CheckCircleIcon,
  ClockIcon,
  CpuChipIcon,
  BeakerIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

interface UploadState {
  stage: 'upload' | 'analyzing' | 'generating' | 'results' | 'scheduling';
  progress: number;
  requirements: string[];
  animationKey: number;
}

const sampleRequirements = [
  "Found: 'Must achieve 95% sensitivity for pneumonia detection'",
  "Found: 'Radiologist must validate complex cases'",
  "Found: 'Processing time target: <15 minutes per scan'",
  "Found: 'Quality metrics must be tracked continuously'",
  "Found: 'AI confidence scores required for all predictions'",
  "Identified 12 core requirements",
  "Mapping to AI capabilities...",
  "Generated custom workflow with 8 AI agents"
];

const sampleGuidelines = [
  {
    title: "Pneumonia Detection",
    subtitle: "Medical Imaging Guidelines",
    icon: "🫁",
    domain: "Medical",
    color: "red"
  },
  {
    title: "Document Verification", 
    subtitle: "Financial Compliance",
    icon: "💼",
    domain: "Financial",
    color: "blue"
  },
  {
    title: "Call Transcription",
    subtitle: "Audio Processing Rules", 
    icon: "🎧",
    domain: "Audio",
    color: "green"
  }
];

export function MagicUploadExperience() {
  const [uploadState, setUploadState] = useState<UploadState>({
    stage: 'upload',
    progress: 0,
    requirements: [],
    animationKey: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const startUploadProcess = useCallback(() => {
    setUploadState({
      stage: 'analyzing',
      progress: 0,
      requirements: [],
      animationKey: Date.now(),
    });

    // Simulated upload and analysis process
    const analysisSteps = [
      { stage: 'analyzing' as const, progress: 30, delay: 1000 },
      { stage: 'generating' as const, progress: 70, delay: 2000 },
      { stage: 'results' as const, progress: 100, delay: 3000 },
    ];

    analysisSteps.forEach(({ stage, progress, delay }) => {
      setTimeout(() => {
        setUploadState(prev => ({
          ...prev,
          stage,
          progress,
        }));
      }, delay);
    });

    // Add requirements with typewriter effect
    sampleRequirements.forEach((req, index) => {
      setTimeout(() => {
        setUploadState(prev => ({
          ...prev,
          requirements: [...prev.requirements, req],
        }));
      }, 1500 + index * 800);
    });
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    startUploadProcess();
  }, [startUploadProcess]);

  const handleFileSelect = useCallback(() => {
    startUploadProcess();
  }, [startUploadProcess]);

  const handleScheduleDemo = useCallback(() => {
    setUploadState(prev => ({ ...prev, stage: 'scheduling' }));
  }, []);

  const renderUploadZone = () => (
    <div className="max-w-4xl mx-auto px-6 py-20">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
          Transform Your Guidelines Into<br />
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI-Powered Workflows
          </span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
          Upload your annotation guidelines and watch our AI create a custom workflow 
          that reduces processing time by 73% while maintaining accuracy.
        </p>
      </div>

      {/* Upload Zone */}
      <div
        className={`relative border-2 border-dashed rounded-2xl p-16 mb-12 transition-all duration-300 cursor-pointer ${
          isDragging
            ? 'border-green-400 bg-green-50 scale-105 shadow-xl'
            : 'border-slate-300 bg-white hover:border-blue-400 hover:bg-blue-50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt,.md"
          className="hidden"
          onChange={handleFileSelect}
        />
        
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 transform transition-transform duration-300 ${
            isDragging ? 'scale-110' : 'hover:scale-105'
          }`}>
            <CloudArrowUpIcon className="w-8 h-8 text-white" />
          </div>
          
          <h3 className="text-2xl font-semibold text-slate-900 mb-3">
            {isDragging ? 'Drop your guidelines here!' : 'Drop your guidelines here to see the magic'}
          </h3>
          
          <p className="text-lg text-slate-600 mb-6">
            Or click to browse files
          </p>
          
          <div className="flex items-center justify-center space-x-2 text-sm text-slate-500">
            <span>Supports:</span>
            <span className="px-2 py-1 bg-slate-100 rounded text-slate-700 font-medium">PDF</span>
            <span className="px-2 py-1 bg-slate-100 rounded text-slate-700 font-medium">DOCX</span>
            <span className="px-2 py-1 bg-slate-100 rounded text-slate-700 font-medium">TXT</span>
            <span className="px-2 py-1 bg-slate-100 rounded text-slate-700 font-medium">MD</span>
          </div>
        </div>

        {/* Animated particles background */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse`}
              style={{
                left: `${20 + i * 12}%`,
                top: `${30 + (i % 2) * 40}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: '3s',
              }}
            />
          ))}
        </div>
      </div>

      {/* Sample Guidelines */}
      <div className="mb-8">
        <p className="text-center text-slate-600 mb-6">
          Or try with our sample guidelines:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {sampleGuidelines.map((sample, index) => (
            <button
              key={index}
              onClick={startUploadProcess}
              className="p-6 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
                {sample.icon}
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">{sample.title}</h4>
              <p className="text-sm text-slate-600 mb-3">{sample.subtitle}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                sample.color === 'red' ? 'bg-red-100 text-red-700' :
                sample.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                'bg-green-100 text-green-700'
              }`}>
                {sample.domain}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAnalysisStage = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* PDF Preview Panel */}
        <div className="bg-slate-50 rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center">
            <DocumentTextIcon className="w-6 h-6 mr-3 text-blue-600" />
            Analyzing Guidelines
          </h3>
          
          {/* Mock PDF with highlights */}
          <div className="bg-white rounded-lg shadow-inner p-6 mb-6 h-96 relative overflow-hidden">
            <div className="space-y-3">
              <div className="h-3 bg-slate-200 rounded w-3/4"></div>
              <div className="h-3 bg-slate-200 rounded w-full"></div>
              <div className="h-3 bg-yellow-200 rounded w-5/6 relative">
                <div className="absolute inset-0 bg-yellow-300 rounded animate-pulse"></div>
              </div>
              <div className="h-3 bg-slate-200 rounded w-2/3"></div>
              <div className="h-3 bg-blue-200 rounded w-full relative">
                <div className="absolute inset-0 bg-blue-300 rounded animate-pulse animation-delay-1000"></div>
              </div>
              <div className="h-3 bg-slate-200 rounded w-4/5"></div>
              <div className="h-3 bg-green-200 rounded w-3/4 relative">
                <div className="absolute inset-0 bg-green-300 rounded animate-pulse animation-delay-2000"></div>
              </div>
            </div>
            
            {/* Scanning line effect */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-scan"></div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${uploadState.progress}%` }}
            ></div>
          </div>
          
          <p className="text-sm text-slate-600 text-center">
            {uploadState.stage === 'analyzing' && 'Parsing document structure...'}
            {uploadState.stage === 'generating' && 'Mapping requirements to AI agents...'}
            {uploadState.stage === 'results' && 'Analysis complete!'}
          </p>
        </div>

        {/* Requirements Feed */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center">
            <SparklesIcon className="w-6 h-6 mr-3 text-green-600" />
            Extracting Requirements
          </h3>
          
          <div className="space-y-4 h-96 overflow-y-auto">
            {uploadState.requirements.map((req, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CheckCircleIcon className="w-5 h-5 text-green-500 mt-0.5 animate-scaleIn" />
                <p className="text-sm text-slate-700 leading-relaxed">{req}</p>
              </div>
            ))}
            
            {uploadState.stage === 'analyzing' && uploadState.requirements.length > 0 && (
              <div className="flex items-center space-x-3 p-3">
                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-slate-600">Analyzing more requirements...</p>
              </div>
            )}
          </div>
          
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>{uploadState.requirements.length}</strong> requirements found • 
              <strong> 8</strong> AI agents identified • 
              <strong> 73%</strong> time reduction estimated
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResultsStage = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
          <CheckCircleIcon className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-4xl font-bold text-slate-900 mb-4">
          Your AI System is Ready!
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          We've analyzed your pneumonia detection guidelines and created a custom 
          AI-powered workflow that maintains 95% accuracy while reducing processing time by 73%.
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-200">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
            <ClockIcon className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-2">73%</div>
          <p className="text-slate-600">Time Reduction</p>
          <p className="text-sm text-slate-500 mt-2">15min → 4min per scan</p>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-200">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
            <CpuChipIcon className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-2">8</div>
          <p className="text-slate-600">AI Agents Deployed</p>
          <p className="text-sm text-slate-500 mt-2">Custom-trained for your workflow</p>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-200">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-xl mb-4">
            <BeakerIcon className="w-6 h-6 text-orange-600" />
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-2">95%</div>
          <p className="text-slate-600">Accuracy Target</p>
          <p className="text-sm text-slate-500 mt-2">Sensitivity maintained</p>
        </div>
      </div>

      {/* Workflow Preview */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-12">
        <h3 className="text-2xl font-semibold text-slate-900 mb-6">Your Custom Workflow</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { name: 'Quality Check', time: '30s → 5s', type: 'ai', color: 'green' },
            { name: 'Lung Segmentation', time: '2min → 15s', type: 'ai-assisted', color: 'blue' },
            { name: 'Detection', time: '5min → 2min', type: 'collaborative', color: 'purple' },
            { name: 'Report Gen', time: '2min → 10s', type: 'ai', color: 'green' },
            { name: 'Final Review', time: '3min → 1min', type: 'human', color: 'orange' },
          ].map((step, index) => (
            <div key={index} className="relative">
              <div className={`p-4 rounded-xl border-2 text-center ${
                step.color === 'green' ? 'bg-green-50 border-green-200' :
                step.color === 'blue' ? 'bg-blue-50 border-blue-200' :
                step.color === 'purple' ? 'bg-purple-50 border-purple-200' :
                'bg-orange-50 border-orange-200'
              }`}>
                <div className={`text-sm font-medium mb-2 ${
                  step.color === 'green' ? 'text-green-800' :
                  step.color === 'blue' ? 'text-blue-800' :
                  step.color === 'purple' ? 'text-purple-800' :
                  'text-orange-800'
                }`}>
                  {step.name}
                </div>
                <div className="text-xs text-slate-600">{step.time}</div>
                <div className={`text-xs mt-1 px-2 py-1 rounded-full ${
                  step.color === 'green' ? 'bg-green-100 text-green-700' :
                  step.color === 'blue' ? 'bg-blue-100 text-blue-700' :
                  step.color === 'purple' ? 'bg-purple-100 text-purple-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {step.type}
                </div>
              </div>
              
              {index < 4 && (
                <div className="absolute top-1/2 -right-2 w-4 h-0.5 bg-slate-300 hidden md:block"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={handleScheduleDemo}
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
        >
          <CalendarIcon className="w-6 h-6 mr-3" />
          Schedule Demo
        </button>
        <p className="text-sm text-slate-600 mt-4">
          See your system processing real chest X-rays in 15 minutes
        </p>
      </div>
    </div>
  );

  const renderSchedulingStage = () => (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* System Summary */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-slate-900 mb-6">Your Custom AI System</h3>
          
          <div className="space-y-4 mb-8">
            {[
              '8 AI agents customized for pneumonia detection',
              '73% time reduction with maintained accuracy',
              'Intelligent sample prioritization',
              'Real-time confidence scoring',
              'Seamless workflow integration'
            ].map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircleIcon className="w-5 h-5 text-green-500" />
                <span className="text-slate-700">{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
            <blockquote className="italic text-slate-700 mb-3">
              "I've never seen AI understand our workflow so quickly"
            </blockquote>
            <cite className="text-sm text-slate-600">
              - Dr. Sarah Chen, Chief Radiologist
            </cite>
          </div>
        </div>

        {/* Calendar Widget */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-slate-900 mb-6">Schedule Your Demo</h3>
          
          {/* Mock Calendar */}
          <div className="grid grid-cols-7 gap-2 mb-6">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-xs font-medium text-slate-500 p-2">
                {day}
              </div>
            ))}
            
            {Array.from({ length: 35 }, (_, i) => {
              const day = i - 6;
              const isAvailable = day > 0 && day < 29 && ![6, 7, 13, 14, 20, 21, 27, 28].includes(day);
              const isSelected = day === 15;
              
              return (
                <button
                  key={i}
                  className={`h-10 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    day <= 0 ? 'text-slate-300 cursor-not-allowed' :
                    isSelected ? 'bg-blue-600 text-white' :
                    isAvailable ? 'text-slate-700 hover:bg-slate-100' :
                    'text-slate-300 cursor-not-allowed'
                  }`}
                  disabled={!isAvailable}
                >
                  {day > 0 ? day : ''}
                </button>
              );
            })}
          </div>
          
          {/* Time Slots */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM'].map((time) => (
              <button
                key={time}
                className="p-3 border border-slate-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors duration-200"
              >
                <div className="text-sm font-medium text-slate-900">{time}</div>
              </button>
            ))}
          </div>
          
          <button className="w-full py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 hover:shadow-lg transition-all duration-200">
            Confirm Demo
          </button>
          
          <p className="text-xs text-slate-600 mt-4 text-center">
            Your demo will show this system processing real chest X-rays
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {uploadState.stage === 'upload' && renderUploadZone()}
      {(uploadState.stage === 'analyzing' || uploadState.stage === 'generating') && renderAnalysisStage()}
      {uploadState.stage === 'results' && renderResultsStage()}
      {uploadState.stage === 'scheduling' && renderSchedulingStage()}
    </div>
  );
}