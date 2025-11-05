import React from 'react';
import { ShowcaseExperience, PlatformMode } from '../../ShowcaseApp';
import { 
  CloudArrowUpIcon,
  CogIcon,
  MagnifyingGlassIcon,
  SparklesIcon,
  RocketLaunchIcon,
  ArrowsPointingOutIcon,
  ArrowsPointingInIcon,
  GlobeAltIcon,
  CpuChipIcon,
  BoltIcon,
  BeakerIcon,
  CommandLineIcon,
  AcademicCapIcon,
  ChatBubbleBottomCenterTextIcon,
  FilmIcon,
  ArrowPathRoundedSquareIcon
} from '@heroicons/react/24/outline';

interface ShowcaseNavigationProps {
  currentExperience: ShowcaseExperience;
  onExperienceChange: (experience: ShowcaseExperience) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  platformMode: PlatformMode;
  onModeChange: (mode: PlatformMode) => void;
}

// The 4-Act Journey (Streamlined Flow)
const journeyExperiences = [
  {
    id: 'upload-extract' as ShowcaseExperience,
    title: 'Upload & Extract',
    subtitle: 'Act 1: Intelligence',
    icon: CloudArrowUpIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    id: 'agent-creation' as ShowcaseExperience,
    title: 'Create AI Agents',
    subtitle: 'Act 2: Magic',
    icon: SparklesIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  {
    id: 'workflow-builder' as ShowcaseExperience,
    title: 'Build Workflow',
    subtitle: 'Act 3: Design',
    icon: CogIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  {
    id: 'results' as ShowcaseExperience,
    title: 'See Results',
    subtitle: 'Act 4: Value',
    icon: BeakerIcon,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  }
];

// Feature Deep-Dives (Secondary Navigation)
const currentPlatformExperiences = [
  {
    id: 'smart-selection' as ShowcaseExperience,
    title: 'Smart Selection',
    subtitle: 'Active Learning',
    icon: MagnifyingGlassIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  {
    id: 'ai-assistance' as ShowcaseExperience,
    title: 'AI Assistance',
    subtitle: 'Real-time Help',
    icon: SparklesIcon,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
  {
    id: 'multi-modal' as ShowcaseExperience,
    title: 'Multi-Modal',
    subtitle: '5 Modalities',
    icon: GlobeAltIcon,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
  },
  {
    id: 'agents-arsenal' as ShowcaseExperience,
    title: '26 AI Agents',
    subtitle: 'Full Arsenal',
    icon: CpuChipIcon,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
  },
];

const advancedPlatformExperiences = [
  {
    id: 'meta-orchestration' as ShowcaseExperience,
    title: 'Meta-Orchestration',
    subtitle: 'AI Creating AI',
    icon: BeakerIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  {
    id: 'research-driven-creation' as ShowcaseExperience,
    title: 'Research AI',
    subtitle: 'SOTA Discovery',
    icon: MagnifyingGlassIcon,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
  },
  {
    id: 'human-ai-collaboration' as ShowcaseExperience,
    title: 'Human-AI Collab',
    subtitle: 'Attention Routing',
    icon: BoltIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  {
    id: 'autonomous-development' as ShowcaseExperience,
    title: 'Autonomous Dev',
    subtitle: '24/7 Creation',
    icon: CommandLineIcon,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
];

// New Innovative UX Approaches
const innovativeUXExperiences = [
  {
    id: 'research-intelligence' as ShowcaseExperience,
    title: 'Research Intelligence',
    subtitle: 'Live Research Stream',
    icon: AcademicCapIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    id: 'contextual-ai-assistant' as ShowcaseExperience,
    title: 'AI Pair Programming',
    subtitle: 'Context-Aware Help',
    icon: ChatBubbleBottomCenterTextIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  {
    id: 'immersive-theater' as ShowcaseExperience,
    title: 'Agent Creation Theater',
    subtitle: 'Cinematic Experience',
    icon: FilmIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  {
    id: 'platform-integration' as ShowcaseExperience,
    title: 'Platform Bridge',
    subtitle: 'Seamless Transition',
    icon: ArrowPathRoundedSquareIcon,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
  },
];

// Real Integration Experiences
const integrationExperiences = [
  {
    id: 'comprehensive-extraction' as ShowcaseExperience,
    title: 'Complete Pipeline',
    subtitle: 'Full Excel Integration',
    icon: ArrowPathRoundedSquareIcon,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
  },
  {
    id: 'live-integration' as ShowcaseExperience,
    title: 'Live Backend',
    subtitle: 'Real minimal-app API',
    icon: BoltIcon,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
  }
];

export function ShowcaseNavigation({
  currentExperience,
  onExperienceChange,
  isFullscreen,
  onToggleFullscreen,
  platformMode,
  onModeChange,
}: ShowcaseNavigationProps) {
  // Show different experiences based on platform mode
  const experiences = platformMode === 'current' ? journeyExperiences : 
                     platformMode === 'advanced' ? advancedPlatformExperiences :
                     platformMode === 'innovative' ? innovativeUXExperiences :
                     integrationExperiences;
  const isJourneyMode = platformMode === 'current';
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200 transition-all duration-300 ${
      isFullscreen ? '-translate-y-full' : 'translate-y-0'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <SparklesIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900">Agentic Quality</h1>
                <p className="text-xs text-slate-500">Premium AI Showcase</p>
              </div>
            </div>

            {/* Platform Mode Toggle */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => onModeChange('current')}
                className={`px-2 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  platformMode === 'current'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Current Platform
              </button>
              <button
                onClick={() => onModeChange('advanced')}
                className={`px-2 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  platformMode === 'advanced'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Advanced Vision
              </button>
              <button
                onClick={() => onModeChange('innovative')}
                className={`px-2 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  platformMode === 'innovative'
                    ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Innovative UX
              </button>
              <button
                onClick={() => onModeChange('integration')}
                className={`px-2 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  platformMode === 'integration'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Live Integration
              </button>
            </div>
          </div>

          {/* Experience Navigation */}
          <div className="flex items-center space-x-2">
            {experiences.map((exp) => {
              const Icon = exp.icon;
              const isActive = currentExperience === exp.id;
              
              return (
                <button
                  key={exp.id}
                  onClick={() => onExperienceChange(exp.id)}
                  className={`group relative px-4 py-2 rounded-xl border transition-all duration-200 ${
                    isActive
                      ? `${exp.bgColor} ${exp.borderColor} ${exp.color} shadow-sm`
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className={`w-4 h-4 ${isActive ? exp.color : 'text-slate-500'}`} />
                    <div className="text-left">
                      <div className={`text-sm font-medium ${isActive ? exp.color : 'text-slate-700'}`}>
                        {exp.title}
                      </div>
                      <div className="text-xs text-slate-500">
                        {exp.subtitle}
                      </div>
                    </div>
                  </div>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 ${exp.bgColor} rounded-full border-2 ${exp.borderColor}`} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Fullscreen Toggle */}
          <button
            onClick={onToggleFullscreen}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors duration-200"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? (
              <ArrowsPointingInIcon className="w-5 h-5" />
            ) : (
              <ArrowsPointingOutIcon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-4 flex space-x-1">
          {experiences.map((_, index) => {
            const isComplete = experiences.findIndex(exp => exp.id === currentExperience) > index;
            const isCurrent = experiences.findIndex(exp => exp.id === currentExperience) === index;
            
            return (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  isComplete
                    ? 'bg-green-500'
                    : isCurrent
                    ? 'bg-blue-500'
                    : 'bg-slate-200'
                }`}
              />
            );
          })}
        </div>
      </div>
    </nav>
  );
}