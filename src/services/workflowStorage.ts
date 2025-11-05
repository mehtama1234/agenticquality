import { promises as fs } from 'fs';
import * as path from 'path';

interface WorkflowRecord {
  id: string;
  guidelineId: string;
  name: string;
  description: string;
  domain: string;
  version: string;
  workflow: any;
  agents: any[];
  createdAt: Date;
  updatedAt: Date;
  status: 'draft' | 'active' | 'archived';
  executionCount: number;
  lastExecuted?: Date;
  metrics: {
    averageExecutionTime?: number;
    successRate?: number;
    totalProcessed?: number;
  };
}

interface StorageConfig {
  basePath: string;
  enableCache: boolean;
  maxCacheSize: number;
}

export class WorkflowStorage {
  private config: StorageConfig;
  private cache: Map<string, WorkflowRecord> = new Map();
  private dbPath: string;

  constructor(config?: Partial<StorageConfig>) {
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
  private async initialize() {
    // Create storage directory if it doesn't exist
    await fs.mkdir(this.config.basePath, { recursive: true });

    // Load existing workflows into cache
    if (this.config.enableCache) {
      await this.loadCache();
    }
  }

  /**
   * Load workflows into cache
   */
  private async loadCache() {
    try {
      const data = await fs.readFile(this.dbPath, 'utf-8');
      const workflows = JSON.parse(data) as WorkflowRecord[];
      
      workflows.forEach(workflow => {
        if (this.cache.size < this.config.maxCacheSize) {
          this.cache.set(workflow.id, workflow);
        }
      });
    } catch (error) {
      // File doesn't exist yet, will be created on first save
      console.log('No existing workflow database found, will create new one');
    }
  }

  /**
   * Save workflow to storage
   */
  async saveWorkflow(workflow: WorkflowRecord): Promise<void> {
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
    } else {
      workflows.push(workflow);
    }

    // Save to file
    await fs.writeFile(
      this.dbPath,
      JSON.stringify(workflows, null, 2),
      'utf-8'
    );

    // Also save individual workflow file for easier access
    const workflowFile = path.join(this.config.basePath, `${workflow.id}.json`);
    await fs.writeFile(
      workflowFile,
      JSON.stringify(workflow, null, 2),
      'utf-8'
    );
  }

  /**
   * Get workflow by ID
   */
  async getWorkflow(id: string): Promise<WorkflowRecord | null> {
    // Check cache first
    if (this.config.enableCache && this.cache.has(id)) {
      return this.cache.get(id)!;
    }

    // Load from file
    try {
      const workflowFile = path.join(this.config.basePath, `${id}.json`);
      const data = await fs.readFile(workflowFile, 'utf-8');
      const workflow = JSON.parse(data) as WorkflowRecord;
      
      // Update cache
      if (this.config.enableCache) {
        this.cache.set(id, workflow);
      }
      
      return workflow;
    } catch (error) {
      return null;
    }
  }

  /**
   * Get all workflows
   */
  async getAllWorkflows(): Promise<WorkflowRecord[]> {
    return this.loadAllWorkflows();
  }

  /**
   * Get workflows by domain
   */
  async getWorkflowsByDomain(domain: string): Promise<WorkflowRecord[]> {
    const workflows = await this.loadAllWorkflows();
    return workflows.filter(w => w.domain === domain);
  }

  /**
   * Get active workflows
   */
  async getActiveWorkflows(): Promise<WorkflowRecord[]> {
    const workflows = await this.loadAllWorkflows();
    return workflows.filter(w => w.status === 'active');
  }

  /**
   * Update workflow status
   */
  async updateWorkflowStatus(id: string, status: 'draft' | 'active' | 'archived'): Promise<void> {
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
  async updateWorkflowMetrics(id: string, executionTime: number, success: boolean): Promise<void> {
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
    } else {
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
  async deleteWorkflow(id: string): Promise<void> {
    // Remove from cache
    if (this.config.enableCache) {
      this.cache.delete(id);
    }

    // Load all workflows
    const workflows = await this.loadAllWorkflows();
    
    // Remove workflow
    const filtered = workflows.filter(w => w.id !== id);
    
    // Save updated list
    await fs.writeFile(
      this.dbPath,
      JSON.stringify(filtered, null, 2),
      'utf-8'
    );

    // Delete individual workflow file
    try {
      const workflowFile = path.join(this.config.basePath, `${id}.json`);
      await fs.unlink(workflowFile);
    } catch (error) {
      // File might not exist
    }
  }

  /**
   * Search workflows
   */
  async searchWorkflows(query: string): Promise<WorkflowRecord[]> {
    const workflows = await this.loadAllWorkflows();
    const lowercaseQuery = query.toLowerCase();
    
    return workflows.filter(w => 
      w.name.toLowerCase().includes(lowercaseQuery) ||
      w.description.toLowerCase().includes(lowercaseQuery) ||
      w.domain.toLowerCase().includes(lowercaseQuery)
    );
  }

  /**
   * Get workflow statistics
   */
  async getStatistics(): Promise<any> {
    const workflows = await this.loadAllWorkflows();
    
    const stats = {
      total: workflows.length,
      byStatus: {
        draft: workflows.filter(w => w.status === 'draft').length,
        active: workflows.filter(w => w.status === 'active').length,
        archived: workflows.filter(w => w.status === 'archived').length
      },
      byDomain: {} as Record<string, number>,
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
  async exportWorkflows(ids?: string[]): Promise<string> {
    let workflows: WorkflowRecord[];
    
    if (ids && ids.length > 0) {
      workflows = [];
      for (const id of ids) {
        const workflow = await this.getWorkflow(id);
        if (workflow) {
          workflows.push(workflow);
        }
      }
    } else {
      workflows = await this.loadAllWorkflows();
    }

    return JSON.stringify(workflows, null, 2);
  }

  /**
   * Import workflows
   */
  async importWorkflows(data: string): Promise<number> {
    const workflows = JSON.parse(data) as WorkflowRecord[];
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
  private async loadAllWorkflows(): Promise<WorkflowRecord[]> {
    try {
      const data = await fs.readFile(this.dbPath, 'utf-8');
      return JSON.parse(data) as WorkflowRecord[];
    } catch (error) {
      return [];
    }
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return `wf-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cache.clear();
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): { size: number; maxSize: number; hitRate?: number } {
    return {
      size: this.cache.size,
      maxSize: this.config.maxCacheSize
    };
  }
}