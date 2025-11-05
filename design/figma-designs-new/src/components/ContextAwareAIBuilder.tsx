import React, { useState, useEffect } from 'react';
import {
  Brain,
  CheckCircle,
  Settings,
  Zap,
  Target,
  Clock,
  AlertTriangle,
  Eye,
  Users,
  ArrowLeft,
  Lightbulb,
  Rocket,
  Edit,
  RefreshCw,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { JobScreen, JobStage } from '../types';

interface ContextAwareAIBuilderProps {
  onScreenChange: (screen: JobScreen) => void;
  onStageChange: (stage: JobStage) => void;
  onAICreated?: (aiSpec: any) => void;
}

interface AISpecification {
  // What it does (auto-generated from context)
  name: string;
  purpose: string;
  description: string;
  
  // How it works (smart defaults)
  aiType: 'vision' | 'language' | 'decision' | 'pattern' | 'prediction';
  capabilities: string[];
  inputTypes: string[];
  outputFormat: string;
  
  // Performance targets (inferred from workflow)
  accuracyTarget: number;
  speedTarget: string;
  confidenceThreshold: number;
  
  // Integration (from workflow connections)
  inputSources: string[];
  outputDestinations: string[];
  triggerConditions: string[];
  
  // Human collaboration (smart defaults)
  humanReviewTriggers: string[];
  escalationRules: string;
  
  // Quality & compliance (from workflow requirements)
  qualityChecks: string[];
  complianceRequirements: string[];
  
  // Estimated impact
  estimatedAccuracyImprovement: string;
  estimatedSpeedImprovement: string;
  estimatedCostSavings: string;
}

export const ContextAwareAIBuilder: React.FC<ContextAwareAIBuilderProps> = ({
  onScreenChange,
  onStageChange,
  onAICreated
}) => {
  const [aiSpec, setAiSpec] = useState<AISpecification | null>(null);
  const [isGenerating, setIsGenerating] = useState(true);
  const [isDeploying, setIsDeploying] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);

  useEffect(() => {
    generateAISpecFromContext();
  }, []);

  const generateAISpecFromContext = () => {
    // Get context from session storage
    const upgradeContext = sessionStorage.getItem('upgradeContext');
    const modifyContext = sessionStorage.getItem('modifyContext');
    const selectedProject = sessionStorage.getItem('selectedProject');
    
    let context: any = {};
    try {
      context = JSON.parse(upgradeContext || modifyContext || '{}');
    } catch (e) {
      console.error('Error parsing context:', e);
    }

    // Simulate AI generation delay
    setTimeout(() => {
      const generatedSpec = createSpecFromContext(context, selectedProject);
      setAiSpec(generatedSpec);
      setIsGenerating(false);
    }, 2000);
  };

  const createSpecFromContext = (context: any, project: string | null): AISpecification => {
    // Smart defaults based on context
    if (context.nodeName?.includes('Cultural') || context.upgradeReason?.includes('cultural')) {
      return {
        name: 'Cultural Context Specialist',
        purpose: 'Ensures translations respect cultural meaning and traditional knowledge',
        description: 'Reviews translations for cultural appropriateness, validates ceremonial language, and preserves traditional terminology with community input.',
        
        aiType: 'language',
        capabilities: [
          'Cultural context validation',
          'Traditional knowledge preservation', 
          'Ceremonial language recognition',
          'Community feedback integration'
        ],
        inputTypes: ['Translation pairs', 'Cultural context data', 'Community guidelines'],
        outputFormat: 'Cultural validation report with confidence scores',
        
        accuracyTarget: 85,
        speedTarget: '2-3 minutes per document',
        confidenceThreshold: 75,
        
        inputSources: ['Core Translation Engine', 'Cultural database', 'Community validators'],
        outputDestinations: ['Community Review', 'Final output'],
        triggerConditions: ['New translation completed', 'Cultural terms detected', 'Low confidence score'],
        
        humanReviewTriggers: [
          'Confidence below 75%',
          'Ceremonial language detected', 
          'New cultural concepts found',
          'Community feedback conflicts'
        ],
        escalationRules: 'Always escalate ceremonial content and new cultural concepts to community elders',
        
        qualityChecks: [
          'Cultural appropriateness score > 80%',
          'Traditional terminology consistency',
          'Community validation rate > 90%',
          'No cultural sensitivity violations'
        ],
        complianceRequirements: [
          'Indigenous data sovereignty protocols',
          'Community consent frameworks',
          'Cultural IP protection standards'
        ],
        
        estimatedAccuracyImprovement: '40-50% improvement in cultural accuracy',
        estimatedSpeedImprovement: '60% faster cultural validation',
        estimatedCostSavings: '$15K annually in rework prevention'
      };
    }
    
    if (context.nodeName?.includes('Pediatric') || context.upgradeReason?.includes('pediatric')) {
      return {
        name: 'Pediatric Imaging Specialist',
        purpose: 'Provides specialized analysis for children\'s medical images with age-appropriate parameters',
        description: 'Analyzes pediatric medical images with specialized algorithms optimized for children\'s anatomy and development stages.',
        
        aiType: 'vision',
        capabilities: [
          'Age-specific image analysis',
          'Pediatric anatomy recognition',
          'Growth pattern assessment',
          'Child-specific abnormality detection'
        ],
        inputTypes: ['Medical images', 'Patient age', 'Clinical context'],
        outputFormat: 'Pediatric diagnostic report with development considerations',
        
        accuracyTarget: 92,
        speedTarget: '45 seconds per scan',
        confidenceThreshold: 85,
        
        inputSources: ['DICOM scanner', 'Patient records', 'Image preprocessor'],
        outputDestinations: ['Pediatric radiologist', 'Emergency triage', 'Parent communication'],
        triggerConditions: ['Patient age < 18', 'Pediatric imaging protocol', 'Growth assessment needed'],
        
        humanReviewTriggers: [
          'Confidence below 85%',
          'Suspected abuse indicators',
          'Rare condition detected',
          'Growth anomaly found'
        ],
        escalationRules: 'All suspected abuse cases escalate immediately to pediatric radiologist and social services',
        
        qualityChecks: [
          'Age-appropriate diagnostic accuracy > 92%',
          'False positive rate < 5%',
          'Parent communication clarity score > 85%',
          'Emergency case identification > 98%'
        ],
        complianceRequirements: [
          'HIPAA pediatric privacy rules',
          'Child protection protocols',
          'Parental consent requirements',
          'Radiation exposure limits'
        ],
        
        estimatedAccuracyImprovement: '35% improvement for children under 12',
        estimatedSpeedImprovement: '25% faster pediatric diagnosis',
        estimatedCostSavings: '$45K annually in specialized consultation reduction'
      };
    }

    if (context.nodeName?.includes('Path') || context.upgradeReason?.includes('urban')) {
      return {
        name: 'Urban Path Optimizer',
        purpose: 'Advanced path planning optimized for complex urban scenarios with heavy traffic',
        description: 'Calculates optimal driving paths in dense urban environments with real-time traffic adaptation and multi-modal transport consideration.',
        
        aiType: 'decision',
        capabilities: [
          'Real-time traffic optimization',
          'Multi-modal route planning',
          'Urban hazard detection',
          'Predictive congestion modeling'
        ],
        inputTypes: ['GPS coordinates', 'Traffic data', 'Weather conditions', 'Urban infrastructure maps'],
        outputFormat: 'Optimized route with confidence scores and alternative paths',
        
        accuracyTarget: 88,
        speedTarget: '50ms response time',
        confidenceThreshold: 80,
        
        inputSources: ['Sensor fusion', 'Traffic API', 'Weather service', 'Infrastructure database'],
        outputDestinations: ['Vehicle control', 'Driver display', 'Fleet management'],
        triggerConditions: ['Urban area detected', 'Traffic congestion > 60%', 'Route recalculation needed'],
        
        humanReviewTriggers: [
          'Construction zone detected',
          'Emergency vehicle present',
          'Weather conditions severe',
          'System confidence < 80%'
        ],
        escalationRules: 'Hand control to human driver when confidence drops below 70% or emergency vehicles detected',
        
        qualityChecks: [
          'Route optimization score > 88%',
          'Safety incident rate < 0.001%',
          'Traffic flow efficiency > 85%',
          'Passenger comfort score > 80%'
        ],
        complianceRequirements: [
          'DOT autonomous vehicle standards',
          'Local traffic regulations',
          'Emergency vehicle priority protocols',
          'Privacy protection for location data'
        ],
        
        estimatedAccuracyImprovement: '60% improvement in urban scenario handling',
        estimatedSpeedImprovement: '40% faster route optimization',
        estimatedCostSavings: '$250K annually in improved efficiency'
      };
    }

    // Default/fallback specification
    return {
      name: 'Workflow Enhancement AI',
      purpose: 'Improves workflow performance and accuracy',
      description: 'Analyzes workflow data and optimizes performance based on current bottlenecks and requirements.',
      
      aiType: 'pattern',
      capabilities: [
        'Pattern recognition',
        'Performance optimization',
        'Quality improvement',
        'Workflow analysis'
      ],
      inputTypes: ['Workflow data', 'Performance metrics', 'Quality indicators'],
      outputFormat: 'Optimization recommendations with confidence scores',
      
      accuracyTarget: 85,
      speedTarget: '1-2 minutes processing',
      confidenceThreshold: 80,
      
      inputSources: ['Workflow system', 'Performance monitors', 'Quality databases'],
      outputDestinations: ['Operations dashboard', 'Alert system', 'Management reports'],
      triggerConditions: ['Performance threshold exceeded', 'Quality issues detected', 'Scheduled analysis'],
      
      humanReviewTriggers: [
        'Confidence below 80%',
        'Critical issues detected',
        'Unexpected patterns found'
      ],
      escalationRules: 'Escalate critical issues immediately to operations manager',
      
      qualityChecks: [
        'Accuracy > 85%',
        'Response time < 2 minutes',
        'False positive rate < 10%'
      ],
      complianceRequirements: [
        'Data privacy standards',
        'Audit trail requirements'
      ],
      
      estimatedAccuracyImprovement: '25% improvement in workflow accuracy',
      estimatedSpeedImprovement: '30% faster processing',
      estimatedCostSavings: '$25K annually in efficiency gains'
    };
  };

  const handleFieldEdit = (field: string, value: any) => {
    if (!aiSpec) return;
    
    setAiSpec({
      ...aiSpec,
      [field]: value
    });
    setEditingField(null);
  };

  const handleDeploy = () => {
    setIsDeploying(true);
    
    // Simulate deployment
    setTimeout(() => {
      onAICreated?.(aiSpec);
      onScreenChange('demo-workflow-canvas');
    }, 2000);
  };

  if (isGenerating) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <RefreshCw className="h-8 w-8 text-blue-600 animate-spin" />
          </div>
          <h2 className="font-medium mb-2">Analyzing Your Workflow</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Creating a custom AI helper based on your workflow context and requirements...
          </p>
          <div className="mt-4 text-sm text-gray-500">
            <div>✓ Analyzing node requirements</div>
            <div>✓ Identifying input/output patterns</div>
            <div>✓ Setting quality targets</div>
            <div className="flex items-center justify-center mt-1">
              <RefreshCw className="h-3 w-3 animate-spin mr-1" />
              Generating AI specification
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!aiSpec) return null;

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onScreenChange('demo-workflow-canvas')}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 hover:bg-gray-50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Workflow
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-medium">AI Helper Ready for Review</h1>
                <p className="text-gray-600">Verify the details below and deploy to your workflow</p>
              </div>
            </div>
          </div>
          
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <Sparkles className="h-3 w-3 mr-1" />
            Auto-Generated from Context
          </div>
        </div>
      </div>

      {/* Main Content - Single Screen */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-6xl mx-auto">
          {/* AI Overview Card */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-medium mb-2">{aiSpec.name}</h2>
                <p className="text-blue-100 mb-4">{aiSpec.purpose}</p>
                <p className="text-blue-50">{aiSpec.description}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-medium">{aiSpec.accuracyTarget}%</div>
                <div className="text-blue-200">Target Accuracy</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Core Configuration */}
            <div className="lg:col-span-2 space-y-6">
              {/* What It Does */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-medium mb-4 flex items-center">
                  <Brain className="h-5 w-5 mr-2 text-purple-600" />
                  What This AI Does
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">AI Type</label>
                    <div className="mt-1 p-3 bg-gray-50 rounded-md flex items-center justify-between">
                      <span className="capitalize">{aiSpec.aiType} AI</span>
                      <button 
                        onClick={() => setEditingField('aiType')}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Key Capabilities</label>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {aiSpec.capabilities.map((capability, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          {capability}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance Settings */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-medium mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Performance Settings
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Accuracy Target</label>
                    <div className="mt-1">
                      <input
                        type="range"
                        min="70"
                        max="99"
                        value={aiSpec.accuracyTarget}
                        onChange={(e) => handleFieldEdit('accuracyTarget', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>70%</span>
                        <span className="font-medium">{aiSpec.accuracyTarget}%</span>
                        <span>99%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Confidence Threshold</label>
                    <div className="mt-1">
                      <input
                        type="range"
                        min="60"
                        max="95"
                        value={aiSpec.confidenceThreshold}
                        onChange={(e) => handleFieldEdit('confidenceThreshold', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>60%</span>
                        <span className="font-medium">{aiSpec.confidenceThreshold}%</span>
                        <span>95%</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="text-sm font-medium text-gray-700">Processing Speed Target</label>
                  <div className="mt-1 p-3 bg-gray-50 rounded-md">
                    {aiSpec.speedTarget}
                  </div>
                </div>
              </div>

              {/* Integration Points */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-medium mb-4 flex items-center">
                  <Zap className="h-5 w-5 mr-2 text-orange-600" />
                  Workflow Integration
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Gets Input From</label>
                    <div className="mt-2 space-y-2">
                      {aiSpec.inputSources.map((source, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>{source}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Sends Output To</label>
                    <div className="mt-2 space-y-2">
                      {aiSpec.outputDestinations.map((dest, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-blue-600" />
                          <span>{dest}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Human Collaboration & Impact */}
            <div className="space-y-6">
              {/* Human Collaboration */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-medium mb-4 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-green-600" />
                  Human Collaboration
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">When to Ask for Help</label>
                    <div className="mt-2 space-y-2">
                      {aiSpec.humanReviewTriggers.map((trigger, index) => (
                        <div key={index} className="flex items-start space-x-2 text-sm">
                          <AlertTriangle className="h-3 w-3 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span>{trigger}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Escalation Rules</label>
                    <div className="mt-1 p-3 bg-gray-50 rounded-md text-sm">
                      {aiSpec.escalationRules}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quality & Compliance */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-medium mb-4 flex items-center">
                  <ShieldCheck className="h-5 w-5 mr-2 text-blue-600" />
                  Quality & Compliance
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Quality Checks</label>
                    <div className="mt-2 space-y-2">
                      {aiSpec.qualityChecks.map((check, index) => (
                        <div key={index} className="flex items-start space-x-2 text-sm">
                          <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{check}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Compliance Requirements</label>
                    <div className="mt-2 space-y-2">
                      {aiSpec.complianceRequirements.map((req, index) => (
                        <div key={index} className="flex items-start space-x-2 text-sm">
                          <ShieldCheck className="h-3 w-3 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Expected Impact */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-medium mb-4 flex items-center text-green-800">
                  <Target className="h-5 w-5 mr-2" />
                  Expected Impact
                </h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-800">Accuracy</div>
                      <div className="text-green-700">{aiSpec.estimatedAccuracyImprovement}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Clock className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-800">Speed</div>
                      <div className="text-green-700">{aiSpec.estimatedSpeedImprovement}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Cpu className="h-4 w-4 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-800">Cost Savings</div>
                      <div className="text-green-700">{aiSpec.estimatedCostSavings}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleDeploy}
                  disabled={isDeploying}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  {isDeploying ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>Deploying...</span>
                    </>
                  ) : (
                    <>
                      <Rocket className="h-4 w-4" />
                      <span>Deploy to Workflow</span>
                    </>
                  )}
                </button>
                
                <button
                  onClick={() => setEditingField('advanced')}
                  className="w-full border border-gray-300 bg-white text-gray-900 py-2 px-4 rounded-md font-medium hover:bg-gray-50 flex items-center justify-center space-x-2"
                >
                  <Settings className="h-4 w-4" />
                  <span>Advanced Settings</span>
                </button>
                
                <button
                  onClick={() => generateAISpecFromContext()}
                  className="w-full border border-gray-300 bg-white text-gray-900 py-2 px-4 rounded-md font-medium hover:bg-gray-50 flex items-center justify-center space-x-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Regenerate Specification</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};