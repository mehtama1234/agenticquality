import React, { useState, useEffect } from 'react';
import { 
  Brain,
  Eye,
  MessageCircle,
  BarChart3,
  Search,
  Users,
  Zap,
  ArrowLeft,
  Play,
  Pause,
  CheckCircle,
  AlertTriangle,
  User,
  Sparkles,
  Settings,
  Code,
  TestTube,
  HelpCircle,
  UserPlus,
  Clock,
  Star,
  Lightbulb,
  Target,
  Rocket,
  RefreshCw,
  ChevronRight,
  Plus,
  Microscope
} from 'lucide-react';
import { JobScreen, JobStage, AIAgentConfig } from '../types';

interface EnhancedAICreationStudioProps {
  onScreenChange: (screen: JobScreen) => void;
  onStageChange: (stage: JobStage) => void;
  selectedProject?: string | null;
  contextFromWorkflow?: any;
}

type AICategory = 'vision' | 'language' | 'decision' | 'pattern' | 'prediction' | 'automation';
type CreationStage = 'discover' | 'design' | 'test' | 'deploy' | 'improve';
type AssistanceLevel = 'self-service' | 'guided' | 'expert-needed' | 'collaborative';

interface AIHelperTemplate {
  id: string;
  name: string;
  category: AICategory;
  description: string;
  complexity: 'simple' | 'moderate' | 'advanced';
  estimatedTime: string;
  icon: any;
  tags: string[];
  examples: string[];
  needsHumanHelp: boolean;
}

const aiCategories = {
  vision: {
    name: 'Vision & Image Analysis',
    icon: Eye,
    color: 'bg-blue-500',
    description: 'Analyze images, detect objects, read text from pictures'
  },
  language: {
    name: 'Language & Text Processing', 
    icon: MessageCircle,
    color: 'bg-green-500',
    description: 'Understand text, translate languages, extract information'
  },
  decision: {
    name: 'Decision Making',
    icon: Brain,
    color: 'bg-purple-500', 
    description: 'Make smart choices, classify items, route workflows'
  },
  pattern: {
    name: 'Pattern Recognition',
    icon: Search,
    color: 'bg-orange-500',
    description: 'Find anomalies, detect fraud, spot trends'
  },
  prediction: {
    name: 'Prediction & Forecasting',
    icon: BarChart3,
    color: 'bg-pink-500',
    description: 'Predict outcomes, estimate risks, forecast demand'
  },
  automation: {
    name: 'Process Automation',
    icon: Zap,
    color: 'bg-yellow-500',
    description: 'Automate repetitive tasks, trigger actions, manage workflows'
  }
};

const aiHelperTemplates: AIHelperTemplate[] = [
  {
    id: 'medical-image-analyzer',
    name: 'Medical Image Analyzer',
    category: 'vision',
    description: 'Analyzes medical scans to identify potential issues and prioritize cases',
    complexity: 'advanced',
    estimatedTime: '2-3 hours with expert help',
    icon: Eye,
    tags: ['Healthcare', 'Radiology', 'Emergency'],
    examples: ['Detect pneumonia in X-rays', 'Identify fractures', 'Spot brain anomalies'],
    needsHumanHelp: true
  },
  {
    id: 'cultural-translation-validator',
    name: 'Cultural Translation Validator',
    category: 'language',
    description: 'Ensures translations respect cultural context and traditional knowledge',
    complexity: 'advanced',
    estimatedTime: '3-4 hours with community input',
    icon: MessageCircle,
    tags: ['Translation', 'Cultural', 'Indigenous'],
    examples: ['Validate ceremonial language', 'Check cultural appropriateness', 'Preserve traditional terms'],
    needsHumanHelp: true
  },
  {
    id: 'quality-inspector',
    name: 'Product Quality Inspector',
    category: 'vision',
    description: 'Inspects manufactured products for defects and quality issues',
    complexity: 'moderate',
    estimatedTime: '30-45 minutes',
    icon: Search,
    tags: ['Manufacturing', 'Quality Control', 'Defects'],
    examples: ['Surface scratches', 'Color variations', 'Size deviations'],
    needsHumanHelp: false
  },
  {
    id: 'document-processor',
    name: 'Document Information Extractor',
    category: 'language',
    description: 'Extracts key information from forms, contracts, and documents',
    complexity: 'simple',
    estimatedTime: '15-20 minutes',
    icon: MessageCircle,
    tags: ['Documents', 'Forms', 'Data Extraction'],
    examples: ['Insurance claims', 'Medical forms', 'Legal contracts'],
    needsHumanHelp: false
  },
  {
    id: 'fraud-detector',
    name: 'Fraud Pattern Detector',
    category: 'pattern',
    description: 'Identifies suspicious patterns that might indicate fraudulent activity',
    complexity: 'advanced',
    estimatedTime: '2-3 hours with expert help',
    icon: Search,
    tags: ['Fraud Detection', 'Security', 'Risk'],
    examples: ['Insurance fraud', 'Credit card fraud', 'Identity theft'],
    needsHumanHelp: true
  },
  {
    id: 'customer-classifier',
    name: 'Customer Priority Classifier',
    category: 'decision',
    description: 'Automatically categorizes and prioritizes customer inquiries',
    complexity: 'simple',
    estimatedTime: '10-15 minutes',
    icon: Brain,
    tags: ['Customer Service', 'Prioritization', 'Routing'],
    examples: ['Urgent complaints', 'Sales inquiries', 'Technical support'],
    needsHumanHelp: false
  }
];

export const EnhancedAICreationStudio: React.FC<EnhancedAICreationStudioProps> = ({
  onScreenChange,
  onStageChange,
  selectedProject,
  contextFromWorkflow
}) => {
  const [currentStage, setCurrentStage] = useState<CreationStage>('discover');
  const [selectedCategory, setSelectedCategory] = useState<AICategory | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<AIHelperTemplate | null>(null);
  const [assistanceLevel, setAssistanceLevel] = useState<AssistanceLevel>('self-service');
  const [isExpertRequested, setIsExpertRequested] = useState(false);
  const [aiDescription, setAiDescription] = useState('');
  const [isTestingMode, setIsTestingMode] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  const [showCollaboration, setShowCollaboration] = useState(false);

  // Get context from sessionStorage if available
  useEffect(() => {
    const upgradeContext = sessionStorage.getItem('upgradeContext');
    const modifyContext = sessionStorage.getItem('modifyContext');
    
    if (upgradeContext) {
      const context = JSON.parse(upgradeContext);
      setAiDescription(`I need to create an AI that ${context.upgradeReason?.toLowerCase() || 'improves workflow performance'}`);
      setCurrentStage('design');
    } else if (modifyContext) {
      const context = JSON.parse(modifyContext);
      setAiDescription(`I want to modify the ${context.nodeName} to be more effective`);
      setCurrentStage('improve');
    }
  }, []);

  const getRecommendedTemplates = () => {
    if (selectedProject === 'low-resource-translation') {
      return aiHelperTemplates.filter(t => t.category === 'language');
    } else if (selectedProject === 'emergency-radiology') {
      return aiHelperTemplates.filter(t => t.category === 'vision' || t.tags.includes('Healthcare'));
    }
    return aiHelperTemplates.slice(0, 3);
  };

  const handleRequestExpert = () => {
    setIsExpertRequested(true);
    setAssistanceLevel('expert-needed');
    setShowCollaboration(true);
  };

  const handleStartTesting = () => {
    setIsTestingMode(true);
    // Simulate testing process
    setTimeout(() => {
      setTestResults({
        accuracy: 87.3,
        speed: '2.1s avg',
        confidence: 'Good',
        issues: ['Needs more training data for edge cases', 'Cultural validation required']
      });
    }, 2000);
  };

  const renderDiscoverStage = () => (
    <div className="space-y-8">
      {/* Context Banner */}
      {selectedProject && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Lightbulb className="h-5 w-5 text-blue-600" />
            <div>
              <h3 className="font-medium text-blue-900">Smart Suggestions</h3>
              <p className="text-blue-700">Based on your {selectedProject.replace('-', ' ')} workflow, here are AI helpers that would be most valuable:</p>
            </div>
          </div>
        </div>
      )}

      {/* Natural Language Input */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-medium mb-4 flex items-center">
          <MessageCircle className="h-5 w-5 mr-2 text-green-600" />
          Tell Us What You Need
        </h3>
        <div className="space-y-4">
          <textarea
            className="w-full h-32 border border-gray-300 rounded-md p-4 text-base resize-none"
            placeholder="Describe what you want this AI helper to do... 

For example:
• 'I need to spot defects in manufactured parts before they ship'
• 'Help me translate documents while respecting cultural context'
• 'Identify urgent medical cases that need immediate attention'"
            value={aiDescription}
            onChange={(e) => setAiDescription(e.target.value)}
          />
          {aiDescription && (
            <button 
              onClick={() => setCurrentStage('design')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium flex items-center space-x-2"
            >
              <Sparkles className="h-4 w-4" />
              <span>Find the Right AI Helper</span>
            </button>
          )}
        </div>
      </div>

      {/* AI Categories */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-medium mb-4">Or Browse by What You Want to Accomplish</h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(aiCategories).map(([key, category]) => {
            const CategoryIcon = category.icon;
            return (
              <button
                key={key}
                onClick={() => {
                  setSelectedCategory(key as AICategory);
                  setCurrentStage('design');
                }}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all text-left"
              >
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-3`}>
                  <CategoryIcon className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-medium mb-2">{category.name}</h4>
                <p className="text-gray-600">{category.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recommended Templates */}
      {selectedProject && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-medium mb-4 flex items-center">
            <Target className="h-5 w-5 mr-2 text-purple-600" />
            Perfect for Your Workflow
          </h3>
          <div className="grid gap-4">
            {getRecommendedTemplates().map((template) => {
              const TemplateIcon = template.icon;
              return (
                <button
                  key={template.id}
                  onClick={() => {
                    setSelectedTemplate(template);
                    setCurrentStage('design');
                  }}
                  className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:shadow-md transition-all text-left"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${aiCategories[template.category].color} rounded-lg flex items-center justify-center`}>
                      <TemplateIcon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-medium">{template.name}</h4>
                        {template.needsHumanHelp && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                            <Users className="h-3 w-3 mr-1" />
                            Expert Help Available
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-2">{template.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {template.estimatedTime}
                        </span>
                        <span className="capitalize">{template.complexity} complexity</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const renderDesignStage = () => (
    <div className="space-y-8">
      {/* AI Helper Design Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-medium mb-2">
              {selectedTemplate ? selectedTemplate.name : 'Custom AI Helper'}
            </h2>
            <p className="text-purple-100">
              {selectedTemplate ? selectedTemplate.description : 'Building your custom AI helper'}
            </p>
          </div>
          {selectedTemplate?.needsHumanHelp && (
            <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-4 py-2">
              <Users className="h-4 w-4" />
              <span className="text-sm">Expert Help Recommended</span>
            </div>
          )}
        </div>
      </div>

      {/* Design Options */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium mb-4">What Should This AI Helper Do?</h3>
            <textarea
              className="w-full h-32 border border-gray-300 rounded-md p-4 resize-none"
              placeholder="Describe the specific task in simple terms..."
              value={aiDescription}
              onChange={(e) => setAiDescription(e.target.value)}
            />
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium mb-4">Training Examples</h3>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-800">Good Examples</span>
                </div>
                <div className="text-sm text-green-700">
                  Show this AI what success looks like with 5-10 examples of correctly handled cases.
                </div>
              </div>
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <span className="font-medium text-red-800">Edge Cases</span>
                </div>
                <div className="text-sm text-red-700">
                  Include examples of tricky situations where the AI should ask for human help.
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium mb-4">Performance Tuning</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Speed vs Accuracy</label>
                <div className="flex items-center space-x-4">
                  <span className="text-sm">Fast</span>
                  <input type="range" className="flex-1" min="0" max="100" defaultValue="70" />
                  <span className="text-sm">Accurate</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">When to Ask for Human Help</label>
                <div className="flex items-center space-x-4">
                  <span className="text-sm">Rarely</span>
                  <input type="range" className="flex-1" min="0" max="100" defaultValue="85" />
                  <span className="text-sm">Often</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Help & Assistance Panel */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium mb-4 flex items-center">
              <HelpCircle className="h-5 w-5 mr-2 text-blue-600" />
              Need Help?
            </h3>
            <div className="space-y-3">
              {!isExpertRequested ? (
                <button
                  onClick={handleRequestExpert}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center space-x-2"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Request AI Engineer</span>
                </button>
              ) : (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Expert Requested</span>
                  </div>
                  <p className="text-sm text-blue-700">Sarah (AI Engineer) will join in ~5 minutes</p>
                </div>
              )}
              
              <div className="space-y-2">
                <button className="w-full text-left p-3 border border-gray-200 rounded-md hover:bg-gray-50">
                  <div className="flex items-center space-x-2">
                    <Lightbulb className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm">View Similar Examples</span>
                  </div>
                </button>
                <button className="w-full text-left p-3 border border-gray-200 rounded-md hover:bg-gray-50">
                  <div className="flex items-center space-x-2">
                    <Brain className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">AI Suggestions</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Real-time Preview */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium mb-4 flex items-center">
              <Eye className="h-5 w-5 mr-2 text-green-600" />
              Live Preview
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-md">
                <div className="text-sm text-gray-600 mb-2">Current Configuration:</div>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Accuracy Target: 87%</li>
                  <li>• Speed: 2.1s average</li>
                  <li>• Human Help: 15% of cases</li>
                </ul>
              </div>
              <button 
                onClick={() => setCurrentStage('test')}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center space-x-2"
              >
                <TestTube className="h-4 w-4" />
                <span>Test This AI</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTestStage = () => (
    <div className="space-y-8">
      {/* Testing Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-medium mb-2">Testing Your AI Helper</h2>
            <p className="text-green-100">See how well it performs before putting it to work</p>
          </div>
          <div className="flex items-center space-x-3">
            {!isTestingMode ? (
              <button
                onClick={handleStartTesting}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-md font-medium flex items-center space-x-2"
              >
                <Play className="h-4 w-4" />
                <span>Start Testing</span>
              </button>
            ) : (
              <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-4 py-2">
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span className="text-sm">Testing in progress...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Test Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
              Performance Metrics
            </h3>
            {testResults ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Accuracy</span>
                  <span className="font-medium text-green-600">{testResults.accuracy}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Processing Speed</span>
                  <span className="font-medium">{testResults.speed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Confidence Level</span>
                  <span className="font-medium text-blue-600">{testResults.confidence}</span>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-center py-8">
                <TestTube className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Click "Start Testing" to see how your AI performs</p>
              </div>
            )}
          </div>

          {testResults && testResults.issues && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-4 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-orange-600" />
                Areas for Improvement
              </h3>
              <div className="space-y-3">
                {testResults.issues.map((issue: string, index: number) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-orange-50 border border-orange-200 rounded-md">
                    <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-orange-800">{issue}</p>
                      <button className="text-xs text-orange-600 hover:text-orange-700 mt-1">
                        Get help fixing this →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium mb-4 flex items-center">
              <Microscope className="h-5 w-5 mr-2 text-purple-600" />
              Test Scenarios
            </h3>
            <div className="space-y-3">
              <div className="p-3 border border-gray-200 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Typical Cases</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-xs text-gray-600">95% success rate on standard examples</p>
              </div>
              <div className="p-3 border border-gray-200 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Edge Cases</span>
                  <AlertTriangle className="h-4 w-4 text-orange-600" />
                </div>
                <p className="text-xs text-gray-600">67% success rate - needs improvement</p>
              </div>
              <div className="p-3 border border-gray-200 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Human Handoff</span>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-xs text-gray-600">Correctly escalates 89% of complex cases</p>
              </div>
            </div>
          </div>

          {testResults && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium mb-4">Next Steps</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setCurrentStage('deploy')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center space-x-2"
                >
                  <Rocket className="h-4 w-4" />
                  <span>Deploy to Workflow</span>
                </button>
                <button 
                  onClick={() => setCurrentStage('design')}
                  className="w-full border border-gray-300 bg-white text-gray-900 px-4 py-2 rounded-md font-medium flex items-center justify-center space-x-2"
                >
                  <Settings className="h-4 w-4" />
                  <span>Improve Configuration</span>
                </button>
                <button 
                  onClick={handleRequestExpert}
                  className="w-full border border-orange-300 bg-orange-50 text-orange-800 px-4 py-2 rounded-md font-medium flex items-center justify-center space-x-2"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Get Expert Help</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderCollaborationPanel = () => {
    if (!showCollaboration) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Users className="h-6 w-6" />
                <div>
                  <h3 className="text-lg font-medium">Collaborative AI Building</h3>
                  <p className="text-blue-100">Working together to make your AI helper perfect</p>
                </div>
              </div>
              <button 
                onClick={() => setShowCollaboration(false)}
                className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-colors"
              >
                ×
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm">I need help creating an AI that can understand cultural context in translations. It's more complex than I initially thought.</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">You - just now</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Star className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm">Perfect timing! I'm Sarah, an AI engineer specializing in NLP and cultural AI. I can help you build a robust cultural context validator. Let me enhance your configuration...</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Sarah (AI Engineer) - 2 minutes ago</p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-2 flex items-center">
                  <Sparkles className="h-4 w-4 mr-2 text-purple-600" />
                  Expert Improvements
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span>Added cultural terminology database</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span>Integrated elder knowledge validation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RefreshCw className="h-3 w-3 text-blue-600" />
                    <span>Optimizing cultural appropriateness scoring...</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium">
                  Accept Changes
                </button>
                <button className="flex-1 border border-gray-300 bg-white text-gray-900 px-4 py-2 rounded-md font-medium">
                  Review Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const stageNavigation = [
    { id: 'discover', name: 'Discover', icon: Search },
    { id: 'design', name: 'Design', icon: Settings },
    { id: 'test', name: 'Test', icon: TestTube },
    { id: 'deploy', name: 'Deploy', icon: Rocket },
    { id: 'improve', name: 'Improve', icon: Star }
  ];

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onScreenChange('demo-workflow-canvas')}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50 text-sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Workflow
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-medium">AI Helper Creation Studio</h1>
                <p className="text-gray-600">Build intelligent helpers for your workflow</p>
              </div>
            </div>
          </div>
          
          {/* Stage Navigation */}
          <div className="flex items-center space-x-2">
            {stageNavigation.map((stage, index) => {
              const StageIcon = stage.icon;
              const isActive = currentStage === stage.id;
              const isCompleted = stageNavigation.findIndex(s => s.id === currentStage) > index;
              
              return (
                <React.Fragment key={stage.id}>
                  <button
                    onClick={() => setCurrentStage(stage.id as CreationStage)}
                    className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : isCompleted
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <StageIcon className="h-4 w-4 mr-2" />
                    {stage.name}
                  </button>
                  {index < stageNavigation.length - 1 && (
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {currentStage === 'discover' && renderDiscoverStage()}
        {currentStage === 'design' && renderDesignStage()}
        {currentStage === 'test' && renderTestStage()}
        {currentStage === 'deploy' && (
          <div className="text-center py-16">
            <Rocket className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h2 className="text-xl font-medium mb-2">Ready to Deploy!</h2>
            <p className="text-gray-600 mb-6">Your AI helper is ready to be added to your workflow</p>
            <button 
              onClick={() => onScreenChange('demo-workflow-canvas')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium"
            >
              Add to Workflow
            </button>
          </div>
        )}
      </div>

      {/* Collaboration Panel */}
      {renderCollaborationPanel()}
    </div>
  );
};