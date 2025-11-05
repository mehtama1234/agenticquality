"use strict";
/**
 * Workflow Orchestrator Service
 * Coordinates multi-agent execution in a workflow pipeline
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowOrchestrator = void 0;
const events_1 = require("events");
const bullmq_1 = require("bullmq");
const ioredis_1 = __importDefault(require("ioredis"));
class WorkflowOrchestrator extends events_1.EventEmitter {
    constructor(redisUrl) {
        super();
        this.agents = new Map();
        this.executions = new Map();
        this.redis = new ioredis_1.default(redisUrl);
        this.queue = new bullmq_1.Queue('workflow-execution', {
            connection: this.redis
        });
        this.setupWorker();
    }
    /**
     * Register an agent with the orchestrator
     */
    registerAgent(agent) {
        this.agents.set(agent.id, agent);
        console.log(`Registered agent: ${agent.name} (${agent.id})`);
    }
    /**
     * Execute a complete workflow
     */
    async executeWorkflow(workflowId, steps, inputData) {
        const executionId = `exec-${Date.now()}`;
        const execution = {
            id: executionId,
            workflowId,
            status: 'pending',
            currentStep: steps[0].id,
            steps: steps.map(step => ({
                stepId: step.id,
                agentId: step.agentId,
                status: 'pending',
                input: null,
                attempts: 0
            })),
            input: inputData,
            metrics: {
                startTime: new Date(),
                stepsCompleted: 0,
                totalSteps: steps.length
            }
        };
        this.executions.set(executionId, execution);
        // Queue the execution
        await this.queue.add('execute', {
            executionId,
            workflowId,
            steps,
            inputData
        });
        this.emit('workflow:started', execution);
        return execution;
    }
    /**
     * Setup the worker to process workflow executions
     */
    setupWorker() {
        this.worker = new bullmq_1.Worker('workflow-execution', async (job) => {
            const { executionId, steps, inputData } = job.data;
            const execution = this.executions.get(executionId);
            if (!execution) {
                throw new Error(`Execution ${executionId} not found`);
            }
            execution.status = 'running';
            let currentData = inputData;
            try {
                // Execute each step sequentially
                for (let i = 0; i < steps.length; i++) {
                    const step = steps[i];
                    const executionStep = execution.steps[i];
                    execution.currentStep = step.id;
                    executionStep.status = 'running';
                    executionStep.input = currentData;
                    executionStep.startTime = new Date();
                    this.emit('step:started', {
                        executionId,
                        stepId: step.id,
                        stepIndex: i
                    });
                    // Execute the step with the assigned agent
                    currentData = await this.executeStep(step, currentData, executionStep);
                    executionStep.status = 'completed';
                    executionStep.output = currentData;
                    executionStep.endTime = new Date();
                    execution.metrics.stepsCompleted++;
                    this.emit('step:completed', {
                        executionId,
                        stepId: step.id,
                        output: currentData
                    });
                }
                // Workflow completed successfully
                execution.status = 'completed';
                execution.output = currentData;
                execution.metrics.endTime = new Date();
                execution.metrics.duration =
                    execution.metrics.endTime.getTime() - execution.metrics.startTime.getTime();
                this.emit('workflow:completed', execution);
                return execution;
            }
            catch (error) {
                // Workflow failed
                execution.status = 'failed';
                execution.error = error.message;
                execution.metrics.endTime = new Date();
                execution.metrics.duration =
                    execution.metrics.endTime.getTime() - execution.metrics.startTime.getTime();
                this.emit('workflow:failed', {
                    execution,
                    error: error.message
                });
                throw error;
            }
        }, {
            connection: this.redis,
            concurrency: 5
        });
        this.worker.on('completed', (job) => {
            console.log(`Workflow ${job.data.executionId} completed`);
        });
        this.worker.on('failed', (job, err) => {
            console.error(`Workflow ${job?.data.executionId} failed:`, err);
        });
    }
    /**
     * Execute a single workflow step
     */
    async executeStep(step, inputData, executionStep) {
        const agent = this.agents.get(step.agentId);
        if (!agent) {
            throw new Error(`Agent ${step.agentId} not found for step ${step.id}`);
        }
        const maxRetries = step.retryPolicy?.maxRetries || 3;
        const backoffMs = step.retryPolicy?.backoffMs || 1000;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            executionStep.attempts = attempt;
            try {
                // Validate input
                const validation = agent.validate(inputData);
                if (!validation.valid) {
                    throw new Error(`Input validation failed: ${validation.errors.join(', ')}`);
                }
                // Process with agent
                const output = await agent.process(inputData);
                // Collect metrics
                executionStep.metrics = agent.getMetrics();
                return output;
            }
            catch (error) {
                console.error(`Step ${step.id} attempt ${attempt} failed:`, error.message);
                if (attempt === maxRetries) {
                    executionStep.status = 'failed';
                    executionStep.error = error.message;
                    throw error;
                }
                executionStep.status = 'retrying';
                this.emit('step:retrying', {
                    stepId: step.id,
                    attempt,
                    error: error.message
                });
                // Exponential backoff
                await new Promise(resolve => setTimeout(resolve, backoffMs * Math.pow(2, attempt - 1)));
            }
        }
        throw new Error(`Step ${step.id} failed after ${maxRetries} attempts`);
    }
    /**
     * Get execution status
     */
    getExecution(executionId) {
        return this.executions.get(executionId);
    }
    /**
     * Get all executions
     */
    getAllExecutions() {
        return Array.from(this.executions.values());
    }
    /**
     * Get agent health status
     */
    getSystemHealth() {
        const agents = Array.from(this.agents.values()).map(agent => ({
            id: agent.id,
            name: agent.name,
            health: agent.getHealth()
        }));
        const executions = Array.from(this.executions.values());
        return {
            agents,
            executions: {
                total: executions.length,
                running: executions.filter(e => e.status === 'running').length,
                completed: executions.filter(e => e.status === 'completed').length,
                failed: executions.filter(e => e.status === 'failed').length
            }
        };
    }
    /**
     * Pause workflow execution
     */
    async pauseExecution(executionId) {
        const execution = this.executions.get(executionId);
        if (execution && execution.status === 'running') {
            // Implementation for pausing
            this.emit('workflow:paused', executionId);
        }
    }
    /**
     * Resume workflow execution
     */
    async resumeExecution(executionId) {
        const execution = this.executions.get(executionId);
        if (execution) {
            // Implementation for resuming
            this.emit('workflow:resumed', executionId);
        }
    }
    /**
     * Clean up resources
     */
    async shutdown() {
        await this.worker?.close();
        await this.queue?.close();
        await this.redis?.quit();
    }
}
exports.WorkflowOrchestrator = WorkflowOrchestrator;
