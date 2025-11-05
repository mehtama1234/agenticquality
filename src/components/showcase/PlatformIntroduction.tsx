import React, { useState, useEffect } from 'react';
import {
  DocumentTextIcon,
  ClockIcon,
  ChartBarIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
  UserGroupIcon,
  BoltIcon,
  CloudArrowUpIcon,
  PlayIcon
} from '@heroicons/react/24/outline';

interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, value, label, color }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300">
    <div className={`w-12 h-12 ${color} bg-opacity-10 rounded-lg flex items-center justify-center mb-4`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
    <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
    <div className="text-sm text-gray-600">{label}</div>
  </div>
);

interface PainPointProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PainPoint: React.FC<PainPointProps> = ({ title, description, icon: Icon }) => (
  <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-red-50 transition-colors">
    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
      <Icon className="w-5 h-5 text-red-600" />
    </div>
    <div>
      <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  </div>
);

interface SolutionFeatureProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const SolutionFeature: React.FC<SolutionFeatureProps> = ({ title, description, icon: Icon, color }) => (
  <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow">
    <div className={`w-12 h-12 ${color} bg-opacity-10 rounded-lg flex items-center justify-center mb-4`}>
      <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
    </div>
    <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

interface PlatformIntroductionProps {
  onGetStarted: () => void;
}

export function PlatformIntroduction({ onGetStarted }: PlatformIntroductionProps) {
  const [currentStat, setCurrentStat] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const stats = [
    { icon: ClockIcon, value: '70-75%', label: 'Time Reduction', color: 'bg-blue-600' },
    { icon: ArrowTrendingUpIcon, value: '5x', label: 'Scale Increase', color: 'bg-green-600' },
    { icon: ChartBarIcon, value: '90%', label: 'Volume Reduction', color: 'bg-purple-600' },
    { icon: CheckCircleIcon, value: '95%+', label: 'Quality Maintained', color: 'bg-indigo-600' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const painPoints = [
    {
      title: 'Manual Annotation Bottleneck',
      description: '60% of time spent on repetitive, low-value tasks',
      icon: ClockIcon
    },
    {
      title: 'Scaling Challenges',
      description: 'Linear cost increase with volume, limited by human resources',
      icon: UserGroupIcon
    },
    {
      title: 'Inconsistent Quality',
      description: 'Human fatigue and subjective interpretation affect accuracy',
      icon: ChartBarIcon
    },
    {
      title: 'Slow Time to Market',
      description: 'Weeks to months for large-scale annotation projects',
      icon: ArrowTrendingUpIcon
    }
  ];

  const solutionFeatures = [
    {
      title: 'Guideline Intelligence',
      description: 'AI understands your annotation requirements automatically',
      icon: SparklesIcon,
      color: 'bg-purple-600'
    },
    {
      title: 'AI Agent Creation',
      description: 'Custom AI agents created specifically for your needs',
      icon: BoltIcon,
      color: 'bg-blue-600'
    },
    {
      title: 'Smart Workflows',
      description: 'Intelligent routing and active learning optimization',
      icon: ChartBarIcon,
      color: 'bg-green-600'
    },
    {
      title: 'Human-AI Collaboration',
      description: 'Experts focus on high-value decisions only',
      icon: UserGroupIcon,
      color: 'bg-indigo-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5" />
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mb-6">
              <SparklesIcon className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Transform Your Annotation Guidelines into
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mt-2">
                AI-Powered Workflows
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Upload your guidelines and watch as AI agents are automatically created, 
              workflows are built, and your annotation process is transformed with 70% time reduction.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex justify-center space-x-4 mb-12">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
              >
                <CloudArrowUpIcon className="w-6 h-6" />
                <span>Upload Your Guidelines</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsPlaying(true)}
                className="px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2 border border-gray-200"
              >
                <PlayIcon className="w-6 h-6" />
                <span>Watch 2-Min Demo</span>
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`transform transition-all duration-500 ${
                    currentStat === index ? 'scale-105' : 'scale-100 opacity-80'
                  }`}
                >
                  <StatCard {...stat} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Problem Section */}
      <div className="bg-gradient-to-b from-red-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Annotation Challenge
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Current annotation processes are slow, expensive, and don't scale
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {painPoints.map((point, index) => (
              <PainPoint key={index} {...point} />
            ))}
          </div>

          <div className="mt-12 bg-red-100 border-l-4 border-red-600 p-6 rounded-lg max-w-3xl mx-auto">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <ChartBarIcon className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h4 className="font-semibold text-red-900 mb-2">The Result?</h4>
                <p className="text-red-800">
                  Organizations spend <span className="font-bold">$10B+ annually</span> on manual annotation,
                  with <span className="font-bold">60-70% of AI project time</span> consumed by data labeling.
                  This bottleneck delays model deployment by weeks or months.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Solution Section */}
      <div className="bg-gradient-to-b from-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Agentic Quality Solution
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              AI agents that understand your guidelines and create intelligent workflows automatically
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {solutionFeatures.map((feature, index) => (
              <SolutionFeature key={index} {...feature} />
            ))}
          </div>

          {/* Process Flow */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Your Journey in 5 Simple Steps
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 md:space-x-4">
              {[
                { step: '1', title: 'Upload', desc: 'Your guidelines', icon: CloudArrowUpIcon },
                { step: '2', title: 'Extract', desc: 'Requirements', icon: DocumentTextIcon },
                { step: '3', title: 'Create', desc: 'AI agents', icon: SparklesIcon },
                { step: '4', title: 'Build', desc: 'Workflows', icon: ChartBarIcon },
                { step: '5', title: 'Deploy', desc: 'Production', icon: CheckCircleIcon }
              ].map((item, index) => (
                <React.Fragment key={index}>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-3">
                      {item.step}
                    </div>
                    <item.icon className="w-8 h-8 text-gray-600 mb-2" />
                    <div className="font-semibold text-gray-900">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.desc}</div>
                  </div>
                  {index < 4 && (
                    <ArrowRightIcon className="w-6 h-6 text-gray-400 hidden md:block" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ROI Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-12 text-white">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Transform Your Annotation Process?
              </h2>
              <p className="text-xl opacity-90">
                Join leading organizations already saving 70% of their annotation time
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">2 Minutes</div>
                <div className="text-sm opacity-80">To upload guidelines</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">5 Minutes</div>
                <div className="text-sm opacity-80">To see your workflow</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">70% Faster</div>
                <div className="text-sm opacity-80">Annotation completion</div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={onGetStarted}
                className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
              >
                <span>Start Your Journey</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Video Modal (placeholder) */}
      {isPlaying && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Platform Demo</h3>
              <button
                onClick={() => setIsPlaying(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <PlayIcon className="w-20 h-20 text-gray-400" />
              <span className="ml-4 text-gray-600">Demo video would play here</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}