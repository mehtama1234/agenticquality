import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Building,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  TrendingUp,
  Zap,
  Eye,
  Settings,
  ChevronRight,
  Activity,
  Gauge,
  DollarSign,
  Target,
  Heart,
  Star,
  Stethoscope,
  Car,
  Banknote,
  FlaskConical,
  Scale,
  Factory,
  ShoppingCart,
  ArrowRight,
  Loader2,
  User,
  Shield,
  FileText,
  Brain,
  Cpu
} from 'lucide-react';

// Define proper TypeScript interfaces
interface Project {
  id: string;
  title: string;
  industry: string;
  description: string;
  status: 'active' | 'paused' | 'completed' | 'blocked';
  progress: number;
  qualityScore: number;
  dataVolume: string;
  processingSpeed: string;
  teamSize: number;
  roi: string;
  startDate: string;
  nextMilestone: string;
  keyMetrics: {
    processed: string;
    accuracy: string;
    costSavings: string;
    timeReduction: string;
  };
  workflowStages: {
    name: string;
    status: 'completed' | 'active' | 'pending' | 'blocked';
    description: string;
    icon: React.ElementType;
    processingTime?: string;
  }[];
  issues?: string[];
  benefits: string[];
  icon: React.ElementType;
}

interface ProjectDashboardProps {
  currentPersona: string;
  onViewWorkflow?: (projectId: string) => void;
}

// Real active projects with detailed workflow integration and enhanced icons
const activeProjects: Project[] = [
  {
    id: 'mercy-radiology',
    title: 'Emergency Radiology AI Pipeline',
    industry: 'Mercy Hospital Network - 47 Emergency Departments',
    description: 'AI-powered emergency radiology workflow processing CT scans and X-rays for trauma cases with 24/7 operation across 47 hospital emergency departments.',
    status: 'active',
    progress: 85,
    qualityScore: 96.8,
    dataVolume: '3,247 scans/day',
    processingSpeed: '0.4 sec/scan',
    teamSize: 12,
    roi: '380%',
    startDate: '2024-01-15',
    nextMilestone: 'Epic EMR Integration - Due Jan 28',
    keyMetrics: {
      processed: '89,247 emergency scans',
      accuracy: '97.3% trauma detection',
      costSavings: '$2.4M annually',
      timeReduction: '34 min faster ER workflow'
    },
    workflowStages: [
      { 
        name: 'Emergency Scan Intake', 
        status: 'completed', 
        description: 'Instant processing of incoming scans',
        icon: Stethoscope,
        processingTime: '0.1 sec'
      },
      { 
        name: 'Image Enhancement', 
        status: 'completed', 
        description: 'AI-powered clarity improvement',
        icon: Eye,
        processingTime: '0.2 sec'
      },
      { 
        name: 'Trauma Detection', 
        status: 'active', 
        description: 'Critical injury identification',
        icon: AlertTriangle,
        processingTime: '0.4 sec'
      },
      { 
        name: 'Radiologist Review', 
        status: 'active', 
        description: 'Expert human validation',
        icon: User,
        processingTime: '3.2 min'
      },
      { 
        name: 'Report Generation', 
        status: 'blocked', 
        description: 'Automated clinical reports',
        icon: FileText
      }
    ],
    issues: ['Epic EMR integration pending approval', 'GPU utilization at 94%'],
    benefits: [
      'No emergency scan ever gets delayed',
      'Critical findings flagged in 0.4 seconds',
      '97.3% accuracy in trauma detection',
      '$2.4M annual cost savings from faster ER workflow'
    ],
    icon: Stethoscope
  },
  {
    id: 'tesla-vision',
    title: 'Autonomous Vehicle Vision QA',
    industry: 'Tesla Manufacturing - Full Self-Driving',
    description: 'Quality assurance pipeline for autonomous vehicle camera data, processing dashcam footage from 2.3M vehicles to improve FSD neural networks.',
    status: 'active',
    progress: 92,
    qualityScore: 94.3,
    dataVolume: '127M frames/day',
    processingSpeed: '12ms/frame',
    teamSize: 23,
    roi: '2,340%',
    startDate: '2023-11-20',
    nextMilestone: 'Weather Edge Cases - Due Feb 5',
    keyMetrics: {
      processed: '847 TB driving footage',
      accuracy: '91.2% edge case detection',
      costSavings: '$18.7M annually',
      timeReduction: '23% fewer false interventions'
    },
    workflowStages: [
      { 
        name: 'Fleet Data Collection', 
        status: 'completed', 
        description: 'Real-world driving data capture',
        icon: Car,
        processingTime: '5ms'
      },
      { 
        name: 'Edge Case Detection', 
        status: 'active', 
        description: 'Unusual scenario identification',
        icon: Brain,
        processingTime: '12ms'
      },
      { 
        name: 'Multi-Object Labeling', 
        status: 'active', 
        description: 'Comprehensive scene annotation',
        icon: Target,
        processingTime: '8ms'
      },
      { 
        name: 'Safety Validation', 
        status: 'active', 
        description: 'Human expert review',
        icon: Shield,
        processingTime: '2.1 min'
      },
      { 
        name: 'Model Deployment', 
        status: 'pending', 
        description: 'Fleet-wide OTA updates',
        icon: Zap
      }
    ],
    issues: ['Weather conditions accuracy below target'],
    benefits: [
      'Real-world driving scenarios captured continuously',
      'Edge cases identified and labeled automatically',
      'Safety-critical validation by human experts',
      'Fleet-wide improvements via OTA updates'
    ],
    icon: Car
  },
  {
    id: 'jpmorgan-fraud',
    title: 'Real-Time Fraud Detection',
    industry: 'JPMorgan Chase - Transaction Monitoring',
    description: 'Advanced transaction monitoring system processing 45M daily transactions for fraud detection with sub-100ms response requirements.',
    status: 'active',
    progress: 96,
    qualityScore: 98.7,
    dataVolume: '45.2M transactions/day',
    processingSpeed: '67ms avg',
    teamSize: 18,
    roi: '1,240%',
    startDate: '2023-09-12',
    nextMilestone: 'Crypto Payment Integration - Due Jan 30',
    keyMetrics: {
      processed: '1.2B transactions',
      accuracy: '97.8% fraud detection',
      costSavings: '$127M annually',
      timeReduction: '$47M fraud prevented in Q1'
    },
    workflowStages: [
      { 
        name: 'Transaction Streaming', 
        status: 'completed', 
        description: 'Real-time data ingestion',
        icon: Activity,
        processingTime: '12ms'
      },
      { 
        name: 'Risk Scoring', 
        status: 'active', 
        description: 'ML-powered fraud assessment',
        icon: Gauge,
        processingTime: '67ms'
      },
      { 
        name: 'Investigation', 
        status: 'active', 
        description: 'Automated case analysis',
        icon: Target,
        processingTime: '340ms'
      },
      { 
        name: 'Human Review', 
        status: 'active', 
        description: 'Expert analyst validation',
        icon: User,
        processingTime: '4.2 min'
      }
    ],
    issues: ['Latency spikes during market open'],
    benefits: [
      'Every transaction analyzed in real-time',
      'Smart risk scoring without customer friction',
      'Automated investigation of suspicious activity',
      'Human experts focus on highest-risk cases'
    ],
    icon: Banknote
  },
  {
    id: 'pfizer-clinical',
    title: 'Clinical Trial Document Processing',
    industry: 'Pfizer Research - 23 Active Trials',
    description: 'Automated processing of clinical trial documents, patient records, and regulatory submissions for Phase II/III trials worldwide.',
    status: 'active',
    progress: 78,
    qualityScore: 92.4,
    dataVolume: '12,847 documents/day',
    processingSpeed: '2.3 sec/page',
    teamSize: 15,
    roi: '670%',
    startDate: '2024-02-01',
    nextMilestone: 'FDA Submission Prep - Due Feb 15',
    keyMetrics: {
      processed: '234K clinical documents',
      accuracy: '94.3% data extraction',
      costSavings: '$8.9M annually',
      timeReduction: '6 months faster approval'
    },
    workflowStages: [
      { 
        name: 'Document Classification', 
        status: 'completed', 
        description: 'Smart document sorting',
        icon: FileText,
        processingTime: '0.8 sec'
      },
      { 
        name: 'Data Extraction', 
        status: 'active', 
        description: 'Medical data capture',
        icon: Cpu,
        processingTime: '2.3 sec'
      },
      { 
        name: 'Terminology Validation', 
        status: 'active', 
        description: 'Clinical accuracy check',
        icon: Shield,
        processingTime: '1.2 sec'
      },
      { 
        name: 'Compliance Review', 
        status: 'active', 
        description: 'FDA regulation adherence',
        icon: CheckCircle,
        processingTime: '5.1 min'
      }
    ],
    issues: ['Handwriting recognition accuracy needs improvement'],
    benefits: [
      'All clinical documents automatically organized',
      'Critical medical data extracted precisely',
      'Medical terminology validated for accuracy',
      'FDA compliance ensured for every document'
    ],
    icon: FlaskConical
  },
  {
    id: 'biglaw-ediscovery',
    title: 'Legal Document Review Pipeline',
    industry: 'Cravath, Swaine & Moore - Major Litigation',
    description: 'AI-powered eDiscovery platform processing privileged document review for major litigation cases, handling 2.3M documents across 8 active cases.',
    status: 'blocked',
    progress: 45,
    qualityScore: 91.2,
    dataVolume: '89K documents/day',
    processingSpeed: '1.8 sec/page',
    teamSize: 8,
    roi: '890%',
    startDate: '2023-12-10',
    nextMilestone: 'Privilege Model Retraining - Overdue',
    keyMetrics: {
      processed: '1.2M legal documents',
      accuracy: '87.3% privilege detection',
      costSavings: '$12.3M per case',
      timeReduction: '73% faster review time'
    },
    workflowStages: [
      { 
        name: 'Document Processing', 
        status: 'completed', 
        description: 'OCR and digitization',
        icon: FileText,
        processingTime: '1.1 sec'
      },
      { 
        name: 'Privilege Detection', 
        status: 'blocked', 
        description: 'Attorney-client protection',
        icon: Shield
      },
      { 
        name: 'Relevance Ranking', 
        status: 'pending', 
        description: 'Case importance scoring',
        icon: Target
      }
    ],
    issues: [
      'Privilege detection model needs retraining',
      'New regulatory requirements not implemented',
      'Partner approval required for AI updates'
    ],
    benefits: [
      'All legal documents digitized and searchable',
      'Attorney-client privilege automatically protected',
      'Most critical documents prioritized first',
      'Massive time savings for legal teams'
    ],
    icon: Scale
  }
];

const ProjectDashboard: React.FC<ProjectDashboardProps> = ({ currentPersona, onViewWorkflow }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-50 text-green-700 border-green-200';
      case 'paused': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'completed': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'blocked': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const filteredProjects = activeProjects.filter(project => {
    if (filter === 'all') return true;
    return project.status === filter;
  });

  const getPersonaMetrics = (project: Project) => {
    switch (currentPersona) {
      case 'business-buyer':
        return [
          { label: 'ROI', value: project.roi, color: 'text-green-600' },
          { label: 'Cost Savings', value: project.keyMetrics.costSavings, color: 'text-blue-600' },
          { label: 'Time Reduction', value: project.keyMetrics.timeReduction, color: 'text-purple-600' }
        ];
      case 'operations-manager':
        return [
          { label: 'Quality Score', value: `${project.qualityScore}%`, color: 'text-green-600' },
          { label: 'Team Size', value: `${project.teamSize} people`, color: 'text-blue-600' },
          { label: 'Processing Speed', value: project.processingSpeed, color: 'text-purple-600' }
        ];
      case 'technical-implementer':
        return [
          { label: 'Accuracy', value: project.keyMetrics.accuracy, color: 'text-green-600' },
          { label: 'Volume', value: project.dataVolume, color: 'text-blue-600' },
          { label: 'Speed', value: project.processingSpeed, color: 'text-purple-600' }
        ];
      case 'human-annotator':
        return [
          { label: 'Quality Score', value: `${project.qualityScore}%`, color: 'text-green-600' },
          { label: 'AI Assistance', value: 'Active', color: 'text-blue-600' },
          { label: 'Workload', value: 'Optimized', color: 'text-purple-600' }
        ];
      case 'it-administrator':
        return [
          { label: 'System Health', value: '99.2%', color: 'text-green-600' },
          { label: 'Security', value: 'Compliant', color: 'text-blue-600' },
          { label: 'Performance', value: 'Optimal', color: 'text-purple-600' }
        ];
      default:
        return [
          { label: 'Quality', value: `${project.qualityScore}%`, color: 'text-green-600' },
          { label: 'Speed', value: project.processingSpeed, color: 'text-blue-600' },
          { label: 'ROI', value: project.roi, color: 'text-purple-600' }
        ];
    }
  };

  // Enhanced Visual Workflow Progress Component
  const WorkflowProgressIndicator: React.FC<{ project: Project }> = ({ project }) => {
    const completedCount = project.workflowStages.filter(stage => stage.status === 'completed').length;
    const totalCount = project.workflowStages.length;
    const progressPercentage = Math.round((completedCount / totalCount) * 100);

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h5 className="font-medium text-sm">Workflow Progress</h5>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">{progressPercentage}% Complete</span>
            <Badge variant="outline" className={`text-xs ${
              project.workflowStages.some(s => s.status === 'blocked') ? 'bg-red-50 text-red-700 border-red-200' :
              project.workflowStages.some(s => s.status === 'active') ? 'bg-blue-50 text-blue-700 border-blue-200' :
              'bg-green-50 text-green-700 border-green-200'
            }`}>
              {project.workflowStages.some(s => s.status === 'blocked') ? '⚠ Attention Needed' :
               project.workflowStages.some(s => s.status === 'active') ? '⚡ In Progress' :
               '✓ Complete'}
            </Badge>
          </div>
        </div>

        {/* Visual Step-by-Step Progress */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 border">
          <div className="flex items-center justify-between">
            {project.workflowStages.map((stage, index) => {
              const Icon = stage.icon;
              
              return (
                <React.Fragment key={index}>
                  {/* Step */}
                  <div className="flex flex-col items-center space-y-2 flex-1">
                    {/* Icon Container */}
                    <div className={`relative w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      stage.status === 'completed' 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : stage.status === 'active' 
                        ? 'bg-blue-500 border-blue-500 text-white animate-pulse' 
                        : stage.status === 'blocked'
                        ? 'bg-red-500 border-red-500 text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}>
                      {stage.status === 'completed' ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : stage.status === 'active' ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : stage.status === 'blocked' ? (
                        <AlertTriangle className="h-4 w-4" />
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                      
                      {/* Active processing indicator */}
                      {stage.status === 'active' && (
                        <div className="absolute -inset-1 rounded-full border-2 border-blue-300 animate-ping opacity-75"></div>
                      )}
                    </div>
                    
                    {/* Step Info */}
                    <div className="text-center min-h-[2.5rem] flex flex-col justify-center">
                      <div className={`text-xs font-medium leading-tight line-clamp-2 ${
                        stage.status === 'completed' ? 'text-green-700' :
                        stage.status === 'active' ? 'text-blue-700' :
                        stage.status === 'blocked' ? 'text-red-700' :
                        'text-gray-500'
                      }`}>
                        {stage.name}
                      </div>
                      
                      {/* Status indicator */}
                      {stage.status === 'active' && (
                        <div className="text-xs text-blue-600 mt-1 font-medium">
                          Processing...
                        </div>
                      )}
                      {stage.status === 'completed' && (
                        <div className="text-xs text-green-600 mt-1">
                          ✓ Done
                        </div>
                      )}
                      {stage.status === 'blocked' && (
                        <div className="text-xs text-red-600 mt-1">
                          ⚠ Blocked
                        </div>
                      )}
                      {stage.status === 'pending' && (
                        <div className="text-xs text-gray-500 mt-1">
                          Waiting
                        </div>
                      )}
                      
                      {/* Processing time for active/completed */}
                      {stage.processingTime && (stage.status === 'active' || stage.status === 'completed') && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {stage.processingTime}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Connection Arrow */}
                  {index < project.workflowStages.length - 1 && (
                    <div className="flex items-center px-1">
                      <ArrowRight className={`h-3 w-3 ${
                        project.workflowStages[index].status === 'completed' 
                          ? 'text-green-500' 
                          : project.workflowStages[index].status === 'active'
                          ? 'text-blue-500'
                          : project.workflowStages[index + 1].status === 'blocked'
                          ? 'text-red-300'
                          : 'text-gray-300'
                      }`} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          
          {/* Issues Summary */}
          {project.issues && project.issues.length > 0 && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-medium text-red-700 mb-1">Issues Requiring Attention:</div>
                  <div className="text-sm text-red-600">
                    {project.issues[0]}
                    {project.issues.length > 1 && (
                      <span className="text-xs text-red-500 ml-2">
                        +{project.issues.length - 1} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Active Projects</h2>
          <p className="text-muted-foreground">
            Real implementations delivering measurable business results
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
          <Button>
            <Target className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">5</div>
            <div className="text-sm text-muted-foreground">Active Projects</div>
            <div className="text-xs text-green-600 mt-1">+2 this quarter</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">95.4%</div>
            <div className="text-sm text-muted-foreground">Avg Quality Score</div>
            <div className="text-xs text-blue-600 mt-1">+3.2% this month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">$169M</div>
            <div className="text-sm text-muted-foreground">Annual Savings</div>
            <div className="text-xs text-purple-600 mt-1">+$47M this year</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">89</div>
            <div className="text-sm text-muted-foreground">AI Helpers Active</div>
            <div className="text-xs text-orange-600 mt-1">12 custom built</div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-4">
        <div className="flex space-x-2">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'active', label: 'Active' },
            { id: 'blocked', label: 'Needs Attention' },
            { id: 'completed', label: 'Completed' }
          ].map(tab => (
            <Button
              key={tab.id}
              variant={filter === tab.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-6">
        {filteredProjects.map((project) => {
          const Icon = project.icon;
          const personaMetrics = getPersonaMetrics(project);
          
          return (
            <Card 
              key={project.id} 
              className={`cursor-pointer hover:shadow-lg transition-all ${
                project.status === 'blocked' ? 'border-red-200 bg-red-50/30' : ''
              }`}
              onClick={() => setSelectedProject(selectedProject?.id === project.id ? null : project)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      project.status === 'blocked' ? 'bg-red-100' :
                      project.icon === Stethoscope ? 'bg-red-100' :
                      project.icon === Car ? 'bg-blue-100' :
                      project.icon === Banknote ? 'bg-green-100' :
                      project.icon === FlaskConical ? 'bg-purple-100' :
                      'bg-orange-100'
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <CardTitle className="text-xl">{project.title}</CardTitle>
                        <Badge variant="outline" className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                        {project.issues && project.issues.length > 0 && (
                          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            {project.issues.length} issue{project.issues.length > 1 ? 's' : ''}
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground font-medium mb-2">{project.industry}</p>
                      <p className="text-muted-foreground">{project.description}</p>
                    </div>
                  </div>
                  <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform ${
                    selectedProject?.id === project.id ? 'rotate-90' : ''
                  }`} />
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {personaMetrics.map((metric, index) => (
                    <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className={`text-lg font-bold ${metric.color}`}>{metric.value}</div>
                      <div className="text-xs text-muted-foreground">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Enhanced Visual Workflow Progress */}
                <WorkflowProgressIndicator project={project} />

                {/* Expanded Details */}
                {selectedProject?.id === project.id && (
                  <div className="border-t pt-4 space-y-4">
                    {/* Key Benefits */}
                    <div>
                      <h5 className="font-medium text-sm mb-2 flex items-center">
                        <Heart className="h-4 w-4 text-green-500 mr-1" />
                        Key Benefits Delivered
                      </h5>
                      <ul className="space-y-1">
                        {project.benefits.slice(0, 3).map((benefit, index) => (
                          <li key={index} className="flex items-start space-x-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Next Milestone */}
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <h5 className="font-medium text-sm text-blue-900 mb-1">Next Milestone</h5>
                      <p className="text-sm text-blue-700">{project.nextMilestone}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2">
                      <Button 
                        size="sm"
                        onClick={() => onViewWorkflow?.(project.id)}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Workflow
                      </Button>
                      <Button size="sm" variant="outline">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Analytics
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Configure
                      </Button>
                      {project.issues && project.issues.length > 0 && (
                        <Button size="sm" variant="destructive">
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Fix Issues
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <Building className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-medium mb-2">No projects found</h3>
          <p className="text-muted-foreground mb-4">
            {filter === 'all' ? 'No projects available' : `No ${filter} projects at the moment`}
          </p>
          <Button onClick={() => setFilter('all')}>
            Show All Projects
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProjectDashboard;