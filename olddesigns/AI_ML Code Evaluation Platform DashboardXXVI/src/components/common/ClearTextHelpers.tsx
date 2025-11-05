import React from 'react';
import { HelpCircle, Info } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

// Clear, user-friendly view titles and descriptions
export const VIEW_TITLES = {
  'overview': {
    title: 'Dashboard',
    subtitle: 'Your code quality overview',
    description: 'See the health of your code at a glance with key metrics and recent analysis results.'
  },
  'task-selector': {
    title: 'Start Analysis',
    subtitle: 'Choose what to analyze',
    description: 'Select the type of code analysis you need, from bug detection to performance optimization.'
  },
  'cost-analysis': {
    title: 'Cost Analysis',
    subtitle: 'Track analysis costs',
    description: 'Monitor how much you\'re spending on code analysis and find ways to optimize costs.'
  },
  'analyzer-dashboard': {
    title: 'Analysis Tools',
    subtitle: 'Manage your analyzers',
    description: 'Configure and monitor the automated tools that scan your code for issues.'
  },
  'quality-health': {
    title: 'Code Health',
    subtitle: 'Overall quality metrics',
    description: 'Track your code\'s maintainability, reliability, and overall technical health.'
  },
  'style-guide': {
    title: 'Design Standards',
    subtitle: 'UI consistency guide',
    description: 'Reference for consistent typography, colors, and component styling across the platform.'
  },
  'model-selection': {
    title: 'AI Models',
    subtitle: 'Choose analysis models',
    description: 'Select and configure AI models for different types of code analysis and recommendations.'
  },
  'performance-observatory': {
    title: 'Performance Monitor',
    subtitle: 'Code performance tracking',
    description: 'Monitor how your code performs and identify bottlenecks that slow down your application.'
  },
  'cost-dashboard': {
    title: 'Cost Dashboard',
    subtitle: 'Detailed cost breakdown',
    description: 'Comprehensive view of all analysis costs with trends and optimization recommendations.'
  },
  'reality-check': {
    title: 'Reality Check',
    subtitle: 'Validate analysis results',
    description: 'Cross-check automated analysis results with real-world testing and user feedback.'
  },
  'advanced-viz': {
    title: 'Data Visualization',
    subtitle: 'Advanced charts and graphs',
    description: 'Explore your code metrics through interactive visualizations and custom reports.'
  },
  'question-explorer': {
    title: 'Code Questions',
    subtitle: 'Ask about your code',
    description: 'Get answers to specific questions about your codebase using AI-powered analysis.'
  },
  'unified-dashboard': {
    title: 'Unified View',
    subtitle: 'All metrics in one place',
    description: 'Comprehensive dashboard showing all your code analysis results and trends.'
  },
  'error-analysis': {
    title: 'Error Analysis',
    subtitle: 'Bug detection and fixes',
    description: 'Identify, categorize, and get automated suggestions for fixing code errors.'
  },
  'pattern-intelligence': {
    title: 'Code Patterns',
    subtitle: 'Pattern recognition',
    description: 'Discover coding patterns, anti-patterns, and architectural insights in your codebase.'
  },
  'benchmarks': {
    title: 'Benchmarks',
    subtitle: 'Performance comparisons',
    description: 'Compare your code\'s performance against industry standards and similar projects.'
  },
  'curation': {
    title: 'Code Curation',
    subtitle: 'Quality code selection',
    description: 'Identify and curate high-quality code examples for training future AI models.'
  },
  'assessment': {
    title: 'Code Assessment',
    subtitle: 'Comprehensive evaluation',
    description: 'Get detailed assessments of code quality, security, and maintainability.'
  },
  'code-intelligence': {
    title: 'Code Intelligence',
    subtitle: 'AI-powered insights',
    description: 'Advanced AI analysis providing deep insights into code structure and quality.'
  },
  'feedback-loop': {
    title: 'Feedback Loop',
    subtitle: 'Continuous improvement',
    description: 'Track how code quality improves over time based on analysis recommendations.'
  },
  '6d-analysis': {
    title: '6D Analysis',
    subtitle: 'Multi-dimensional view',
    description: 'Analyze code across six key dimensions: functionality, reliability, usability, efficiency, maintainability, and portability.'
  },
  'code-analysis-panel': {
    title: 'Analysis Panel',
    subtitle: 'Detailed code review',
    description: 'In-depth analysis panel showing line-by-line code quality insights and recommendations.'
  },
  'pattern-dashboard': {
    title: 'Pattern Dashboard',
    subtitle: 'Code pattern overview',
    description: 'Overview of coding patterns found in your project with recommendations for improvements.'
  },
  'benchmark-suite': {
    title: 'Benchmark Suite',
    subtitle: 'Performance test suite',
    description: 'Comprehensive performance testing suite with industry-standard benchmarks.'
  },
  'deep-code-showcase': {
    title: 'Code Showcase',
    subtitle: 'Best practices examples',
    description: 'Showcase of well-written code examples and best practices from your project.'
  },
  'system-architecture': {
    title: 'Architecture View',
    subtitle: 'System structure analysis',
    description: 'Visual representation of your system\'s architecture and component relationships.'
  },
  'data-flow': {
    title: 'Data Flow',
    subtitle: 'Information flow analysis',
    description: 'Track how data flows through your application and identify potential bottlenecks.'
  },
  'error-boundary-demo': {
    title: 'Error Handling Demo',
    subtitle: 'Error boundary examples',
    description: 'Demonstration of robust error handling patterns and fallback strategies.'
  },
  'cost-optimization': {
    title: 'Cost Optimization',
    subtitle: 'Reduce analysis costs',
    description: 'Tools and recommendations for optimizing your code analysis spending.'
  },
  'settings': {
    title: 'Settings',
    subtitle: 'Configure your preferences',
    description: 'Customize your analysis preferences, notifications, and account settings.'
  },
  'help': {
    title: 'Help & Support',
    subtitle: 'Get assistance',
    description: 'Documentation, tutorials, and support resources to help you use the platform effectively.'
  }
} as const;

// Clear action button labels with explanations
export const ACTION_LABELS = {
  'start-project': {
    label: 'Start Analysis',
    explanation: 'Begin analyzing your code repository'
  },
  'fix-issue': {
    label: 'Fix Issue',
    explanation: 'Apply automated fix for this problem'
  },
  'view-details': {
    label: 'View Details',
    explanation: 'See complete information about this item'
  },
  'run-analyzer': {
    label: 'Run Analyzer',
    explanation: 'Start this analysis tool on your code'
  },
  'save-changes': {
    label: 'Save Changes',
    explanation: 'Apply your configuration changes'
  },
  'export-data': {
    label: 'Export Report',
    explanation: 'Download analysis results as a file'
  },
  'refresh-data': {
    label: 'Refresh Data',
    explanation: 'Get the latest analysis results'
  },
  'configure-tool': {
    label: 'Configure Tool',
    explanation: 'Customize this analyzer\'s settings'
  }
} as const;

// Technical term explanations
export const TECH_EXPLANATIONS = {
  'cyclomatic-complexity': 'A measure of how many different paths your code can take. Lower numbers mean simpler, more maintainable code.',
  'code-coverage': 'The percentage of your code that is tested by automated tests. Higher coverage means fewer untested bugs.',
  'maintainability-index': 'A score from 0-100 indicating how easy your code is to maintain. Higher scores are better.',
  'technical-debt': 'Code issues that slow down development. Like financial debt, it accumulates interest over time.',
  'code-smell': 'Code that works but could be written better. These hint at deeper design problems.',
  'refactoring': 'Improving code structure without changing what it does. Like organizing a messy room.',
  'api-rate-limit': 'The maximum number of requests you can make to a service per time period.',
  'latency': 'The delay between making a request and getting a response. Lower is better.',
  'throughput': 'How many operations can be processed per second. Higher is better.',
  'memory-leak': 'When your program uses more and more memory over time, eventually slowing down or crashing.'
} as const;

interface TechTermProps {
  term: keyof typeof TECH_EXPLANATIONS;
  children: React.ReactNode;
}

export function TechTerm({ term, children }: TechTermProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="border-b border-dotted border-muted-foreground cursor-help">
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">
          <p>{TECH_EXPLANATIONS[term]}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

interface ContextualHelpProps {
  title: string;
  description: string;
  tips?: string[];
}

export function ContextualHelp({ title, description, tips }: ContextualHelpProps) {
  return (
    <Card className="border-l-4 border-l-primary bg-primary/5">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-primary" />
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        <CardDescription className="text-sm">
          {description}
        </CardDescription>
      </CardHeader>
      {tips && tips.length > 0 && (
        <CardContent className="pt-0">
          <div className="space-y-2">
            <p className="text-sm font-medium">Quick Tips:</p>
            <ul className="space-y-1">
              {tips.map((tip, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <Badge variant="outline" className="text-xs px-1 py-0 mt-0.5 flex-shrink-0">
                    {index + 1}
                  </Badge>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

interface ClearDescriptionProps {
  title: string;
  description: string;
  category?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
}

export function ClearDescription({ title, description, category, difficulty }: ClearDescriptionProps) {
  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-success text-success-foreground';
      case 'intermediate': return 'bg-warning text-warning-foreground';
      case 'advanced': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <h2 className="text-lg font-medium">{title}</h2>
        {category && (
          <Badge variant="outline">{category}</Badge>
        )}
        {difficulty && (
          <Badge className={getDifficultyColor(difficulty)}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </Badge>
        )}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

// Progressive disclosure for complex features
interface ProgressiveDisclosureProps {
  basicInfo: {
    title: string;
    description: string;
  };
  detailedInfo?: {
    title: string;
    description: string;
    examples?: string[];
  };
  expertInfo?: {
    title: string;
    description: string;
    technicalDetails?: string;
  };
}

export function ProgressiveDisclosure({ basicInfo, detailedInfo, expertInfo }: ProgressiveDisclosureProps) {
  const [level, setLevel] = React.useState<'basic' | 'detailed' | 'expert'>('basic');

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setLevel('basic')}
          className={`px-3 py-1 text-xs rounded-full transition-colors ${
            level === 'basic' 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          Simple
        </button>
        {detailedInfo && (
          <button
            onClick={() => setLevel('detailed')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              level === 'detailed' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            Detailed
          </button>
        )}
        {expertInfo && (
          <button
            onClick={() => setLevel('expert')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              level === 'expert' 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            Expert
          </button>
        )}
      </div>

      <div className="space-y-3">
        {level === 'basic' && (
          <ClearDescription
            title={basicInfo.title}
            description={basicInfo.description}
            difficulty="beginner"
          />
        )}

        {level === 'detailed' && detailedInfo && (
          <div className="space-y-3">
            <ClearDescription
              title={detailedInfo.title}
              description={detailedInfo.description}
              difficulty="intermediate"
            />
            {detailedInfo.examples && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Examples:</p>
                <ul className="space-y-1">
                  {detailedInfo.examples.map((example, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      • {example}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {level === 'expert' && expertInfo && (
          <div className="space-y-3">
            <ClearDescription
              title={expertInfo.title}
              description={expertInfo.description}
              difficulty="advanced"
            />
            {expertInfo.technicalDetails && (
              <div className="p-3 bg-muted/50 rounded text-xs">
                <p className="font-medium mb-1">Technical Details:</p>
                <p className="text-muted-foreground">{expertInfo.technicalDetails}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}