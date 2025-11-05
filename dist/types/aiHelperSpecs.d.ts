export interface AIHelperSpecification {
    id: string;
    name: string;
    version: number;
    status: 'draft' | 'in-review' | 'active' | 'deprecated';
    originalIntent: {
        description: string;
        userStory: string;
        successCriteria: string[];
        constraints: string[];
        createdBy: string;
        createdAt: Date;
    };
    businessSpec: {
        capabilities: AICapability[];
        expectedInputs: InputSpecification[];
        expectedOutputs: OutputSpecification[];
        qualityRequirements: QualityRequirement[];
        integrationPoints: IntegrationPoint[];
        humanInTheLoopTriggers: HumanTrigger[];
    };
    technicalSpec: {
        modelArchitecture?: ModelArchitecture;
        trainingRequirements?: TrainingRequirements;
        performanceTargets?: PerformanceTargets;
        scalabilitySpecs?: ScalabilitySpecs;
        securityRequirements?: SecurityRequirements;
        deploymentSpec?: DeploymentSpec;
    };
    collaborationHistory: CollaborationEvent[];
    currentAssignments: Assignment[];
    approvalStatus: ApprovalStatus;
    testingStrategy: TestingStrategy;
    validationResults?: ValidationResults[];
    changeLog: ChangeLogEntry[];
    parentSpecId?: string;
}
export interface AICapability {
    id: string;
    name: string;
    description: string;
    type: 'vision' | 'language' | 'decision' | 'pattern' | 'prediction' | 'automation';
    complexity: 'simple' | 'moderate' | 'advanced';
    confidence: number;
    estimatedEffort: string;
    prerequisites: string[];
    risks: string[];
}
export interface InputSpecification {
    name: string;
    type: 'text' | 'image' | 'document' | 'structured-data' | 'audio' | 'video';
    format: string[];
    constraints: InputConstraint[];
    examples: any[];
    volume: VolumeEstimate;
}
export interface OutputSpecification {
    name: string;
    type: 'classification' | 'extraction' | 'generation' | 'decision' | 'score' | 'alert';
    format: string;
    confidenceRequired: number;
    humanReviewTriggers: string[];
    examples: any[];
}
export interface QualityRequirement {
    metric: 'accuracy' | 'precision' | 'recall' | 'f1-score' | 'latency' | 'throughput';
    target: number;
    minimum: number;
    measurementMethod: string;
    priority: 'critical' | 'high' | 'medium' | 'low';
}
export interface HumanTrigger {
    condition: string;
    action: 'escalate' | 'review' | 'approve' | 'reject' | 'learn';
    description: string;
    estimatedFrequency: string;
}
export interface CollaborationEvent {
    id: string;
    type: 'created' | 'modified' | 'reviewed' | 'approved' | 'deployed' | 'expert-requested' | 'handoff';
    timestamp: Date;
    userId: string;
    userType: 'layperson' | 'engineer' | 'reviewer' | 'stakeholder';
    description: string;
    changes?: SpecificationChange[];
    comments?: string;
    attachments?: string[];
}
export interface SpecificationChange {
    field: string;
    oldValue: any;
    newValue: any;
    reason: string;
    impact: 'low' | 'medium' | 'high';
    category: 'clarification' | 'enhancement' | 'optimization' | 'correction';
}
export interface Assignment {
    userId: string;
    role: 'owner' | 'engineer' | 'reviewer' | 'stakeholder';
    permissions: Permission[];
    assignedAt: Date;
    status: 'active' | 'completed' | 'paused';
}
export interface Permission {
    action: 'read' | 'edit-business' | 'edit-technical' | 'approve' | 'deploy';
    scope: 'all' | 'business-spec' | 'technical-spec' | 'testing' | 'deployment';
}
export interface ApprovalStatus {
    businessApproval: {
        required: boolean;
        approved: boolean;
        approvedBy?: string;
        approvedAt?: Date;
        comments?: string;
    };
    technicalApproval: {
        required: boolean;
        approved: boolean;
        approvedBy?: string;
        approvedAt?: Date;
        comments?: string;
    };
    stakeholderApproval: {
        required: boolean;
        approved: boolean;
        approvedBy?: string;
        approvedAt?: Date;
        comments?: string;
    };
}
export interface TestingStrategy {
    unitTests: TestCase[];
    integrationTests: TestCase[];
    userAcceptanceTests: TestCase[];
    performanceTests: PerformanceTest[];
    edgeCaseTests: TestCase[];
}
export interface TestCase {
    id: string;
    name: string;
    description: string;
    input: any;
    expectedOutput: any;
    acceptanceCriteria: string[];
    priority: 'critical' | 'high' | 'medium' | 'low';
    status?: 'pending' | 'passed' | 'failed' | 'skipped';
}
export interface InputConstraint {
    type: 'format' | 'size' | 'quality' | 'content';
    description: string;
    validation: string;
}
export interface VolumeEstimate {
    daily: number;
    peak: number;
    growth: string;
}
export interface IntegrationPoint {
    system: string;
    type: 'input' | 'output' | 'bidirectional';
    protocol: string;
    authentication: string;
    dataFormat: string;
}
export interface ModelArchitecture {
    type: string;
    framework: string;
    parameters: Record<string, any>;
    infrastructure: string;
}
export interface TrainingRequirements {
    datasetSize: number;
    datasetSources: string[];
    labelingRequirements: string[];
    trainingTime: string;
    computeRequirements: string;
}
export interface PerformanceTargets {
    latency: {
        target: number;
        unit: string;
    };
    throughput: {
        target: number;
        unit: string;
    };
    accuracy: {
        target: number;
        minimum: number;
    };
    availability: {
        target: number;
        unit: string;
    };
}
export interface ScalabilitySpecs {
    maxConcurrentUsers: number;
    maxRequestsPerSecond: number;
    scalingStrategy: 'horizontal' | 'vertical' | 'hybrid';
    autoScalingTriggers: string[];
}
export interface SecurityRequirements {
    dataClassification: 'public' | 'internal' | 'confidential' | 'restricted';
    encryptionRequirements: string[];
    accessControls: string[];
    auditRequirements: string[];
    complianceFrameworks: string[];
}
export interface DeploymentSpec {
    environment: 'cloud' | 'on-premise' | 'hybrid';
    containerization: boolean;
    orchestration: string;
    monitoring: string[];
    alerting: string[];
}
export interface ValidationResults {
    testSuite: string;
    executedAt: Date;
    passed: number;
    failed: number;
    skipped: number;
    overallScore: number;
    details: TestResult[];
}
export interface TestResult {
    testId: string;
    status: 'passed' | 'failed' | 'skipped';
    executionTime: number;
    actualOutput?: any;
    errorMessage?: string;
}
export interface PerformanceTest {
    name: string;
    scenario: string;
    load: LoadSpecification;
    acceptanceCriteria: PerformanceCriteria[];
}
export interface LoadSpecification {
    users: number;
    duration: string;
    rampUp: string;
    pattern: 'constant' | 'spike' | 'gradual' | 'burst';
}
export interface PerformanceCriteria {
    metric: string;
    target: number;
    threshold: number;
    unit: string;
}
export interface ChangeLogEntry {
    version: number;
    timestamp: Date;
    author: string;
    authorType: 'layperson' | 'engineer';
    summary: string;
    changes: SpecificationChange[];
    migrationNotes?: string;
    breakingChanges: boolean;
}
//# sourceMappingURL=aiHelperSpecs.d.ts.map