"""
Shared Pydantic contracts for Python AI/ML services
Provides type safety equivalent to TypeScript interfaces
"""

from pydantic import BaseModel, Field, validator, conint, confloat
from typing import List, Dict, Optional, Union, Any
from datetime import datetime
from enum import Enum
import uuid

# Base Types
class ServiceHealth(BaseModel):
    service_id: str
    status: str = Field(..., pattern=r"^(healthy|degraded|unhealthy)$")
    version: str
    uptime_seconds: int
    last_check: datetime

class APIResponse(BaseModel):
    success: bool
    data: Optional[Any] = None
    error: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.now)

# Skill System Contracts
class SkillProficiency(BaseModel):
    skill_id: str = Field(..., pattern=r"^(IMG|TXT|VID|AUD|DOC|QA)-[0-9]{3}(-[A-Z]{3})?$")
    accuracy: confloat(ge=0.0, le=1.0) = Field(..., description="Accuracy between 0 and 1")
    speed_items_per_hour: conint(ge=1) = Field(..., description="Processing speed")
    confidence_calibration: confloat(ge=0.0, le=1.0)
    domain_context: Optional[str] = None
    
    @validator('skill_id')
    def validate_skill_format(cls, v):
        # Validate skill ID format matches our vocabulary
        valid_prefixes = ['IMG-', 'TXT-', 'VID-', 'AUD-', 'DOC-', 'QA-']
        if not any(v.startswith(prefix) for prefix in valid_prefixes):
            raise ValueError(f'Skill ID must start with one of: {valid_prefixes}')
        return v

class SkillRequirement(BaseModel):
    skill_id: str
    minimum_accuracy: confloat(ge=0.0, le=1.0)
    preferred_accuracy: confloat(ge=0.0, le=1.0) = Field(default=0.95)
    importance_weight: confloat(ge=0.0, le=1.0) = Field(default=1.0)
    is_critical: bool = False

# Resource Contracts
class AIAgentContract(BaseModel):
    """Strongly typed AI Agent Contract with full validation"""
    
    # Identity
    agent_id: str = Field(..., pattern=r"^AG-[0-9]{3}-[A-Z]{3}$")
    agent_type: str = Field(..., pattern=r"^(specialized_extractor|validator|aggregator|router)$")
    version: str = Field(..., pattern=r"^\d+\.\d+\.\d+$")
    provider: str
    deployment_type: str = Field(..., pattern=r"^(cloud_api|on_premise|edge|hybrid)$")
    
    # Capabilities with strict typing
    primary_skills: List[SkillProficiency]
    secondary_skills: List[SkillProficiency] = Field(default_factory=list)
    supported_domains: List[str]
    language_support: List[str] = Field(default=["en"])
    
    # Performance Guarantees
    performance_guarantees: Dict[str, float] = Field(
        ...,
        description="Guaranteed performance metrics",
        example={"precision": 0.94, "recall": 0.92, "f1_score": 0.93}
    )
    
    # Resource Requirements  
    cpu_cores: conint(ge=1, le=64)
    memory_gb: conint(ge=1, le=256)
    gpu_required: bool = False
    gpu_memory_gb: Optional[conint(ge=0, le=80)] = None
    
    # SLA Terms
    availability_sla: confloat(ge=0.9, le=1.0) = 0.99
    response_time_ms: conint(le=5000) = Field(..., description="Max response time")
    throughput_per_minute: conint(ge=1)
    
    # Pricing
    price_per_1k_items: float = Field(..., gt=0)
    volume_discounts: Optional[Dict[int, float]] = None
    
    # Contract Metadata
    contract_start: datetime
    contract_end: datetime
    auto_renewal: bool = True
    termination_notice_days: int = 30
    
    @validator('contract_end')
    def end_after_start(cls, v, values):
        if 'contract_start' in values and v <= values['contract_start']:
            raise ValueError('Contract end must be after start')
        return v
    
    @validator('primary_skills')
    def at_least_one_skill(cls, v):
        if len(v) < 1:
            raise ValueError('Agent must have at least one primary skill')
        return v

class HumanWorkerContract(BaseModel):
    """Human worker profile with skills and availability"""
    
    # Identity
    worker_id: str = Field(..., pattern=r"^HW-[0-9]{4}$")
    certification_level: str = Field(..., pattern=r"^(novice|intermediate|advanced|expert)$")
    timezone: str = Field(..., description="e.g., PST, EST, UTC")
    location: str
    
    # Skills and Performance
    primary_skills: List[SkillProficiency]
    secondary_skills: List[SkillProficiency] = Field(default_factory=list)
    languages: List[str] = Field(default=["en"])
    domain_expertise: List[str] = Field(default_factory=list)
    
    # Performance History
    average_accuracy: confloat(ge=0.0, le=1.0)
    consistency_score: confloat(ge=0.0, le=1.0)
    tasks_completed: conint(ge=0)
    peak_performance_hours: List[int] = Field(description="Hours 0-23 when most productive")
    fatigue_pattern: Optional[Dict[str, float]] = None
    
    # Availability and Costs
    available_hours_per_week: conint(ge=1, le=168)
    max_concurrent_tasks: conint(ge=1, le=10) = 3
    base_hourly_rate: float = Field(..., gt=0)
    rush_multiplier: float = Field(default=1.5, ge=1.0)
    weekend_multiplier: float = Field(default=1.75, ge=1.0)
    high_accuracy_bonus: float = Field(default=0.25, ge=0.0)
    
    # Preferences
    preferred_task_types: List[str] = Field(default_factory=list)
    avoided_task_types: List[str] = Field(default_factory=list)
    collaboration_preferences: Dict[str, Any] = Field(default_factory=dict)

# Task and Workflow Contracts
class TaskRequirements(BaseModel):
    task_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    workflow_step: str
    required_skills: List[SkillRequirement]
    quality_threshold: confloat(ge=0.0, le=1.0)
    deadline: datetime
    estimated_complexity: str = Field(..., pattern=r"^(basic|intermediate|advanced|expert)$")
    domain: str
    sample_count: conint(ge=1)
    
    # Constraints
    budget_limit: Optional[float] = None
    preferred_resource_types: List[str] = Field(default=["ai", "human"])
    requires_certification: bool = False
    
    # Context
    client_id: str
    project_id: str
    guideline_requirements: Dict[str, Any] = Field(default_factory=dict)

class ResourceMatch(BaseModel):
    resource_id: str
    resource_type: str = Field(..., pattern=r"^(ai_agent|human_worker)$")
    match_score: confloat(ge=0.0, le=1.0)
    skill_coverage: confloat(ge=0.0, le=1.0)
    estimated_accuracy: confloat(ge=0.0, le=1.0)
    estimated_cost: float
    estimated_time_hours: float
    availability_confidence: confloat(ge=0.0, le=1.0)

class RoutingDecision(BaseModel):
    task_id: str
    selected_resources: List[ResourceMatch]
    routing_strategy: str
    overall_confidence: confloat(ge=0.0, le=1.0)
    estimated_accuracy: confloat(ge=0.0, le=1.0)
    estimated_cost: float
    estimated_completion_time: datetime
    
    # Reasoning
    decision_rationale: str
    alternative_options: List[ResourceMatch] = Field(default_factory=list)
    risk_factors: List[str] = Field(default_factory=list)

# Quality Aggregation Contracts
class ExpertOutput(BaseModel):
    expert_id: str
    expert_type: str = Field(..., pattern=r"^(ai_agent|human_worker)$")
    output_data: Dict[str, Any]
    confidence_score: confloat(ge=0.0, le=1.0)
    processing_time_seconds: float
    metadata: Dict[str, Any] = Field(default_factory=dict)
    timestamp: datetime = Field(default_factory=datetime.now)

class QualityMetrics(BaseModel):
    accuracy: confloat(ge=0.0, le=1.0)
    precision: confloat(ge=0.0, le=1.0)
    recall: confloat(ge=0.0, le=1.0)
    f1_score: confloat(ge=0.0, le=1.0)
    consistency: confloat(ge=0.0, le=1.0)
    agreement_level: confloat(ge=0.0, le=1.0)

class AggregatedResult(BaseModel):
    task_id: str
    final_output: Dict[str, Any]
    quality_metrics: QualityMetrics
    expert_contributions: List[Dict[str, Any]]
    aggregation_method: str
    confidence_score: confloat(ge=0.0, le=1.0)
    
    # Quality Assurance
    validation_passed: bool
    escalation_required: bool = False
    human_review_recommended: bool = False
    
    # Performance
    total_processing_time: float
    cost_breakdown: Dict[str, float]
    timestamp: datetime = Field(default_factory=datetime.now)

# Skill Registry Contracts
class SkillMatchingRequest(BaseModel):
    required_skills: List[SkillRequirement]
    quality_threshold: confloat(ge=0.0, le=1.0)
    domain: str
    resource_preferences: List[str] = Field(default=["ai", "human"])
    budget_constraint: Optional[float] = None
    deadline: datetime
    
class SkillMatchingResponse(BaseModel):
    matching_agents: List[ResourceMatch]
    matching_humans: List[ResourceMatch]
    skill_coverage_analysis: Dict[str, float]
    recommendations: List[str]
    alternatives: List[ResourceMatch] = Field(default_factory=list)

# Error Handling
class ServiceError(BaseModel):
    error_code: str
    error_message: str
    error_details: Optional[Dict[str, Any]] = None
    timestamp: datetime = Field(default_factory=datetime.now)
    service_id: str
    request_id: Optional[str] = None

# Configuration
class ServiceConfig(BaseModel):
    service_name: str
    version: str
    environment: str = Field(..., pattern=r"^(development|staging|production)$")
    database_url: str
    redis_url: Optional[str] = None
    log_level: str = Field(default="INFO")
    max_workers: int = Field(default=4)
    
    # Service-specific settings
    ml_model_path: Optional[str] = None
    embedding_dimension: int = Field(default=128)
    similarity_threshold: float = Field(default=0.75)

# Performance Tracking
class PerformanceMetric(BaseModel):
    metric_name: str
    metric_value: float
    dimensions: Dict[str, str]
    timestamp: datetime = Field(default_factory=datetime.now)
    service_id: str

class Config:
    # Enable JSON schema generation for OpenAPI
    schema_extra = {
        "example": {
            "task_id": "task_123",
            "workflow_step": "entity_annotation",
            "required_skills": [
                {
                    "skill_id": "TXT-001",
                    "minimum_accuracy": 0.90,
                    "importance_weight": 1.0
                }
            ],
            "quality_threshold": 0.95,
            "domain": "medical",
            "estimated_complexity": "intermediate"
        }
    }