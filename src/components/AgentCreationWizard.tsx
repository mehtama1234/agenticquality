import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Wand2,
  Eye,
  Target,
  Settings,
  Brain,
  Zap,
  CheckCircle,
  AlertTriangle,
  X,
  Plus,
  FileText,
  Camera,
  VideoIcon,
  AudioWaveform,
  MessageSquareText,
  Shield,
  Gauge,
  Clock,
  DollarSign,
  TrendingUp,
  BarChart3,
  Users,
  Cpu,
  Database,
  Cloud,
  Search,
  Filter,
  Wrench,
  Star,
  Award,
  Heart,
  Lightbulb,
  Rocket
} from 'lucide-react';

interface AgentTemplate {
  id: string;
  name: string;
  benefitTitle: string;
  category: 'quality' | 'processing' | 'analysis' | 'reporting' | 'validation';
  description: string;
  icon: React.ElementType;
  dataTypes: ('image' | 'video' | 'audio' | 'text')[];
  complexity: 'simple' | 'medium' | 'complex';
  estimatedTime: string;
  businessImpact: string;
  preFilledSpecs: {
    purpose: string;
    humanReadableBenefit: string;
    capabilities: string[];
    inputTypes: string[];
    outputTypes: string[];
    performance: {
      accuracy: number;
      speed: string;
      resourceUsage: 'light' | 'medium' | 'heavy';
    };
    requirements: string[];
    customization: {
      adjustableParameters: string[];
      commonTweaks: string[];
      domainSpecific: string[];
    };
  };
}

interface NewAgent {
  id: string;
  name: string;
  benefitTitle: string;
  type: 'ai-agent' | 'process' | 'quality-gate';
  description: string;
  category: string;
  dataTypes: string[];
  specifications: {
    purpose: string;
    humanReadableBenefit: string;
    capabilities: string[];
    inputTypes: string[];
    outputTypes: string[];
    performance: {
      accuracy: number;
      speed: string;
      resourceUsage: 'light' | 'medium' | 'heavy';
    };
    requirements: string[];
    customization: {
      adjustableParameters: string[];
      commonTweaks: string[];
      domainSpecific: string[];
    };
  };
  businessMetrics: {
    expectedROI: string;
    timeToValue: string;
    qualityImprovement: number;
    costSavings: string;
  };
  technicalSpecs: {
    infrastructure: 'cloud' | 'hybrid' | 'on-premise';
    securityLevel: 'standard' | 'high' | 'critical';
    integrations: string[];
  };
}

interface AgentCreationWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateAgent: (agent: NewAgent) => void;
  projectContext?: {
    industry: string;
    dataTypes: string[];
    existingAgents: string[];
  };
}

// Pre-built agent templates for common workflow gaps
const agentTemplates: AgentTemplate[] = [
  {
    id: 'document-classifier',
    name: 'Document Classifier',
    benefitTitle: 'Sorts All Documents Instantly',
    category: 'processing',
    description: 'Automatically classifies and routes documents by type, priority, and content',
    icon: FileText,
    dataTypes: ['text', 'image'],
    complexity: 'simple',
    estimatedTime: '2-3 days',
    businessImpact: 'Eliminate manual document sorting, 90% faster processing',
    preFilledSpecs: {
      purpose: 'Automatically classify and route documents for processing',
      humanReadableBenefit: 'This classifier looks at every document and instantly knows what type it is and where it should go. No more manual sorting or misfiled documents.',
      capabilities: ['Document type detection', 'Priority scoring', 'Auto-routing', 'Batch processing'],
      inputTypes: ['PDFs', 'Word documents', 'Images', 'Scanned documents'],
      outputTypes: ['Classification labels', 'Priority scores', 'Routing decisions', 'Processing queues'],
      performance: {
        accuracy: 94,
        speed: '0.5 seconds per document',
        resourceUsage: 'light'
      },
      requirements: ['Document processing system', 'Classification models', 'Routing logic'],
      customization: {
        adjustableParameters: ['Classification confidence', 'Priority thresholds', 'Routing rules'],
        commonTweaks: ['Document types', 'Priority levels', 'Department routing'],
        domainSpecific: ['Industry terminology', 'Compliance requirements', 'Workflow integration']
      }
    }
  },
  {
    id: 'quality-inspector',
    name: 'Quality Inspector',
    benefitTitle: 'Catches Every Quality Issue',
    category: 'quality',
    description: 'AI-powered quality control that detects defects, errors, and anomalies',
    icon: Shield,
    dataTypes: ['image', 'video', 'text'],
    complexity: 'medium',
    estimatedTime: '1-2 weeks',
    businessImpact: 'Reduce quality issues by 85%, catch problems before customers do',
    preFilledSpecs: {
      purpose: 'Detect quality issues and anomalies in data and processes',
      humanReadableBenefit: 'This inspector never gets tired and catches quality problems that humans might miss. It works 24/7 to ensure everything meets your quality standards.',
      capabilities: ['Defect detection', 'Anomaly identification', 'Quality scoring', 'Trend analysis'],
      inputTypes: ['Product images', 'Process data', 'Quality metrics', 'Historical data'],
      outputTypes: ['Quality scores', 'Defect reports', 'Anomaly alerts', 'Trend analysis'],
      performance: {
        accuracy: 96,
        speed: '1.2 seconds per item',
        resourceUsage: 'medium'
      },
      requirements: ['Quality standards', 'Training data', 'Monitoring systems'],
      customization: {
        adjustableParameters: ['Quality thresholds', 'Sensitivity levels', 'Alert criteria'],
        commonTweaks: ['Industry standards', 'Defect types', 'Inspection frequency'],
        domainSpecific: ['Product specifications', 'Compliance requirements', 'Customer standards']
      }
    }
  },
  {
    id: 'data-enhancer',
    name: 'Data Enhancer',
    benefitTitle: 'Makes All Data Perfect',
    category: 'processing',
    description: 'Cleans, enhances, and standardizes data for optimal quality',
    icon: Sparkles,
    dataTypes: ['image', 'video', 'audio', 'text'],
    complexity: 'medium',
    estimatedTime: '1 week',
    businessImpact: 'Improve data quality by 40%, reduce manual cleanup by 95%',
    preFilledSpecs: {
      purpose: 'Clean, enhance, and standardize data for optimal processing',
      humanReadableBenefit: 'This enhancer takes messy, inconsistent data and makes it clean and perfect. Like having a data expert who never makes mistakes working on every piece of data.',
      capabilities: ['Data cleaning', 'Format standardization', 'Quality enhancement', 'Error correction'],
      inputTypes: ['Raw data files', 'Mixed formats', 'Incomplete records', 'Legacy data'],
      outputTypes: ['Clean data', 'Standardized formats', 'Quality reports', 'Error logs'],
      performance: {
        accuracy: 98,
        speed: '0.3 seconds per record',
        resourceUsage: 'medium'
      },
      requirements: ['Data processing pipeline', 'Validation rules', 'Quality standards'],
      customization: {
        adjustableParameters: ['Cleaning aggressiveness', 'Validation strictness', 'Enhancement level'],
        commonTweaks: ['Data formats', 'Quality criteria', 'Processing priorities'],
        domainSpecific: ['Industry standards', 'Data governance', 'Compliance rules']
      }
    }
  },
  {
    id: 'report-generator',
    name: 'Report Generator',
    benefitTitle: 'Creates Perfect Reports Instantly',
    category: 'reporting',
    description: 'Automatically generates professional reports from data and analysis',
    icon: BarChart3,
    dataTypes: ['text'],
    complexity: 'simple',
    estimatedTime: '3-5 days',
    businessImpact: 'Save 8 hours per week, 100% consistent reporting',
    preFilledSpecs: {
      purpose: 'Generate professional reports automatically from data and analysis',
      humanReadableBenefit: 'This generator creates beautiful, professional reports in seconds. No more spending hours formatting reports or worrying about consistency.',
      capabilities: ['Report generation', 'Data visualization', 'Template management', 'Multi-format output'],
      inputTypes: ['Analysis results', 'Data metrics', 'Performance data', 'Templates'],
      outputTypes: ['PDF reports', 'Interactive dashboards', 'Presentations', 'Email summaries'],
      performance: {
        accuracy: 99,
        speed: '2 seconds per report',
        resourceUsage: 'light'
      },
      requirements: ['Report templates', 'Data sources', 'Formatting standards'],
      customization: {
        adjustableParameters: ['Report complexity', 'Visual style', 'Data depth'],
        commonTweaks: ['Template designs', 'Chart types', 'Branding elements'],
        domainSpecific: ['Industry metrics', 'Compliance formats', 'Stakeholder preferences']
      }
    }
  },
  {
    id: 'smart-router',
    name: 'Smart Router',
    benefitTitle: 'Routes Everything Perfectly',
    category: 'processing',
    description: 'Intelligently routes data and tasks to the right processing systems',
    icon: Target,
    dataTypes: ['text', 'image', 'video', 'audio'],
    complexity: 'simple',
    estimatedTime: '2-4 days',
    businessImpact: 'Eliminate routing errors, 70% faster processing',
    preFilledSpecs: {
      purpose: 'Intelligently route data and tasks to optimal processing paths',
      humanReadableBenefit: 'This router looks at each piece of work and instantly knows the best way to handle it. Like having a traffic controller who never makes mistakes.',
      capabilities: ['Intelligent routing', 'Load balancing', 'Priority management', 'System optimization'],
      inputTypes: ['All data types', 'Task requirements', 'System capacity', 'Priority levels'],
      outputTypes: ['Routing decisions', 'Load distribution', 'Processing queues', 'System assignments'],
      performance: {
        accuracy: 97,
        speed: '0.1 seconds per decision',
        resourceUsage: 'light'
      },
      requirements: ['System integration', 'Routing logic', 'Monitoring capabilities'],
      customization: {
        adjustableParameters: ['Routing criteria', 'Load thresholds', 'Priority weights'],
        commonTweaks: ['System preferences', 'Capacity limits', 'Failover rules'],
        domainSpecific: ['Workflow requirements', 'SLA constraints', 'Business rules']
      }
    }
  }
];

const AgentCreationWizard: React.FC<AgentCreationWizardProps> = ({
  isOpen,
  onClose,
  onCreateAgent,
  projectContext
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<AgentTemplate | null>(null);
  const [customizationMode, setCustomizationMode] = useState<'simple' | 'advanced'>('simple');
  const [newAgent, setNewAgent] = useState<NewAgent | null>(null);

  const steps = [
    { id: 'template', title: 'Choose Template', description: 'Select a starting point' },
    { id: 'customize', title: 'Customize Helper', description: 'Adjust to your needs' },
    { id: 'review', title: 'Review & Create', description: 'Preview before creation' }
  ];

  // Filter templates based on project context
  const getRelevantTemplates = () => {
    if (!projectContext) return agentTemplates;
    
    return agentTemplates.filter(template => {
      // Filter by data types if available
      if (projectContext.dataTypes.length > 0) {
        return template.dataTypes.some(type => projectContext.dataTypes.includes(type));
      }
      return true;
    });
  };

  const handleTemplateSelect = (template: AgentTemplate) => {
    setSelectedTemplate(template);
    
    // Create initial new agent from template
    const agent: NewAgent = {
      id: `custom-${Date.now()}`,
      name: template.name,
      benefitTitle: template.benefitTitle,
      type: 'ai-agent',
      description: template.description,
      category: template.category,
      dataTypes: template.dataTypes,
      specifications: template.preFilledSpecs,
      businessMetrics: {
        expectedROI: '250%',
        timeToValue: '2-4 weeks',
        qualityImprovement: 25,
        costSavings: '$50K annually'
      },
      technicalSpecs: {
        infrastructure: 'cloud',
        securityLevel: 'standard',
        integrations: ['API Gateway', 'Database', 'Monitoring']
      }
    };
    
    setNewAgent(agent);
    setCurrentStep(1);
  };

  const handleCustomization = (field: string, value: any) => {
    if (!newAgent) return;
    
    setNewAgent(prev => {
      if (!prev) return null;
      
      const updated = { ...prev };
      
      // Handle nested field updates
      if (field.includes('.')) {
        const [parent, child] = field.split('.');
        updated[parent as keyof NewAgent] = {
          ...updated[parent as keyof NewAgent],
          [child]: value
        };
      } else {
        updated[field as keyof NewAgent] = value;
      }
      
      return updated;
    });
  };

  const handleCreateAgent = () => {
    if (!newAgent) return;
    
    onCreateAgent(newAgent);
    onClose();
    
    // Reset wizard state
    setCurrentStep(0);
    setSelectedTemplate(null);
    setNewAgent(null);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'quality': return Shield;
      case 'processing': return Cpu;
      case 'analysis': return Brain;
      case 'reporting': return BarChart3;
      case 'validation': return CheckCircle;
      default: return Wrench;
    }
  };

  const getDataTypeIcon = (dataType: string) => {
    switch (dataType) {
      case 'image': return Camera;
      case 'video': return VideoIcon;
      case 'audio': return AudioWaveform;
      case 'text': return MessageSquareText;
      default: return FileText;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Wand2 className="h-5 w-5 text-primary" />
                <span>Create New AI Helper</span>
              </CardTitle>
              <p className="text-muted-foreground mt-1">
                Build a custom AI helper for your workflow
              </p>
            </div>
            <Button variant="ghost" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center space-x-4 mt-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  index < currentStep ? 'bg-green-500' :
                  index === currentStep ? 'bg-blue-500' : 'bg-gray-200'
                }`}>
                  {index < currentStep ? (
                    <CheckCircle className="h-4 w-4 text-white" />
                  ) : (
                    <span className={`text-sm font-medium ${
                      index === currentStep ? 'text-white' : 'text-gray-600'
                    }`}>
                      {index + 1}
                    </span>
                  )}
                </div>
                <div className="text-left">
                  <div className={`text-sm font-medium ${
                    index === currentStep ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {step.description}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-muted-foreground mx-2" />
                )}
              </div>
            ))}
          </div>
          
          <Progress value={((currentStep + 1) / steps.length) * 100} className="mt-4" />
        </CardHeader>

        <CardContent className="p-6">
          {/* Step 1: Template Selection */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-2">Choose Your AI Helper Template</h3>
                <p className="text-muted-foreground">
                  Select a pre-built template that matches your needs. You can customize it in the next step.
                </p>
              </div>

              {/* Project Context */}
              {projectContext && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Your Project Context</h4>
                  <div className="flex items-center space-x-4 text-sm text-blue-700">
                    <div className="flex items-center space-x-1">
                      <Building className="h-3 w-3" />
                      <span>{projectContext.industry}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>Data Types:</span>
                      <div className="flex space-x-1">
                        {projectContext.dataTypes.map((type, index) => {
                          const Icon = getDataTypeIcon(type);
                          return <Icon key={index} className="h-3 w-3" />;
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Template Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getRelevantTemplates().map((template) => {
                  const Icon = template.icon;
                  const CategoryIcon = getCategoryIcon(template.category);
                  
                  return (
                    <Card 
                      key={template.id}
                      className="cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02] border-2 hover:border-blue-300"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            template.category === 'quality' ? 'bg-green-100' :
                            template.category === 'processing' ? 'bg-blue-100' :
                            template.category === 'analysis' ? 'bg-purple-100' :
                            template.category === 'reporting' ? 'bg-orange-100' :
                            'bg-gray-100'
                          }`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex flex-col items-end space-y-1">
                            <Badge variant="outline" className="text-xs">
                              <CategoryIcon className="h-3 w-3 mr-1" />
                              {template.category}
                            </Badge>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                template.complexity === 'simple' ? 'bg-green-50 text-green-700' :
                                template.complexity === 'medium' ? 'bg-yellow-50 text-yellow-700' :
                                'bg-red-50 text-red-700'
                              }`}
                            >
                              {template.complexity}
                            </Badge>
                          </div>
                        </div>
                        <div>
                          <CardTitle className="text-base mb-1">{template.benefitTitle}</CardTitle>
                          <h5 className="text-sm text-muted-foreground font-medium">{template.name}</h5>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-3">
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                        
                        {/* Data Types */}
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-muted-foreground">Works with:</span>
                          <div className="flex space-x-1">
                            {template.dataTypes.map((type, index) => {
                              const DataIcon = getDataTypeIcon(type);
                              return <DataIcon key={index} className="h-3 w-3 text-muted-foreground" />;
                            })}
                          </div>
                        </div>

                        {/* Metrics */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Build Time:</span>
                            <span className="font-medium">{template.estimatedTime}</span>
                          </div>
                          <div className="text-xs">
                            <span className="text-muted-foreground">Impact:</span>
                            <div className="font-medium text-green-600 mt-1">{template.businessImpact}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Customization */}
          {currentStep === 1 && selectedTemplate && newAgent && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-2">Customize Your AI Helper</h3>
                <p className="text-muted-foreground">
                  Adjust the settings to match your specific needs and requirements.
                </p>
              </div>

              {/* Selected Template Info */}
              <div className="bg-gray-50 border rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <selectedTemplate.icon className="h-8 w-8 text-primary" />
                  <div>
                    <h4 className="font-medium">{selectedTemplate.benefitTitle}</h4>
                    <p className="text-sm text-muted-foreground">{selectedTemplate.name}</p>
                  </div>
                </div>
              </div>

              <Tabs value={customizationMode} onValueChange={(value) => setCustomizationMode(value as 'simple' | 'advanced')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="simple">Simple Customization</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced Settings</TabsTrigger>
                </TabsList>

                <TabsContent value="simple" className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Helper Name</Label>
                      <Input
                        value={newAgent.name}
                        onChange={(e) => handleCustomization('name', e.target.value)}
                        placeholder="Enter helper name"
                      />
                    </div>
                    <div>
                      <Label>What This Helper Does (Benefit Title)</Label>
                      <Input
                        value={newAgent.benefitTitle}
                        onChange={(e) => handleCustomization('benefitTitle', e.target.value)}
                        placeholder="e.g., Makes All Data Perfect"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Describe What You Want This Helper to Do</Label>
                    <Textarea
                      value={newAgent.specifications.humanReadableBenefit}
                      onChange={(e) => handleCustomization('specifications.humanReadableBenefit', e.target.value)}
                      rows={3}
                      placeholder="Explain in simple words what this helper should accomplish..."
                    />
                  </div>

                  {/* Performance Settings */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>How Accurate Should It Be?</Label>
                      <Input
                        type="number"
                        value={newAgent.specifications.performance.accuracy}
                        onChange={(e) => handleCustomization('specifications.performance.accuracy', parseInt(e.target.value))}
                        min="85"
                        max="99"
                      />
                      <p className="text-xs text-muted-foreground mt-1">85-99% (higher = more careful)</p>
                    </div>
                    <div>
                      <Label>How Fast Should It Work?</Label>
                      <Input
                        value={newAgent.specifications.performance.speed}
                        onChange={(e) => handleCustomization('specifications.performance.speed', e.target.value)}
                        placeholder="e.g., 2 seconds per item"
                      />
                    </div>
                    <div>
                      <Label>Computer Power Needed</Label>
                      <select 
                        value={newAgent.specifications.performance.resourceUsage}
                        onChange={(e) => handleCustomization('specifications.performance.resourceUsage', e.target.value)}
                        className="w-full px-3 py-2 border rounded-md"
                      >
                        <option value="light">Light (fast & cheap)</option>
                        <option value="medium">Medium (balanced)</option>
                        <option value="heavy">Heavy (powerful & thorough)</option>
                      </select>
                    </div>
                  </div>

                  {/* Business Impact */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Expected Money Saved</Label>
                      <Input
                        value={newAgent.businessMetrics.costSavings}
                        onChange={(e) => handleCustomization('businessMetrics.costSavings', e.target.value)}
                        placeholder="e.g., $50K annually"
                      />
                    </div>
                    <div>
                      <Label>How Much Better Quality? (%)</Label>
                      <Input
                        type="number"
                        value={newAgent.businessMetrics.qualityImprovement}
                        onChange={(e) => handleCustomization('businessMetrics.qualityImprovement', parseInt(e.target.value))}
                        min="5"
                        max="95"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-6">
                  {/* Technical Specifications */}
                  <div>
                    <Label>Technical Purpose</Label>
                    <Textarea
                      value={newAgent.specifications.purpose}
                      onChange={(e) => handleCustomization('specifications.purpose', e.target.value)}
                      rows={2}
                    />
                  </div>

                  {/* Capabilities */}
                  <div>
                    <Label>Core Capabilities (one per line)</Label>
                    <Textarea
                      value={newAgent.specifications.capabilities.join('\n')}
                      onChange={(e) => handleCustomization('specifications.capabilities', e.target.value.split('\n').filter(Boolean))}
                      rows={4}
                      placeholder="Enter each capability on a new line"
                    />
                  </div>

                  {/* Input/Output Types */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Input Types (one per line)</Label>
                      <Textarea
                        value={newAgent.specifications.inputTypes.join('\n')}
                        onChange={(e) => handleCustomization('specifications.inputTypes', e.target.value.split('\n').filter(Boolean))}
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label>Output Types (one per line)</Label>
                      <Textarea
                        value={newAgent.specifications.outputTypes.join('\n')}
                        onChange={(e) => handleCustomization('specifications.outputTypes', e.target.value.split('\n').filter(Boolean))}
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* Technical Infrastructure */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Infrastructure</Label>
                      <select 
                        value={newAgent.technicalSpecs.infrastructure}
                        onChange={(e) => handleCustomization('technicalSpecs.infrastructure', e.target.value)}
                        className="w-full px-3 py-2 border rounded-md"
                      >
                        <option value="cloud">Cloud</option>
                        <option value="hybrid">Hybrid</option>
                        <option value="on-premise">On-Premise</option>
                      </select>
                    </div>
                    <div>
                      <Label>Security Level</Label>
                      <select 
                        value={newAgent.technicalSpecs.securityLevel}
                        onChange={(e) => handleCustomization('technicalSpecs.securityLevel', e.target.value)}
                        className="w-full px-3 py-2 border rounded-md"
                      >
                        <option value="standard">Standard</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                      </select>
                    </div>
                    <div>
                      <Label>Expected ROI</Label>
                      <Input
                        value={newAgent.businessMetrics.expectedROI}
                        onChange={(e) => handleCustomization('businessMetrics.expectedROI', e.target.value)}
                        placeholder="e.g., 250%"
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Navigation */}
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentStep(0)}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Templates
                </Button>
                <Button onClick={() => setCurrentStep(2)}>
                  Review Helper
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Review & Create */}
          {currentStep === 2 && newAgent && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-2">Review Your AI Helper</h3>
                <p className="text-muted-foreground">
                  Preview your helper before adding it to the workflow. You can make changes later.
                </p>
              </div>

              {/* Helper Preview */}
              <div className="border rounded-lg p-6 bg-gradient-to-br from-blue-50 to-purple-50">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                      <selectedTemplate?.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-green-700">{newAgent.benefitTitle}</h4>
                      <h5 className="text-sm text-muted-foreground font-medium">{newAgent.name}</h5>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Custom Helper
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{newAgent.specifications.humanReadableBenefit}</p>

                {/* Key Capabilities */}
                <div className="mb-4">
                  <h5 className="font-medium mb-2">What It Can Do:</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {newAgent.specifications.capabilities.slice(0, 4).map((capability, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>{capability}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-lg font-bold text-green-600">{newAgent.specifications.performance.accuracy}%</div>
                    <div className="text-xs text-muted-foreground">Accuracy</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-lg font-bold text-blue-600">{newAgent.specifications.performance.speed}</div>
                    <div className="text-xs text-muted-foreground">Speed</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-lg font-bold text-purple-600">{newAgent.businessMetrics.expectedROI}</div>
                    <div className="text-xs text-muted-foreground">Expected ROI</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg">
                    <div className="text-lg font-bold text-orange-600">{newAgent.businessMetrics.costSavings}</div>
                    <div className="text-xs text-muted-foreground">Cost Savings</div>
                  </div>
                </div>
              </div>

              {/* Business Impact */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h5 className="font-medium text-green-900 mb-2 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Expected Business Impact
                </h5>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-green-700">Quality Improvement:</span>
                    <div className="font-bold text-green-800">+{newAgent.businessMetrics.qualityImprovement}%</div>
                  </div>
                  <div>
                    <span className="text-green-700">Time to Value:</span>
                    <div className="font-bold text-green-800">{newAgent.businessMetrics.timeToValue}</div>
                  </div>
                </div>
              </div>

              {/* Technical Summary */}
              <div className="bg-gray-50 border rounded-lg p-4">
                <h5 className="font-medium mb-2 flex items-center">
                  <Settings className="h-4 w-4 mr-2" />
                  Technical Configuration
                </h5>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Infrastructure:</span>
                    <div className="font-medium capitalize">{newAgent.technicalSpecs.infrastructure}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Security:</span>
                    <div className="font-medium capitalize">{newAgent.technicalSpecs.securityLevel}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Resources:</span>
                    <div className="font-medium capitalize">{newAgent.specifications.performance.resourceUsage}</div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Customize
                </Button>
                <Button 
                  onClick={handleCreateAgent}
                  className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
                >
                  <Rocket className="h-4 w-4 mr-2" />
                  Create AI Helper
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AgentCreationWizard;