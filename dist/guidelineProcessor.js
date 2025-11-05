"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuidelineProcessor = void 0;
const fs_1 = require("fs");
const path = __importStar(require("path"));
const workflowExtractor_1 = require("./workflowExtractor");
const agentGenerator_1 = require("./agentGenerator");
const workflowOrchestrator_1 = require("./workflowOrchestrator");
class GuidelineProcessor {
    constructor() {
        this.guidelines = new Map();
        this.workflows = new Map();
        this.workflowExtractor = new workflowExtractor_1.WorkflowExtractor({
            llmProvider: 'claude',
            model: 'claude-3-sonnet',
            maxTokens: 4000
        });
        this.agentGenerator = new agentGenerator_1.AgentGenerator({
            llmProvider: 'claude',
            model: 'claude-3-sonnet',
            templates: this.getAgentTemplates()
        });
        this.orchestrator = new workflowOrchestrator_1.WorkflowOrchestrator({
            maxRetries: 3,
            timeout: 300000
        });
    }
    /**
     * Process a guideline document and extract workflow
     */
    async processGuideline(filePath, metadata) {
        console.log(`Processing guideline: ${filePath}`);
        // Create guideline metadata
        const guidelineId = this.generateId();
        const guideline = {
            id: guidelineId,
            name: metadata?.name || path.basename(filePath, path.extname(filePath)),
            version: metadata?.version || '1.0',
            domain: metadata?.domain || 'general',
            uploadDate: new Date(),
            filePath,
            status: 'processing'
        };
        this.guidelines.set(guidelineId, guideline);
        try {
            // Read guideline content
            const content = await fs_1.promises.readFile(filePath, 'utf-8');
            // Extract workflow structure
            const extractedData = await this.extractWorkflowFromGuideline(content, guideline);
            // Generate agents for each step
            const agents = await this.generateAgentsForWorkflow(extractedData.steps);
            // Create complete workflow
            const workflow = {
                id: this.generateId(),
                guidelineId,
                name: extractedData.name,
                description: extractedData.description,
                steps: extractedData.steps,
                agents,
                dataRequirements: extractedData.dataRequirements,
                qualityMetrics: extractedData.qualityMetrics,
                createdAt: new Date(),
                status: 'active'
            };
            // Store workflow
            this.workflows.set(workflow.id, workflow);
            // Update guideline status
            guideline.status = 'ready';
            this.guidelines.set(guidelineId, guideline);
            console.log(`✅ Workflow extracted successfully: ${workflow.name}`);
            return workflow;
        }
        catch (error) {
            guideline.status = 'error';
            this.guidelines.set(guidelineId, guideline);
            throw error;
        }
    }
    /**
     * Extract workflow from guideline content
     */
    async extractWorkflowFromGuideline(content, guideline) {
        const extractionPrompt = `
      Analyze this annotation guideline document and extract:
      1. Workflow steps with clear sequence
      2. Data requirements and formats
      3. Validation rules and quality checks
      4. Required AI capabilities for each step

      Document Domain: ${guideline.domain}
      
      Guideline Content:
      ${content}
    `;
        const extracted = await this.workflowExtractor.extract(extractionPrompt);
        // Parse and structure the extraction
        return this.parseExtractedWorkflow(extracted, guideline);
    }
    /**
     * Parse extracted workflow data
     */
    parseExtractedWorkflow(extracted, guideline) {
        // This would parse the LLM response into structured data
        // For now, creating a structured example based on guideline domain
        const domainWorkflows = {
            'medical': {
                name: 'Medical Image Annotation Workflow',
                description: 'Quality assurance for medical image annotations',
                steps: [
                    {
                        id: 'step-1',
                        name: 'Image Quality Validation',
                        description: 'Validate image quality and format',
                        agentType: 'validator',
                        inputs: ['image_file', 'metadata'],
                        outputs: ['quality_score', 'validation_report'],
                        validationRules: [
                            { field: 'format', rule: 'DICOM|PNG|JPG', errorMessage: 'Invalid image format' },
                            { field: 'resolution', rule: 'min:512x512', errorMessage: 'Resolution too low' }
                        ],
                        order: 1
                    },
                    {
                        id: 'step-2',
                        name: 'Anomaly Detection',
                        description: 'Detect and classify anomalies in medical images',
                        agentType: 'classifier',
                        inputs: ['validated_image', 'patient_data'],
                        outputs: ['anomaly_regions', 'classification_labels'],
                        validationRules: [],
                        order: 2
                    },
                    {
                        id: 'step-3',
                        name: 'Annotation Verification',
                        description: 'Verify annotation accuracy and completeness',
                        agentType: 'analyzer',
                        inputs: ['annotations', 'original_image'],
                        outputs: ['verification_report', 'confidence_scores'],
                        validationRules: [],
                        order: 3
                    }
                ],
                dataRequirements: {
                    inputFormat: 'DICOM/PNG/JPG',
                    outputFormat: 'JSON',
                    requiredFields: ['image_id', 'patient_id', 'study_date', 'modality'],
                    validationSchema: {}
                },
                qualityMetrics: [
                    { name: 'Annotation Accuracy', type: 'accuracy', threshold: 0.95, measurement: 'percentage' },
                    { name: 'Coverage Completeness', type: 'completeness', threshold: 0.98, measurement: 'percentage' },
                    { name: 'Inter-annotator Agreement', type: 'consistency', threshold: 0.90, measurement: 'kappa_score' }
                ]
            },
            'financial': {
                name: 'Financial Document Processing Workflow',
                description: 'Extract and validate financial document data',
                steps: [
                    {
                        id: 'step-1',
                        name: 'Document Classification',
                        description: 'Classify document type',
                        agentType: 'classifier',
                        inputs: ['document_file'],
                        outputs: ['document_type', 'confidence'],
                        validationRules: [],
                        order: 1
                    },
                    {
                        id: 'step-2',
                        name: 'Data Extraction',
                        description: 'Extract key financial data',
                        agentType: 'extractor',
                        inputs: ['classified_document'],
                        outputs: ['extracted_data', 'extraction_confidence'],
                        validationRules: [],
                        order: 2
                    },
                    {
                        id: 'step-3',
                        name: 'Validation and Reconciliation',
                        description: 'Validate extracted data',
                        agentType: 'validator',
                        inputs: ['extracted_data', 'validation_rules'],
                        outputs: ['validated_data', 'validation_report'],
                        validationRules: [],
                        order: 3
                    }
                ],
                dataRequirements: {
                    inputFormat: 'PDF/Image',
                    outputFormat: 'JSON',
                    requiredFields: ['vendor_name', 'invoice_number', 'amount', 'date'],
                    validationSchema: {}
                },
                qualityMetrics: [
                    { name: 'Extraction Accuracy', type: 'accuracy', threshold: 0.98, measurement: 'percentage' },
                    { name: 'Field Completeness', type: 'completeness', threshold: 1.0, measurement: 'percentage' }
                ]
            },
            'customer-support': {
                name: 'Customer Support Ticket Workflow',
                description: 'Process and route customer support tickets',
                steps: [
                    {
                        id: 'step-1',
                        name: 'Sentiment Analysis',
                        description: 'Analyze customer sentiment',
                        agentType: 'analyzer',
                        inputs: ['ticket_text', 'customer_history'],
                        outputs: ['sentiment_score', 'priority_level'],
                        validationRules: [],
                        order: 1
                    },
                    {
                        id: 'step-2',
                        name: 'Intent Classification',
                        description: 'Classify customer intent',
                        agentType: 'classifier',
                        inputs: ['ticket_text'],
                        outputs: ['intent_category', 'sub_category'],
                        validationRules: [],
                        order: 2
                    },
                    {
                        id: 'step-3',
                        name: 'Response Generation',
                        description: 'Generate appropriate response',
                        agentType: 'generator',
                        inputs: ['intent', 'sentiment', 'knowledge_base'],
                        outputs: ['response_draft', 'suggested_actions'],
                        validationRules: [],
                        order: 3
                    }
                ],
                dataRequirements: {
                    inputFormat: 'Text/Email',
                    outputFormat: 'JSON',
                    requiredFields: ['ticket_id', 'customer_id', 'message', 'timestamp'],
                    validationSchema: {}
                },
                qualityMetrics: [
                    { name: 'Response Accuracy', type: 'accuracy', threshold: 0.92, measurement: 'percentage' },
                    { name: 'Customer Satisfaction', type: 'consistency', threshold: 4.5, measurement: 'rating' }
                ]
            }
        };
        // Determine domain from guideline
        const domain = guideline.name.toLowerCase().includes('medical') ? 'medical' :
            guideline.name.toLowerCase().includes('financial') ? 'financial' :
                guideline.name.toLowerCase().includes('customer') ? 'customer-support' : 'medical';
        return domainWorkflows[domain];
    }
    /**
     * Generate agents for workflow steps
     */
    async generateAgentsForWorkflow(steps) {
        const agents = [];
        for (const step of steps) {
            const agent = await this.generateAgent(step);
            agents.push(agent);
        }
        return agents;
    }
    /**
     * Generate individual agent
     */
    async generateAgent(step) {
        const agentTemplates = {
            validator: {
                system: `You are a validation agent responsible for ${step.description}.
                 Validate inputs according to specified rules and return detailed reports.`,
                capabilities: ['validate', 'verify', 'check_quality']
            },
            classifier: {
                system: `You are a classification agent responsible for ${step.description}.
                 Classify inputs into appropriate categories with confidence scores.`,
                capabilities: ['classify', 'categorize', 'label']
            },
            extractor: {
                system: `You are a data extraction agent responsible for ${step.description}.
                 Extract relevant information from inputs accurately.`,
                capabilities: ['extract', 'parse', 'identify']
            },
            analyzer: {
                system: `You are an analysis agent responsible for ${step.description}.
                 Analyze inputs and provide detailed insights and metrics.`,
                capabilities: ['analyze', 'evaluate', 'measure']
            },
            generator: {
                system: `You are a generation agent responsible for ${step.description}.
                 Generate appropriate outputs based on inputs and context.`,
                capabilities: ['generate', 'create', 'compose']
            }
        };
        const template = agentTemplates[step.agentType] || agentTemplates.analyzer;
        return {
            id: this.generateId(),
            name: `${step.name} Agent`,
            type: step.agentType,
            capabilities: template.capabilities,
            llmModel: 'claude-3',
            prompts: {
                system: template.system,
                user: `Process the following input: {input}\nApply these rules: {rules}\nReturn structured output.`
            },
            configuration: {
                stepId: step.id,
                inputs: step.inputs,
                outputs: step.outputs,
                validationRules: step.validationRules
            },
            status: 'generated'
        };
    }
    /**
     * Get available workflows
     */
    getWorkflows() {
        return Array.from(this.workflows.values());
    }
    /**
     * Get workflow by ID
     */
    getWorkflow(id) {
        return this.workflows.get(id);
    }
    /**
     * Execute workflow
     */
    async executeWorkflow(workflowId, inputData) {
        const workflow = this.workflows.get(workflowId);
        if (!workflow) {
            throw new Error(`Workflow ${workflowId} not found`);
        }
        console.log(`Executing workflow: ${workflow.name}`);
        // Prepare agents for orchestration
        const agentInstances = workflow.agents.map(agent => ({
            id: agent.id,
            execute: async (input) => {
                // This would call the actual LLM with the agent's prompts
                console.log(`Agent ${agent.name} processing...`);
                return { processed: true, data: input };
            }
        }));
        // Execute through orchestrator
        const result = await this.orchestrator.execute({
            id: workflowId,
            name: workflow.name,
            agents: agentInstances,
            steps: workflow.steps.map(s => ({
                agentId: workflow.agents.find(a => a.configuration.stepId === s.id)?.id || '',
                inputs: s.inputs,
                outputs: s.outputs,
                retryPolicy: { maxRetries: 3, backoffMs: 1000 }
            }))
        }, inputData);
        return result;
    }
    /**
     * Get agent templates
     */
    getAgentTemplates() {
        return {
            validator: { basePrompt: 'Validate the following data:', type: 'validation' },
            classifier: { basePrompt: 'Classify the following input:', type: 'classification' },
            extractor: { basePrompt: 'Extract data from:', type: 'extraction' },
            analyzer: { basePrompt: 'Analyze the following:', type: 'analysis' }
        };
    }
    /**
     * Generate unique ID
     */
    generateId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Export workflow configuration
     */
    exportWorkflow(workflowId) {
        const workflow = this.workflows.get(workflowId);
        if (!workflow) {
            throw new Error(`Workflow ${workflowId} not found`);
        }
        return JSON.stringify(workflow, null, 2);
    }
    /**
     * Import workflow configuration
     */
    importWorkflow(workflowJson) {
        const workflow = JSON.parse(workflowJson);
        workflow.id = this.generateId(); // Generate new ID
        workflow.createdAt = new Date();
        this.workflows.set(workflow.id, workflow);
        return workflow;
    }
}
exports.GuidelineProcessor = GuidelineProcessor;
