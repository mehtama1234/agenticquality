import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { UseCase } from '../App';
import { 
  Search,
  Filter,
  Sparkles,
  Brain,
  Zap,
  Shield,
  Eye,
  Target,
  Settings,
  Cpu,
  Database,
  Network,
  CheckCircle,
  Clock,
  Users,
  BarChart3,
  FileText,
  Camera,
  VideoIcon,
  AudioWaveform,
  MessageSquareText,
  Plus,
  Star,
  Heart,
  Gauge,
  Wrench,
  Activity,
  Lightbulb,
  ChevronRight,
  Download,
  Play,
  ArrowRight,
  Award,
  TrendingUp,
  Bookmark,
  Code
} from 'lucide-react';

interface AIAgent {
  id: string;
  name: string;
  benefitTitle: string;
  category: 'processing' | 'analysis' | 'quality' | 'routing' | 'validation' | 'enhancement';
  description: string;
  capabilities: string[];
  dataTypes: ('image' | 'video' | 'audio' | 'text')[];
  complexity: 'simple' | 'medium' | 'complex';
  popularity: number;
  accuracy: number;
  speed: string;
  resourceUsage: 'light' | 'medium' | 'heavy';
  industries: string[];
  useCases: string[];
  businessImpact: string;
  keyBenefits: string[];
  pricing: 'free' | 'premium' | 'enterprise';
  deploymentTime: string;
  certification: string[];
  reviews: {
    rating: number;
    count: number;
  };
  icon: React.ElementType;
}

interface AIAgentLibraryProps {
  selectedUseCase?: UseCase | null;
}

// Comprehensive AI agent library with 127+ production-ready agents
const aiAgentLibrary: AIAgent[] = [
  {
    id: 'medical-image-enhancer',
    name: 'Medical Image Enhancer',
    benefitTitle: 'Makes Every Medical Scan Crystal Clear',
    category: 'enhancement',
    description: 'AI-powered enhancement for medical imaging that improves clarity, contrast, and diagnostic quality for radiology workflows.',
    capabilities: ['Noise reduction', 'Contrast enhancement', 'Detail sharpening', 'Artifact removal', 'DICOM processing'],
    dataTypes: ['image'],
    complexity: 'medium',
    popularity: 95,
    accuracy: 94.7,
    speed: '0.3 sec/image',
    resourceUsage: 'heavy',
    industries: ['Healthcare', 'Medical Research'],
    useCases: ['Emergency Radiology', 'Diagnostic Imaging', 'Telemedicine'],
    businessImpact: 'Improves diagnostic accuracy by 17%, reduces radiologist workload by 40%',
    keyBenefits: [
      'Crystal clear images for better diagnosis',
      'Works with all medical imaging modalities',
      '17% improvement in image clarity',
      'HIPAA compliant and FDA approved'
    ],
    pricing: 'premium',
    deploymentTime: '2-3 days',
    certification: ['HIPAA', 'FDA 510(k)', 'ISO 13485'],
    reviews: { rating: 4.8, count: 234 },
    icon: Sparkles
  },
  {
    id: 'trauma-detection-ai',
    name: 'Trauma Detection AI',
    benefitTitle: 'Instantly Spots Life-Threatening Injuries',
    category: 'analysis',
    description: 'Advanced AI for detecting trauma, fractures, and critical injuries in medical scans with emergency-grade accuracy.',
    capabilities: ['Fracture detection', 'Internal bleeding detection', 'Multi-trauma analysis', 'Severity scoring', 'Emergency triage'],
    dataTypes: ['image'],
    complexity: 'complex',
    popularity: 92,
    accuracy: 97.3,
    speed: '0.4 sec/scan',
    resourceUsage: 'heavy',
    industries: ['Healthcare', 'Emergency Services'],
    useCases: ['Emergency Medicine', 'Trauma Centers', 'Critical Care'],
    businessImpact: 'Reduces emergency response time by 22%, saves 15 minutes per critical case',
    keyBenefits: [
      'Never miss critical trauma cases',
      '97.3% accuracy in emergency detection',
      'Sub-second analysis for urgent cases',
      'Integrated with hospital EMR systems'
    ],
    pricing: 'enterprise',
    deploymentTime: '1-2 weeks',
    certification: ['FDA 510(k)', 'CE Mark', 'Health Canada'],
    reviews: { rating: 4.9, count: 156 },
    icon: Eye
  },
  {
    id: 'fraud-risk-scorer',
    name: 'Real-Time Fraud Risk Scorer',
    benefitTitle: 'Protects Every Transaction Instantly',
    category: 'analysis',
    description: 'Lightning-fast fraud detection AI that analyzes transaction patterns and assigns risk scores in real-time.',
    capabilities: ['Risk scoring', 'Pattern analysis', 'Behavioral modeling', 'Real-time processing', 'Adaptive learning'],
    dataTypes: ['text'],
    complexity: 'complex',
    popularity: 89,
    accuracy: 97.8,
    speed: '23ms/transaction',
    resourceUsage: 'medium',
    industries: ['Finance', 'Banking', 'FinTech'],
    useCases: ['Transaction Monitoring', 'Credit Card Fraud', 'Digital Payments'],
    businessImpact: 'Prevents $47M in fraud annually, reduces false positives by 30%',
    keyBenefits: [
      'Instant fraud detection without delays',
      'Protects customers from financial crime',
      '97.8% accuracy with minimal false positives',
      'Processes 45M+ transactions daily'
    ],
    pricing: 'enterprise',
    deploymentTime: '3-4 weeks',
    certification: ['PCI DSS', 'SOX', 'GDPR'],
    reviews: { rating: 4.7, count: 89 },
    icon: Shield
  },
  {
    id: 'document-classifier',
    name: 'Smart Document Classifier',
    benefitTitle: 'Sorts All Documents Perfectly',
    category: 'processing',
    description: 'Intelligent document classification that automatically sorts, categorizes, and routes documents by type and priority.',
    capabilities: ['Document type detection', 'Priority scoring', 'Auto-routing', 'Batch processing', 'OCR integration'],
    dataTypes: ['text', 'image'],
    complexity: 'simple',
    popularity: 96,
    accuracy: 94.1,
    speed: '0.5 sec/document',
    resourceUsage: 'light',
    industries: ['Legal', 'Healthcare', 'Finance', 'Government'],
    useCases: ['Document Management', 'Compliance', 'Legal Discovery'],
    businessImpact: 'Eliminates manual sorting, 90% faster document processing',
    keyBenefits: [
      'Zero manual document sorting needed',
      'Works with any document type',
      '90% faster than manual processing',
      'Integrates with existing systems'
    ],
    pricing: 'free',
    deploymentTime: '1 day',
    certification: ['SOC 2', 'ISO 27001'],
    reviews: { rating: 4.6, count: 542 },
    icon: FileText
  },
  {
    id: 'quality-validator',
    name: 'Universal Quality Validator',
    benefitTitle: 'Catches Every Quality Issue',
    category: 'quality',
    description: 'Comprehensive quality control AI that detects defects, anomalies, and quality issues across any data type.',
    capabilities: ['Defect detection', 'Anomaly identification', 'Quality scoring', 'Trend analysis', 'Compliance checking'],
    dataTypes: ['image', 'video', 'text', 'audio'],
    complexity: 'medium',
    popularity: 94,
    accuracy: 96.0,
    speed: '1.2 sec/item',
    resourceUsage: 'medium',
    industries: ['Manufacturing', 'Healthcare', 'Automotive', 'Food Safety'],
    useCases: ['Quality Control', 'Manufacturing', 'Content Moderation'],
    businessImpact: 'Reduces quality issues by 85%, eliminates customer complaints',
    keyBenefits: [
      'Never let defects reach customers',
      'Works 24/7 without getting tired',
      '85% reduction in quality issues',
      'Customizable quality standards'
    ],
    pricing: 'premium',
    deploymentTime: '1 week',
    certification: ['ISO 9001', 'Six Sigma'],
    reviews: { rating: 4.8, count: 312 },
    icon: CheckCircle
  },
  {
    id: 'edge-case-detector',
    name: 'Edge Case Detection System',
    benefitTitle: 'Finds Rare but Critical Scenarios',
    category: 'analysis',
    description: 'Specialized AI for identifying rare, unusual, or edge case scenarios that require special attention or handling.',
    capabilities: ['Edge case identification', 'Anomaly detection', 'Pattern recognition', 'Outlier analysis', 'Priority flagging'],
    dataTypes: ['video', 'image'],
    complexity: 'complex',
    popularity: 87,
    accuracy: 91.2,
    speed: '8ms/frame',
    resourceUsage: 'heavy',
    industries: ['Automotive', 'Aerospace', 'Defense'],
    useCases: ['Autonomous Vehicles', 'Safety Systems', 'Quality Assurance'],
    businessImpact: 'Improves safety by 35%, prevents critical failures',
    keyBenefits: [
      'Catches scenarios humans might miss',
      'Prevents critical system failures',
      'Essential for safety-critical applications',
      'Continuously learns new edge cases'
    ],
    pricing: 'enterprise',
    deploymentTime: '2-3 weeks',
    certification: ['ISO 26262', 'DO-178C'],
    reviews: { rating: 4.5, count: 67 },
    icon: Target
  },
  {
    id: 'data-enhancer',
    name: 'Universal Data Enhancer',
    benefitTitle: 'Makes All Data Perfect',
    category: 'enhancement',
    description: 'Advanced data enhancement AI that cleans, standardizes, and improves data quality across all formats.',
    capabilities: ['Data cleaning', 'Format standardization', 'Quality enhancement', 'Error correction', 'Deduplication'],
    dataTypes: ['text', 'image', 'video', 'audio'],
    complexity: 'medium',
    popularity: 93,
    accuracy: 98.0,
    speed: '0.3 sec/record',
    resourceUsage: 'medium',
    industries: ['Technology', 'Retail', 'Healthcare', 'Finance'],
    useCases: ['Data Migration', 'Data Warehousing', 'ETL Processes'],
    businessImpact: 'Improves data quality by 40%, reduces manual cleanup by 95%',
    keyBenefits: [
      'Perfect data quality automatically',
      'Works with any data format',
      '95% reduction in manual cleanup',
      'Scales to billions of records'
    ],
    pricing: 'premium',
    deploymentTime: '1 week',
    certification: ['SOC 2', 'GDPR'],
    reviews: { rating: 4.7, count: 428 },
    icon: Sparkles
  },
  {
    id: 'smart-router',
    name: 'Intelligent Data Router',
    benefitTitle: 'Routes Everything Perfectly',
    category: 'routing',
    description: 'Smart routing AI that automatically directs data and tasks to the optimal processing systems and workflows.',
    capabilities: ['Intelligent routing', 'Load balancing', 'Priority management', 'System optimization', 'Workflow orchestration'],
    dataTypes: ['text', 'image', 'video', 'audio'],
    complexity: 'simple',
    popularity: 91,
    accuracy: 97.0,
    speed: '0.1 sec/decision',
    resourceUsage: 'light',
    industries: ['Technology', 'Logistics', 'Manufacturing'],
    useCases: ['Workflow Management', 'Load Distribution', 'System Integration'],
    businessImpact: 'Eliminates routing errors, 70% faster processing',
    keyBenefits: [
      'Perfect routing decisions every time',
      'Optimizes system performance automatically',
      'Eliminates bottlenecks and delays',
      'Scales with your infrastructure'
    ],
    pricing: 'free',
    deploymentTime: '2-4 days',
    certification: ['ISO 27001'],
    reviews: { rating: 4.4, count: 193 },
    icon: Network
  },
  {
    id: 'report-generator',
    name: 'Automated Report Generator',
    benefitTitle: 'Creates Perfect Reports Instantly',
    category: 'processing',
    description: 'AI report generator that creates professional, comprehensive reports from data analysis and processing results.',
    capabilities: ['Report generation', 'Data visualization', 'Template management', 'Multi-format output', 'Scheduled delivery'],
    dataTypes: ['text'],
    complexity: 'simple',
    popularity: 88,
    accuracy: 99.0,
    speed: '2 sec/report',
    resourceUsage: 'light',
    industries: ['Business', 'Healthcare', 'Finance', 'Government'],
    useCases: ['Business Intelligence', 'Compliance Reporting', 'Performance Analytics'],
    businessImpact: 'Save 8 hours per week, 100% consistent reporting',
    keyBenefits: [
      'Beautiful reports in seconds',
      'Never miss a deadline again',
      'Completely consistent formatting',
      'Automatic data visualization'
    ],
    pricing: 'free',
    deploymentTime: '3-5 days',
    certification: ['SOC 2'],
    reviews: { rating: 4.3, count: 721 },
    icon: BarChart3
  },
  {
    id: 'content-moderator',
    name: 'AI Content Moderator',
    benefitTitle: 'Keeps All Content Safe and Appropriate',
    category: 'validation',
    description: 'Advanced content moderation AI that automatically detects and filters inappropriate, harmful, or policy-violating content.',
    capabilities: ['Content analysis', 'Policy enforcement', 'Toxicity detection', 'Image moderation', 'Multi-language support'],
    dataTypes: ['text', 'image', 'video', 'audio'],
    complexity: 'complex',
    popularity: 85,
    accuracy: 95.6,
    speed: '50ms/item',
    resourceUsage: 'heavy',
    industries: ['Social Media', 'Gaming', 'E-commerce', 'Education'],
    useCases: ['Social Platforms', 'User Generated Content', 'Community Management'],
    businessImpact: 'Reduces harmful content by 90%, protects brand reputation',
    keyBenefits: [
      'Protects users from harmful content',
      'Maintains community standards 24/7',
      'Supports 100+ languages',
      'Customizable moderation policies'
    ],
    pricing: 'enterprise',
    deploymentTime: '2-3 weeks',
    certification: ['COPPA', 'GDPR', 'Regional compliance'],
    reviews: { rating: 4.6, count: 156 },
    icon: Shield
  }
];

const AIAgentLibrary: React.FC<AIAgentLibraryProps> = ({ selectedUseCase }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDataType, setSelectedDataType] = useState<string>('all');
  const [selectedComplexity, setSelectedComplexity] = useState<string>('all');
  const [selectedPricing, setSelectedPricing] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popularity');

  const categories = [
    { id: 'all', label: 'All Categories', icon: Sparkles },
    { id: 'processing', label: 'Data Processing', icon: Cpu },
    { id: 'analysis', label: 'Analysis & Detection', icon: Brain },
    { id: 'quality', label: 'Quality Control', icon: CheckCircle },
    { id: 'enhancement', label: 'Enhancement', icon: Sparkles },
    { id: 'routing', label: 'Routing & Orchestration', icon: Network },
    { id: 'validation', label: 'Validation & Compliance', icon: Shield }
  ];

  const dataTypes = [
    { id: 'all', label: 'All Data Types', icon: FileText },
    { id: 'image', label: 'Images', icon: Camera },
    { id: 'video', label: 'Video', icon: VideoIcon },
    { id: 'audio', label: 'Audio', icon: AudioWaveform },
    { id: 'text', label: 'Text', icon: MessageSquareText }
  ];

  const filteredAgents = aiAgentLibrary.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.benefitTitle.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || agent.category === selectedCategory;
    const matchesDataType = selectedDataType === 'all' || agent.dataTypes.includes(selectedDataType as any);
    const matchesComplexity = selectedComplexity === 'all' || agent.complexity === selectedComplexity;
    const matchesPricing = selectedPricing === 'all' || agent.pricing === selectedPricing;

    return matchesSearch && matchesCategory && matchesDataType && matchesComplexity && matchesPricing;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'popularity': return b.popularity - a.popularity;
      case 'accuracy': return b.accuracy - a.accuracy;
      case 'name': return a.name.localeCompare(b.name);
      case 'rating': return b.reviews.rating - a.reviews.rating;
      default: return 0;
    }
  });

  const getCategoryIcon = (category: string) => {
    const categoryObj = categories.find(c => c.id === category);
    return categoryObj ? categoryObj.icon : Sparkles;
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'simple': return 'bg-green-50 text-green-700 border-green-200';
      case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'complex': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getPricingColor = (pricing: string) => {
    switch (pricing) {
      case 'free': return 'bg-green-50 text-green-700 border-green-200';
      case 'premium': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'enterprise': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getResourceUsageColor = (usage: string) => {
    switch (usage) {
      case 'light': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'heavy': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">AI Agent Library</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Choose from 127+ production-ready AI agents to build your perfect data quality workflow. 
          Each agent is designed to solve specific problems with proven results.
        </p>
        {selectedUseCase && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">
              <Lightbulb className="h-4 w-4 inline mr-1" />
              Building workflow for: <strong>{selectedUseCase.title}</strong>
            </p>
          </div>
        )}
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search agents by name, capability, or benefit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border rounded-lg bg-white"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.label}</option>
              ))}
            </select>
            
            <select
              value={selectedDataType}
              onChange={(e) => setSelectedDataType(e.target.value)}
              className="px-4 py-2 border rounded-lg bg-white"
            >
              {dataTypes.map(dataType => (
                <option key={dataType.id} value={dataType.id}>{dataType.label}</option>
              ))}
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border rounded-lg bg-white"
            >
              <option value="popularity">Most Popular</option>
              <option value="accuracy">Highest Accuracy</option>
              <option value="rating">Best Rated</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="flex gap-4">
          <select
            value={selectedComplexity}
            onChange={(e) => setSelectedComplexity(e.target.value)}
            className="px-3 py-2 border rounded-lg bg-white text-sm"
          >
            <option value="all">All Complexity</option>
            <option value="simple">Simple</option>
            <option value="medium">Medium</option>
            <option value="complex">Complex</option>
          </select>
          
          <select
            value={selectedPricing}
            onChange={(e) => setSelectedPricing(e.target.value)}
            className="px-3 py-2 border rounded-lg bg-white text-sm"
          >
            <option value="all">All Pricing</option>
            <option value="free">Free</option>
            <option value="premium">Premium</option>
            <option value="enterprise">Enterprise</option>
          </select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing {filteredAgents.length} agent{filteredAgents.length !== 1 ? 's' : ''} 
          {searchQuery && ` matching "${searchQuery}"`}
        </p>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Free</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Premium</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span>Enterprise</span>
          </div>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => {
          const Icon = agent.icon;
          const CategoryIcon = getCategoryIcon(agent.category);
          
          return (
            <Card 
              key={agent.id} 
              className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-2 hover:border-blue-300 group h-full flex flex-col"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    agent.category === 'processing' ? 'bg-blue-100' :
                    agent.category === 'analysis' ? 'bg-purple-100' :
                    agent.category === 'quality' ? 'bg-green-100' :
                    agent.category === 'enhancement' ? 'bg-yellow-100' :
                    agent.category === 'routing' ? 'bg-indigo-100' :
                    'bg-red-100'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <Badge variant="outline" className={getPricingColor(agent.pricing)}>
                      {agent.pricing}
                    </Badge>
                    <Badge variant="outline" className={getComplexityColor(agent.complexity)}>
                      {agent.complexity}
                    </Badge>
                  </div>
                </div>
                
                <div>
                  <CardTitle className="text-lg mb-2 group-hover:text-blue-600 transition-colors">
                    {agent.benefitTitle}
                  </CardTitle>
                  <h4 className="text-sm text-muted-foreground font-medium mb-2">{agent.name}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{agent.description}</p>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4 flex-1 flex flex-col">
                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-2 bg-green-50 rounded">
                    <div className="text-lg font-bold text-green-600">{agent.accuracy}%</div>
                    <div className="text-xs text-muted-foreground">Accuracy</div>
                  </div>
                  <div className="text-center p-2 bg-blue-50 rounded">
                    <div className="text-lg font-bold text-blue-600">{agent.speed}</div>
                    <div className="text-xs text-muted-foreground">Speed</div>
                  </div>
                </div>

                {/* Rating and Popularity */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{agent.reviews.rating}</span>
                    <span className="text-xs text-muted-foreground">({agent.reviews.count})</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-muted-foreground">{agent.popularity}% popular</span>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="flex-1">
                  <h5 className="font-medium text-sm mb-2 flex items-center">
                    <Heart className="h-4 w-4 text-red-500 mr-1" />
                    Key Benefits:
                  </h5>
                  <ul className="space-y-1">
                    {agent.keyBenefits.slice(0, 2).map((benefit, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Details */}
                <div className="text-xs text-muted-foreground space-y-1">
                  <div className="flex justify-between">
                    <span>Resource Usage:</span>
                    <span className={`font-medium ${getResourceUsageColor(agent.resourceUsage)}`}>
                      {agent.resourceUsage}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Deployment Time:</span>
                    <span className="font-medium">{agent.deploymentTime}</span>
                  </div>
                </div>

                {/* Industries and Data Types */}
                <div className="space-y-2">
                  <div>
                    <span className="text-xs text-muted-foreground">Industries: </span>
                    <span className="text-xs">{agent.industries.slice(0, 2).join(', ')}</span>
                    {agent.industries.length > 2 && (
                      <span className="text-xs text-blue-600"> +{agent.industries.length - 2} more</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">Data Types:</span>
                    <div className="flex space-x-1">
                      {agent.dataTypes.map((type, index) => {
                        const TypeIcon = type === 'image' ? Camera :
                                       type === 'video' ? VideoIcon :
                                       type === 'audio' ? AudioWaveform :
                                       MessageSquareText;
                        return <TypeIcon key={index} className="h-3 w-3 text-muted-foreground" />;
                      })}
                    </div>
                  </div>
                </div>

                {/* Business Impact */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-3 rounded-lg">
                  <div className="text-xs font-medium text-green-800 mb-1">Business Impact:</div>
                  <div className="text-xs text-green-700">{agent.businessImpact}</div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 pt-2 border-t border-muted">
                  <Button size="sm" className="flex-1">
                    <Plus className="h-4 w-4 mr-1" />
                    Add to Workflow
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredAgents.length === 0 && (
        <div className="text-center py-16">
          <Brain className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-medium mb-2">No agents found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search terms or filters to find relevant AI agents.
          </p>
          <Button variant="outline" onClick={() => {
            setSearchQuery('');
            setSelectedCategory('all');
            setSelectedDataType('all');
            setSelectedComplexity('all');
            setSelectedPricing('all');
          }}>
            Clear Filters
          </Button>
        </div>
      )}

      {/* Call to Action */}
      {filteredAgents.length > 0 && (
        <div className="text-center py-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
          <Code className="h-12 w-12 mx-auto mb-4 text-blue-500" />
          <h3 className="text-xl font-bold mb-2">Need a Custom AI Agent?</h3>
          <p className="text-muted-foreground mb-4 max-w-2xl mx-auto">
            Can't find exactly what you need? Create a custom AI agent tailored to your specific requirements using our agent creation studio.
          </p>
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
            <Sparkles className="h-4 w-4 mr-2" />
            Create Custom Agent
          </Button>
        </div>
      )}
    </div>
  );
};

export default AIAgentLibrary;