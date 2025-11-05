import React, { useState, useEffect } from 'react';
import { 
  PhotoIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  MicrophoneIcon,
  HandRaisedIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  SparklesIcon,
  EyeIcon,
  CurrencyDollarIcon,
  HeartIcon
} from '@heroicons/react/24/outline';

interface ModalityState {
  activeModality: string;
  activeDemo: string;
  progress: number;
  results: any;
}

const modalities = [
  {
    id: 'medical',
    name: 'Medical Imaging',
    icon: HeartIcon,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    demos: [
      { 
        id: 'xray', 
        name: 'Chest X-Ray Analysis',
        time: '15 min → 4 min',
        accuracy: '98.5%',
        reduction: '73%'
      },
      { 
        id: 'ct', 
        name: 'CT Scan Segmentation',
        time: '25 min → 7 min',
        accuracy: '97.2%',
        reduction: '72%'
      },
      { 
        id: 'mri', 
        name: 'MRI Tumor Detection',
        time: '30 min → 8 min',
        accuracy: '96.8%',
        reduction: '73%'
      }
    ]
  },
  {
    id: 'financial',
    name: 'Financial Documents',
    icon: CurrencyDollarIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    demos: [
      { 
        id: 'invoice', 
        name: 'Invoice Processing',
        time: '10 min → 2 min',
        accuracy: '99.2%',
        reduction: '80%'
      },
      { 
        id: 'receipt', 
        name: 'Receipt Extraction',
        time: '8 min → 1.5 min',
        accuracy: '98.8%',
        reduction: '81%'
      },
      { 
        id: 'statement', 
        name: 'Bank Statements',
        time: '12 min → 3 min',
        accuracy: '99.5%',
        reduction: '75%'
      }
    ]
  },
  {
    id: 'support',
    name: 'Customer Support',
    icon: ChatBubbleLeftRightIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    demos: [
      { 
        id: 'chat', 
        name: 'Live Chat Analysis',
        time: '5 min → 1.5 min',
        accuracy: '94.5%',
        reduction: '70%'
      },
      { 
        id: 'email', 
        name: 'Email Categorization',
        time: '3 min → 45 sec',
        accuracy: '96.2%',
        reduction: '75%'
      },
      { 
        id: 'voice', 
        name: 'Voice Sentiment',
        time: '7 min → 2 min',
        accuracy: '92.8%',
        reduction: '71%'
      }
    ]
  },
  {
    id: 'speech',
    name: 'Speech & Transcription',
    icon: MicrophoneIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    demos: [
      { 
        id: 'medical-dictation', 
        name: 'Medical Dictation',
        time: '20 min → 5 min',
        accuracy: '97.5%',
        reduction: '75%'
      },
      { 
        id: 'meeting', 
        name: 'Meeting Transcription',
        time: '45 min → 10 min',
        accuracy: '95.8%',
        reduction: '78%'
      },
      { 
        id: 'podcast', 
        name: 'Podcast Diarization',
        time: '60 min → 15 min',
        accuracy: '94.2%',
        reduction: '75%'
      }
    ]
  },
  {
    id: 'vision',
    name: 'Computer Vision',
    icon: EyeIcon,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    demos: [
      { 
        id: 'gesture', 
        name: 'Hand Gesture (21-point)',
        time: '8 min → 2 min',
        accuracy: '96.5%',
        reduction: '75%'
      },
      { 
        id: 'object', 
        name: 'Object Detection',
        time: '5 min → 1 min',
        accuracy: '98.2%',
        reduction: '80%'
      },
      { 
        id: 'face', 
        name: 'Face Recognition',
        time: '3 min → 30 sec',
        accuracy: '99.1%',
        reduction: '83%'
      }
    ]
  }
];

// Simulated analysis results for each modality
const getAnalysisResults = (modalityId: string, demoId: string) => {
  const results: Record<string, any> = {
    'medical-xray': {
      findings: ['No pneumonia detected', 'Clear lung fields', 'Normal cardiac silhouette'],
      confidence: 98.5,
      processingTime: '4.2 min',
      samplesProcessed: 127
    },
    'financial-invoice': {
      extracted: {
        vendor: 'Acme Corp',
        amount: '$12,450.00',
        date: '2025-01-15',
        lineItems: 8
      },
      confidence: 99.2,
      processingTime: '2.1 min',
      fieldsExtracted: 24
    },
    'support-chat': {
      sentiment: 'Neutral → Positive',
      category: 'Technical Support',
      priority: 'Medium',
      suggestedResponse: 'Template #42',
      confidence: 94.5,
      processingTime: '1.5 min'
    },
    'speech-medical-dictation': {
      transcript: 'Patient presents with acute onset of...',
      medicalTerms: 12,
      drugNames: 3,
      accuracy: 97.5,
      processingTime: '5.1 min',
      wordsTranscribed: 342
    },
    'vision-gesture': {
      gestureDetected: 'Peace Sign',
      keypoints: 21,
      trackingQuality: 'Excellent',
      fps: 60,
      confidence: 96.5,
      processingTime: '2.0 min'
    }
  };

  const key = `${modalityId}-${demoId}`;
  return results[key] || results['medical-xray'];
};

export function MultiModalCapabilities() {
  const [state, setState] = useState<ModalityState>({
    activeModality: 'medical',
    activeDemo: 'xray',
    progress: 0,
    results: null
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const activeModalityData = modalities.find(m => m.id === state.activeModality);
  const activeDemoData = activeModalityData?.demos.find(d => d.id === state.activeDemo);

  const handleModalityChange = (modalityId: string) => {
    const modality = modalities.find(m => m.id === modalityId);
    if (modality) {
      setState({
        activeModality: modalityId,
        activeDemo: modality.demos[0].id,
        progress: 0,
        results: null
      });
      setShowComparison(false);
    }
  };

  const handleDemoChange = (demoId: string) => {
    setState(prev => ({
      ...prev,
      activeDemo: demoId,
      progress: 0,
      results: null
    }));
    setShowComparison(false);
  };

  const runDemo = () => {
    setIsProcessing(true);
    setState(prev => ({ ...prev, progress: 0, results: null }));

    // Simulate processing
    const interval = setInterval(() => {
      setState(prev => {
        if (prev.progress >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          return {
            ...prev,
            progress: 100,
            results: getAnalysisResults(state.activeModality, state.activeDemo)
          };
        }
        return { ...prev, progress: prev.progress + 10 };
      });
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 px-8 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Multi-Modal AI Capabilities
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Experience our comprehensive AI platform handling 5 different modalities with 
            <span className="font-semibold text-blue-600"> 70-75% time reduction</span> across all domains
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
            <div className="text-slate-600">Modalities</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">15</div>
            <div className="text-slate-600">Use Cases</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">75%</div>
            <div className="text-slate-600">Avg. Time Saved</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">97%</div>
            <div className="text-slate-600">Avg. Accuracy</div>
          </div>
        </div>

        {/* Modality Selector */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Select Modality</h2>
          
          <div className="grid grid-cols-5 gap-4 mb-8">
            {modalities.map((modality) => {
              const Icon = modality.icon;
              const isActive = state.activeModality === modality.id;
              
              return (
                <button
                  key={modality.id}
                  onClick={() => handleModalityChange(modality.id)}
                  className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                    isActive 
                      ? `${modality.bgColor} ${modality.borderColor} shadow-lg scale-105`
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <Icon className={`w-8 h-8 mx-auto mb-3 ${
                    isActive ? modality.color : 'text-slate-500'
                  }`} />
                  <div className={`text-sm font-medium ${
                    isActive ? 'text-slate-900' : 'text-slate-600'
                  }`}>
                    {modality.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Demo Selector */}
          {activeModalityData && (
            <div className="mb-8">
              <h3 className="text-lg font-medium text-slate-900 mb-4">Choose Demo</h3>
              <div className="grid grid-cols-3 gap-4">
                {activeModalityData.demos.map((demo) => {
                  const isActive = state.activeDemo === demo.id;
                  
                  return (
                    <button
                      key={demo.id}
                      onClick={() => handleDemoChange(demo.id)}
                      className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                        isActive
                          ? `${activeModalityData.bgColor} ${activeModalityData.borderColor} shadow-md`
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-medium text-slate-900 mb-2">{demo.name}</div>
                      <div className="text-sm text-slate-600 space-y-1">
                        <div className="flex items-center gap-2">
                          <ClockIcon className="w-4 h-4" />
                          <span>{demo.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <ChartBarIcon className="w-4 h-4" />
                          <span className="text-green-600 font-medium">{demo.reduction} faster</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Run Demo Button */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={runDemo}
              disabled={isProcessing}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
                isProcessing
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:scale-105'
              }`}
            >
              {isProcessing ? 'Processing...' : 'Run Demo'}
            </button>

            <button
              onClick={() => setShowComparison(!showComparison)}
              className="px-6 py-3 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {showComparison ? 'Hide' : 'Show'} Before/After
            </button>
          </div>

          {/* Progress Bar */}
          {isProcessing && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Processing with AI</span>
                <span className="text-sm text-slate-600">{state.progress}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Results Display */}
          {state.results && (
            <div className={`rounded-xl p-6 ${activeModalityData?.bgColor} ${activeModalityData?.borderColor} border-2`}>
              <div className="flex items-center gap-2 mb-4">
                <CheckCircleIcon className="w-6 h-6 text-green-600" />
                <h3 className="text-lg font-semibold text-slate-900">Analysis Complete</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">Results</h4>
                  <div className="space-y-2 text-sm text-slate-600">
                    {Object.entries(state.results).slice(0, 4).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                        <span className="font-medium">
                          {typeof value === 'object' ? JSON.stringify(value).substring(0, 30) + '...' : value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">Performance</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Time Saved:</span>
                      <span className="font-medium text-green-600">{activeDemoData?.reduction}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Accuracy:</span>
                      <span className="font-medium text-blue-600">{activeDemoData?.accuracy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Processing Time:</span>
                      <span className="font-medium text-purple-600">{state.results.processingTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Before/After Comparison */}
          {showComparison && activeDemoData && (
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                <h4 className="font-semibold text-red-900 mb-4">❌ Before (Manual)</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-red-700">
                    <ClockIcon className="w-5 h-5" />
                    <span>{activeDemoData.time.split(' → ')[0]} per task</span>
                  </div>
                  <div className="text-sm text-red-600">
                    • 60% time on routine tasks<br/>
                    • High cognitive load<br/>
                    • Inconsistent quality<br/>
                    • Limited scale
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                <h4 className="font-semibold text-green-900 mb-4">✅ After (AI-Augmented)</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-green-700">
                    <SparklesIcon className="w-5 h-5" />
                    <span>{activeDemoData.time.split(' → ')[1]} per task</span>
                  </div>
                  <div className="text-sm text-green-600">
                    • 80% time on expert decisions<br/>
                    • AI handles routine work<br/>
                    • Consistent high quality<br/>
                    • 5x scale capacity
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}