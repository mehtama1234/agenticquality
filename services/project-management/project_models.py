"""
Project Management Models
Projects, Teams, and Guideline associations for quality tracking
"""

from typing import Dict, List, Optional, Set, Any
from datetime import datetime
from pydantic import BaseModel, Field, validator
from enum import Enum
import uuid

class ProjectStatus(str, Enum):
    DRAFT = "draft"
    ACTIVE = "active"
    PAUSED = "paused"
    COMPLETED = "completed"
    ARCHIVED = "archived"

class TeamMemberRole(str, Enum):
    PROJECT_MANAGER = "project_manager"
    QUALITY_LEAD = "quality_lead"
    ANNOTATOR = "annotator"
    REVIEWER = "reviewer"
    DOMAIN_EXPERT = "domain_expert"
    CLIENT_STAKEHOLDER = "client_stakeholder"
    ADMIN = "admin"

class AnnotationDomain(str, Enum):
    E_COMMERCE = "e-commerce"
    COMPUTER_VISION = "computer_vision"
    AUDIO_SPEECH = "audio_speech"
    AI_SAFETY = "ai_safety"
    TEXT_NLP = "text_nlp"
    MEDICAL = "medical"
    FINANCIAL = "financial"
    GENERAL = "general"

class TeamMember(BaseModel):
    """Individual team member with role and permissions"""
    member_id: str = Field(default_factory=lambda: f"TM-{uuid.uuid4().hex[:8]}")
    user_id: str  # Reference to user system
    name: str
    email: str
    role: TeamMemberRole
    permissions: List[str] = Field(default_factory=list)
    added_date: datetime = Field(default_factory=datetime.now)
    is_active: bool = True
    performance_score: Optional[float] = None  # 0-100
    tasks_completed: int = 0
    quality_score: Optional[float] = None  # Average quality

class Team(BaseModel):
    """Team assigned to a project"""
    team_id: str = Field(default_factory=lambda: f"TEAM-{uuid.uuid4().hex[:8]}")
    team_name: str
    description: Optional[str] = None
    members: List[TeamMember] = Field(default_factory=list)
    created_date: datetime = Field(default_factory=datetime.now)
    
    @validator('members')
    def validate_team_composition(cls, members):
        """Ensure team has required roles"""
        roles = [member.role for member in members]
        
        # Every team needs at least one project manager
        if TeamMemberRole.PROJECT_MANAGER not in roles:
            raise ValueError("Team must have at least one Project Manager")
        
        # Every team needs at least one quality lead
        if TeamMemberRole.QUALITY_LEAD not in roles:
            raise ValueError("Team must have at least one Quality Lead")
        
        return members
    
    def get_members_by_role(self, role: TeamMemberRole) -> List[TeamMember]:
        """Get all team members with a specific role"""
        return [member for member in self.members if member.role == role]
    
    def add_member(self, member: TeamMember):
        """Add a new team member"""
        # Check if member already exists
        existing_ids = [m.user_id for m in self.members]
        if member.user_id in existing_ids:
            raise ValueError(f"User {member.user_id} is already in the team")
        
        self.members.append(member)
    
    def remove_member(self, user_id: str):
        """Remove a team member"""
        self.members = [m for m in self.members if m.user_id != user_id]
    
    def get_active_members(self) -> List[TeamMember]:
        """Get all active team members"""
        return [m for m in self.members if m.is_active]

class GuidelineReference(BaseModel):
    """Reference to annotation guideline document"""
    guideline_id: str = Field(default_factory=lambda: f"GL-{uuid.uuid4().hex[:8]}")
    name: str
    version: str
    file_path: str
    upload_date: datetime = Field(default_factory=datetime.now)
    file_size_mb: float
    page_count: int
    domain: AnnotationDomain
    complexity_score: Optional[float] = None  # From guideline analyzer
    extracted_rules: Optional[int] = None
    extracted_metrics: Optional[int] = None

class ProjectMetricsConfig(BaseModel):
    """Custom metrics configuration for a project"""
    metric_id: str
    metric_name: str
    description: str
    target_value: float
    warning_threshold: float
    critical_threshold: float
    calculation_method: str
    is_required: bool = True
    weight: float = 1.0  # For composite scores

class ProjectQualityTargets(BaseModel):
    """Quality targets specific to a project"""
    overall_quality_target: float = 90.0  # Percentage
    accuracy_target: float = 95.0
    completeness_target: float = 100.0
    consistency_target: float = 90.0
    timeliness_target: float = 95.0  # On-time delivery
    inter_annotator_agreement: float = 0.8  # Cohen's Kappa
    review_pass_rate: float = 95.0
    custom_targets: Dict[str, float] = Field(default_factory=dict)

class Project(BaseModel):
    """Project entity representing a guideline-based annotation project"""
    project_id: str = Field(default_factory=lambda: f"PRJ-{uuid.uuid4().hex[:8]}")
    project_name: str
    client_name: str
    description: str
    domain: AnnotationDomain
    status: ProjectStatus = ProjectStatus.DRAFT
    
    # Guideline association
    guideline: GuidelineReference
    
    # Team assignment
    team: Team
    
    # Timeline
    start_date: datetime
    end_date: datetime
    created_date: datetime = Field(default_factory=datetime.now)
    last_updated: datetime = Field(default_factory=datetime.now)
    
    # Quality configuration
    quality_targets: ProjectQualityTargets = Field(default_factory=ProjectQualityTargets)
    custom_metrics: List[ProjectMetricsConfig] = Field(default_factory=list)
    
    # Volume and capacity
    estimated_volume: int  # Total items to annotate
    daily_capacity: int  # Items per day
    completed_volume: int = 0
    
    # Settings
    requires_dual_annotation: bool = False  # For inter-annotator agreement
    auto_escalation_enabled: bool = True
    real_time_monitoring: bool = True
    
    # Metadata
    tags: List[str] = Field(default_factory=list)
    metadata: Dict[str, Any] = Field(default_factory=dict)
    
    @property
    def progress_percentage(self) -> float:
        """Calculate project completion percentage"""
        if self.estimated_volume == 0:
            return 0.0
        return min(100.0, (self.completed_volume / self.estimated_volume) * 100)
    
    @property
    def estimated_completion_date(self) -> Optional[datetime]:
        """Estimate completion date based on current pace"""
        if self.daily_capacity == 0 or self.completed_volume >= self.estimated_volume:
            return None
        
        remaining_items = self.estimated_volume - self.completed_volume
        days_remaining = remaining_items / self.daily_capacity
        
        from datetime import timedelta
        return datetime.now() + timedelta(days=days_remaining)
    
    @property
    def is_active(self) -> bool:
        """Check if project is currently active"""
        return self.status == ProjectStatus.ACTIVE and \
               self.start_date <= datetime.now() <= self.end_date
    
    @property
    def days_remaining(self) -> int:
        """Calculate days remaining until deadline"""
        if datetime.now() > self.end_date:
            return 0
        return (self.end_date - datetime.now()).days
    
    def get_quality_leads(self) -> List[TeamMember]:
        """Get all quality leads for the project"""
        return self.team.get_members_by_role(TeamMemberRole.QUALITY_LEAD)
    
    def get_annotators(self) -> List[TeamMember]:
        """Get all annotators for the project"""
        return self.team.get_members_by_role(TeamMemberRole.ANNOTATOR)
    
    def add_custom_metric(self, metric: ProjectMetricsConfig):
        """Add a custom metric to the project"""
        existing_ids = [m.metric_id for m in self.custom_metrics]
        if metric.metric_id in existing_ids:
            raise ValueError(f"Metric {metric.metric_id} already exists")
        
        self.custom_metrics.append(metric)

class ProjectQualitySnapshot(BaseModel):
    """Quality snapshot at a point in time"""
    snapshot_id: str = Field(default_factory=lambda: f"QS-{uuid.uuid4().hex[:8]}")
    project_id: str
    timestamp: datetime = Field(default_factory=datetime.now)
    
    # Core quality metrics
    overall_quality_score: float
    accuracy_score: float
    completeness_score: float
    consistency_score: float
    timeliness_score: float
    
    # Volume metrics
    items_completed: int
    items_reviewed: int
    items_rejected: int
    
    # Team performance
    active_annotators: int
    average_annotator_quality: float
    inter_annotator_agreement_score: Optional[float] = None
    
    # Custom metrics
    custom_metric_scores: Dict[str, float] = Field(default_factory=dict)
    
    # Issues and alerts
    active_alerts: List[str] = Field(default_factory=list)
    quality_issues: List[str] = Field(default_factory=list)

class ProjectRepository:
    """Repository for managing projects"""
    
    def __init__(self):
        self.projects: Dict[str, Project] = {}
        self.teams: Dict[str, Team] = {}
        self.quality_snapshots: Dict[str, List[ProjectQualitySnapshot]] = {}
    
    def create_project(self, project: Project) -> Project:
        """Create a new project"""
        if project.project_id in self.projects:
            raise ValueError(f"Project {project.project_id} already exists")
        
        # Validate team exists
        if project.team.team_id not in self.teams:
            self.create_team(project.team)
        
        self.projects[project.project_id] = project
        self.quality_snapshots[project.project_id] = []
        
        return project
    
    def create_team(self, team: Team) -> Team:
        """Create a new team"""
        if team.team_id in self.teams:
            raise ValueError(f"Team {team.team_id} already exists")
        
        self.teams[team.team_id] = team
        return team
    
    def get_project(self, project_id: str) -> Optional[Project]:
        """Get project by ID"""
        return self.projects.get(project_id)
    
    def get_projects_by_domain(self, domain: AnnotationDomain) -> List[Project]:
        """Get all projects for a specific domain"""
        return [p for p in self.projects.values() if p.domain == domain]
    
    def get_projects_by_status(self, status: ProjectStatus) -> List[Project]:
        """Get all projects with a specific status"""
        return [p for p in self.projects.values() if p.status == status]
    
    def get_projects_by_team_member(self, user_id: str) -> List[Project]:
        """Get all projects where a user is a team member"""
        projects = []
        for project in self.projects.values():
            member_ids = [m.user_id for m in project.team.members]
            if user_id in member_ids:
                projects.append(project)
        return projects
    
    def update_project_status(self, project_id: str, new_status: ProjectStatus):
        """Update project status"""
        project = self.get_project(project_id)
        if not project:
            raise ValueError(f"Project {project_id} not found")
        
        project.status = new_status
        project.last_updated = datetime.now()
    
    def record_quality_snapshot(self, snapshot: ProjectQualitySnapshot):
        """Record a quality snapshot for a project"""
        if snapshot.project_id not in self.quality_snapshots:
            self.quality_snapshots[snapshot.project_id] = []
        
        self.quality_snapshots[snapshot.project_id].append(snapshot)
    
    def get_quality_history(self, project_id: str, limit: int = 100) -> List[ProjectQualitySnapshot]:
        """Get quality history for a project"""
        snapshots = self.quality_snapshots.get(project_id, [])
        
        # Sort by timestamp (newest first)
        snapshots.sort(key=lambda x: x.timestamp, reverse=True)
        
        return snapshots[:limit]
    
    def get_active_projects(self) -> List[Project]:
        """Get all currently active projects"""
        return [p for p in self.projects.values() if p.is_active]
    
    def get_projects_nearing_deadline(self, days: int = 7) -> List[Project]:
        """Get projects nearing deadline"""
        return [
            p for p in self.projects.values() 
            if p.is_active and p.days_remaining <= days
        ]

# Example usage
if __name__ == "__main__":
    # Create a team
    team = Team(
        team_name="E-commerce Annotation Team A",
        description="Specialized in Amazon 3P consistency evaluation"
    )
    
    # Add team members
    team.add_member(TeamMember(
        user_id="U001",
        name="Sarah Johnson",
        email="sarah.johnson@example.com",
        role=TeamMemberRole.PROJECT_MANAGER,
        permissions=["view_all", "edit_all", "manage_team"]
    ))
    
    team.add_member(TeamMember(
        user_id="U002",
        name="Michael Chen",
        email="michael.chen@example.com",
        role=TeamMemberRole.QUALITY_LEAD,
        permissions=["view_all", "review_annotations", "manage_quality"]
    ))
    
    team.add_member(TeamMember(
        user_id="U003",
        name="Emma Wilson",
        email="emma.wilson@example.com",
        role=TeamMemberRole.ANNOTATOR,
        permissions=["view_assigned", "create_annotations"]
    ))
    
    # Create guideline reference
    guideline = GuidelineReference(
        name="Amazon 3P Consistency Evaluation SOP V8",
        version="8.0",
        file_path="/guidelines/Amazon/3P_Consistency_V8.pdf",
        file_size_mb=2.5,
        page_count=45,
        domain=AnnotationDomain.E_COMMERCE,
        complexity_score=8.0,
        extracted_rules=32,
        extracted_metrics=8
    )
    
    # Create project
    project = Project(
        project_name="Amazon Q4 2024 3P Consistency Audit",
        client_name="Amazon",
        description="Quarterly consistency evaluation of 3P seller listings",
        domain=AnnotationDomain.E_COMMERCE,
        guideline=guideline,
        team=team,
        start_date=datetime(2024, 10, 1),
        end_date=datetime(2024, 12, 31),
        estimated_volume=50000,
        daily_capacity=1000,
        requires_dual_annotation=True
    )
    
    # Add custom metric
    project.add_custom_metric(ProjectMetricsConfig(
        metric_id="brand_consistency",
        metric_name="Brand Name Consistency",
        description="Consistency of brand names across listings",
        target_value=98.0,
        warning_threshold=95.0,
        critical_threshold=90.0,
        calculation_method="(consistent_brands / total_brands) * 100"
    ))
    
    # Create repository and add project
    repo = ProjectRepository()
    created_project = repo.create_project(project)
    
    print(f"Created project: {created_project.project_name}")
    print(f"Project ID: {created_project.project_id}")
    print(f"Team size: {len(created_project.team.members)}")
    print(f"Quality target: {created_project.quality_targets.overall_quality_target}%")
    print(f"Progress: {created_project.progress_percentage}%")
    
    # Create quality snapshot
    snapshot = ProjectQualitySnapshot(
        project_id=created_project.project_id,
        overall_quality_score=92.5,
        accuracy_score=94.2,
        completeness_score=98.5,
        consistency_score=91.0,
        timeliness_score=96.0,
        items_completed=5000,
        items_reviewed=4800,
        items_rejected=150,
        active_annotators=3,
        average_annotator_quality=91.8,
        inter_annotator_agreement_score=0.82
    )
    
    repo.record_quality_snapshot(snapshot)
    print(f"\nRecorded quality snapshot: Overall score {snapshot.overall_quality_score}%")