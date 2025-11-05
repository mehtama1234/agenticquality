# Backend Enhancement Requirements for Frontend Support

## Overview

Based on the comprehensive frontend specifications, this document outlines the critical backend enhancements needed to fully support the agentic quality management interfaces.

## 1. Enhanced Queue Processing System

### Multi-Modal Processing Queue

```typescript
// src/queues/multimodal-processing.queue.ts
interface MultiModalJobData {
  type: 'fusion-processing' | 'quality-assessment' | 'cross-modal-validation' | 'feature-extraction';
  projectId: string;
  taskId: string;
  modalityData: any;
  fusionStrategy: FusionStrategy;
  qualityThresholds: QualityThresholds;
}

export const multiModalQueue = new Queue<MultiModalJobData>('multi-modal processing', {
  redis: process.env.REDIS_URL || 'redis://localhost:6379',
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 2000 },
    removeOnComplete: 50,
    removeOnFail: 20,
  },
});

// Fusion processing job
multiModalQueue.process('fusion-processing', 5, async (job: Job<MultiModalJobData>) => {
  const { modalityData, fusionStrategy, qualityThresholds } = job.data;
  
  try {
    // Process different fusion strategies
    let fusedResult;
    switch (fusionStrategy) {
      case 'EARLY':
        fusedResult = await performEarlyFusion(modalityData);
        break;
      case 'LATE':
        fusedResult = await performLateFusion(modalityData);
        break;
      case 'HYBRID':
        fusedResult = await performHybridFusion(modalityData);
        break;
      case 'ATTENTION_BASED':
        fusedResult = await performAttentionBasedFusion(modalityData);
        break;
    }

    // Emit real-time update
    io.to(`project:${job.data.projectId}`).emit('fusion-result-generated', {
      taskId: job.data.taskId,
      result: fusedResult,
      qualityMetrics: await calculateQualityMetrics(fusedResult, qualityThresholds)
    });

    return fusedResult;
  } catch (error) {
    console.error('Fusion processing failed:', error);
    throw error;
  }
});

// Cross-modal validation job
multiModalQueue.process('cross-modal-validation', 3, async (job: Job<MultiModalJobData>) => {
  const { modalityData, qualityThresholds } = job.data;
  
  const validationResults = await performCrossModalValidation(modalityData);
  
  // Check if validation passes thresholds
  const qualityIssues = validationResults.filter(
    result => result.score < qualityThresholds[result.metric]
  );

  if (qualityIssues.length > 0) {
    // Trigger quality intervention
    await triggerQualityIntervention(job.data.projectId, qualityIssues);
  }

  // Emit validation results
  io.to(`project:${job.data.projectId}`).emit('cross-modal-validation-complete', {
    taskId: job.data.taskId,
    results: validationResults,
    issues: qualityIssues
  });

  return validationResults;
});
```

### Chain-of-Thought Processing Queue

```typescript
// src/queues/chain-of-thought.queue.ts
interface CoTJobData {
  type: 'generate-reasoning' | 'validate-reasoning' | 'explain-decision' | 'optimize-reasoning';
  agentId: string;
  executionId: string;
  reasoningConfig: ChainOfThoughtConfig;
  inputContext: any;
  knowledgeGraphContext?: any;
}

export const cotQueue = new Queue<CoTJobData>('chain-of-thought processing');

cotQueue.process('generate-reasoning', async (job: Job<CoTJobData>) => {
  const { reasoningConfig, inputContext, knowledgeGraphContext } = job.data;
  
  const reasoningTrace = await generateStepByStepReasoning({
    config: reasoningConfig,
    context: inputContext,
    knowledgeContext: knowledgeGraphContext,
  });

  // Store reasoning trace
  await prisma.reasoningTrace.create({
    data: {
      agentId: job.data.agentId,
      executionId: job.data.executionId,
      reasoningType: reasoningConfig.reasoningType,
      overallConfidence: reasoningTrace.overallConfidence,
      uncertaintyScore: reasoningTrace.uncertaintyScore,
      knowledgeGraphContext: knowledgeGraphContext ? JSON.stringify(knowledgeGraphContext) : null,
      steps: {
        create: reasoningTrace.steps.map(step => ({
          stepNumber: step.stepNumber,
          description: step.description,
          reasoning: step.reasoning,
          confidence: step.confidence,
          inputContext: step.inputContext,
          outputContext: step.outputContext,
          evidenceSources: step.evidenceSources,
          dependencies: step.dependencies,
        })),
      },
    },
    include: { steps: true },
  });

  // Emit real-time reasoning updates
  io.to(`agent:${job.data.agentId}`).emit('reasoning-trace-generated', {
    executionId: job.data.executionId,
    trace: reasoningTrace,
  });

  return reasoningTrace;
});

// Reasoning validation job
cotQueue.process('validate-reasoning', async (job: Job<CoTJobData>) => {
  const reasoningTrace = await prisma.reasoningTrace.findFirst({
    where: { executionId: job.data.executionId },
    include: { steps: true },
  });

  if (!reasoningTrace) {
    throw new Error('Reasoning trace not found');
  }

  const validationResults = await validateReasoningLogic(reasoningTrace);
  
  // Update reasoning trace with validation results
  await prisma.reasoningTrace.update({
    where: { id: reasoningTrace.id },
    data: {
      validationResults: JSON.stringify(validationResults),
      isValidated: true,
    },
  });

  return validationResults;
});
```

### RLHF Learning Queue

```typescript
// src/queues/rlhf-learning.queue.ts
interface RLHFJobData {
  type: 'process-feedback' | 'update-reward-model' | 'generate-reward-signal' | 'optimize-policy';
  sessionId: string;
  feedbackId?: string;
  configId: string;
  batchSize?: number;
}

export const rlhfQueue = new Queue<RLHFJobData>('rlhf-learning processing');

rlhfQueue.process('process-feedback', async (job: Job<RLHFJobData>) => {
  const { feedbackId, sessionId } = job.data;
  
  const feedback = await prisma.rLHFFeedback.findUnique({
    where: { id: feedbackId },
    include: { 
      feedbackSession: { 
        include: { rlhfConfig: true } 
      }
    },
  });

  if (!feedback) {
    throw new Error('Feedback not found');
  }

  // Generate reward signal
  const rewardSignal = await generateRewardSignal(feedback);
  
  // Store reward signal
  const storedReward = await prisma.rewardSignal.create({
    data: {
      reward: rewardSignal.value,
      confidence: rewardSignal.confidence,
      metadata: rewardSignal.metadata,
      feedbackId,
      rewardModelId: rewardSignal.modelId,
      feedbackSessionId: sessionId,
    },
  });

  // Check if enough feedback collected for model update
  const feedbackCount = await prisma.rLHFFeedback.count({
    where: { feedbackSessionId: sessionId },
  });

  const config = feedback.feedbackSession.rlhfConfig;
  if (feedbackCount % config.learningParameters.batchSize === 0) {
    // Trigger model update
    await rlhfQueue.add('update-reward-model', {
      type: 'update-reward-model',
      sessionId,
      configId: config.id,
      batchSize: config.learningParameters.batchSize,
    });
  }

  // Emit real-time update
  io.to(`rlhf-session:${sessionId}`).emit('reward-signal-generated', {
    feedbackId,
    rewardSignal: storedReward,
  });

  return storedReward;
});

rlhfQueue.process('update-reward-model', async (job: Job<RLHFJobData>) => {
  const { sessionId, configId, batchSize } = job.data;
  
  // Get recent feedback for training
  const recentFeedback = await prisma.rLHFFeedback.findMany({
    where: { feedbackSessionId: sessionId },
    orderBy: { createdAt: 'desc' },
    take: batchSize,
    include: { rewardSignal: true },
  });

  // Update reward model
  const updatedModel = await updateRewardModel(configId, recentFeedback);
  
  // Store new model version
  const newModelVersion = await prisma.rewardModel.create({
    data: {
      version: `v${Date.now()}`,
      modelType: updatedModel.type,
      modelData: JSON.stringify(updatedModel.data),
      performance: JSON.stringify(updatedModel.performance),
      trainingData: JSON.stringify(recentFeedback.map(f => f.id)),
      rlhfConfigId: configId,
      isActive: true,
    },
  });

  // Deactivate old model
  await prisma.rewardModel.updateMany({
    where: { 
      rlhfConfigId: configId,
      id: { not: newModelVersion.id }
    },
    data: { isActive: false },
  });

  // Emit model update
  io.to(`rlhf-config:${configId}`).emit('model-updated', {
    modelVersion: newModelVersion,
    performance: updatedModel.performance,
  });

  return newModelVersion;
});
```

## 2. Enhanced Real-time WebSocket Services

### Knowledge Graph Collaboration Service

```typescript
// src/services/websocket/knowledge-graph-collaboration.service.ts
export class KGCollaborationService {
  private io: Server;
  private activeSessions: Map<string, KGCollaborationSession> = new Map();

  constructor(io: Server) {
    this.io = io;
    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket: Socket) => {
      socket.on('join-kg-session', (data: { graphId: string; userId: string }) => {
        this.joinKGSession(socket, data);
      });

      socket.on('kg-entity-add', (data: KGEntityUpdate) => {
        this.handleEntityAdd(socket, data);
      });

      socket.on('kg-relationship-modify', (data: KGRelationshipUpdate) => {
        this.handleRelationshipModify(socket, data);
      });

      socket.on('kg-query-execute', (data: KGQueryExecution) => {
        this.handleQueryExecution(socket, data);
      });

      socket.on('kg-collaborative-cursor', (data: KGCursorUpdate) => {
        this.handleCollaborativeCursor(socket, data);
      });
    });
  }

  private async joinKGSession(socket: Socket, data: { graphId: string; userId: string }) {
    const { graphId, userId } = data;
    
    // Join socket room
    await socket.join(`kg:${graphId}`);
    
    // Get or create collaboration session
    let session = this.activeSessions.get(graphId);
    if (!session) {
      session = {
        graphId,
        participants: [],
        activeQueries: [],
        sharedCursors: new Map(),
        lockManager: new GraphLockManager(),
      };
      this.activeSessions.set(graphId, session);
    }

    // Add participant
    session.participants.push({
      userId,
      socketId: socket.id,
      joinedAt: new Date(),
      permissions: await this.getUserKGPermissions(userId, graphId),
    });

    // Notify other participants
    socket.to(`kg:${graphId}`).emit('kg-participant-joined', {
      userId,
      totalParticipants: session.participants.length,
    });

    // Send current session state to new participant
    socket.emit('kg-session-state', {
      participants: session.participants.filter(p => p.userId !== userId),
      activeQueries: session.activeQueries,
      sharedCursors: Array.from(session.sharedCursors.entries()),
    });
  }

  private async handleEntityAdd(socket: Socket, data: KGEntityUpdate) {
    const { graphId, entity } = data;
    
    try {
      // Validate permissions
      const session = this.activeSessions.get(graphId);
      const participant = session?.participants.find(p => p.socketId === socket.id);
      
      if (!participant?.permissions.canEdit) {
        socket.emit('kg-error', { message: 'Insufficient permissions to edit graph' });
        return;
      }

      // Add entity to knowledge graph
      const kgService = new KnowledgeGraphService();
      const entityId = await kgService.addEntity(graphId, entity);

      // Broadcast to all participants
      this.io.to(`kg:${graphId}`).emit('kg-entity-added', {
        entityId,
        entity,
        addedBy: participant.userId,
        timestamp: new Date(),
      });

      // Store in collaboration history
      await this.storeCollaborationEvent({
        graphId,
        eventType: 'entity-added',
        userId: participant.userId,
        data: { entityId, entity },
      });

    } catch (error) {
      socket.emit('kg-error', { message: 'Failed to add entity', error });
    }
  }

  private async handleQueryExecution(socket: Socket, data: KGQueryExecution) {
    const { graphId, query, parameters, isShared } = data;
    
    try {
      const kgService = new KnowledgeGraphService();
      const result = await kgService.executeQuery(graphId, query, parameters);

      // Send result to requester
      socket.emit('kg-query-result', {
        queryId: data.queryId,
        result,
        executionTime: Date.now() - data.startTime,
      });

      // If shared query, broadcast to all participants
      if (isShared) {
        const session = this.activeSessions.get(graphId);
        const participant = session?.participants.find(p => p.socketId === socket.id);
        
        socket.to(`kg:${graphId}`).emit('kg-shared-query-executed', {
          query,
          result,
          executedBy: participant?.userId,
          timestamp: new Date(),
        });
      }

    } catch (error) {
      socket.emit('kg-query-error', {
        queryId: data.queryId,
        error: error.message,
      });
    }
  }
}
```

### Multi-Modal Annotation Collaboration Service

```typescript
// src/services/websocket/annotation-collaboration.service.ts
export class AnnotationCollaborationService {
  private io: Server;
  private annotationSessions: Map<string, AnnotationSession> = new Map();

  constructor(io: Server) {
    this.io = io;
    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket: Socket) => {
      socket.on('join-annotation-session', (data: { taskId: string; userId: string }) => {
        this.joinAnnotationSession(socket, data);
      });

      socket.on('annotation-update', (data: AnnotationUpdate) => {
        this.handleAnnotationUpdate(socket, data);
      });

      socket.on('quality-assessment-request', (data: QualityAssessmentRequest) => {
        this.handleQualityAssessment(socket, data);
      });

      socket.on('annotation-consensus-vote', (data: ConsensusVote) => {
        this.handleConsensusVote(socket, data);
      });
    });
  }

  private async handleAnnotationUpdate(socket: Socket, data: AnnotationUpdate) {
    const { taskId, modality, annotations, isPartial } = data;
    
    const session = this.annotationSessions.get(taskId);
    if (!session) return;

    const participant = session.participants.find(p => p.socketId === socket.id);
    if (!participant) return;

    // Update session state
    session.currentAnnotations.set(participant.userId, {
      modality,
      annotations,
      timestamp: new Date(),
      isComplete: !isPartial,
    });

    // Broadcast annotation update
    socket.to(`annotation:${taskId}`).emit('annotation-updated', {
      userId: participant.userId,
      modality,
      annotations,
      isPartial,
      timestamp: new Date(),
    });

    // Check for annotation consensus if multiple annotators
    if (session.participants.length > 1 && !isPartial) {
      const consensusResults = await this.checkAnnotationConsensus(taskId, session);
      
      if (consensusResults.hasConsensus) {
        this.io.to(`annotation:${taskId}`).emit('consensus-reached', {
          consensusAnnotations: consensusResults.consensus,
          agreementScore: consensusResults.agreementScore,
        });
      } else {
        // Emit disagreement for review
        this.io.to(`annotation:${taskId}`).emit('consensus-needed', {
          disagreements: consensusResults.disagreements,
          requiresReview: true,
        });
      }
    }

    // Trigger quality assessment
    if (!isPartial) {
      await this.triggerQualityAssessment(taskId, {
        modality,
        annotations,
        userId: participant.userId,
      });
    }
  }

  private async triggerQualityAssessment(
    taskId: string, 
    annotationData: { modality: string; annotations: any; userId: string }
  ) {
    // Add to quality assessment queue
    await multiModalQueue.add('quality-assessment', {
      type: 'quality-assessment',
      taskId,
      annotationData,
      timestamp: new Date(),
    });
  }
}
```

## 3. Advanced Caching & Performance Services

### Knowledge Graph Query Cache

```typescript
// src/services/cache/knowledge-graph-cache.service.ts
import Redis from 'ioredis';

export class KGCacheService {
  private redis: Redis;
  private queryCache = new Map<string, any>();
  private entityCache = new Map<string, KGEntity>();

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
  }

  async cacheQueryResult(
    graphId: string, 
    queryHash: string, 
    result: any, 
    ttl: number = 3600
  ): Promise<void> {
    const cacheKey = `kg:query:${graphId}:${queryHash}`;
    await this.redis.setex(cacheKey, ttl, JSON.stringify(result));
    
    // Also cache in memory for faster access
    this.queryCache.set(cacheKey, result);
  }

  async getCachedQueryResult(graphId: string, queryHash: string): Promise<any | null> {
    const cacheKey = `kg:query:${graphId}:${queryHash}`;
    
    // Check memory cache first
    if (this.queryCache.has(cacheKey)) {
      return this.queryCache.get(cacheKey);
    }

    // Check Redis cache
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      const result = JSON.parse(cached);
      this.queryCache.set(cacheKey, result); // Update memory cache
      return result;
    }

    return null;
  }

  async invalidateGraphCache(graphId: string): Promise<void> {
    // Remove all cached queries for this graph
    const pattern = `kg:query:${graphId}:*`;
    const keys = await this.redis.keys(pattern);
    
    if (keys.length > 0) {
      await this.redis.del(...keys);
    }

    // Clear memory cache
    for (const key of this.queryCache.keys()) {
      if (key.includes(`kg:query:${graphId}:`)) {
        this.queryCache.delete(key);
      }
    }
  }

  async cacheReasoningContext(
    graphId: string, 
    entityIds: string[], 
    context: ReasoningContext
  ): Promise<void> {
    const contextKey = `kg:reasoning:${graphId}:${entityIds.sort().join(',')}`;
    await this.redis.setex(contextKey, 1800, JSON.stringify(context)); // 30 min TTL
  }

  async getCachedReasoningContext(
    graphId: string, 
    entityIds: string[]
  ): Promise<ReasoningContext | null> {
    const contextKey = `kg:reasoning:${graphId}:${entityIds.sort().join(',')}`;
    const cached = await this.redis.get(contextKey);
    
    return cached ? JSON.parse(cached) : null;
  }
}
```

### Multi-Modal Processing Cache

```typescript
// src/services/cache/multimodal-cache.service.ts
export class MultiModalCacheService {
  private redis: Redis;
  private featureCache = new Map<string, any>();

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
  }

  async cacheExtractedFeatures(
    dataHash: string, 
    modality: string, 
    features: any
  ): Promise<void> {
    const cacheKey = `mm:features:${modality}:${dataHash}`;
    await this.redis.setex(cacheKey, 7200, JSON.stringify(features)); // 2 hour TTL
    this.featureCache.set(cacheKey, features);
  }

  async getCachedFeatures(dataHash: string, modality: string): Promise<any | null> {
    const cacheKey = `mm:features:${modality}:${dataHash}`;
    
    // Check memory first
    if (this.featureCache.has(cacheKey)) {
      return this.featureCache.get(cacheKey);
    }

    // Check Redis
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      const features = JSON.parse(cached);
      this.featureCache.set(cacheKey, features);
      return features;
    }

    return null;
  }

  async cacheFusionResult(
    inputHashes: string[], 
    fusionStrategy: string, 
    result: any
  ): Promise<void> {
    const fusionKey = `mm:fusion:${fusionStrategy}:${inputHashes.sort().join(',')}`;
    await this.redis.setex(fusionKey, 3600, JSON.stringify(result)); // 1 hour TTL
  }

  async getCachedFusionResult(
    inputHashes: string[], 
    fusionStrategy: string
  ): Promise<any | null> {
    const fusionKey = `mm:fusion:${fusionStrategy}:${inputHashes.sort().join(',')}`;
    const cached = await this.redis.get(fusionKey);
    return cached ? JSON.parse(cached) : null;
  }
}
```

## 4. Enhanced API Middleware

### Knowledge Graph Authorization Middleware

```typescript
// src/middleware/knowledge-graph-auth.middleware.ts
export const requireKGPermission = (permission: 'read' | 'write' | 'admin') => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as AuthRequest).user;
      const graphId = req.params.graphId || req.body.graphId;

      if (!graphId) {
        return res.status(400).json({ error: 'Graph ID required' });
      }

      // Check if user has permission for this specific graph
      const graphPermission = await prisma.knowledgeGraphPermission.findFirst({
        where: {
          userId: user.userId,
          knowledgeGraphId: graphId,
        },
      });

      // Check role-based permissions
      const hasRolePermission = (
        (permission === 'read' && ['NAIVE_USER', 'TECHNICAL_REVIEWER', 'ADMIN'].includes(user.role)) ||
        (permission === 'write' && ['TECHNICAL_REVIEWER', 'ADMIN'].includes(user.role)) ||
        (permission === 'admin' && user.role === 'ADMIN')
      );

      // Check explicit graph permissions
      const hasGraphPermission = (
        graphPermission &&
        (
          (permission === 'read' && ['read', 'write', 'admin'].includes(graphPermission.permission)) ||
          (permission === 'write' && ['write', 'admin'].includes(graphPermission.permission)) ||
          (permission === 'admin' && graphPermission.permission === 'admin')
        )
      );

      if (!hasRolePermission && !hasGraphPermission) {
        return res.status(403).json({ 
          error: `Insufficient permissions for ${permission} access to knowledge graph` 
        });
      }

      next();
    } catch (error) {
      res.status(500).json({ error: 'Permission check failed' });
    }
  };
};
```

### Rate Limiting for Intensive Operations

```typescript
// src/middleware/rate-limiting.middleware.ts
import rateLimit from 'express-rate-limit';

// Knowledge Graph Query Rate Limiting
export const kgQueryRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 queries per minute
  message: 'Too many knowledge graph queries, please try again later',
  keyGenerator: (req) => `kg-query:${(req as AuthRequest).user?.userId}`,
});

// RLHF Feedback Rate Limiting
export const rlhfFeedbackRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 50, // 50 feedback submissions per minute
  message: 'Too many feedback submissions, please slow down',
  keyGenerator: (req) => `rlhf-feedback:${(req as AuthRequest).user?.userId}`,
});

// Multi-Modal Processing Rate Limiting
export const multiModalProcessingRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 processing requests per minute
  message: 'Processing quota exceeded, please wait before submitting more data',
  keyGenerator: (req) => `mm-processing:${(req as AuthRequest).user?.userId}`,
});

// Chain-of-Thought Generation Rate Limiting
export const cotGenerationRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20, // 20 reasoning generation requests per minute
  message: 'Reasoning generation quota exceeded',
  keyGenerator: (req) => `cot-generation:${(req as AuthRequest).user?.userId}`,
});
```

## 5. Performance Monitoring & Metrics

### Advanced Metrics Collection Service

```typescript
// src/services/metrics/agentic-metrics.service.ts
export class AgenticMetricsService {
  private metricsCollector: any;
  private redis: Redis;

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
    this.setupMetricsCollection();
  }

  async recordKnowledgeGraphMetrics(graphId: string, operation: string, duration: number) {
    const metricsKey = `metrics:kg:${graphId}:${operation}`;
    const timestamp = Date.now();
    
    await this.redis.zadd(`${metricsKey}:duration`, timestamp, duration);
    await this.redis.incr(`${metricsKey}:count`);
    await this.redis.expire(`${metricsKey}:duration`, 86400); // 24 hour retention
    await this.redis.expire(`${metricsKey}:count`, 86400);
  }

  async recordAnnotationQualityMetrics(
    projectId: string, 
    modality: string, 
    qualityScores: QualityScore[]
  ) {
    const timestamp = Date.now();
    
    for (const score of qualityScores) {
      const metricsKey = `metrics:annotation:${projectId}:${modality}:${score.metric}`;
      await this.redis.zadd(metricsKey, timestamp, score.value);
      await this.redis.expire(metricsKey, 604800); // 7 day retention
    }

    // Calculate real-time aggregations
    await this.updateQualityAggregations(projectId, modality, qualityScores);
  }

  async recordRLHFLearningMetrics(
    configId: string, 
    sessionId: string, 
    learningMetrics: RLHFLearningMetrics
  ) {
    const timestamp = Date.now();
    const baseKey = `metrics:rlhf:${configId}:${sessionId}`;
    
    // Record reward progression
    await this.redis.zadd(
      `${baseKey}:reward_progression`, 
      timestamp, 
      learningMetrics.averageReward
    );
    
    // Record model performance
    await this.redis.zadd(
      `${baseKey}:model_performance`, 
      timestamp, 
      learningMetrics.modelAccuracy
    );
    
    // Record learning rate
    await this.redis.zadd(
      `${baseKey}:learning_rate`, 
      timestamp, 
      learningMetrics.currentLearningRate
    );

    // Set expiration
    await this.redis.expire(`${baseKey}:reward_progression`, 2592000); // 30 days
    await this.redis.expire(`${baseKey}:model_performance`, 2592000);
    await this.redis.expire(`${baseKey}:learning_rate`, 2592000);
  }

  async recordChainOfThoughtMetrics(
    agentId: string, 
    executionId: string, 
    reasoningMetrics: ReasoningMetrics
  ) {
    const timestamp = Date.now();
    const baseKey = `metrics:cot:${agentId}`;
    
    // Record reasoning quality metrics
    await this.redis.zadd(
      `${baseKey}:confidence`, 
      timestamp, 
      reasoningMetrics.overallConfidence
    );
    
    await this.redis.zadd(
      `${baseKey}:uncertainty`, 
      timestamp, 
      reasoningMetrics.uncertaintyScore
    );
    
    await this.redis.zadd(
      `${baseKey}:step_count`, 
      timestamp, 
      reasoningMetrics.stepCount
    );

    // Record reasoning time
    await this.redis.zadd(
      `${baseKey}:processing_time`, 
      timestamp, 
      reasoningMetrics.processingTimeMs
    );

    // Set expiration
    await this.redis.expire(`${baseKey}:confidence`, 604800); // 7 days
    await this.redis.expire(`${baseKey}:uncertainty`, 604800);
    await this.redis.expire(`${baseKey}:step_count`, 604800);
    await this.redis.expire(`${baseKey}:processing_time`, 604800);
  }

  async getKnowledgeGraphMetrics(graphId: string, timeRange: string): Promise<KGMetrics> {
    const now = Date.now();
    const timeRangeMs = this.parseTimeRange(timeRange);
    const fromTime = now - timeRangeMs;

    const [queryCount, avgDuration, entityCount, relationshipCount] = await Promise.all([
      this.redis.zcount(`metrics:kg:${graphId}:query:count`, fromTime, now),
      this.getAverageFromTimeSeries(`metrics:kg:${graphId}:query:duration`, fromTime, now),
      this.redis.zcard(`kg:entities:${graphId}`),
      this.redis.zcard(`kg:relationships:${graphId}`),
    ]);

    return {
      queryCount,
      averageQueryDuration: avgDuration,
      entityCount,
      relationshipCount,
      collaborativeEdits: await this.getCollaborativeEditCount(graphId, timeRange),
      qualityScore: await this.calculateKGQualityScore(graphId),
    };
  }

  private parseTimeRange(timeRange: string): number {
    const ranges = {
      '1h': 3600000,
      '6h': 21600000,
      '24h': 86400000,
      '7d': 604800000,
      '30d': 2592000000,
    };
    return ranges[timeRange] || ranges['24h'];
  }
}
```

These backend enhancements provide the robust foundation needed to support all the sophisticated frontend interfaces specified in the agentic quality management system. They ensure real-time collaboration, efficient processing, proper caching, security, and comprehensive metrics collection.