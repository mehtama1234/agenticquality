import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Helper to load workflows from storage
async function loadWorkflows() {
  const workflowDir = path.join(__dirname, 'data', 'workflows');
  try {
    const files = await fs.readdir(workflowDir);
    const workflows = [];
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const content = await fs.readFile(path.join(workflowDir, file), 'utf-8');
        workflows.push(JSON.parse(content));
      }
    }
    
    return workflows;
  } catch (error) {
    console.error('Error loading workflows:', error);
    return [];
  }
}

// API Routes

// Get all workflows
app.get('/api/workflows', async (req, res) => {
  const workflows = await loadWorkflows();
  res.json(workflows);
});

// Get workflow by ID
app.get('/api/workflows/:id', async (req, res) => {
  const workflows = await loadWorkflows();
  const workflow = workflows.find(w => w.id === req.params.id);
  
  if (workflow) {
    res.json(workflow);
  } else {
    res.status(404).json({ error: 'Workflow not found' });
  }
});

// Get agents from all workflows
app.get('/api/agents', async (req, res) => {
  const workflows = await loadWorkflows();
  const agents = [];
  
  workflows.forEach(workflow => {
    workflow.steps.forEach((step, index) => {
      agents.push({
        id: `agent-${workflow.id}-${index}`,
        name: `${step.name} Agent`,
        type: step.type,
        status: 'active',
        workflow: workflow.name,
        domain: workflow.domain,
        capabilities: getAgentCapabilities(step.type),
        model: 'claude-3-sonnet'
      });
    });
  });
  
  res.json(agents);
});

// Get agent capabilities based on type
function getAgentCapabilities(type) {
  const capabilities = {
    validator: ['validate', 'verify', 'check_quality'],
    classifier: ['classify', 'categorize', 'label'],
    extractor: ['extract', 'parse', 'identify'],
    analyzer: ['analyze', 'evaluate', 'measure'],
    generator: ['generate', 'create', 'compose']
  };
  return capabilities[type] || ['process'];
}

// Get projects (workflows grouped by domain) - Enhanced for Original UI
app.get('/api/projects', async (req, res) => {
  const workflows = await loadWorkflows();
  
  // Create rich demo dataset that combines real guideline data with original UI design data
  const demoProjects = [
    // Real project from medical guidelines
    {
      id: 'emergency-radiology',
      title: 'Emergency Medical Scans',
      industry: 'Healthcare',
      description: 'AI-powered analysis of emergency room CT scans and X-rays for rapid diagnosis',
      statusColor: 'bg-green-500',
      qualityScore: '94.2',
      processingSpeed: '2.1 min avg',
      roi: '280% ROI',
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
      ]
    },
    // Real project from financial guidelines  
    {
      id: 'document-processing',
      title: 'Financial Document Processing',
      industry: 'Finance',
      description: 'Automated processing and validation of invoices, receipts, and financial documents',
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
            description: 'Automated approval/rejection'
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
          id: 'fraud-detector',
          name: 'Fraud Detection AI',
          reason: 'Enhanced security for financial documents',
          priority: 'critical',
          description: 'Specialized AI for detecting fraudulent documents and suspicious patterns',
          suggestedFor: 'validation'
        },
        {
          id: 'handwriting-specialist',
          name: 'Handwriting Recognition AI',
          reason: 'Better accuracy for handwritten forms',
          priority: 'high',
          description: 'Specialized OCR for handwritten claim forms and medical notes',
          suggestedFor: 'ocr-extraction'
        }
      ]
    },
    // Real project from customer support guidelines
    {
      id: 'customer-service-optimization',
      title: 'Customer Service Optimization',
      industry: 'Customer Service',
      description: 'AI-powered ticket classification and response generation for customer support',
      statusColor: 'bg-purple-500',
      qualityScore: '89.1',
      processingSpeed: '2.3 min avg',
      roi: '220% ROI',
      pipeline: {
        stages: [
          {
            id: 'ticket-intake',
            name: 'Ticket Intake',
            status: 'completed',
            icon: 'Upload',
            description: 'Multi-channel ticket ingestion'
          },
          {
            id: 'classification',
            name: 'Classification',
            status: 'completed',
            icon: 'Settings',
            description: 'Ticket categorization and priority'
          },
          {
            id: 'sentiment-analysis',
            name: 'Sentiment Analysis',
            status: 'active',
            icon: 'Brain',
            description: 'Customer emotion and urgency detection'
          },
          {
            id: 'response-generation',
            name: 'Response Generation',
            status: 'pending',
            icon: 'FileText',
            description: 'AI-powered response drafting'
          }
        ],
        currentStage: 'sentiment-analysis',
        completionRate: 0.65
      },
      agents: [
        {
          id: 'ticket-classifier',
          name: 'Ticket Classification AI',
          type: 'ai-agent',
          status: 'active',
          accuracy: '92.4%',
          throughput: '450 tickets/hr'
        },
        {
          id: 'sentiment-analyzer',
          name: 'Sentiment Analysis AI',
          type: 'ai-agent',
          status: 'active',
          accuracy: '87.8%',
          throughput: '380 tickets/hr'
        }
      ],
      neededAgents: [
        {
          id: 'emotion-analyzer',
          name: 'Advanced Emotion AI',
          reason: 'Better understanding of customer sentiment',
          priority: 'high', 
          description: 'Deep analysis of customer emotions beyond basic sentiment',
          suggestedFor: 'analysis'
        }
      ]
    }
  ];

  res.json(demoProjects);
});

function getDomainProjectName(domain) {
  const names = {
    'medical': 'Emergency Medical Scans',
    'financial': 'Financial Document Processing',
    'customer-support': 'Customer Service Optimization'
  };
  return names[domain] || domain;
}

function getDomainIndustry(domain) {
  const industries = {
    'medical': 'Healthcare',
    'financial': 'Finance',
    'customer-support': 'Customer Service'
  };
  return industries[domain] || 'Technology';
}

function getDomainDescription(domain) {
  const descriptions = {
    'medical': 'AI-powered analysis of emergency room CT scans and X-rays for rapid diagnosis',
    'financial': 'Automated processing and validation of invoices, receipts, and financial documents', 
    'customer-support': 'AI-powered ticket classification and response generation for customer support'
  };
  return descriptions[domain] || 'Workflow processing domain';
}

// Convert workflow steps to pipeline stages
function createPipelineFromWorkflows(workflows) {
  if (!workflows || workflows.length === 0) return { stages: [], currentStage: '', completionRate: 0 };
  
  const workflow = workflows[0]; // Use first workflow as template
  const stageIcons = {
    'validator': 'Upload',
    'classifier': 'Settings', 
    'extractor': 'Brain',
    'analyzer': 'UserCheck',
    'generator': 'FileText'
  };
  
  const stages = workflow.steps.map((step, index) => ({
    id: step.name.toLowerCase().replace(/\s+/g, '-'),
    name: step.name,
    status: index === 0 ? 'completed' : index === 1 ? 'active' : 'pending',
    icon: stageIcons[step.type] || 'Settings',
    description: `${step.type} processing stage`
  }));
  
  const currentStageIndex = 1; // Simulate being on second stage
  const completionRate = Math.min((currentStageIndex + 0.6) / stages.length, 1);
  
  return {
    stages,
    currentStage: stages[currentStageIndex]?.id || stages[0]?.id,
    completionRate,
    issue: Math.random() > 0.7 ? 'Minor latency detected in processing queue' : null
  };
}

// Generate agents from workflow steps
function createAgentsFromWorkflows(workflows) {
  const agents = [];
  workflows.forEach(workflow => {
    workflow.steps.forEach((step, index) => {
      agents.push({
        id: `${workflow.domain}-${step.type}-${index}`,
        name: `${step.name} AI`,
        type: 'ai-agent',
        status: Math.random() > 0.1 ? 'active' : 'paused',
        accuracy: `${(Math.random() * 10 + 88).toFixed(1)}%`,
        throughput: `${Math.floor(Math.random() * 150 + 100)} items/hr`
      });
    });
  });
  return agents;
}

// Generate needed agents based on domain analysis
function generateNeededAgents(industry) {
  const neededAgentsByIndustry = {
    'Healthcare': [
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
    'Finance': [
      {
        id: 'fraud-detector',
        name: 'Fraud Detection AI',
        reason: 'Enhanced security for financial documents',
        priority: 'critical',
        description: 'Specialized AI for detecting fraudulent documents and suspicious patterns',
        suggestedFor: 'validation'
      },
      {
        id: 'currency-converter',
        name: 'Multi-Currency Processor',
        reason: 'Handle international transactions',
        priority: 'medium',
        description: 'Process documents with multiple currencies and exchange rates',
        suggestedFor: 'extraction'
      }
    ],
    'Customer Service': [
      {
        id: 'emotion-analyzer',
        name: 'Advanced Emotion AI',
        reason: 'Better understanding of customer sentiment',
        priority: 'high', 
        description: 'Deep analysis of customer emotions beyond basic sentiment',
        suggestedFor: 'analysis'
      }
    ]
  };
  
  return neededAgentsByIndustry[industry] || [];
}

// Execute workflow
app.post('/api/workflows/:id/execute', async (req, res) => {
  const workflows = await loadWorkflows();
  const workflow = workflows.find(w => w.id === req.params.id);
  
  if (!workflow) {
    return res.status(404).json({ error: 'Workflow not found' });
  }
  
  // Simulate execution
  const results = workflow.steps.map(step => ({
    step: step.name,
    status: 'completed',
    confidence: Math.random() * 0.3 + 0.7,
    processingTime: Math.floor(Math.random() * 1000) + 500
  }));
  
  const execution = {
    workflowId: workflow.id,
    workflowName: workflow.name,
    timestamp: new Date().toISOString(),
    success: true,
    results,
    totalTime: results.reduce((sum, r) => sum + r.processingTime, 0),
    averageConfidence: results.reduce((sum, r) => sum + r.confidence, 0) / results.length
  };
  
  res.json(execution);
});

// Get metrics
app.get('/api/metrics', async (req, res) => {
  const workflows = await loadWorkflows();
  
  const metrics = {
    totalWorkflows: workflows.length,
    totalAgents: workflows.reduce((sum, w) => sum + w.steps.length, 0),
    domains: [...new Set(workflows.map(w => w.domain))],
    executions: Math.floor(Math.random() * 100) + 50,
    successRate: Math.random() * 10 + 90,
    averageProcessingTime: Math.floor(Math.random() * 2000) + 1000,
    recentExecutions: generateRecentExecutions(workflows)
  };
  
  res.json(metrics);
});

function generateRecentExecutions(workflows) {
  const executions = [];
  const now = Date.now();
  
  for (let i = 0; i < 5; i++) {
    const workflow = workflows[Math.floor(Math.random() * workflows.length)];
    if (workflow) {
      executions.push({
        id: `exec-${i}`,
        workflowName: workflow.name,
        domain: workflow.domain,
        timestamp: new Date(now - i * 3600000).toISOString(),
        success: Math.random() > 0.1,
        processingTime: Math.floor(Math.random() * 3000) + 1000,
        confidence: Math.random() * 0.2 + 0.8
      });
    }
  }
  
  return executions;
}

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Agentic Quality Platform API Server`);
  console.log(`📡 Running on http://localhost:${PORT}`);
  console.log('\nAvailable endpoints:');
  console.log('  GET  /api/workflows');
  console.log('  GET  /api/workflows/:id');
  console.log('  POST /api/workflows/:id/execute');
  console.log('  GET  /api/agents');
  console.log('  GET  /api/projects');
  console.log('  GET  /api/metrics');
  console.log('  GET  /health\n');
});