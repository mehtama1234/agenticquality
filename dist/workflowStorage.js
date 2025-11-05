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
exports.WorkflowStorage = void 0;
const fs_1 = require("fs");
const path = __importStar(require("path"));
class WorkflowStorage {
    constructor(config) {
        this.cache = new Map();
        this.config = {
            basePath: config?.basePath || './data/workflows',
            enableCache: config?.enableCache ?? true,
            maxCacheSize: config?.maxCacheSize || 100
        };
        this.dbPath = path.join(this.config.basePath, 'workflows.json');
        this.initialize();
    }
    /**
     * Initialize storage
     */
    async initialize() {
        // Create storage directory if it doesn't exist
        await fs_1.promises.mkdir(this.config.basePath, { recursive: true });
        // Load existing workflows into cache
        if (this.config.enableCache) {
            await this.loadCache();
        }
    }
    /**
     * Load workflows into cache
     */
    async loadCache() {
        try {
            const data = await fs_1.promises.readFile(this.dbPath, 'utf-8');
            const workflows = JSON.parse(data);
            workflows.forEach(workflow => {
                if (this.cache.size < this.config.maxCacheSize) {
                    this.cache.set(workflow.id, workflow);
                }
            });
        }
        catch (error) {
            // File doesn't exist yet, will be created on first save
            console.log('No existing workflow database found, will create new one');
        }
    }
    /**
     * Save workflow to storage
     */
    async saveWorkflow(workflow) {
        // Update cache
        if (this.config.enableCache) {
            this.cache.set(workflow.id, workflow);
        }
        // Load all workflows
        const workflows = await this.loadAllWorkflows();
        // Update or add workflow
        const index = workflows.findIndex(w => w.id === workflow.id);
        if (index >= 0) {
            workflows[index] = workflow;
        }
        else {
            workflows.push(workflow);
        }
        // Save to file
        await fs_1.promises.writeFile(this.dbPath, JSON.stringify(workflows, null, 2), 'utf-8');
        // Also save individual workflow file for easier access
        const workflowFile = path.join(this.config.basePath, `${workflow.id}.json`);
        await fs_1.promises.writeFile(workflowFile, JSON.stringify(workflow, null, 2), 'utf-8');
    }
    /**
     * Get workflow by ID
     */
    async getWorkflow(id) {
        // Check cache first
        if (this.config.enableCache && this.cache.has(id)) {
            return this.cache.get(id);
        }
        // Load from file
        try {
            const workflowFile = path.join(this.config.basePath, `${id}.json`);
            const data = await fs_1.promises.readFile(workflowFile, 'utf-8');
            const workflow = JSON.parse(data);
            // Update cache
            if (this.config.enableCache) {
                this.cache.set(id, workflow);
            }
            return workflow;
        }
        catch (error) {
            return null;
        }
    }
    /**
     * Get all workflows
     */
    async getAllWorkflows() {
        return this.loadAllWorkflows();
    }
    /**
     * Get workflows by domain
     */
    async getWorkflowsByDomain(domain) {
        const workflows = await this.loadAllWorkflows();
        return workflows.filter(w => w.domain === domain);
    }
    /**
     * Get active workflows
     */
    async getActiveWorkflows() {
        const workflows = await this.loadAllWorkflows();
        return workflows.filter(w => w.status === 'active');
    }
    /**
     * Update workflow status
     */
    async updateWorkflowStatus(id, status) {
        const workflow = await this.getWorkflow(id);
        if (!workflow) {
            throw new Error(`Workflow ${id} not found`);
        }
        workflow.status = status;
        workflow.updatedAt = new Date();
        await this.saveWorkflow(workflow);
    }
    /**
     * Update workflow metrics
     */
    async updateWorkflowMetrics(id, executionTime, success) {
        const workflow = await this.getWorkflow(id);
        if (!workflow) {
            throw new Error(`Workflow ${id} not found`);
        }
        // Update execution count
        workflow.executionCount++;
        workflow.lastExecuted = new Date();
        // Update metrics
        const metrics = workflow.metrics;
        // Calculate average execution time
        if (metrics.averageExecutionTime) {
            metrics.averageExecutionTime =
                (metrics.averageExecutionTime * (workflow.executionCount - 1) + executionTime) /
                    workflow.executionCount;
        }
        else {
            metrics.averageExecutionTime = executionTime;
        }
        // Update success rate
        metrics.totalProcessed = (metrics.totalProcessed || 0) + 1;
        const successCount = success ?
            ((metrics.successRate || 0) * (metrics.totalProcessed - 1) / 100) + 1 :
            ((metrics.successRate || 0) * (metrics.totalProcessed - 1) / 100);
        metrics.successRate = (successCount / metrics.totalProcessed) * 100;
        workflow.updatedAt = new Date();
        await this.saveWorkflow(workflow);
    }
    /**
     * Delete workflow
     */
    async deleteWorkflow(id) {
        // Remove from cache
        if (this.config.enableCache) {
            this.cache.delete(id);
        }
        // Load all workflows
        const workflows = await this.loadAllWorkflows();
        // Remove workflow
        const filtered = workflows.filter(w => w.id !== id);
        // Save updated list
        await fs_1.promises.writeFile(this.dbPath, JSON.stringify(filtered, null, 2), 'utf-8');
        // Delete individual workflow file
        try {
            const workflowFile = path.join(this.config.basePath, `${id}.json`);
            await fs_1.promises.unlink(workflowFile);
        }
        catch (error) {
            // File might not exist
        }
    }
    /**
     * Search workflows
     */
    async searchWorkflows(query) {
        const workflows = await this.loadAllWorkflows();
        const lowercaseQuery = query.toLowerCase();
        return workflows.filter(w => w.name.toLowerCase().includes(lowercaseQuery) ||
            w.description.toLowerCase().includes(lowercaseQuery) ||
            w.domain.toLowerCase().includes(lowercaseQuery));
    }
    /**
     * Get workflow statistics
     */
    async getStatistics() {
        const workflows = await this.loadAllWorkflows();
        const stats = {
            total: workflows.length,
            byStatus: {
                draft: workflows.filter(w => w.status === 'draft').length,
                active: workflows.filter(w => w.status === 'active').length,
                archived: workflows.filter(w => w.status === 'archived').length
            },
            byDomain: {},
            totalExecutions: 0,
            averageSuccessRate: 0
        };
        // Calculate domain distribution
        workflows.forEach(w => {
            stats.byDomain[w.domain] = (stats.byDomain[w.domain] || 0) + 1;
            stats.totalExecutions += w.executionCount;
        });
        // Calculate average success rate
        const workflowsWithMetrics = workflows.filter(w => w.metrics.successRate !== undefined);
        if (workflowsWithMetrics.length > 0) {
            stats.averageSuccessRate =
                workflowsWithMetrics.reduce((sum, w) => sum + (w.metrics.successRate || 0), 0) /
                    workflowsWithMetrics.length;
        }
        return stats;
    }
    /**
     * Export workflows
     */
    async exportWorkflows(ids) {
        let workflows;
        if (ids && ids.length > 0) {
            workflows = [];
            for (const id of ids) {
                const workflow = await this.getWorkflow(id);
                if (workflow) {
                    workflows.push(workflow);
                }
            }
        }
        else {
            workflows = await this.loadAllWorkflows();
        }
        return JSON.stringify(workflows, null, 2);
    }
    /**
     * Import workflows
     */
    async importWorkflows(data) {
        const workflows = JSON.parse(data);
        let imported = 0;
        for (const workflow of workflows) {
            // Generate new ID to avoid conflicts
            workflow.id = this.generateId();
            workflow.createdAt = new Date();
            workflow.updatedAt = new Date();
            workflow.executionCount = 0;
            workflow.metrics = {};
            await this.saveWorkflow(workflow);
            imported++;
        }
        return imported;
    }
    /**
     * Load all workflows from storage
     */
    async loadAllWorkflows() {
        try {
            const data = await fs_1.promises.readFile(this.dbPath, 'utf-8');
            return JSON.parse(data);
        }
        catch (error) {
            return [];
        }
    }
    /**
     * Generate unique ID
     */
    generateId() {
        return `wf-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * Clear cache
     */
    clearCache() {
        this.cache.clear();
    }
    /**
     * Get cache statistics
     */
    getCacheStats() {
        return {
            size: this.cache.size,
            maxSize: this.config.maxCacheSize
        };
    }
}
exports.WorkflowStorage = WorkflowStorage;
