// Centralized type definitions for API responses

// Base API Response Structure
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T = any> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// Model Types
export interface AIModel {
  id: string;
  name: string;
  provider: 'openai' | 'anthropic' | 'google' | 'cohere' | 'huggingface' | 'local';
  type: 'completion' | 'chat' | 'embedding' | 'classification' | 'generation';
  version: string;
  description: string;
  capabilities: ModelCapability[];
  pricing: ModelPricing;
  performance: ModelPerformance;
  limits: ModelLimits;
  status: 'available' | 'deprecated' | 'beta' | 'maintenance';
  lastUpdated: string;
}

export interface ModelCapability {
  type: 'code-completion' | 'debugging' | 'refactoring' | 'documentation' | 'testing' | 'analysis';
  score: number; // 0-100
  description: string;
}

export interface ModelPricing {
  inputTokens: number; // price per 1K tokens
  outputTokens: number; // price per 1K tokens
  currency: 'USD';
  billingModel: 'pay-per-use' | 'subscription' | 'free';
}

export interface ModelPerformance {
  latency: number; // milliseconds
  throughput: number; // tokens per second
  accuracy: number; // 0-100
  reliability: number; // 0-100
  benchmarks: Record<string, number>;
}

export interface ModelLimits {
  maxTokens: number;
  maxRequests: number;
  contextWindow: number;
  rateLimitPeriod: 'minute' | 'hour' | 'day';
}

// Cost Types
export interface CostData {
  id: string;
  projectId: string;
  modelId: string;
  usage: UsageMetrics;
  cost: CostBreakdown;
  period: TimePeriod;
  timestamp: string;
}

export interface UsageMetrics {
  totalRequests: number;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  averageLatency: number;
  errorRate: number;
}

export interface CostBreakdown {
  total: number;
  inputCost: number;
  outputCost: number;
  currency: string;
  breakdown: {
    model: number;
    infrastructure: number;
    monitoring: number;
    support: number;
  };
}

export interface TimePeriod {
  start: string;
  end: string;
  granularity: 'hour' | 'day' | 'week' | 'month';
}

// Quality Types
export interface QualityMetrics {
  id: string;
  projectId: string;
  timestamp: string;
  overall: QualityScore;
  categories: QualityCategory[];
  trends: QualityTrend[];
  recommendations: QualityRecommendation[];
}

export interface QualityScore {
  value: number; // 0-100
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  previousValue?: number;
  change: number; // percentage change
}

export interface QualityCategory {
  name: string;
  score: number;
  weight: number;
  metrics: {
    maintainability: number;
    reliability: number;
    security: number;
    performance: number;
    testability: number;
  };
}

export interface QualityTrend {
  metric: string;
  values: Array<{
    timestamp: string;
    value: number;
  }>;
  direction: 'improving' | 'declining' | 'stable';
}

export interface QualityRecommendation {
  id: string;
  type: 'optimization' | 'fix' | 'enhancement' | 'refactor';
  priority: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: number; // estimated improvement percentage
  effort: 'low' | 'medium' | 'high';
  automated: boolean;
  dependencies: string[];
}

// Benchmark Types
export interface BenchmarkResult {
  id: string;
  name: string;
  category: 'performance' | 'accuracy' | 'efficiency' | 'reliability';
  model: string;
  score: number;
  unit: string;
  metadata: Record<string, any>;
  timestamp: string;
  details: BenchmarkDetail[];
}

export interface BenchmarkDetail {
  metric: string;
  value: number;
  baseline?: number;
  target?: number;
  status: 'passed' | 'failed' | 'warning';
}

export interface BenchmarkSuite {
  id: string;
  name: string;
  description: string;
  category: string;
  tests: BenchmarkTest[];
  status: 'running' | 'completed' | 'failed' | 'scheduled';
  results?: BenchmarkResult[];
  created: string;
  updated: string;
}

export interface BenchmarkTest {
  id: string;
  name: string;
  description: string;
  type: 'unit' | 'integration' | 'performance' | 'load';
  timeout: number;
  retries: number;
  config: Record<string, any>;
}

// Pattern Types
export interface CodePattern {
  id: string;
  name: string;
  type: 'design-pattern' | 'anti-pattern' | 'best-practice' | 'code-smell';
  category: string;
  description: string;
  examples: PatternExample[];
  metrics: PatternMetrics;
  recommendations: string[];
  detection: PatternDetection;
}

export interface PatternExample {
  language: string;
  code: string;
  explanation: string;
  good: boolean; // true for good example, false for bad
}

export interface PatternMetrics {
  frequency: number;
  impact: number; // 0-100
  complexity: number;
  maintainability: number;
}

export interface PatternDetection {
  rules: string[];
  confidence: number; // 0-100
  falsePositiveRate: number;
  automaticFix: boolean;
}

// Error and Issue Types
export interface CodeIssue {
  id: string;
  type: 'error' | 'warning' | 'info' | 'suggestion';
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: 'syntax' | 'logic' | 'performance' | 'security' | 'style' | 'maintainability';
  title: string;
  message: string;
  file: string;
  line?: number;
  column?: number;
  source: string; // analyzer that found the issue
  rule?: string;
  fixable: boolean;
  fix?: IssueFix;
  context: IssueContext;
  timestamp: string;
}

export interface IssueFix {
  type: 'automatic' | 'suggested' | 'manual';
  description: string;
  diff?: string;
  confidence: number; // 0-100
  sideEffects: string[];
}

export interface IssueContext {
  surroundingCode: string;
  affectedFunctions: string[];
  relatedIssues: string[];
  documentation: string[];
}

// Project and Configuration Types
export interface Project {
  id: string;
  name: string;
  description: string;
  type: 'web' | 'mobile' | 'api' | 'library' | 'ml' | 'data';
  language: string[];
  framework: string[];
  repository: RepositoryInfo;
  configuration: ProjectConfiguration;
  team: TeamMember[];
  created: string;
  updated: string;
}

export interface RepositoryInfo {
  url: string;
  branch: string;
  provider: 'github' | 'gitlab' | 'bitbucket' | 'azure';
  private: boolean;
  lastCommit: string;
}

export interface ProjectConfiguration {
  analyzers: string[];
  qualityGates: QualityGate[];
  notifications: NotificationSettings;
  deployment: DeploymentSettings;
}

export interface QualityGate {
  id: string;
  name: string;
  conditions: QualityCondition[];
  blocking: boolean;
  enabled: boolean;
}

export interface QualityCondition {
  metric: string;
  operator: 'greater_than' | 'less_than' | 'equals' | 'not_equals';
  value: number;
  threshold: 'error' | 'warning';
}

export interface NotificationSettings {
  email: boolean;
  slack: boolean;
  webhook?: string;
  triggers: string[];
}

export interface DeploymentSettings {
  autofix: boolean;
  preCommitHooks: boolean;
  ciIntegration: boolean;
  approvalRequired: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'developer' | 'viewer';
  permissions: string[];
  joinedAt: string;
}

// Search and Filter Types
export interface SearchQuery {
  query?: string;
  filters: SearchFilter[];
  sort: SortOption;
  pagination: PaginationOption;
}

export interface SearchFilter {
  field: string;
  operator: 'equals' | 'contains' | 'starts_with' | 'in' | 'range';
  value: any;
}

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

export interface PaginationOption {
  page: number;
  pageSize: number;
}

// Webhook and Event Types
export interface WebhookEvent {
  id: string;
  type: string;
  source: string;
  timestamp: string;
  data: Record<string, any>;
  retries: number;
  status: 'pending' | 'sent' | 'failed';
}

export interface NotificationEvent {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  metadata?: Record<string, any>;
}

// Health and Status Types
export interface HealthCheck {
  service: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  responseTime: number;
  details?: Record<string, any>;
}

export interface SystemStatus {
  overall: 'operational' | 'degraded' | 'maintenance' | 'outage';
  services: HealthCheck[];
  incidents: Incident[];
  lastUpdated: string;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  severity: 'low' | 'medium' | 'high' | 'critical';
  affectedServices: string[];
  created: string;
  resolved?: string;
  updates: IncidentUpdate[];
}

export interface IncidentUpdate {
  id: string;
  message: string;
  timestamp: string;
  status: string;
}