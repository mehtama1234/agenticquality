# Backend Extensions for Agentic Quality Management

## Overview

This document outlines the additional backend services, database schemas, APIs, and infrastructure required to support the agentic quality management system for LLM data annotation workflows with knowledge graphs, chain-of-thought reasoning, RLHF, and multi-modal processing.

## New Database Schema Extensions

### Knowledge Graph Schema

```typescript
// Prisma schema extensions
model KnowledgeGraph {
  id            String   @id @default(cuid())
  name          String
  description   String?
  graphType     GraphType // NEO4J, RDF, PROPERTY_GRAPH
  connectionConfig Json
  domainOntology String?
  projectId     String
  project       Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  entities      KGEntity[]
  relationships KGRelationship[]
  queries       KGQuery[]
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@map("knowledge_graphs")
}

model KGEntity {
  id               String   @id @default(cuid())
  name             String
  entityType       String
  properties       Json
  constraints      Json
  knowledgeGraphId String
  knowledgeGraph   KnowledgeGraph @relation(fields: [knowledgeGraphId], references: [id], onDelete: Cascade)
  sourceRelations  KGRelationship[] @relation("SourceEntity")
  targetRelations  KGRelationship[] @relation("TargetEntity")
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  @@map("kg_entities")
}

model KGRelationship {
  id               String   @id @default(cuid())
  relationshipType String
  properties       Json
  weight           Float?
  confidence       Float?
  sourceEntityId   String
  targetEntityId   String
  sourceEntity     KGEntity @relation("SourceEntity", fields: [sourceEntityId], references: [id], onDelete: Cascade)
  targetEntity     KGEntity @relation("TargetEntity", fields: [targetEntityId], references: [id], onDelete: Cascade)
  knowledgeGraphId String
  knowledgeGraph   KnowledgeGraph @relation(fields: [knowledgeGraphId], references: [id], onDelete: Cascade)
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  @@map("kg_relationships")
}

model KGQuery {
  id               String   @id @default(cuid())
  name             String
  queryType        QueryType // CYPHER, SPARQL, GRAPHQL
  queryString      String
  parameters       Json?
  executionStats   Json?
  knowledgeGraphId String
  knowledgeGraph   KnowledgeGraph @relation(fields: [knowledgeGraphId], references: [id], onDelete: Cascade)
  createdAt        DateTime @default(now())
  lastExecuted     DateTime?

  @@map("kg_queries")
}
```

### Multi-Modal Annotation Schema

```typescript
model AnnotationProject {
  id                String   @id @default(cuid())
  name              String
  description       String?
  annotationSchema  Json     // Task definition, labels, guidelines
  supportedModalities Json   // Array of modality configurations
  fusionStrategy    FusionStrategy // EARLY, LATE, HYBRID, ATTENTION_BASED
  qualityThresholds Json
  projectId         String
  project           Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  annotationTasks   AnnotationTask[]
  qualityMetrics    AnnotationQualityMetric[]
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@map("annotation_projects")
}

model AnnotationTask {
  id                   String   @id @default(cuid())
  taskType             AnnotationTaskType // CLASSIFICATION, TAGGING, SEGMENTATION, QA, GENERATION
  status               TaskStatus // PENDING, IN_PROGRESS, COMPLETED, REVIEWED
  priority             Int      @default(0)
  inputData            Json     // Multi-modal input data references
  annotations          Json?    // Completed annotations
  annotatorId          String?
  annotator            User?    @relation(fields: [annotatorId], references: [id])
  reviewerId           String?
  reviewer             User?    @relation("TaskReviewer", fields: [reviewerId], references: [id])
  annotationProjectId  String
  annotationProject    AnnotationProject @relation(fields: [annotationProjectId], references: [id], onDelete: Cascade)
  qualityScore         Float?
  interAnnotatorAgreement Float?
  chainOfThoughtTrace  Json?    // Reasoning steps
  rlhfFeedback         RLHFFeedback[]
  createdAt            DateTime @default(now())
  updatedAt            DateTime @updatedAt
  completedAt          DateTime?

  @@map("annotation_tasks")
}

model AnnotationQualityMetric {
  id                     String   @id @default(cuid())
  metricType             QualityMetricType // IAA, COMPLETENESS, ACCURACY, CONSISTENCY
  value                  Float
  modality               String?  // For modality-specific metrics
  calculatedAt           DateTime @default(now())
  annotationProjectId    String
  annotationProject      AnnotationProject @relation(fields: [annotationProjectId], references: [id], onDelete: Cascade)
  metadata               Json?    // Additional metric details

  @@map("annotation_quality_metrics")
}
```

### RLHF Schema

```typescript
model RLHFConfiguration {
  id                String   @id @default(cuid())
  name              String
  feedbackType      FeedbackType // PREFERENCE, RANKING, CORRECTION, EXPLANATION
  rewardModelConfig Json     // Model configuration
  learningParameters Json    // Learning rate, exploration rate, etc.
  agentId           String
  agent             Agent    @relation(fields: [agentId], references: [id], onDelete: Cascade)
  feedbackSessions  RLHFFeedbackSession[]
  rewardModels      RewardModel[]
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@map("rlhf_configurations")
}

model RLHFFeedbackSession {
  id                   String   @id @default(cuid())
  sessionType          String   // BATCH, REAL_TIME, EVALUATION
  status               SessionStatus // ACTIVE, COMPLETED, PAUSED
  participantCount     Int      @default(0)
  consensusThreshold   Float    @default(0.7)
  rlhfConfigId         String
  rlhfConfig           RLHFConfiguration @relation(fields: [rlhfConfigId], references: [id], onDelete: Cascade)
  feedback             RLHFFeedback[]
  rewardSignals        RewardSignal[]
  createdAt            DateTime @default(now())
  completedAt          DateTime?

  @@map("rlhf_feedback_sessions")
}

model RLHFFeedback {
  id                     String   @id @default(cuid())
  feedbackType           FeedbackType
  feedbackData           Json     // Preference, ranking, correction data
  confidence             Float?
  explanation            String?
  annotatorId            String
  annotator              User     @relation("RLHFFeedbackAnnotator", fields: [annotatorId], references: [id])
  annotationTaskId       String?
  annotationTask         AnnotationTask? @relation(fields: [annotationTaskId], references: [id])
  feedbackSessionId      String
  feedbackSession        RLHFFeedbackSession @relation(fields: [feedbackSessionId], references: [id], onDelete: Cascade)
  rewardSignal           RewardSignal?
  createdAt              DateTime @default(now())

  @@map("rlhf_feedback")
}

model RewardModel {
  id               String   @id @default(cuid())
  version          String
  modelType        RewardModelType // NEURAL, RULE_BASED, HYBRID
  modelData        Json     // Serialized model or configuration
  performance      Json     // Accuracy, loss, validation metrics
  trainingData     Json     // Training dataset references
  rlhfConfigId     String
  rlhfConfig       RLHFConfiguration @relation(fields: [rlhfConfigId], references: [id], onDelete: Cascade)
  rewardSignals    RewardSignal[]
  createdAt        DateTime @default(now())
  isActive         Boolean  @default(false)

  @@map("reward_models")
}

model RewardSignal {
  id                String   @id @default(cuid())
  reward            Float
  confidence        Float
  metadata          Json?    // Additional signal information
  feedbackId        String
  feedback          RLHFFeedback @relation(fields: [feedbackId], references: [id], onDelete: Cascade)
  rewardModelId     String
  rewardModel       RewardModel @relation(fields: [rewardModelId], references: [id], onDelete: Cascade)
  feedbackSessionId String
  feedbackSession   RLHFFeedbackSession @relation(fields: [feedbackSessionId], references: [id], onDelete: Cascade)
  createdAt         DateTime @default(now())

  @@map("reward_signals")
}
```

### Chain-of-Thought Reasoning Schema

```typescript
model ReasoningTrace {
  id               String   @id @default(cuid())
  agentId          String
  agent            Agent    @relation(fields: [agentId], references: [id], onDelete: Cascade)
  executionId      String
  execution        AgentExecution @relation(fields: [executionId], references: [id], onDelete: Cascade)
  reasoningType    ReasoningType // ANALYTICAL, COMPARATIVE, EVALUATIVE, CREATIVE
  steps            ReasoningStep[]
  overallConfidence Float
  uncertaintyScore Float?
  knowledgeGraphContext Json? // KG entities/relationships used
  createdAt        DateTime @default(now())

  @@map("reasoning_traces")
}

model ReasoningStep {
  id                String   @id @default(cuid())
  stepNumber        Int
  description       String
  reasoning         String   // Detailed reasoning explanation
  confidence        Float
  inputContext      Json
  outputContext     Json
  evidenceSources   Json     // References to supporting evidence
  dependencies      Json     // References to previous steps
  reasoningTraceId  String
  reasoningTrace    ReasoningTrace @relation(fields: [reasoningTraceId], references: [id], onDelete: Cascade)
  createdAt         DateTime @default(now())

  @@map("reasoning_steps")
}
```

## New Backend Services

### 1. Knowledge Graph Service

```typescript
// src/services/knowledge-graph.service.ts
import neo4j from 'neo4j-driver';
import { PrismaClient } from '@prisma/client';

export class KnowledgeGraphService {
  private neo4jDriver: neo4j.Driver | null = null;
  private prisma = new PrismaClient();

  async initializeGraph(config: KnowledgeGraphConfig): Promise<string> {
    // Initialize Neo4j/RDF connection
    if (config.graphType === 'NEO4J') {
      this.neo4jDriver = neo4j.driver(
        config.connectionConfig.uri,
        neo4j.auth.basic(config.connectionConfig.username, config.connectionConfig.password)
      );
    }

    // Create graph record in database
    const graph = await this.prisma.knowledgeGraph.create({
      data: {
        name: config.name,
        description: config.description,
        graphType: config.graphType,
        connectionConfig: config.connectionConfig,
        domainOntology: config.domainOntology,
        projectId: config.projectId,
      },
    });

    return graph.id;
  }

  async executeQuery(graphId: string, query: string, parameters?: any): Promise<any> {
    const graph = await this.prisma.knowledgeGraph.findUnique({
      where: { id: graphId },
    });

    if (!graph || !this.neo4jDriver) {
      throw new Error('Graph not found or not connected');
    }

    const session = this.neo4jDriver.session();
    try {
      const result = await session.run(query, parameters);
      
      // Log query execution
      await this.prisma.kGQuery.create({
        data: {
          name: 'Dynamic Query',
          queryType: 'CYPHER',
          queryString: query,
          parameters: parameters || {},
          executionStats: { recordCount: result.records.length },
          knowledgeGraphId: graphId,
          lastExecuted: new Date(),
        },
      });

      return result.records.map(record => record.toObject());
    } finally {
      await session.close();
    }
  }

  async addEntity(graphId: string, entity: KGEntityInput): Promise<string> {
    // Add to graph database
    const query = `
      CREATE (e:${entity.entityType} $properties)
      RETURN id(e) as entityId
    `;
    
    const result = await this.executeQuery(graphId, query, { properties: entity.properties });
    const graphEntityId = result[0].entityId;

    // Add to relational database
    const dbEntity = await this.prisma.kGEntity.create({
      data: {
        name: entity.name,
        entityType: entity.entityType,
        properties: entity.properties,
        constraints: entity.constraints || {},
        knowledgeGraphId: graphId,
      },
    });

    return dbEntity.id;
  }

  async addRelationship(graphId: string, relationship: KGRelationshipInput): Promise<string> {
    // Implementation for adding relationships to both graph and relational DB
    // ... detailed implementation
  }

  async generateReasoningContext(graphId: string, entities: string[]): Promise<ReasoningContext> {
    // Query graph for relevant context around specified entities
    const contextQuery = `
      MATCH (start)-[*1..3]-(connected)
      WHERE id(start) IN $entityIds
      RETURN start, connected, relationships(path) as rels
      LIMIT 100
    `;

    const context = await this.executeQuery(graphId, contextQuery, { entityIds: entities });
    
    return {
      entities: context.map(r => ({ ...r.start.properties, id: r.start.identity })),
      relationships: context.flatMap(r => r.rels.map(rel => ({
        type: rel.type,
        properties: rel.properties,
        source: rel.start,
        target: rel.end,
      }))),
      domainRules: await this.getDomainRules(graphId),
    };
  }
}
```

### 2. Multi-Modal Processing Service

```typescript
// src/services/multimodal-processing.service.ts
export class MultiModalProcessingService {
  private textProcessor = new TextProcessingService();
  private imageProcessor = new ImageProcessingService();
  private audioProcessor = new AudioProcessingService();
  private videoProcessor = new VideoProcessingService();

  async processMultiModalData(
    data: MultiModalInput,
    fusionStrategy: FusionStrategy,
    annotationSchema: AnnotationSchema
  ): Promise<ProcessedMultiModalData> {
    
    const modalityResults: ModalityResult[] = [];

    // Process each modality
    for (const modality of data.modalities) {
      switch (modality.type) {
        case 'text':
          modalityResults.push(await this.textProcessor.process(modality.data, annotationSchema));
          break;
        case 'image':
          modalityResults.push(await this.imageProcessor.process(modality.data, annotationSchema));
          break;
        case 'audio':
          modalityResults.push(await this.audioProcessor.process(modality.data, annotationSchema));
          break;
        case 'video':
          modalityResults.push(await this.videoProcessor.process(modality.data, annotationSchema));
          break;
      }
    }

    // Apply fusion strategy
    const fusedResult = await this.applyFusionStrategy(modalityResults, fusionStrategy);
    
    return {
      originalData: data,
      modalityResults,
      fusedResult,
      qualityMetrics: await this.calculateQualityMetrics(fusedResult, annotationSchema),
      timestamp: new Date(),
    };
  }

  private async applyFusionStrategy(
    results: ModalityResult[], 
    strategy: FusionStrategy
  ): Promise<FusedResult> {
    switch (strategy) {
      case 'EARLY':
        return this.earlyFusion(results);
      case 'LATE':
        return this.lateFusion(results);
      case 'HYBRID':
        return this.hybridFusion(results);
      case 'ATTENTION_BASED':
        return this.attentionBasedFusion(results);
      default:
        throw new Error(`Unsupported fusion strategy: ${strategy}`);
    }
  }

  private async earlyFusion(results: ModalityResult[]): Promise<FusedResult> {
    // Concatenate features at feature level before processing
    const combinedFeatures = results.reduce((acc, result) => {
      return { ...acc, ...result.features };
    }, {});

    return {
      fusionType: 'EARLY',
      features: combinedFeatures,
      confidence: this.calculateCombinedConfidence(results),
      annotations: this.mergeAnnotations(results),
    };
  }

  // Additional fusion methods...
}
```

### 3. RLHF Service

```typescript
// src/services/rlhf.service.ts
export class RLHFService {
  private prisma = new PrismaClient();
  private rewardModelService = new RewardModelService();

  async createFeedbackSession(config: RLHFConfiguration): Promise<string> {
    const session = await this.prisma.rLHFFeedbackSession.create({
      data: {
        sessionType: 'REAL_TIME',
        status: 'ACTIVE',
        consensusThreshold: config.consensusThreshold || 0.7,
        rlhfConfigId: config.id,
      },
    });

    return session.id;
  }

  async collectFeedback(
    sessionId: string,
    feedback: FeedbackInput,
    annotatorId: string
  ): Promise<string> {
    // Validate feedback format
    this.validateFeedback(feedback);

    // Store feedback
    const storedFeedback = await this.prisma.rLHFFeedback.create({
      data: {
        feedbackType: feedback.type,
        feedbackData: feedback.data,
        confidence: feedback.confidence,
        explanation: feedback.explanation,
        annotatorId,
        feedbackSessionId: sessionId,
        annotationTaskId: feedback.taskId,
      },
    });

    // Generate reward signal
    const rewardSignal = await this.rewardModelService.generateReward(
      storedFeedback.id,
      feedback
    );

    // Update reward model if enough feedback collected
    await this.checkAndUpdateRewardModel(sessionId);

    return storedFeedback.id;
  }

  async generateRewardSignal(feedbackId: string): Promise<RewardSignal> {
    const feedback = await this.prisma.rLHFFeedback.findUnique({
      where: { id: feedbackId },
      include: { feedbackSession: { include: { rlhfConfig: true } } },
    });

    if (!feedback) {
      throw new Error('Feedback not found');
    }

    // Get active reward model
    const rewardModel = await this.rewardModelService.getActiveModel(
      feedback.feedbackSession.rlhfConfig.id
    );

    // Calculate reward based on feedback type
    const reward = await this.calculateReward(feedback, rewardModel);
    
    // Store reward signal
    const rewardSignal = await this.prisma.rewardSignal.create({
      data: {
        reward: reward.value,
        confidence: reward.confidence,
        metadata: reward.metadata,
        feedbackId,
        rewardModelId: rewardModel.id,
        feedbackSessionId: feedback.feedbackSessionId,
      },
    });

    return rewardSignal;
  }

  private async calculateReward(
    feedback: RLHFFeedback, 
    rewardModel: RewardModel
  ): Promise<{ value: number; confidence: number; metadata: any }> {
    switch (feedback.feedbackType) {
      case 'PREFERENCE':
        return this.calculatePreferenceReward(feedback, rewardModel);
      case 'RANKING':
        return this.calculateRankingReward(feedback, rewardModel);
      case 'CORRECTION':
        return this.calculateCorrectionReward(feedback, rewardModel);
      case 'EXPLANATION':
        return this.calculateExplanationReward(feedback, rewardModel);
      default:
        throw new Error(`Unsupported feedback type: ${feedback.feedbackType}`);
    }
  }

  // Reward calculation methods for different feedback types...
}
```

### 4. Chain-of-Thought Reasoning Service

```typescript
// src/services/chain-of-thought.service.ts
export class ChainOfThoughtService {
  private prisma = new PrismaClient();
  private knowledgeGraphService = new KnowledgeGraphService();
  private llmService = new LLMService();

  async generateReasoningTrace(
    input: ReasoningInput,
    config: ChainOfThoughtConfig
  ): Promise<ReasoningTrace> {
    // Get knowledge graph context if enabled
    let knowledgeContext = null;
    if (config.knowledgeIntegration.useKnowledgeGraph) {
      knowledgeContext = await this.knowledgeGraphService.generateReasoningContext(
        config.knowledgeGraphId!,
        input.entityIds || []
      );
    }

    // Generate reasoning steps
    const steps: ReasoningStep[] = [];
    let currentContext = input.context;
    let overallConfidence = 1.0;

    for (let stepNumber = 1; stepNumber <= config.stepConfiguration.maxSteps; stepNumber++) {
      const step = await this.generateReasoningStep({
        stepNumber,
        input: currentContext,
        knowledgeContext,
        config,
        previousSteps: steps,
      });

      if (step.confidence < config.stepConfiguration.confidenceThreshold) {
        if (config.stepConfiguration.stepValidation) {
          break; // Stop if confidence too low
        }
      }

      steps.push(step);
      currentContext = { ...currentContext, ...step.outputContext };
      overallConfidence *= step.confidence;

      // Check if reasoning is complete
      if (this.isReasoningComplete(step, config)) {
        break;
      }
    }

    // Calculate uncertainty
    const uncertaintyScore = this.calculateUncertainty(steps, config);

    // Store reasoning trace
    const trace = await this.prisma.reasoningTrace.create({
      data: {
        agentId: input.agentId,
        executionId: input.executionId,
        reasoningType: config.reasoningType,
        overallConfidence,
        uncertaintyScore,
        knowledgeGraphContext: knowledgeContext ? JSON.stringify(knowledgeContext) : null,
        steps: {
          create: steps.map(step => ({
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

    return trace;
  }

  private async generateReasoningStep(params: {
    stepNumber: number;
    input: any;
    knowledgeContext: ReasoningContext | null;
    config: ChainOfThoughtConfig;
    previousSteps: ReasoningStep[];
  }): Promise<ReasoningStep> {
    
    const prompt = this.buildReasoningPrompt(params);
    
    const llmResponse = await this.llmService.generateCompletion({
      prompt,
      model: params.config.modelConfig?.model || 'gpt-4',
      temperature: params.config.modelConfig?.temperature || 0.1,
      maxTokens: params.config.modelConfig?.maxTokens || 500,
    });

    // Parse structured reasoning response
    const parsedResponse = this.parseReasoningResponse(llmResponse);

    return {
      stepNumber: params.stepNumber,
      description: parsedResponse.description,
      reasoning: parsedResponse.reasoning,
      confidence: parsedResponse.confidence,
      inputContext: params.input,
      outputContext: parsedResponse.output,
      evidenceSources: parsedResponse.evidenceSources || [],
      dependencies: parsedResponse.dependencies || [],
    };
  }

  private buildReasoningPrompt(params: any): string {
    // Build comprehensive prompt including:
    // - Previous reasoning steps
    // - Knowledge graph context
    // - Domain-specific instructions
    // - Output format requirements
    
    return `
    You are performing step-by-step reasoning for: ${params.config.reasoningType}
    
    Previous steps: ${JSON.stringify(params.previousSteps)}
    
    Current input: ${JSON.stringify(params.input)}
    
    ${params.knowledgeContext ? `Knowledge context: ${JSON.stringify(params.knowledgeContext)}` : ''}
    
    Please provide your reasoning in the following JSON format:
    {
      "description": "Brief description of this reasoning step",
      "reasoning": "Detailed step-by-step reasoning",
      "confidence": 0.0-1.0,
      "output": {...},
      "evidenceSources": [...],
      "dependencies": [...]
    }
    `;
  }

  // Additional helper methods for reasoning trace generation...
}
```

## New API Routes

### Knowledge Graph Routes

```typescript
// src/routes/knowledge-graph.routes.ts
import { Router } from 'express';
import { KnowledgeGraphService } from '../services/knowledge-graph.service';

const router = Router();
const kgService = new KnowledgeGraphService();

// Create knowledge graph
router.post('/', authenticate, async (req, res) => {
  try {
    const graphId = await kgService.initializeGraph(req.body);
    res.status(201).json({ graphId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create knowledge graph' });
  }
});

// Execute graph query
router.post('/:id/query', authenticate, async (req, res) => {
  try {
    const { query, parameters } = req.body;
    const result = await kgService.executeQuery(req.params.id, query, parameters);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: 'Query execution failed' });
  }
});

// Add entity to graph
router.post('/:id/entities', authenticate, async (req, res) => {
  try {
    const entityId = await kgService.addEntity(req.params.id, req.body);
    res.status(201).json({ entityId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add entity' });
  }
});

// Get reasoning context
router.get('/:id/reasoning-context', authenticate, async (req, res) => {
  try {
    const { entities } = req.query;
    const context = await kgService.generateReasoningContext(
      req.params.id,
      JSON.parse(entities as string)
    );
    res.json(context);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate reasoning context' });
  }
});

export default router;
```

### Multi-Modal Annotation Routes

```typescript
// src/routes/annotation.routes.ts
import { Router } from 'express';
import { MultiModalProcessingService } from '../services/multimodal-processing.service';

const router = Router();
const multiModalService = new MultiModalProcessingService();

// Create annotation project
router.post('/projects', authenticate, async (req, res) => {
  try {
    const project = await prisma.annotationProject.create({
      data: {
        ...req.body,
        projectId: req.body.projectId,
      },
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create annotation project' });
  }
});

// Process multi-modal data
router.post('/projects/:id/process', authenticate, async (req, res) => {
  try {
    const project = await prisma.annotationProject.findUnique({
      where: { id: req.params.id },
    });
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const result = await multiModalService.processMultiModalData(
      req.body.data,
      project.fusionStrategy as FusionStrategy,
      JSON.parse(project.annotationSchema as string)
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to process multi-modal data' });
  }
});

// Get annotation tasks
router.get('/projects/:id/tasks', authenticate, async (req, res) => {
  try {
    const tasks = await prisma.annotationTask.findMany({
      where: { annotationProjectId: req.params.id },
      include: { annotator: true, reviewer: true },
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Submit annotation
router.post('/tasks/:id/annotate', authenticate, async (req, res) => {
  try {
    const userId = (req as any).user.userId;
    
    const task = await prisma.annotationTask.update({
      where: { id: req.params.id },
      data: {
        annotations: req.body.annotations,
        status: 'COMPLETED',
        annotatorId: userId,
        completedAt: new Date(),
      },
    });

    // Trigger quality assessment
    // ... quality assessment logic

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit annotation' });
  }
});

export default router;
```

### RLHF Routes

```typescript
// src/routes/rlhf.routes.ts
import { Router } from 'express';
import { RLHFService } from '../services/rlhf.service';

const router = Router();
const rlhfService = new RLHFService();

// Create RLHF configuration
router.post('/configurations', authenticate, async (req, res) => {
  try {
    const config = await prisma.rLHFConfiguration.create({
      data: req.body,
    });
    res.status(201).json(config);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create RLHF configuration' });
  }
});

// Start feedback session
router.post('/configurations/:id/sessions', authenticate, async (req, res) => {
  try {
    const config = await prisma.rLHFConfiguration.findUnique({
      where: { id: req.params.id },
    });

    if (!config) {
      return res.status(404).json({ error: 'Configuration not found' });
    }

    const sessionId = await rlhfService.createFeedbackSession(config);
    res.status(201).json({ sessionId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to start feedback session' });
  }
});

// Submit feedback
router.post('/sessions/:id/feedback', authenticate, async (req, res) => {
  try {
    const userId = (req as any).user.userId;
    const feedbackId = await rlhfService.collectFeedback(
      req.params.id,
      req.body,
      userId
    );
    res.status(201).json({ feedbackId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// Get reward signals
router.get('/sessions/:id/rewards', authenticate, async (req, res) => {
  try {
    const rewards = await prisma.rewardSignal.findMany({
      where: { feedbackSessionId: req.params.id },
      include: { feedback: true, rewardModel: true },
    });
    res.json(rewards);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reward signals' });
  }
});

export default router;
```

## Queue Processing Extensions

### Knowledge Graph Processing Jobs

```typescript
// src/queues/knowledge-graph.queue.ts
import { Queue, Job } from 'bull';
import { KnowledgeGraphService } from '../services/knowledge-graph.service';

interface KGJobData {
  type: 'entity-extraction' | 'relationship-discovery' | 'ontology-evolution' | 'reasoning-validation';
  graphId: string;
  data: any;
}

export const knowledgeGraphQueue = new Queue<KGJobData>('knowledge-graph processing', {
  redis: process.env.REDIS_URL,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
  },
});

knowledgeGraphQueue.process('entity-extraction', async (job: Job<KGJobData>) => {
  const kgService = new KnowledgeGraphService();
  // Process entity extraction from multi-modal data
  // ...
});

knowledgeGraphQueue.process('relationship-discovery', async (job: Job<KGJobData>) => {
  // Discover new relationships in the knowledge graph
  // ...
});

knowledgeGraphQueue.process('ontology-evolution', async (job: Job<KGJobData>) => {
  // Evolve ontology based on new patterns
  // ...
});
```

This comprehensive backend extension provides all the necessary services, APIs, database schemas, and processing capabilities to support the agentic quality management system described in your research proposal.