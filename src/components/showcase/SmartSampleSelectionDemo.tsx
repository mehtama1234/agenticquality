import React, { useState, useCallback, useEffect } from 'react';
import { 
  CloudArrowUpIcon,
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  SparklesIcon,
  EyeIcon,
  DocumentMagnifyingGlassIcon
} from '@heroicons/react/24/outline';

interface Sample {
  id: string;
  thumbnail: string;
  importance: 'high' | 'medium' | 'low' | 'routine';
  confidence: number;
  patientType: string;
  findings: string;
  explanation: string;
}

interface SelectionState {
  stage: 'upload' | 'analyzing' | 'selection' | 'results';
  progress: number;
  samplesProcessed: number;
  totalSamples: number;
}

const generateSampleData = (): Sample[] => {
  const sampleTypes = [
    { type: 'Elderly patient', findings: 'Subtle pneumonia pattern', importance: 'high' as const, confidence: 67 },
    { type: 'Pediatric case', findings: 'Atypical anatomy', importance: 'high' as const, confidence: 72 },
    { type: 'Multi-pathology', findings: 'Complex presentation', importance: 'high' as const, confidence: 58 },
    { type: 'Poor quality', findings: 'Scan artifacts', importance: 'medium' as const, confidence: 81 },
    { type: 'Standard adult', findings: 'Clear normal', importance: 'routine' as const, confidence: 96 },
    { type: 'Young adult', findings: 'Normal chest', importance: 'routine' as const, confidence: 98 },
    { type: 'Middle-aged', findings: 'Clear lungs', importance: 'routine' as const, confidence: 95 },
    { type: 'Adult male', findings: 'Normal findings', importance: 'low' as const, confidence: 89 },
  ];

  return Array.from({ length: 100 }, (_, i) => {
    const template = sampleTypes[i % sampleTypes.length];
    const importance = i < 8 ? 'high' : i < 25 ? 'medium' : i < 50 ? 'low' : 'routine';
    
    return {
      id: `sample-${i + 1}`,
      thumbnail: `🫁`, // Using emoji as placeholder
      importance,
      confidence: template.confidence + Math.random() * 10 - 5,
      patientType: template.type,
      findings: template.findings,
      explanation: getExplanation(importance, template.findings, template.type),
    };
  });
};

const getExplanation = (importance: string, findings: string, patientType: string): string => {
  const explanations = {
    high: `Complex ${findings.toLowerCase()} in ${patientType.toLowerCase()} requires expert evaluation for differential diagnosis`,
    medium: `${findings} detected - moderate uncertainty requires human validation`,
    low: `Standard case with ${findings.toLowerCase()} - routine validation recommended`,
    routine: `High confidence normal case - AI processing sufficient`,
  };
  
  return explanations[importance as keyof typeof explanations];
};

export function SmartSampleSelectionDemo() {
  const [selectionState, setSelectionState] = useState<SelectionState>({
    stage: 'upload',
    progress: 0,
    samplesProcessed: 0,
    totalSamples: 100,
  });
  const [samples, setSamples] = useState<Sample[]>([]);
  const [selectedSamples, setSelectedSamples] = useState<Sample[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'heatmap'>('grid');

  const startAnalysis = useCallback(() => {
    const sampleData = generateSampleData();
    setSamples(sampleData);
    
    setSelectionState({
      stage: 'analyzing',
      progress: 0,
      samplesProcessed: 0,
      totalSamples: 100,
    });

    // Simulate processing with progress
    const interval = setInterval(() => {
      setSelectionState(prev => {
        const newProcessed = Math.min(prev.samplesProcessed + 3, 100);
        const newProgress = (newProcessed / 100) * 100;
        
        if (newProcessed >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setSelectionState(prev => ({ ...prev, stage: 'selection' }));
            
            // Select important samples
            const importantSamples = sampleData
              .filter(s => s.importance === 'high')
              .slice(0, 5);
            setSelectedSamples(importantSamples);
            
            // Move to results after showing selection
            setTimeout(() => {
              setSelectionState(prev => ({ ...prev, stage: 'results' }));
            }, 2000);
          }, 500);
          
          return { ...prev, samplesProcessed: 100, progress: 100 };
        }
        
        return { ...prev, samplesProcessed: newProcessed, progress: newProgress };
      });
    }, 150);
  }, []);

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'high': return { bg: 'bg-red-100', border: 'border-red-300', text: 'text-red-800' };
      case 'medium': return { bg: 'bg-orange-100', border: 'border-orange-300', text: 'text-orange-800' };
      case 'low': return { bg: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-800' };
      case 'routine': return { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-800' };
      default: return { bg: 'bg-gray-100', border: 'border-gray-300', text: 'text-gray-800' };
    }
  };

  const renderUploadStage = () => (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
          Smart Sample Selection
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
          Watch our AI analyze 100 chest X-rays and intelligently select only the 5 cases 
          that actually need expert attention. Save 95% of review time.
        </p>
      </div>

      {/* Upload Demo Button */}
      <div className="text-center">
        <button
          onClick={startAnalysis}
          className="inline-flex items-center px-12 py-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-semibold rounded-2xl hover:from-purple-700 hover:to-blue-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
        >
          <CloudArrowUpIcon className="w-8 h-8 mr-4" />
          Analyze 100 Sample X-rays
        </button>
        <p className="text-sm text-slate-500 mt-4">
          Demo with synthetic chest X-ray data
        </p>
      </div>

      {/* Preview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <div className="text-center p-6 bg-white rounded-xl border border-slate-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">100</div>
          <div className="text-slate-600">Sample X-rays</div>
        </div>
        <div className="text-center p-6 bg-white rounded-xl border border-slate-200">
          <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
          <div className="text-slate-600">Cases for Review</div>
        </div>
        <div className="text-center p-6 bg-white rounded-xl border border-slate-200">
          <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
          <div className="text-slate-600">Time Saved</div>
        </div>
      </div>
    </div>
  );

  const renderAnalyzingStage = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Analyzing Importance and Complexity
        </h2>
        <p className="text-lg text-slate-600">
          Our AI is evaluating each X-ray for diagnostic complexity and uncertainty
        </p>
      </div>

      {/* Progress Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <MagnifyingGlassIcon className="w-6 h-6 text-blue-600" />
            <span className="text-lg font-semibold text-slate-900">
              Processing Samples
            </span>
          </div>
          <div className="text-sm text-slate-600">
            {selectionState.samplesProcessed} / {selectionState.totalSamples} analyzed
          </div>
        </div>
        
        <div className="w-full bg-slate-200 rounded-full h-4 mb-4">
          <div 
            className="bg-gradient-to-r from-purple-500 to-blue-600 h-4 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${selectionState.progress}%` }}
          />
        </div>
        
        <div className="text-center text-2xl font-bold text-slate-900">
          {Math.round(selectionState.progress)}% Complete
        </div>
      </div>

      {/* Sample Grid with Heatmap */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-slate-900">
            Importance Analysis
          </h3>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                viewMode === 'grid' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode('heatmap')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                viewMode === 'heatmap' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Heatmap
            </button>
          </div>
        </div>

        {/* Sample Grid */}
        <div className="grid grid-cols-10 gap-2 mb-6">
          {samples.slice(0, selectionState.samplesProcessed).map((sample) => {
            const colors = getImportanceColor(sample.importance);
            return (
              <div
                key={sample.id}
                className={`aspect-square rounded-lg border-2 ${colors.border} ${colors.bg} 
                  flex items-center justify-center text-sm font-medium transition-all duration-300
                  ${viewMode === 'heatmap' ? 'opacity-80' : 'hover:scale-105'}`}
                title={`${sample.patientType}: ${sample.findings} (${Math.round(sample.confidence)}% confidence)`}
              >
                {sample.importance === 'high' ? '🔴' : 
                 sample.importance === 'medium' ? '🟡' : 
                 sample.importance === 'low' ? '🟢' : '⚪'}
              </div>
            );
          })}
          
          {/* Empty slots for unprocessed samples */}
          {Array.from({ length: selectionState.totalSamples - selectionState.samplesProcessed }, (_, i) => (
            <div key={`empty-${i}`} className="aspect-square bg-slate-100 rounded-lg border-2 border-slate-200" />
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
            <span className="text-slate-700">High Importance ({samples.filter(s => s.importance === 'high').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-orange-100 border border-orange-300 rounded"></div>
            <span className="text-slate-700">Medium ({samples.filter(s => s.importance === 'medium').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded"></div>
            <span className="text-slate-700">Review ({samples.filter(s => s.importance === 'low').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
            <span className="text-slate-700">Routine ({samples.filter(s => s.importance === 'routine').length})</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSelectionStage = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <SparklesIcon className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Intelligent Selection Complete
        </h2>
        <p className="text-lg text-slate-600">
          AI has selected the 5 most important cases requiring expert attention
        </p>
      </div>

      {/* Selected Cases */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {selectedSamples.map((sample, index) => (
          <div
            key={sample.id}
            className="bg-white border-2 border-red-300 rounded-2xl p-6 shadow-lg animate-fadeIn"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="text-center mb-4">
              <div className="text-6xl mb-3">🫁</div>
              <div className="text-sm font-medium text-red-700 bg-red-100 px-3 py-1 rounded-full">
                Case {index + 1}
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="text-xs font-medium text-slate-600 mb-1">Patient Type</div>
                <div className="text-sm text-slate-900">{sample.patientType}</div>
              </div>
              
              <div>
                <div className="text-xs font-medium text-slate-600 mb-1">Key Finding</div>
                <div className="text-sm text-slate-900">{sample.findings}</div>
              </div>
              
              <div>
                <div className="text-xs font-medium text-slate-600 mb-1">AI Confidence</div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${sample.confidence}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-slate-900">
                    {Math.round(sample.confidence)}%
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-red-50 rounded-lg">
              <div className="text-xs font-medium text-red-800 mb-1">Why Selected:</div>
              <div className="text-xs text-red-700 leading-relaxed">
                {sample.explanation}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderResultsStage = () => (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <CheckCircleIcon className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-4xl font-bold text-slate-900 mb-4">
          Massive Time Savings Achieved
        </h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
          Instead of reviewing all 100 cases manually, focus your expertise 
          on the 5 cases that actually need human judgment.
        </p>
      </div>

      {/* Time Comparison */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 mb-12 text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">25 hours</div>
            <div className="text-green-100">Traditional Manual Review</div>
            <div className="text-sm text-green-200 mt-1">All 100 cases × 15 min each</div>
          </div>
          
          <div className="flex items-center justify-center">
            <div className="text-8xl font-bold">→</div>
          </div>
          
          <div>
            <div className="text-4xl font-bold mb-2">75 minutes</div>
            <div className="text-green-100">AI-Guided Review</div>
            <div className="text-sm text-green-200 mt-1">5 important cases × 15 min each</div>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <div className="text-6xl font-bold mb-2">95%</div>
          <div className="text-xl">Time Reduction</div>
        </div>
      </div>

      {/* Key Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-4">
            <EyeIcon className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Expert Focus</h3>
          <p className="text-slate-600">
            Spend time on complex cases that actually need your brain, 
            not routine screenings.
          </p>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-4">
            <ClockIcon className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Faster Throughput</h3>
          <p className="text-slate-600">
            Process 5x more cases per day while maintaining 
            the same diagnostic quality.
          </p>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
            <DocumentMagnifyingGlassIcon className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-3">Higher Satisfaction</h3>
          <p className="text-slate-600">
            More intellectually challenging work, less 
            repetitive routine checking.
          </p>
        </div>
      </div>

      {/* Selected Cases Summary */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8">
        <h3 className="text-2xl font-semibold text-slate-900 mb-6 text-center">
          Your 5 Selected Cases for Expert Review
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {selectedSamples.map((sample, index) => (
            <div key={sample.id} className="text-center p-4 bg-slate-50 rounded-xl">
              <div className="text-3xl mb-2">🫁</div>
              <div className="text-sm font-medium text-slate-900 mb-1">
                Case {index + 1}
              </div>
              <div className="text-xs text-slate-600">
                {sample.patientType}
              </div>
              <div className="text-xs text-red-600 mt-2 font-medium">
                {Math.round(sample.confidence)}% confidence
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-6">
          <p className="text-slate-600">
            <strong>Total expert time needed:</strong> 75 minutes instead of 25 hours
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {selectionState.stage === 'upload' && renderUploadStage()}
      {selectionState.stage === 'analyzing' && renderAnalyzingStage()}
      {selectionState.stage === 'selection' && renderSelectionStage()}
      {selectionState.stage === 'results' && renderResultsStage()}
    </div>
  );
}