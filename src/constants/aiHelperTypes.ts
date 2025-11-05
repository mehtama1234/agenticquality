import { 
  Eye, 
  MessageCircle, 
  Brain, 
  Search, 
  BarChart3, 
  Zap, 
  Shield, 
  Users,
  FileText,
  Cpu,
  Target,
  Clock,
  Globe,
  Heart,
  Truck,
  Camera,
  Mic,
  Calculator,
  PieChart,
  TrendingUp
} from 'lucide-react';

export interface AICapability {
  id: string;
  name: string;
  description: string;
  icon: any;
  complexity: 'simple' | 'moderate' | 'advanced';
  category: string;
  useCases: string[];
  requiresHumanInput: boolean;
  estimatedBuildTime: string;
  successRate: number;
  examples: {
    input: string;
    output: string;
    confidence: number;
  }[];
}

export const aiCapabilities: { [key: string]: AICapability[] } = {
  vision: [
    {
      id: 'object-detection',
      name: 'Object Detection',
      description: 'Identifies and locates objects in images or video streams',
      icon: Eye,
      complexity: 'moderate',
      category: 'Computer Vision',
      useCases: ['Quality control', 'Security monitoring', 'Inventory tracking'],
      requiresHumanInput: false,
      estimatedBuildTime: '30-45 minutes',
      successRate: 92,
      examples: [
        { input: 'Photo of factory floor', output: 'Found 3 defective parts, 12 good parts', confidence: 94 },
        { input: 'Security camera feed', output: 'Person detected at entrance at 2:34 PM', confidence: 98 }
      ]
    },
    {
      id: 'medical-image-analysis',
      name: 'Medical Image Analysis',
      description: 'Analyzes medical scans to identify potential health issues',
      icon: Heart,
      complexity: 'advanced',
      category: 'Healthcare Vision',
      useCases: ['Radiology screening', 'Pathology detection', 'Emergency triage'],
      requiresHumanInput: true,
      estimatedBuildTime: '2-3 hours with expert help',
      successRate: 87,
      examples: [
        { input: 'Chest X-ray', output: 'Possible pneumonia detected (left lung)', confidence: 89 },
        { input: 'MRI brain scan', output: 'No anomalies detected', confidence: 96 }
      ]
    },
    {
      id: 'document-scanning',
      name: 'Document Text Recognition',
      description: 'Extracts text and information from documents and forms',
      icon: FileText,
      complexity: 'simple',
      category: 'Optical Character Recognition',
      useCases: ['Form processing', 'Invoice extraction', 'ID verification'],
      requiresHumanInput: false,
      estimatedBuildTime: '15-20 minutes',
      successRate: 94,
      examples: [
        { input: 'Insurance claim form', output: 'Policy: 12345, Amount: $2,500, Date: 2024-01-15', confidence: 97 },
        { input: 'Handwritten note', output: 'Patient reports mild headache', confidence: 78 }
      ]
    }
  ],
  language: [
    {
      id: 'translation',
      name: 'Language Translation',
      description: 'Translates text between different languages',
      icon: Globe,
      complexity: 'moderate',
      category: 'Natural Language Processing',
      useCases: ['Document translation', 'Customer support', 'Content localization'],
      requiresHumanInput: false,
      estimatedBuildTime: '25-35 minutes',
      successRate: 89,
      examples: [
        { input: 'Hello, how are you?', output: 'Hola, ¿cómo estás?', confidence: 95 },
        { input: 'Technical manual page', output: 'Translated technical content', confidence: 82 }
      ]
    },
    {
      id: 'cultural-translation',
      name: 'Cultural Context Translation',
      description: 'Translates while preserving cultural meaning and appropriateness',
      icon: Users,
      complexity: 'advanced',
      category: 'Cultural NLP',
      useCases: ['Indigenous language preservation', 'Cultural content', 'Ceremonial texts'],
      requiresHumanInput: true,
      estimatedBuildTime: '3-4 hours with community input',
      successRate: 76,
      examples: [
        { input: 'Traditional ceremony description', output: 'Culturally appropriate translation', confidence: 68 },
        { input: 'Elder knowledge text', output: 'Respectful translation with cultural notes', confidence: 73 }
      ]
    },
    {
      id: 'sentiment-analysis',
      name: 'Sentiment Analysis',
      description: 'Understands emotions and opinions in text',
      icon: MessageCircle,
      complexity: 'simple',
      category: 'Text Analytics',
      useCases: ['Customer feedback', 'Social media monitoring', 'Review analysis'],
      requiresHumanInput: false,
      estimatedBuildTime: '10-15 minutes',
      successRate: 91,
      examples: [
        { input: 'Customer review: "This product is amazing!"', output: 'Positive sentiment (95% confidence)', confidence: 95 },
        { input: 'Support ticket: "I\'m frustrated with..."', output: 'Negative sentiment (87% confidence)', confidence: 87 }
      ]
    }
  ],
  decision: [
    {
      id: 'classification',
      name: 'Smart Classification',
      description: 'Automatically categorizes items into predefined groups',
      icon: Target,
      complexity: 'simple',
      category: 'Decision Making',
      useCases: ['Email routing', 'Customer segmentation', 'Content categorization'],
      requiresHumanInput: false,
      estimatedBuildTime: '10-15 minutes',
      successRate: 93,
      examples: [
        { input: 'Support email about billing', output: 'Route to: Billing Department (Priority: Normal)', confidence: 96 },
        { input: 'Customer complaint', output: 'Route to: Customer Success (Priority: High)', confidence: 89 }
      ]
    },
    {
      id: 'risk-assessment',
      name: 'Risk Assessment',
      description: 'Evaluates risk levels and suggests appropriate actions',
      icon: Shield,
      complexity: 'moderate',
      category: 'Risk Analysis',
      useCases: ['Fraud detection', 'Credit scoring', 'Safety evaluation'],
      requiresHumanInput: false,
      estimatedBuildTime: '45-60 minutes',
      successRate: 88,
      examples: [
        { input: 'Insurance claim: $50,000 car accident', output: 'Medium risk - additional verification needed', confidence: 84 },
        { input: 'Credit application', output: 'Low risk - approve with standard terms', confidence: 92 }
      ]
    },
    {
      id: 'priority-scoring',
      name: 'Priority Scoring',
      description: 'Assigns priority levels to tasks, cases, or requests',
      icon: Clock,
      complexity: 'simple',
      category: 'Workflow Optimization',
      useCases: ['Task management', 'Emergency triage', 'Support tickets'],
      requiresHumanInput: false,
      estimatedBuildTime: '15-20 minutes',
      successRate: 90,
      examples: [
        { input: 'Patient: chest pain, shortness of breath', output: 'Priority: URGENT (treat immediately)', confidence: 97 },
        { input: 'IT ticket: printer not working', output: 'Priority: LOW (resolve within 24hrs)', confidence: 91 }
      ]
    }
  ],
  pattern: [
    {
      id: 'anomaly-detection',
      name: 'Anomaly Detection',
      description: 'Spots unusual patterns that deviate from normal behavior',
      icon: Search,
      complexity: 'moderate',
      category: 'Pattern Recognition',
      useCases: ['Fraud detection', 'System monitoring', 'Quality control'],
      requiresHumanInput: false,
      estimatedBuildTime: '40-50 minutes',
      successRate: 86,
      examples: [
        { input: 'Credit card transactions', output: 'Unusual spending pattern detected', confidence: 78 },
        { input: 'Manufacturing sensor data', output: 'Machine vibration anomaly found', confidence: 92 }
      ]
    },
    {
      id: 'trend-analysis',
      name: 'Trend Analysis',
      description: 'Identifies patterns and trends in data over time',
      icon: TrendingUp,
      complexity: 'simple',
      category: 'Data Analytics',
      useCases: ['Sales forecasting', 'Performance monitoring', 'Usage analytics'],
      requiresHumanInput: false,
      estimatedBuildTime: '20-25 minutes',
      successRate: 89,
      examples: [
        { input: 'Monthly sales data', output: '15% upward trend detected', confidence: 94 },
        { input: 'Website traffic', output: 'Seasonal pattern: peak on Mondays', confidence: 87 }
      ]
    }
  ],
  prediction: [
    {
      id: 'demand-forecasting',
      name: 'Demand Forecasting',
      description: 'Predicts future demand based on historical patterns',
      icon: BarChart3,
      complexity: 'moderate',
      category: 'Predictive Analytics',
      useCases: ['Inventory planning', 'Resource allocation', 'Capacity planning'],
      requiresHumanInput: false,
      estimatedBuildTime: '35-45 minutes',
      successRate: 83,
      examples: [
        { input: 'Product sales history', output: 'Expect 20% increase next quarter', confidence: 81 },
        { input: 'Seasonal data', output: 'Peak demand in December (250% of average)', confidence: 89 }
      ]
    },
    {
      id: 'failure-prediction',
      name: 'Failure Prediction',
      description: 'Predicts when equipment or systems are likely to fail',
      icon: Cpu,
      complexity: 'advanced',
      category: 'Predictive Maintenance',
      useCases: ['Equipment maintenance', 'System reliability', 'Cost optimization'],
      requiresHumanInput: true,
      estimatedBuildTime: '2-3 hours with expert help',
      successRate: 79,
      examples: [
        { input: 'Motor sensor readings', output: 'Bearing failure likely in 2-3 weeks', confidence: 76 },
        { input: 'Server performance metrics', output: 'Hard drive replacement needed soon', confidence: 84 }
      ]
    }
  ],
  automation: [
    {
      id: 'workflow-triggers',
      name: 'Workflow Triggers',
      description: 'Automatically triggers actions based on conditions',
      icon: Zap,
      complexity: 'simple',
      category: 'Process Automation',
      useCases: ['Email automation', 'Approval workflows', 'Alert systems'],
      requiresHumanInput: false,
      estimatedBuildTime: '10-15 minutes',
      successRate: 95,
      examples: [
        { input: 'High priority ticket created', output: 'Manager notified, escalation timer started', confidence: 98 },
        { input: 'Temperature exceeds 80°F', output: 'Cooling system activated', confidence: 99 }
      ]
    },
    {
      id: 'smart-routing',
      name: 'Smart Routing',
      description: 'Intelligently routes items to the right person or process',
      icon: Truck,
      complexity: 'moderate',
      category: 'Intelligent Routing',
      useCases: ['Customer support', 'Order processing', 'Resource allocation'],
      requiresHumanInput: false,
      estimatedBuildTime: '25-30 minutes',
      successRate: 91,
      examples: [
        { input: 'Technical support question', output: 'Route to: Senior Tech (available in 5 min)', confidence: 93 },
        { input: 'Spanish language inquiry', output: 'Route to: Bilingual agent Maria', confidence: 97 }
      ]
    }
  ]
};

export const getRecommendedCapabilities = (context?: any) => {
  // Return capabilities based on workflow context
  if (!context) {
    return [
      aiCapabilities.decision[0], // Smart Classification
      aiCapabilities.vision[0],   // Object Detection  
      aiCapabilities.language[2], // Sentiment Analysis
    ];
  }

  // Context-specific recommendations
  if (context.includes('medical') || context.includes('healthcare')) {
    return [
      aiCapabilities.vision[1],    // Medical Image Analysis
      aiCapabilities.decision[2],  // Priority Scoring
      aiCapabilities.pattern[0],   // Anomaly Detection
    ];
  }

  if (context.includes('translation') || context.includes('language')) {
    return [
      aiCapabilities.language[1],  // Cultural Translation
      aiCapabilities.language[0],  // Translation
      aiCapabilities.language[2],  // Sentiment Analysis
    ];
  }

  return [
    aiCapabilities.decision[0],
    aiCapabilities.vision[0],
    aiCapabilities.automation[0],
  ];
};

export const getCapabilityByComplexity = (complexity: 'simple' | 'moderate' | 'advanced') => {
  const allCapabilities = Object.values(aiCapabilities).flat();
  return allCapabilities.filter(cap => cap.complexity === complexity);
};

export const getCapabilitiesByCategory = (category: string) => {
  const allCapabilities = Object.values(aiCapabilities).flat();
  return allCapabilities.filter(cap => cap.category === category);
};