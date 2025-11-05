"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWorkflowNodes = exports.getStageIcon = exports.projectsData = void 0;
exports.projectsData = [
    {
        id: 'emergency-radiology',
        title: 'Emergency Medical Scans',
        industry: 'Healthcare',
        description: 'AI-powered analysis of emergency room CT scans and X-rays for rapid diagnosis',
        statusColor: 'bg-green-500',
        qualityScore: '94.2',
        processingSpeed: '2.1 min avg',
        roi: '280% ROI',
        // Enhanced data for pipeline visualization
        pipeline: {
            stages: [
                {
                    id: 'intake',
                    name: 'Scan Intake',
                    status: 'completed',
                    icon: 'Upload',
                    description: 'DICOM files received and validated'
                },
                {
                    id: 'preprocessing',
                    name: 'Image Prep',
                    status: 'completed',
                    icon: 'Settings',
                    description: 'Image enhancement and standardization'
                },
                {
                    id: 'ai-analysis',
                    name: 'AI Analysis',
                    status: 'active',
                    icon: 'Brain',
                    description: 'Multi-model diagnostic analysis'
                },
                {
                    id: 'human-review',
                    name: 'Expert Review',
                    status: 'pending',
                    icon: 'UserCheck',
                    description: 'Radiologist validation for critical cases'
                },
                {
                    id: 'report',
                    name: 'Final Report',
                    status: 'pending',
                    icon: 'FileText',
                    description: 'Structured diagnostic report generation'
                }
            ],
            currentStage: 'ai-analysis',
            completionRate: 0.6
        },
        agents: [
            {
                id: 'pneumonia-detector',
                name: 'Pneumonia Detection AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '96.8%',
                throughput: '150 scans/hr'
            },
            {
                id: 'fracture-analyzer',
                name: 'Fracture Analysis AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '94.2%',
                throughput: '200 scans/hr'
            },
            {
                id: 'triage-classifier',
                name: 'Emergency Triage AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '98.1%',
                throughput: '300 scans/hr'
            }
        ],
        // New: Needed AI agents that should be created
        neededAgents: [
            {
                id: 'pediatric-specialist',
                name: 'Pediatric Imaging Specialist',
                reason: 'Better accuracy for children under 12',
                priority: 'high',
                description: 'Specialized AI for analyzing pediatric medical images with age-appropriate parameters',
                suggestedFor: 'ai-analysis'
            },
            {
                id: 'contrast-analyzer',
                name: 'Contrast Enhancement AI',
                reason: 'Improve visibility of subtle abnormalities',
                priority: 'medium',
                description: 'Enhances image contrast to highlight potential issues missed by standard processing',
                suggestedFor: 'preprocessing'
            }
        ],
        metrics: {
            totalProcessed: 12847,
            avgProcessingTime: '2.1 min',
            humanEscalationRate: '8.2%',
            criticalCaseDetection: '99.7%'
        }
    },
    {
        id: 'low-resource-translation',
        title: 'Indigenous Language Translation',
        industry: 'Education & Social Impact',
        description: 'AI-powered translation for low-resource languages with community validation',
        statusColor: 'bg-amber-500',
        qualityScore: '78.6',
        processingSpeed: '3.5 min avg',
        roi: '180% ROI',
        pipeline: {
            stages: [
                {
                    id: 'text-input',
                    name: 'Text Input',
                    status: 'completed',
                    icon: 'Upload',
                    description: 'Multi-format text and document ingestion'
                },
                {
                    id: 'language-detection',
                    name: 'Language ID',
                    status: 'completed',
                    icon: 'Search',
                    description: 'Identify specific language and dialect'
                },
                {
                    id: 'preprocessing',
                    name: 'Text Prep',
                    status: 'completed',
                    icon: 'Settings',
                    description: 'Script normalization and cleaning'
                },
                {
                    id: 'translation',
                    name: 'Translation',
                    status: 'active',
                    icon: 'Brain',
                    description: 'Core AI translation processing'
                },
                {
                    id: 'cultural-adaptation',
                    name: 'Cultural Review',
                    status: 'blocked',
                    icon: 'Users',
                    description: 'Cultural context and appropriateness validation'
                },
                {
                    id: 'community-validation',
                    name: 'Community Check',
                    status: 'pending',
                    icon: 'UserCheck',
                    description: 'Native speaker validation and corrections'
                },
                {
                    id: 'output',
                    name: 'Final Output',
                    status: 'pending',
                    icon: 'FileText',
                    description: 'Translated content with confidence scores'
                }
            ],
            currentStage: 'cultural-adaptation',
            completionRate: 0.55,
            issue: 'Limited cultural context understanding for indigenous expressions'
        },
        agents: [
            {
                id: 'language-detector',
                name: 'Language Detection AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '94.3%',
                throughput: '500 texts/hr'
            },
            {
                id: 'basic-translator',
                name: 'Core Translation Engine',
                type: 'ai-agent',
                status: 'active',
                accuracy: '72.8%',
                throughput: '120 texts/hr'
            },
            {
                id: 'text-preprocessor',
                name: 'Script Normalizer',
                type: 'ai-agent',
                status: 'active',
                accuracy: '96.1%',
                throughput: '800 texts/hr'
            },
            {
                id: 'confidence-scorer',
                name: 'Quality Assessment AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '89.4%',
                throughput: '300 texts/hr'
            }
        ],
        neededAgents: [
            {
                id: 'cultural-context-specialist',
                name: 'Cultural Context Specialist',
                reason: 'Critical: Indigenous concepts need cultural understanding',
                priority: 'critical',
                description: 'AI trained on cultural contexts, traditional knowledge, and ceremonial language appropriate for indigenous communities',
                suggestedFor: 'cultural-adaptation'
            },
            {
                id: 'dialect-adapter',
                name: 'Regional Dialect AI',
                reason: 'Handle regional language variations',
                priority: 'high',
                description: 'Specialized translation for regional dialects and linguistic variations within language families',
                suggestedFor: 'translation'
            },
            {
                id: 'domain-translator',
                name: 'Domain-Specific Translator',
                reason: 'Better accuracy for specialized content',
                priority: 'high',
                description: 'Enhanced translation for legal, medical, educational, and ceremonial texts',
                suggestedFor: 'translation'
            },
            {
                id: 'community-feedback-analyzer',
                name: 'Feedback Learning AI',
                reason: 'Learn from community corrections',
                priority: 'medium',
                description: 'AI that analyzes community feedback to continuously improve translation quality',
                suggestedFor: 'community-validation'
            },
            {
                id: 'elder-knowledge-integrator',
                name: 'Traditional Knowledge AI',
                reason: 'Incorporate elder wisdom and traditional terms',
                priority: 'medium',
                description: 'AI that respects and integrates traditional knowledge and elder-validated terminology',
                suggestedFor: 'cultural-adaptation'
            }
        ],
        metrics: {
            textsTranslated: 8432,
            avgProcessingTime: '3.5 min',
            communityValidationRate: '45.7%',
            culturalAccuracyScore: '68.2%',
            languagesCovered: 23,
            activeCommunityValidators: 147
        }
    },
    {
        id: 'tesla-vision',
        title: 'Tesla Autonomous Vision',
        industry: 'Automotive',
        description: 'Real-time computer vision for autonomous vehicle decision-making',
        statusColor: 'bg-orange-500',
        qualityScore: '89.1',
        processingSpeed: '33ms avg',
        roi: '450% ROI',
        pipeline: {
            stages: [
                {
                    id: 'sensor-fusion',
                    name: 'Sensor Data',
                    status: 'completed',
                    icon: 'Camera',
                    description: 'Multi-camera and radar data fusion'
                },
                {
                    id: 'object-detection',
                    name: 'Object Detection',
                    status: 'completed',
                    icon: 'Eye',
                    description: 'Real-time object identification and tracking'
                },
                {
                    id: 'path-planning',
                    name: 'Path Planning',
                    status: 'blocked',
                    icon: 'Route',
                    description: 'Optimal route calculation and obstacle avoidance'
                },
                {
                    id: 'decision-engine',
                    name: 'Decision Engine',
                    status: 'blocked',
                    icon: 'Zap',
                    description: 'Real-time driving decisions and commands'
                },
                {
                    id: 'safety-validation',
                    name: 'Safety Check',
                    status: 'pending',
                    icon: 'Shield',
                    description: 'Multi-layer safety validation system'
                }
            ],
            currentStage: 'path-planning',
            completionRate: 0.4,
            issue: 'Performance degradation in complex urban scenarios'
        },
        agents: [
            {
                id: 'object-detector',
                name: 'Multi-Object Detection AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '92.4%',
                throughput: '60 FPS'
            },
            {
                id: 'lane-detector',
                name: 'Lane Detection AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '97.8%',
                throughput: '60 FPS'
            },
            {
                id: 'path-planner',
                name: 'Path Planning AI',
                type: 'ai-agent',
                status: 'degraded',
                accuracy: '78.3%',
                throughput: '45 FPS'
            },
            {
                id: 'safety-monitor',
                name: 'Safety Monitoring AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '99.9%',
                throughput: '120 FPS'
            }
        ],
        // Critical needed agents for Tesla workflow
        neededAgents: [
            {
                id: 'urban-path-optimizer',
                name: 'Urban Path Optimizer',
                reason: 'Fix performance degradation in city driving',
                priority: 'critical',
                description: 'Advanced path planning AI optimized for complex urban scenarios with heavy traffic',
                suggestedFor: 'path-planning'
            },
            {
                id: 'weather-adapter',
                name: 'Weather Adaptation AI',
                reason: 'Handle adverse weather conditions',
                priority: 'high',
                description: 'Adjusts driving algorithms based on real-time weather conditions and visibility',
                suggestedFor: 'decision-engine'
            },
            {
                id: 'emergency-responder',
                name: 'Emergency Vehicle Detector',
                reason: 'Better recognition of emergency vehicles',
                priority: 'medium',
                description: 'Specialized detection for ambulances, fire trucks, and police vehicles',
                suggestedFor: 'object-detection'
            }
        ],
        metrics: {
            totalMiles: 2847293,
            avgLatency: '33ms',
            safetyScore: '99.97%',
            interventionRate: '0.003%'
        }
    },
    {
        id: 'document-processing',
        title: 'Insurance Claims Processing',
        industry: 'Financial Services',
        description: 'Automated extraction and validation of insurance claim documents',
        statusColor: 'bg-blue-500',
        qualityScore: '96.7',
        processingSpeed: '45 sec avg',
        roi: '340% ROI',
        pipeline: {
            stages: [
                {
                    id: 'document-intake',
                    name: 'Document Upload',
                    status: 'completed',
                    icon: 'Upload',
                    description: 'Multi-format document ingestion'
                },
                {
                    id: 'ocr-extraction',
                    name: 'Text Extraction',
                    status: 'completed',
                    icon: 'FileText',
                    description: 'OCR and intelligent text parsing'
                },
                {
                    id: 'data-validation',
                    name: 'Data Validation',
                    status: 'completed',
                    icon: 'CheckCircle',
                    description: 'Cross-reference and accuracy checks'
                },
                {
                    id: 'fraud-detection',
                    name: 'Fraud Analysis',
                    status: 'active',
                    icon: 'Shield',
                    description: 'AI-powered fraud pattern detection'
                },
                {
                    id: 'claim-decision',
                    name: 'Decision Engine',
                    status: 'pending',
                    icon: 'Scale',
                    description: 'Automated claim approval/rejection'
                }
            ],
            currentStage: 'fraud-detection',
            completionRate: 0.8
        },
        agents: [
            {
                id: 'ocr-engine',
                name: 'Document OCR AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '98.9%',
                throughput: '500 docs/hr'
            },
            {
                id: 'fraud-detector',
                name: 'Fraud Detection AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '94.6%',
                throughput: '1200 claims/hr'
            },
            {
                id: 'data-validator',
                name: 'Data Validation AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '97.2%',
                throughput: '800 forms/hr'
            }
        ],
        neededAgents: [
            {
                id: 'handwriting-specialist',
                name: 'Handwriting Recognition AI',
                reason: 'Better accuracy for handwritten forms',
                priority: 'high',
                description: 'Specialized OCR for handwritten claim forms and medical notes',
                suggestedFor: 'ocr-extraction'
            },
            {
                id: 'damage-assessor',
                name: 'Photo Damage Assessor',
                reason: 'Automated damage assessment from photos',
                priority: 'medium',
                description: 'Computer vision AI to assess vehicle and property damage from uploaded photos',
                suggestedFor: 'data-validation'
            }
        ],
        metrics: {
            claimsProcessed: 45231,
            avgProcessingTime: '45 sec',
            fraudDetectionRate: '12.4%',
            straightThroughProcessing: '89.3%'
        }
    },
    {
        id: 'content-moderation',
        title: 'Social Media Content Safety',
        industry: 'Technology',
        description: 'Multi-modal content moderation for social media platforms',
        statusColor: 'bg-purple-500',
        qualityScore: '97.8',
        processingSpeed: '150ms avg',
        roi: '520% ROI',
        pipeline: {
            stages: [
                {
                    id: 'content-ingestion',
                    name: 'Content Intake',
                    status: 'completed',
                    icon: 'Download',
                    description: 'Multi-media content ingestion and preprocessing'
                },
                {
                    id: 'content-analysis',
                    name: 'AI Analysis',
                    status: 'completed',
                    icon: 'Brain',
                    description: 'Multi-modal harmful content detection'
                },
                {
                    id: 'risk-scoring',
                    name: 'Risk Scoring',
                    status: 'completed',
                    icon: 'BarChart',
                    description: 'Context-aware risk assessment'
                },
                {
                    id: 'human-review',
                    name: 'Human Review',
                    status: 'active',
                    icon: 'Users',
                    description: 'Expert review of edge cases'
                },
                {
                    id: 'action-execution',
                    name: 'Content Action',
                    status: 'pending',
                    icon: 'Settings',
                    description: 'Automated content moderation actions'
                }
            ],
            currentStage: 'human-review',
            completionRate: 0.75
        },
        agents: [
            {
                id: 'text-moderator',
                name: 'Text Content AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '96.4%',
                throughput: '10K posts/min'
            },
            {
                id: 'image-moderator',
                name: 'Image Analysis AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '94.8%',
                throughput: '5K images/min'
            },
            {
                id: 'video-moderator',
                name: 'Video Content AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '92.1%',
                throughput: '500 videos/min'
            },
            {
                id: 'context-analyzer',
                name: 'Context Analysis AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '89.7%',
                throughput: '8K posts/min'
            }
        ],
        neededAgents: [
            {
                id: 'multilingual-detector',
                name: 'Multilingual Content AI',
                reason: 'Support for 50+ languages',
                priority: 'high',
                description: 'Advanced multilingual hate speech and harmful content detection',
                suggestedFor: 'content-analysis'
            },
            {
                id: 'deepfake-detector',
                name: 'Deepfake Detection AI',
                reason: 'Identify synthetic media and deepfakes',
                priority: 'critical',
                description: 'Specialized AI to detect AI-generated fake videos and images',
                suggestedFor: 'content-analysis'
            }
        ],
        metrics: {
            contentProcessed: 2847293,
            avgResponseTime: '150ms',
            humanReviewRate: '3.2%',
            userAppealRate: '1.8%'
        }
    },
    {
        id: 'quality-control',
        title: 'Manufacturing Quality Control',
        industry: 'Manufacturing',
        description: 'Computer vision-based defect detection in manufacturing lines',
        statusColor: 'bg-emerald-500',
        qualityScore: '99.1',
        processingSpeed: '500ms avg',
        roi: '780% ROI',
        pipeline: {
            stages: [
                {
                    id: 'image-capture',
                    name: 'Image Capture',
                    status: 'completed',
                    icon: 'Camera',
                    description: 'High-resolution product photography'
                },
                {
                    id: 'defect-detection',
                    name: 'Defect Detection',
                    status: 'completed',
                    icon: 'Search',
                    description: 'AI-powered visual defect identification'
                },
                {
                    id: 'classification',
                    name: 'Defect Classification',
                    status: 'completed',
                    icon: 'Tag',
                    description: 'Defect type and severity classification'
                },
                {
                    id: 'quality-decision',
                    name: 'Quality Decision',
                    status: 'completed',
                    icon: 'CheckCircle',
                    description: 'Pass/fail decision and routing'
                },
                {
                    id: 'reporting',
                    name: 'Quality Report',
                    status: 'active',
                    icon: 'FileText',
                    description: 'Automated quality reporting and trends'
                }
            ],
            currentStage: 'reporting',
            completionRate: 0.95
        },
        agents: [
            {
                id: 'surface-inspector',
                name: 'Surface Defect AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '99.2%',
                throughput: '2000 parts/hr'
            },
            {
                id: 'dimension-checker',
                name: 'Dimension Check AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '99.8%',
                throughput: '1500 parts/hr'
            },
            {
                id: 'color-validator',
                name: 'Color Quality AI',
                type: 'ai-agent',
                status: 'active',
                accuracy: '98.4%',
                throughput: '3000 parts/hr'
            }
        ],
        neededAgents: [
            {
                id: 'micro-defect-detector',
                name: 'Micro-Defect Specialist',
                reason: 'Detect defects smaller than 0.1mm',
                priority: 'medium',
                description: 'Ultra-high resolution defect detection for microscopic flaws',
                suggestedFor: 'defect-detection'
            }
        ],
        metrics: {
            partsInspected: 847293,
            defectDetectionRate: '99.1%',
            falsePositiveRate: '0.8%',
            productionUptime: '99.7%'
        }
    }
];
// Helper function to get stage icon
const getStageIcon = (iconName) => {
    const iconMap = {
        'Upload': 'Upload',
        'Settings': 'Settings',
        'Brain': 'Brain',
        'UserCheck': 'UserCheck',
        'FileText': 'FileText',
        'Camera': 'Camera',
        'Eye': 'Eye',
        'Route': 'Route',
        'Zap': 'Zap',
        'Shield': 'Shield',
        'CheckCircle': 'CheckCircle',
        'Scale': 'Scale',
        'Download': 'Download',
        'BarChart': 'BarChart3',
        'Users': 'Users',
        'Search': 'Search',
        'Tag': 'Tag'
    };
    return iconMap[iconName] || 'Circle';
};
exports.getStageIcon = getStageIcon;
// Enhanced workflow nodes for detailed canvas view
const getWorkflowNodes = (projectId) => {
    if (!projectId)
        return [];
    const project = exports.projectsData.find(p => p.id === projectId);
    if (!project)
        return [];
    // Create detailed workflow nodes based on project data
    switch (projectId) {
        case 'emergency-radiology':
            return [
                {
                    id: 'dicom-input',
                    name: 'DICOM Input',
                    type: 'data-source',
                    status: 'healthy',
                    icon: 'Upload',
                    position: { x: 50, y: 100 },
                    outcomeDescription: 'Receives emergency medical scans from hospital systems',
                    specs: {
                        throughput: '250 scans/hour',
                        queueSize: 0,
                        errorRate: '0.1%'
                    },
                    connections: ['image-preprocessor'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'image-preprocessor',
                    name: 'Image Enhancement',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'Settings',
                    position: { x: 300, y: 100 },
                    outcomeDescription: 'Standardizes image quality and removes noise for better analysis',
                    specs: {
                        throughput: '240 scans/hour',
                        queueSize: 3,
                        errorRate: '0.2%',
                        accuracy: '99.1%'
                    },
                    connections: ['pneumonia-detector', 'fracture-analyzer', 'triage-classifier'],
                    trend: 'improving',
                    workload: 'normal',
                    needsUpgrade: 'Better pediatric image processing needed',
                    upgradeAgent: 'contrast-analyzer'
                },
                {
                    id: 'pneumonia-detector',
                    name: 'Pneumonia Detection AI',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'Brain',
                    position: { x: 550, y: 50 },
                    outcomeDescription: 'Identifies pneumonia patterns in chest X-rays and CT scans',
                    specs: {
                        throughput: '150 scans/hour',
                        queueSize: 0,
                        errorRate: '0.3%',
                        accuracy: '96.8%'
                    },
                    connections: ['results-aggregator'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'fracture-analyzer',
                    name: 'Fracture Analysis AI',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'Brain',
                    position: { x: 550, y: 150 },
                    outcomeDescription: 'Detects bone fractures and calculates severity scores',
                    specs: {
                        throughput: '200 scans/hour',
                        queueSize: 1,
                        errorRate: '0.4%',
                        accuracy: '94.2%'
                    },
                    connections: ['results-aggregator'],
                    trend: 'improving',
                    workload: 'normal'
                },
                {
                    id: 'triage-classifier',
                    name: 'Emergency Triage AI',
                    type: 'ai-agent',
                    status: 'warning',
                    icon: 'Brain',
                    position: { x: 550, y: 250 },
                    outcomeDescription: 'Prioritizes cases by urgency and routes critical conditions immediately',
                    specs: {
                        throughput: '300 scans/hour',
                        queueSize: 0,
                        errorRate: '0.1%',
                        accuracy: '98.1%'
                    },
                    connections: ['results-aggregator'],
                    trend: 'stable',
                    workload: 'high',
                    needsUpgrade: 'Pediatric cases need specialized handling',
                    upgradeAgent: 'pediatric-specialist'
                },
                {
                    id: 'results-aggregator',
                    name: 'Results Combiner',
                    type: 'processing',
                    status: 'healthy',
                    icon: 'FileText',
                    position: { x: 800, y: 150 },
                    outcomeDescription: 'Combines all AI findings into a unified diagnostic report',
                    specs: {
                        throughput: '240 reports/hour',
                        queueSize: 2,
                        errorRate: '0.1%'
                    },
                    connections: ['human-reviewer'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'human-reviewer',
                    name: 'Radiologist Review',
                    type: 'human-review',
                    status: 'healthy',
                    icon: 'UserCheck',
                    position: { x: 1050, y: 150 },
                    outcomeDescription: 'Expert radiologist validates AI findings for critical cases',
                    specs: {
                        throughput: '20 cases/hour',
                        queueSize: 8,
                        errorRate: '0.0%'
                    },
                    connections: ['final-report'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'final-report',
                    name: 'Report Generator',
                    type: 'output',
                    status: 'healthy',
                    icon: 'FileText',
                    position: { x: 1300, y: 150 },
                    outcomeDescription: 'Generates structured diagnostic reports for physician review',
                    specs: {
                        throughput: '240 reports/hour',
                        queueSize: 0,
                        errorRate: '0.0%'
                    },
                    connections: [],
                    trend: 'stable',
                    workload: 'normal'
                }
            ];
        case 'low-resource-translation':
            return [
                {
                    id: 'text-input',
                    name: 'Text Input System',
                    type: 'data-source',
                    status: 'healthy',
                    icon: 'Upload',
                    position: { x: 50, y: 150 },
                    outcomeDescription: 'Receives text documents, audio transcripts, and digital content for translation',
                    specs: {
                        throughput: '500 texts/hour',
                        queueSize: 2,
                        errorRate: '0.1%'
                    },
                    connections: ['language-detector'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'language-detector',
                    name: 'Language Detection AI',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'Search',
                    position: { x: 250, y: 150 },
                    outcomeDescription: 'Identifies specific indigenous language and regional dialect variations',
                    specs: {
                        throughput: '500 texts/hour',
                        queueSize: 0,
                        errorRate: '0.2%',
                        accuracy: '94.3%'
                    },
                    connections: ['text-preprocessor'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'text-preprocessor',
                    name: 'Script Normalizer',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'Settings',
                    position: { x: 450, y: 150 },
                    outcomeDescription: 'Cleans and standardizes text, handles special characters and formatting',
                    specs: {
                        throughput: '800 texts/hour',
                        queueSize: 1,
                        errorRate: '0.1%',
                        accuracy: '96.1%'
                    },
                    connections: ['basic-translator'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'basic-translator',
                    name: 'Core Translation Engine',
                    type: 'ai-agent',
                    status: 'warning',
                    icon: 'Brain',
                    position: { x: 650, y: 150 },
                    outcomeDescription: 'Translates text using available language models and parallel corpora',
                    specs: {
                        throughput: '120 texts/hour',
                        queueSize: 8,
                        errorRate: '1.2%',
                        accuracy: '72.8%'
                    },
                    connections: ['cultural-adapter'],
                    trend: 'stable',
                    workload: 'high',
                    needsUpgrade: 'Limited training data affects quality for specialized domains',
                    upgradeAgent: 'domain-translator'
                },
                {
                    id: 'cultural-adapter',
                    name: 'Cultural Context Filter',
                    type: 'processing',
                    status: 'crisis',
                    icon: 'Users',
                    position: { x: 850, y: 150 },
                    outcomeDescription: 'Reviews translations for cultural appropriateness and traditional knowledge respect',
                    specs: {
                        throughput: '80 texts/hour',
                        queueSize: 23,
                        errorRate: '3.8%'
                    },
                    connections: ['community-validator'],
                    trend: 'declining',
                    workload: 'overloaded',
                    needsUpgrade: 'Critical: Missing understanding of indigenous cultural concepts',
                    upgradeAgent: 'cultural-context-specialist'
                },
                {
                    id: 'community-validator',
                    name: 'Community Review',
                    type: 'human-review',
                    status: 'healthy',
                    icon: 'UserCheck',
                    position: { x: 1050, y: 150 },
                    outcomeDescription: 'Native speakers and elders validate translations for accuracy and respect',
                    specs: {
                        throughput: '15 texts/hour',
                        queueSize: 12,
                        errorRate: '0.0%'
                    },
                    connections: ['confidence-scorer'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'confidence-scorer',
                    name: 'Quality Assessment AI',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'BarChart3',
                    position: { x: 1250, y: 150 },
                    outcomeDescription: 'Calculates confidence scores and identifies areas needing human review',
                    specs: {
                        throughput: '300 texts/hour',
                        queueSize: 2,
                        errorRate: '0.3%',
                        accuracy: '89.4%'
                    },
                    connections: ['output-generator'],
                    trend: 'improving',
                    workload: 'normal'
                },
                {
                    id: 'output-generator',
                    name: 'Translation Output',
                    type: 'output',
                    status: 'healthy',
                    icon: 'FileText',
                    position: { x: 1450, y: 150 },
                    outcomeDescription: 'Delivers final translations with confidence scores and cultural notes',
                    specs: {
                        throughput: '120 texts/hour',
                        queueSize: 0,
                        errorRate: '0.0%'
                    },
                    connections: [],
                    trend: 'stable',
                    workload: 'normal'
                },
                // Additional specialized workflow paths
                {
                    id: 'dialect-processor',
                    name: 'Regional Dialect Handler',
                    type: 'processing',
                    status: 'warning',
                    icon: 'Brain',
                    position: { x: 650, y: 50 },
                    outcomeDescription: 'Handles regional language variations and dialectal differences',
                    specs: {
                        throughput: '90 texts/hour',
                        queueSize: 6,
                        errorRate: '2.1%'
                    },
                    connections: ['cultural-adapter'],
                    trend: 'stable',
                    workload: 'high',
                    needsUpgrade: 'Many dialects not well supported',
                    upgradeAgent: 'dialect-adapter'
                }
            ];
        case 'tesla-vision':
            return [
                {
                    id: 'sensor-input',
                    name: 'Sensor Fusion',
                    type: 'data-source',
                    status: 'healthy',
                    icon: 'Camera',
                    position: { x: 50, y: 100 },
                    outcomeDescription: 'Combines camera, radar, and lidar data into unified stream',
                    specs: {
                        throughput: '60 FPS',
                        queueSize: 0,
                        errorRate: '0.01%'
                    },
                    connections: ['object-detector', 'lane-detector'],
                    trend: 'stable',
                    workload: 'high'
                },
                {
                    id: 'object-detector',
                    name: 'Multi-Object Detection AI',
                    type: 'ai-agent',
                    status: 'warning',
                    icon: 'Eye',
                    position: { x: 300, y: 50 },
                    outcomeDescription: 'Identifies vehicles, pedestrians, cyclists, and road signs in real-time',
                    specs: {
                        throughput: '60 FPS',
                        queueSize: 0,
                        errorRate: '0.02%',
                        accuracy: '92.4%'
                    },
                    connections: ['path-planner'],
                    trend: 'stable',
                    workload: 'high',
                    needsUpgrade: 'Missing emergency vehicle detection',
                    upgradeAgent: 'emergency-responder'
                },
                {
                    id: 'lane-detector',
                    name: 'Lane Detection AI',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'Eye',
                    position: { x: 300, y: 150 },
                    outcomeDescription: 'Tracks lane markings and road boundaries for safe navigation',
                    specs: {
                        throughput: '60 FPS',
                        queueSize: 0,
                        errorRate: '0.01%',
                        accuracy: '97.8%'
                    },
                    connections: ['path-planner'],
                    trend: 'improving',
                    workload: 'normal'
                },
                {
                    id: 'path-planner',
                    name: 'Path Planning AI',
                    type: 'ai-agent',
                    status: 'crisis',
                    icon: 'Route',
                    position: { x: 550, y: 100 },
                    outcomeDescription: 'Calculates optimal driving path while avoiding obstacles',
                    specs: {
                        throughput: '45 FPS',
                        queueSize: 15,
                        errorRate: '2.1%',
                        accuracy: '78.3%'
                    },
                    connections: ['decision-engine'],
                    trend: 'declining',
                    workload: 'overloaded',
                    needsUpgrade: 'Critical: Urban scenario performance failing',
                    upgradeAgent: 'urban-path-optimizer'
                },
                {
                    id: 'decision-engine',
                    name: 'Driving Decision AI',
                    type: 'ai-agent',
                    status: 'warning',
                    icon: 'Brain',
                    position: { x: 800, y: 100 },
                    outcomeDescription: 'Makes real-time driving decisions based on environmental analysis',
                    specs: {
                        throughput: '40 FPS',
                        queueSize: 8,
                        errorRate: '1.8%',
                        accuracy: '82.1%'
                    },
                    connections: ['safety-monitor'],
                    trend: 'declining',
                    workload: 'high',
                    needsUpgrade: 'Weather adaptation needed',
                    upgradeAgent: 'weather-adapter'
                },
                {
                    id: 'safety-monitor',
                    name: 'Safety Monitoring AI',
                    type: 'ai-agent',
                    status: 'healthy',
                    icon: 'Shield',
                    position: { x: 1050, y: 100 },
                    outcomeDescription: 'Continuously validates safety of all driving decisions',
                    specs: {
                        throughput: '120 FPS',
                        queueSize: 0,
                        errorRate: '0.001%',
                        accuracy: '99.9%'
                    },
                    connections: ['vehicle-control'],
                    trend: 'stable',
                    workload: 'normal'
                },
                {
                    id: 'vehicle-control',
                    name: 'Vehicle Control',
                    type: 'output',
                    status: 'healthy',
                    icon: 'Settings',
                    position: { x: 1300, y: 100 },
                    outcomeDescription: 'Executes driving commands to steering, braking, and acceleration',
                    specs: {
                        throughput: '60 FPS',
                        queueSize: 0,
                        errorRate: '0.0%'
                    },
                    connections: [],
                    trend: 'stable',
                    workload: 'normal'
                }
            ];
        // Add other project cases with similar enhancements...
        default:
            return [];
    }
};
exports.getWorkflowNodes = getWorkflowNodes;
//# sourceMappingURL=workflowData.js.map