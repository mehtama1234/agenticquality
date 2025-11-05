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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const path = __importStar(require("path"));
const guidelineProcessor_1 = require("../services/guidelineProcessor");
const workflowStorage_1 = require("../services/workflowStorage");
const workflowOrchestrator_1 = require("../services/workflowOrchestrator");
const router = express_1.default.Router();
// Configure file upload
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads/guidelines');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.pdf', '.md', '.txt', '.docx'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedTypes.includes(ext)) {
            cb(null, true);
        }
        else {
            cb(new Error('Invalid file type. Only PDF, MD, TXT, and DOCX files are allowed.'));
        }
    }
});
// Initialize services
const guidelineProcessor = new guidelineProcessor_1.GuidelineProcessor();
const workflowStorage = new workflowStorage_1.WorkflowStorage({
    basePath: './data/workflows',
    enableCache: true,
    maxCacheSize: 100
});
const orchestrator = new workflowOrchestrator_1.WorkflowOrchestrator({
    maxRetries: 3,
    timeout: 300000
});
/**
 * Upload and process guideline document
 * POST /api/workflows/guidelines/upload
 */
router.post('/guidelines/upload', upload.single('guideline'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const metadata = {
            name: req.body.name || req.file.originalname,
            domain: req.body.domain || 'general',
            version: req.body.version || '1.0'
        };
        // Process guideline
        const workflow = await guidelineProcessor.processGuideline(req.file.path, metadata);
        // Store workflow
        const workflowRecord = {
            id: workflow.id,
            guidelineId: workflow.guidelineId,
            name: workflow.name,
            description: workflow.description,
            domain: metadata.domain,
            version: metadata.version,
            workflow: workflow.steps,
            agents: workflow.agents,
            createdAt: new Date(),
            updatedAt: new Date(),
            status: 'active',
            executionCount: 0,
            metrics: {}
        };
        await workflowStorage.saveWorkflow(workflowRecord);
        res.json({
            success: true,
            workflow: {
                id: workflow.id,
                name: workflow.name,
                description: workflow.description,
                stepsCount: workflow.steps.length,
                agentsCount: workflow.agents.length
            }
        });
    }
    catch (error) {
        console.error('Error processing guideline:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Process guideline from existing file
 * POST /api/workflows/guidelines/process
 */
router.post('/guidelines/process', async (req, res) => {
    try {
        const { filePath, name, domain, version } = req.body;
        if (!filePath) {
            return res.status(400).json({ error: 'File path is required' });
        }
        // Process guideline
        const workflow = await guidelineProcessor.processGuideline(filePath, {
            name,
            domain,
            version
        });
        // Store workflow
        const workflowRecord = {
            id: workflow.id,
            guidelineId: workflow.guidelineId,
            name: workflow.name,
            description: workflow.description,
            domain: domain || 'general',
            version: version || '1.0',
            workflow: workflow.steps,
            agents: workflow.agents,
            createdAt: new Date(),
            updatedAt: new Date(),
            status: 'active',
            executionCount: 0,
            metrics: {}
        };
        await workflowStorage.saveWorkflow(workflowRecord);
        res.json({
            success: true,
            workflow: {
                id: workflow.id,
                name: workflow.name,
                description: workflow.description,
                stepsCount: workflow.steps.length,
                agentsCount: workflow.agents.length
            }
        });
    }
    catch (error) {
        console.error('Error processing guideline:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Get all workflows
 * GET /api/workflows
 */
router.get('/', async (req, res) => {
    try {
        const workflows = await workflowStorage.getAllWorkflows();
        res.json(workflows);
    }
    catch (error) {
        console.error('Error fetching workflows:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Get workflow by ID
 * GET /api/workflows/:id
 */
router.get('/:id', async (req, res) => {
    try {
        const workflow = await workflowStorage.getWorkflow(req.params.id);
        if (!workflow) {
            return res.status(404).json({ error: 'Workflow not found' });
        }
        res.json(workflow);
    }
    catch (error) {
        console.error('Error fetching workflow:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Get workflows by domain
 * GET /api/workflows/domain/:domain
 */
router.get('/domain/:domain', async (req, res) => {
    try {
        const workflows = await workflowStorage.getWorkflowsByDomain(req.params.domain);
        res.json(workflows);
    }
    catch (error) {
        console.error('Error fetching workflows:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Execute workflow
 * POST /api/workflows/:id/execute
 */
router.post('/:id/execute', async (req, res) => {
    try {
        const workflow = await workflowStorage.getWorkflow(req.params.id);
        if (!workflow) {
            return res.status(404).json({ error: 'Workflow not found' });
        }
        const startTime = Date.now();
        // Execute workflow
        const result = await guidelineProcessor.executeWorkflow(req.params.id, req.body);
        const executionTime = Date.now() - startTime;
        // Update metrics
        await workflowStorage.updateWorkflowMetrics(req.params.id, executionTime, result.success);
        res.json({
            success: true,
            workflowId: req.params.id,
            executionTime,
            result
        });
    }
    catch (error) {
        console.error('Error executing workflow:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Update workflow status
 * PUT /api/workflows/:id/status
 */
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        if (!['draft', 'active', 'archived'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }
        await workflowStorage.updateWorkflowStatus(req.params.id, status);
        res.json({ success: true, status });
    }
    catch (error) {
        console.error('Error updating workflow status:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Delete workflow
 * DELETE /api/workflows/:id
 */
router.delete('/:id', async (req, res) => {
    try {
        await workflowStorage.deleteWorkflow(req.params.id);
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting workflow:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Search workflows
 * GET /api/workflows/search?q=query
 */
router.get('/search', async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) {
            return res.status(400).json({ error: 'Search query is required' });
        }
        const workflows = await workflowStorage.searchWorkflows(query);
        res.json(workflows);
    }
    catch (error) {
        console.error('Error searching workflows:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Get workflow statistics
 * GET /api/workflows/stats
 */
router.get('/stats', async (req, res) => {
    try {
        const stats = await workflowStorage.getStatistics();
        res.json(stats);
    }
    catch (error) {
        console.error('Error fetching statistics:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Export workflows
 * GET /api/workflows/export
 */
router.get('/export', async (req, res) => {
    try {
        const ids = req.query.ids ? req.query.ids.split(',') : undefined;
        const exportData = await workflowStorage.exportWorkflows(ids);
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', 'attachment; filename="workflows-export.json"');
        res.send(exportData);
    }
    catch (error) {
        console.error('Error exporting workflows:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Import workflows
 * POST /api/workflows/import
 */
router.post('/import', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const fs = require('fs').promises;
        const data = await fs.readFile(req.file.path, 'utf-8');
        const imported = await workflowStorage.importWorkflows(data);
        res.json({ success: true, imported });
    }
    catch (error) {
        console.error('Error importing workflows:', error);
        res.status(500).json({ error: error.message });
    }
});
/**
 * Process sample guidelines
 * POST /api/workflows/process-samples
 */
router.post('/process-samples', async (req, res) => {
    try {
        const guidelineFiles = [
            {
                path: './guidelines/medical-imaging-annotation.md',
                domain: 'medical',
                name: 'Medical Imaging Annotation'
            },
            {
                path: './guidelines/financial-document-annotation.md',
                domain: 'financial',
                name: 'Financial Document Processing'
            },
            {
                path: './guidelines/customer-support-annotation.md',
                domain: 'customer-support',
                name: 'Customer Support Ticket Processing'
            }
        ];
        const results = [];
        for (const guideline of guidelineFiles) {
            try {
                const workflow = await guidelineProcessor.processGuideline(guideline.path, {
                    name: guideline.name,
                    domain: guideline.domain,
                    version: '1.0'
                });
                const workflowRecord = {
                    id: workflow.id,
                    guidelineId: workflow.guidelineId,
                    name: workflow.name,
                    description: workflow.description,
                    domain: guideline.domain,
                    version: '1.0',
                    workflow: workflow.steps,
                    agents: workflow.agents,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    status: 'active',
                    executionCount: 0,
                    metrics: {}
                };
                await workflowStorage.saveWorkflow(workflowRecord);
                results.push({
                    success: true,
                    name: workflow.name,
                    id: workflow.id,
                    stepsCount: workflow.steps.length,
                    agentsCount: workflow.agents.length
                });
            }
            catch (error) {
                results.push({
                    success: false,
                    name: guideline.name,
                    error: error.message
                });
            }
        }
        res.json({
            success: true,
            processed: results.length,
            results
        });
    }
    catch (error) {
        console.error('Error processing sample guidelines:', error);
        res.status(500).json({ error: error.message });
    }
});
exports.default = router;
//# sourceMappingURL=workflowAPI.js.map