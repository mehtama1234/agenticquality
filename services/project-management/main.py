"""
Project Management Service
FastAPI service for managing projects, teams, and project-based quality tracking
"""

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from typing import Dict, List, Optional, Any
from datetime import datetime, timedelta
import asyncio
import json
import logging
from contextlib import asynccontextmanager

from pydantic import BaseModel, Field
from project_models import (
    Project, ProjectStatus, Team, TeamMember, TeamMemberRole,
    ProjectQualitySnapshot, ProjectMetricsConfig, AnnotationDomain,
    GuidelineReference, ProjectQualityTargets, ProjectRepository
)
from project_quality_service import ProjectQualityService

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Global instances
project_repo = ProjectRepository()
quality_service = ProjectQualityService()
active_websockets: List[WebSocket] = []

# Request/Response models
class CreateProjectRequest(BaseModel):
    """Request to create a new project"""
    project_name: str
    client_name: str
    description: str
    domain: AnnotationDomain
    guideline_path: str
    guideline_name: str
    guideline_version: str
    team_id: str
    start_date: datetime
    end_date: datetime
    estimated_volume: int
    daily_capacity: int
    requires_dual_annotation: bool = False
    quality_targets: Optional[ProjectQualityTargets] = None
    custom_metrics: Optional[List[ProjectMetricsConfig]] = None

class CreateTeamRequest(BaseModel):
    """Request to create a new team"""
    team_name: str
    description: Optional[str] = None
    members: List[TeamMember]

class RecordMetricRequest(BaseModel):
    """Request to record a metric value"""
    project_id: str
    metric_id: str
    value: float
    team_member_id: Optional[str] = None
    metadata: Optional[Dict[str, Any]] = None

class UpdateProjectStatusRequest(BaseModel):
    """Request to update project status"""
    new_status: ProjectStatus
    reason: Optional[str] = None

class AddTeamMemberRequest(BaseModel):
    """Request to add team member to a project"""
    user_id: str
    name: str
    email: str
    role: TeamMemberRole
    permissions: Optional[List[str]] = Field(default_factory=list)

class ProjectMetricUpdate(BaseModel):
    """WebSocket update for project metrics"""
    type: str = "metric_update"
    project_id: str
    metric_id: str
    value: float
    timestamp: datetime = Field(default_factory=datetime.now)
    team_member_id: Optional[str] = None

class ProjectAlertNotification(BaseModel):
    """WebSocket notification for project alerts"""
    type: str = "alert"
    project_id: str
    alert_type: str
    severity: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.now)

# Startup and shutdown
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application lifecycle"""
    logger.info("Starting Project Management Service...")
    
    # Create sample data for testing
    await create_sample_data()
    
    # Start background tasks
    asyncio.create_task(monitor_project_deadlines())
    asyncio.create_task(generate_quality_snapshots())
    
    yield
    
    logger.info("Shutting down Project Management Service...")

# Create FastAPI app
app = FastAPI(
    title="Project Management Service",
    description="Manage annotation projects with quality tracking",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Helper functions
async def broadcast_to_websockets(message: dict):
    """Broadcast message to all connected websockets"""
    if not active_websockets:
        return
    
    message_text = json.dumps(message, default=str)
    disconnected = []
    
    for websocket in active_websockets:
        try:
            await websocket.send_text(message_text)
        except:
            disconnected.append(websocket)
    
    # Remove disconnected websockets
    for ws in disconnected:
        if ws in active_websockets:
            active_websockets.remove(ws)

async def create_sample_data():
    """Create sample projects and teams for testing"""
    try:
        # Create sample team
        team = Team(
            team_name="Elite Annotation Team Alpha",
            description="High-performance team for complex annotation projects"
        )
        
        # Add team members
        team.add_member(TeamMember(
            member_id="TM-001",
            user_id="U001",
            name="Sarah Johnson",
            email="sarah.johnson@example.com",
            role=TeamMemberRole.PROJECT_MANAGER,
            permissions=["view_all", "edit_all", "manage_team"],
            performance_score=95.5,
            quality_score=96.2
        ))
        
        team.add_member(TeamMember(
            member_id="TM-002",
            user_id="U002",
            name="Michael Chen",
            email="michael.chen@example.com",
            role=TeamMemberRole.QUALITY_LEAD,
            permissions=["view_all", "review_annotations", "manage_quality"],
            performance_score=94.8,
            quality_score=97.1
        ))
        
        team.add_member(TeamMember(
            member_id="TM-003",
            user_id="U003",
            name="Emma Wilson",
            email="emma.wilson@example.com",
            role=TeamMemberRole.ANNOTATOR,
            permissions=["view_assigned", "create_annotations"],
            performance_score=92.3,
            quality_score=93.7
        ))
        
        # Create team
        project_repo.create_team(team)
        
        # Create sample project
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
        
        project = Project(
            project_name="Amazon Q1 2025 3P Quality Audit",
            client_name="Amazon",
            description="Quarterly quality evaluation of third-party seller listings",
            domain=AnnotationDomain.E_COMMERCE,
            status=ProjectStatus.ACTIVE,
            guideline=guideline,
            team=team,
            start_date=datetime.now() - timedelta(days=15),
            end_date=datetime.now() + timedelta(days=75),
            estimated_volume=100000,
            daily_capacity=2000,
            completed_volume=30000,
            requires_dual_annotation=True
        )
        
        # Add custom metrics
        project.add_custom_metric(ProjectMetricsConfig(
            metric_id="brand_consistency",
            metric_name="Brand Name Consistency",
            description="Consistency of brand names across listings",
            target_value=98.0,
            warning_threshold=95.0,
            critical_threshold=90.0,
            calculation_method="(consistent_brands / total_brands) * 100"
        ))
        
        # Create project
        created_project = project_repo.create_project(project)
        
        # Initialize quality metrics for the project
        await quality_service.initialize_project_metrics(created_project)
        
        # Generate initial quality snapshot
        snapshot = await quality_service.generate_project_quality_snapshot(created_project)
        project_repo.record_quality_snapshot(snapshot)
        
        logger.info(f"Created sample project: {created_project.project_name}")
        
    except Exception as e:
        logger.error(f"Error creating sample data: {e}")

# Background tasks
async def monitor_project_deadlines():
    """Monitor project deadlines and send alerts"""
    while True:
        try:
            # Check projects nearing deadline
            projects_near_deadline = project_repo.get_projects_nearing_deadline(days=7)
            
            for project in projects_near_deadline:
                alert = ProjectAlertNotification(
                    project_id=project.project_id,
                    alert_type="deadline_warning",
                    severity="warning",
                    message=f"Project '{project.project_name}' has {project.days_remaining} days remaining"
                )
                
                await broadcast_to_websockets(alert.model_dump())
            
            # Check overdue projects
            active_projects = project_repo.get_active_projects()
            for project in active_projects:
                if project.days_remaining == 0:
                    alert = ProjectAlertNotification(
                        project_id=project.project_id,
                        alert_type="deadline_exceeded",
                        severity="critical",
                        message=f"Project '{project.project_name}' has exceeded deadline"
                    )
                    
                    await broadcast_to_websockets(alert.model_dump())
            
            # Wait 1 hour before next check
            await asyncio.sleep(3600)
            
        except Exception as e:
            logger.error(f"Error in deadline monitoring: {e}")
            await asyncio.sleep(60)  # Retry after 1 minute

async def generate_quality_snapshots():
    """Generate quality snapshots for active projects"""
    while True:
        try:
            active_projects = project_repo.get_active_projects()
            
            for project in active_projects:
                # Generate quality snapshot
                snapshot = await quality_service.generate_project_quality_snapshot(project)
                project_repo.record_quality_snapshot(snapshot)
                
                # Check for quality issues
                if snapshot.overall_quality_score < project.quality_targets.overall_quality_target:
                    alert = ProjectAlertNotification(
                        project_id=project.project_id,
                        alert_type="quality_below_target",
                        severity="warning",
                        message=f"Quality score ({snapshot.overall_quality_score:.1f}%) below target ({project.quality_targets.overall_quality_target}%)"
                    )
                    
                    await broadcast_to_websockets(alert.model_dump())
                
                logger.info(f"Generated quality snapshot for project {project.project_id}")
            
            # Wait 15 minutes before next generation
            await asyncio.sleep(900)
            
        except Exception as e:
            logger.error(f"Error generating quality snapshots: {e}")
            await asyncio.sleep(60)

# API Endpoints

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "service": "Project Management Service",
        "status": "operational",
        "version": "1.0.0",
        "projects": len(project_repo.projects),
        "teams": len(project_repo.teams)
    }

# Project endpoints
@app.post("/api/projects", response_model=Project)
async def create_project(request: CreateProjectRequest):
    """Create a new project"""
    try:
        # Get team
        team = project_repo.teams.get(request.team_id)
        if not team:
            raise HTTPException(status_code=404, detail=f"Team {request.team_id} not found")
        
        # Create guideline reference
        guideline = GuidelineReference(
            name=request.guideline_name,
            version=request.guideline_version,
            file_path=request.guideline_path,
            file_size_mb=0,  # Would be calculated in production
            page_count=0,    # Would be extracted in production
            domain=request.domain
        )
        
        # Create project
        project = Project(
            project_name=request.project_name,
            client_name=request.client_name,
            description=request.description,
            domain=request.domain,
            guideline=guideline,
            team=team,
            start_date=request.start_date,
            end_date=request.end_date,
            estimated_volume=request.estimated_volume,
            daily_capacity=request.daily_capacity,
            requires_dual_annotation=request.requires_dual_annotation,
            quality_targets=request.quality_targets or ProjectQualityTargets(),
            custom_metrics=request.custom_metrics or []
        )
        
        # Create project
        created_project = project_repo.create_project(project)
        
        # Initialize quality metrics
        await quality_service.initialize_project_metrics(created_project)
        
        # Broadcast creation
        await broadcast_to_websockets({
            "type": "project_created",
            "project": created_project.model_dump()
        })
        
        return created_project
        
    except Exception as e:
        logger.error(f"Error creating project: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/projects", response_model=List[Project])
async def get_projects(
    status: Optional[ProjectStatus] = None,
    domain: Optional[AnnotationDomain] = None,
    user_id: Optional[str] = None
):
    """Get projects with optional filtering"""
    try:
        if status:
            projects = project_repo.get_projects_by_status(status)
        elif domain:
            projects = project_repo.get_projects_by_domain(domain)
        elif user_id:
            projects = project_repo.get_projects_by_team_member(user_id)
        else:
            projects = list(project_repo.projects.values())
        
        return projects
        
    except Exception as e:
        logger.error(f"Error getting projects: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    """Get project by ID"""
    project = project_repo.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail=f"Project {project_id} not found")
    return project

@app.put("/api/projects/{project_id}/status")
async def update_project_status(project_id: str, request: UpdateProjectStatusRequest):
    """Update project status"""
    try:
        project_repo.update_project_status(project_id, request.new_status)
        
        # Broadcast status change
        await broadcast_to_websockets({
            "type": "project_status_changed",
            "project_id": project_id,
            "new_status": request.new_status.value,
            "reason": request.reason
        })
        
        return {"message": "Status updated successfully"}
        
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        logger.error(f"Error updating project status: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Team endpoints
@app.post("/api/teams", response_model=Team)
async def create_team(request: CreateTeamRequest):
    """Create a new team"""
    try:
        team = Team(
            team_name=request.team_name,
            description=request.description,
            members=request.members
        )
        
        created_team = project_repo.create_team(team)
        return created_team
        
    except Exception as e:
        logger.error(f"Error creating team: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/teams", response_model=List[Team])
async def get_teams():
    """Get all teams"""
    return list(project_repo.teams.values())

@app.post("/api/projects/{project_id}/team/members")
async def add_team_member(project_id: str, request: AddTeamMemberRequest):
    """Add team member to project"""
    try:
        project = project_repo.get_project(project_id)
        if not project:
            raise HTTPException(status_code=404, detail=f"Project {project_id} not found")
        
        member = TeamMember(
            user_id=request.user_id,
            name=request.name,
            email=request.email,
            role=request.role,
            permissions=request.permissions
        )
        
        project.team.add_member(member)
        
        return {"message": "Team member added successfully"}
        
    except Exception as e:
        logger.error(f"Error adding team member: {e}")
        raise HTTPException(status_code=400, detail=str(e))

# Quality metrics endpoints
@app.post("/api/projects/metrics/record")
async def record_project_metric(request: RecordMetricRequest):
    """Record a metric value for a project"""
    try:
        await quality_service.record_project_metric(
            project_id=request.project_id,
            metric_id=request.metric_id,
            value=request.value,
            team_member_id=request.team_member_id,
            metadata=request.metadata
        )
        
        # Broadcast metric update
        update = ProjectMetricUpdate(
            project_id=request.project_id,
            metric_id=request.metric_id,
            value=request.value,
            team_member_id=request.team_member_id
        )
        
        await broadcast_to_websockets(update.model_dump())
        
        return {"message": "Metric recorded successfully"}
        
    except Exception as e:
        logger.error(f"Error recording metric: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/projects/{project_id}/metrics/summary")
async def get_project_metrics_summary(project_id: str):
    """Get metrics summary for a project"""
    try:
        summary = quality_service.get_project_metrics_summary(project_id)
        return summary
        
    except Exception as e:
        logger.error(f"Error getting metrics summary: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/projects/{project_id}/quality/snapshot")
async def get_latest_quality_snapshot(project_id: str):
    """Get latest quality snapshot for a project"""
    snapshots = project_repo.get_quality_history(project_id, limit=1)
    if not snapshots:
        raise HTTPException(status_code=404, detail="No quality snapshots found")
    return snapshots[0]

@app.get("/api/projects/{project_id}/quality/history")
async def get_quality_history(
    project_id: str,
    limit: int = Query(100, description="Number of snapshots to return")
):
    """Get quality history for a project"""
    snapshots = project_repo.get_quality_history(project_id, limit=limit)
    return snapshots

@app.get("/api/projects/{project_id}/report")
async def generate_project_report(project_id: str):
    """Generate comprehensive project report"""
    try:
        project = project_repo.get_project(project_id)
        if not project:
            raise HTTPException(status_code=404, detail=f"Project {project_id} not found")
        
        report = quality_service.generate_project_report(project)
        return report
        
    except Exception as e:
        logger.error(f"Error generating report: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/projects/{project_id}/team/{member_id}/performance")
async def get_team_member_performance(project_id: str, member_id: str):
    """Get performance metrics for a team member"""
    try:
        project = project_repo.get_project(project_id)
        if not project:
            raise HTTPException(status_code=404, detail=f"Project {project_id} not found")
        
        performance = quality_service.get_team_member_performance(project, member_id)
        if not performance:
            raise HTTPException(status_code=404, detail=f"Team member {member_id} not found")
        
        return performance
        
    except Exception as e:
        logger.error(f"Error getting team member performance: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# WebSocket endpoint
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time updates"""
    await websocket.accept()
    active_websockets.append(websocket)
    
    try:
        # Send initial connection message
        await websocket.send_json({
            "type": "connection",
            "message": "Connected to Project Management Service",
            "timestamp": datetime.now().isoformat()
        })
        
        # Keep connection alive
        while True:
            # Wait for messages (or use ping/pong)
            try:
                data = await asyncio.wait_for(websocket.receive_text(), timeout=30.0)
                
                # Handle different message types
                message = json.loads(data)
                if message.get("type") == "ping":
                    await websocket.send_json({"type": "pong"})
                elif message.get("type") == "subscribe":
                    # Handle subscription requests
                    await websocket.send_json({
                        "type": "subscribed",
                        "project_id": message.get("project_id")
                    })
                    
            except asyncio.TimeoutError:
                # Send ping to check connection
                await websocket.send_json({"type": "ping"})
                
    except WebSocketDisconnect:
        logger.info("WebSocket disconnected")
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
    finally:
        if websocket in active_websockets:
            active_websockets.remove(websocket)

# Dashboard endpoint
@app.get("/dashboard", response_class=HTMLResponse)
async def dashboard():
    """Project management dashboard"""
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Project Management Dashboard</title>
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 20px;
                background-color: #f5f5f5;
            }
            .container {
                max-width: 1400px;
                margin: 0 auto;
            }
            .header {
                background-color: #2c3e50;
                color: white;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 20px;
            }
            .grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                gap: 20px;
            }
            .card {
                background: white;
                border-radius: 8px;
                padding: 20px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            .metric {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 10px 0;
                border-bottom: 1px solid #eee;
            }
            .metric-label {
                font-weight: bold;
                color: #555;
            }
            .metric-value {
                font-size: 1.2em;
                font-weight: bold;
            }
            .status-active { color: #27ae60; }
            .status-paused { color: #f39c12; }
            .status-completed { color: #3498db; }
            .alert {
                padding: 10px;
                margin: 10px 0;
                border-radius: 4px;
            }
            .alert-warning { 
                background-color: #fff3cd; 
                border: 1px solid #ffeaa7;
                color: #856404;
            }
            .alert-critical { 
                background-color: #f8d7da; 
                border: 1px solid #f5c6cb;
                color: #721c24;
            }
            .ws-status {
                display: inline-block;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                margin-right: 5px;
            }
            .ws-connected { background-color: #27ae60; }
            .ws-disconnected { background-color: #e74c3c; }
            .project-list {
                max-height: 400px;
                overflow-y: auto;
            }
            .project-item {
                padding: 15px;
                margin: 10px 0;
                background: #f8f9fa;
                border-radius: 4px;
                cursor: pointer;
                transition: all 0.2s;
            }
            .project-item:hover {
                background: #e9ecef;
                transform: translateX(5px);
            }
            .progress-bar {
                width: 100%;
                height: 20px;
                background: #e0e0e0;
                border-radius: 10px;
                overflow: hidden;
            }
            .progress-fill {
                height: 100%;
                background: linear-gradient(90deg, #3498db, #2ecc71);
                transition: width 0.3s ease;
            }
            #alertsList {
                max-height: 300px;
                overflow-y: auto;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Project Management Dashboard</h1>
                <div>
                    <span class="ws-status" id="wsStatus"></span>
                    <span id="wsStatusText">Connecting...</span>
                </div>
            </div>
            
            <div class="grid">
                <div class="card">
                    <h2>Project Overview</h2>
                    <div class="metric">
                        <span class="metric-label">Total Projects</span>
                        <span class="metric-value" id="totalProjects">0</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Active Projects</span>
                        <span class="metric-value status-active" id="activeProjects">0</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Teams</span>
                        <span class="metric-value" id="totalTeams">0</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Total Volume</span>
                        <span class="metric-value" id="totalVolume">0</span>
                    </div>
                </div>
                
                <div class="card">
                    <h2>Recent Alerts</h2>
                    <div id="alertsList"></div>
                </div>
                
                <div class="card">
                    <h2>Active Projects</h2>
                    <div class="project-list" id="projectsList"></div>
                </div>
                
                <div class="card">
                    <h2>Quality Trends</h2>
                    <canvas id="qualityChart"></canvas>
                </div>
            </div>
        </div>
        
        <script>
        // WebSocket connection
        let ws = null;
        let reconnectInterval = null;
        const alerts = [];
        
        function connectWebSocket() {
            ws = new WebSocket('ws://localhost:8006/ws');
            
            ws.onopen = () => {
                console.log('Connected to WebSocket');
                document.getElementById('wsStatus').className = 'ws-status ws-connected';
                document.getElementById('wsStatusText').textContent = 'Connected';
                
                if (reconnectInterval) {
                    clearInterval(reconnectInterval);
                    reconnectInterval = null;
                }
            };
            
            ws.onmessage = (event) => {
                const data = JSON.parse(event.data);
                handleWebSocketMessage(data);
            };
            
            ws.onclose = () => {
                document.getElementById('wsStatus').className = 'ws-status ws-disconnected';
                document.getElementById('wsStatusText').textContent = 'Disconnected';
                
                // Reconnect after 3 seconds
                if (!reconnectInterval) {
                    reconnectInterval = setInterval(() => {
                        console.log('Attempting to reconnect...');
                        connectWebSocket();
                    }, 3000);
                }
            };
            
            ws.onerror = (error) => {
                console.error('WebSocket error:', error);
            };
        }
        
        function handleWebSocketMessage(data) {
            console.log('Received:', data);
            
            if (data.type === 'alert') {
                addAlert(data);
            } else if (data.type === 'metric_update') {
                updateMetric(data);
            } else if (data.type === 'project_created' || data.type === 'project_status_changed') {
                loadProjects();
            }
        }
        
        function addAlert(alert) {
            alerts.unshift(alert);
            if (alerts.length > 10) alerts.pop();
            
            const alertsList = document.getElementById('alertsList');
            const alertDiv = document.createElement('div');
            alertDiv.className = `alert alert-${alert.severity}`;
            alertDiv.innerHTML = `
                <strong>${alert.alert_type}</strong>: ${alert.message}
                <br><small>${new Date(alert.timestamp).toLocaleString()}</small>
            `;
            
            alertsList.insertBefore(alertDiv, alertsList.firstChild);
            
            // Remove old alerts
            while (alertsList.children.length > 10) {
                alertsList.removeChild(alertsList.lastChild);
            }
        }
        
        function updateMetric(metric) {
            console.log('Metric update:', metric);
            // Update charts or specific metric displays
        }
        
        async function loadProjects() {
            try {
                const response = await fetch('/api/projects');
                const projects = await response.json();
                
                // Update overview
                document.getElementById('totalProjects').textContent = projects.length;
                document.getElementById('activeProjects').textContent = 
                    projects.filter(p => p.status === 'active').length;
                
                const totalVolume = projects.reduce((sum, p) => sum + p.estimated_volume, 0);
                document.getElementById('totalVolume').textContent = 
                    totalVolume.toLocaleString();
                
                // Update project list
                const projectsList = document.getElementById('projectsList');
                projectsList.innerHTML = '';
                
                projects
                    .filter(p => p.status === 'active')
                    .forEach(project => {
                        const projectDiv = document.createElement('div');
                        projectDiv.className = 'project-item';
                        projectDiv.innerHTML = `
                            <h4>${project.project_name}</h4>
                            <p><strong>Client:</strong> ${project.client_name}</p>
                            <p><strong>Progress:</strong></p>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${project.progress_percentage}%"></div>
                            </div>
                            <p><strong>${project.progress_percentage.toFixed(1)}%</strong> complete 
                               (${project.completed_volume.toLocaleString()} / ${project.estimated_volume.toLocaleString()})</p>
                            <p><strong>Days Remaining:</strong> ${project.days_remaining}</p>
                        `;
                        projectsList.appendChild(projectDiv);
                    });
                
            } catch (error) {
                console.error('Error loading projects:', error);
            }
        }
        
        async function loadTeams() {
            try {
                const response = await fetch('/api/teams');
                const teams = await response.json();
                document.getElementById('totalTeams').textContent = teams.length;
            } catch (error) {
                console.error('Error loading teams:', error);
            }
        }
        
        // Initialize quality chart
        const ctx = document.getElementById('qualityChart').getContext('2d');
        const qualityChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Overall Quality Score',
                    data: [],
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.1)',
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 80,
                        max: 100
                    }
                }
            }
        });
        
        // Initialize
        connectWebSocket();
        loadProjects();
        loadTeams();
        
        // Refresh data every 30 seconds
        setInterval(() => {
            loadProjects();
            loadTeams();
        }, 30000);
        </script>
    </body>
    </html>
    """

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8006)