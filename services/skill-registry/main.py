"""
Skill Registry Service
Foundation service for AI/ML system providing skill matching and resource discovery
"""

from fastapi import FastAPI, HTTPException, Depends, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Optional, Any
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer
import asyncio
import uvicorn
import os
from datetime import datetime, timedelta
import json

# Import our shared contracts and database
import sys
sys.path.append('../shared')
from contracts import (
    SkillMatchingRequest, SkillMatchingResponse, ResourceMatch,
    SkillRequirement, AIAgentContract, HumanWorkerContract,
    ServiceHealth, APIResponse, ServiceError, PerformanceMetric
)
from database import (
    db_manager, ai_agent_repo, human_worker_repo, 
    performance_repo, SkillDefinition
)

app = FastAPI(
    title="Skill Registry Service",
    description="Resource discovery and skill matching for annotation workflows",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS middleware for TypeScript frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SkillRegistryService:
    def __init__(self):
        self.skill_embeddings: Dict[str, np.ndarray] = {}
        self.resource_cache: Dict[str, List[Any]] = {}
        self.cache_expiry: Dict[str, datetime] = {}
        self.vectorizer = TfidfVectorizer(max_features=128)
        
        # Load initial data
        asyncio.create_task(self.initialize_service())
    
    async def initialize_service(self):
        """Initialize service with skill embeddings and resource data"""
        print("🚀 Initializing Skill Registry Service...")
        
        # Create database tables
        db_manager.create_tables()
        
        # Load skill definitions and compute embeddings
        await self.load_skill_embeddings()
        
        # Load synthetic resource data if needed
        await self.load_synthetic_resources()
        
        print("✅ Skill Registry Service initialized successfully!")
    
    async def load_skill_embeddings(self):
        """Load and compute skill embeddings for similarity matching"""
        
        # Define skill descriptions for embedding computation
        skill_descriptions = {
            # Image annotation skills
            "IMG-001": "Draw rectangular bounding boxes around objects in images with precise localization",
            "IMG-002": "Create detailed polygon masks around object contours with high boundary precision",
            "IMG-003": "Perform pixel-level semantic segmentation for precise object classification",
            "IMG-004": "Mark specific keypoints and landmarks on objects with coordinate precision",
            "IMG-005": "Create 3D bounding boxes for objects with depth perception and perspective understanding",
            
            # Text annotation skills  
            "TXT-001": "Identify and classify named entities in text with boundary detection and categorization",
            "TXT-002": "Classify emotional tone and sentiment in text with intensity scoring",
            "TXT-003": "Determine user intent from text with context analysis and ambiguity resolution",
            "TXT-004": "Extract relationships between entities with direction and type identification",
            "TXT-005": "Mark and label specific text spans with precise boundary detection",
            
            # Video annotation skills
            "VID-001": "Track objects across video frames with motion prediction and occlusion handling",
            "VID-002": "Identify and classify actions in video with temporal boundaries and actor identification",
            "VID-003": "Mark and classify events in video with timestamp precision and event relationships",
            
            # Audio annotation skills
            "AUD-001": "Convert speech to text with phoneme recognition and punctuation inference",
            "AUD-002": "Identify different speakers with voice discrimination and speaker tracking",
            "AUD-003": "Detect non-speech audio events with sound classification and temporal localization",
            
            # Quality assurance skills
            "QA-001": "Verify annotation accuracy with error detection and guideline compliance checking",
            "QA-002": "Resolve annotation conflicts with conflict identification and consensus building",
            "QA-003": "Identify unusual cases with pattern recognition and anomaly detection",
            
            # Domain-specific skills (medical)
            "IMG-001-MED": "Annotate medical images with anatomical structure identification and pathology detection",
            "TXT-001-MED": "Extract medical entities with clinical terminology and drug name recognition",
            
            # Domain-specific skills (legal)
            "TXT-001-LEG": "Extract legal entities with party identification and clause extraction",
            "TXT-005-LEG": "Annotate legal document structure with section classification and hierarchy detection",
            
            # Domain-specific skills (financial)
            "TXT-001-FIN": "Extract financial data with monetary value detection and percentage identification",
            "DOC-001-FIN": "Process financial documents with document type classification and risk assessment"
        }
        
        # Compute TF-IDF embeddings
        descriptions = list(skill_descriptions.values())
        skill_ids = list(skill_descriptions.keys())
        
        # Fit vectorizer and compute embeddings
        embeddings_matrix = self.vectorizer.fit_transform(descriptions)
        
        # Store embeddings
        for i, skill_id in enumerate(skill_ids):
            self.skill_embeddings[skill_id] = embeddings_matrix[i].toarray().flatten()
        
        print(f"📊 Loaded {len(self.skill_embeddings)} skill embeddings")
    
    async def load_synthetic_resources(self):
        """Load synthetic AI agents and human workers if database is empty"""
        
        # Check if we have resources
        existing_agents = ai_agent_repo.get_all(limit=1)
        existing_humans = human_worker_repo.get_all(limit=1)
        
        if not existing_agents:
            await self.create_synthetic_ai_agents()
        
        if not existing_humans:
            await self.create_synthetic_human_workers()
    
    async def create_synthetic_ai_agents(self):
        """Create synthetic AI agents for testing"""
        
        synthetic_agents = [
            {
                "agent_id": "AG-001-NER",
                "agent_type": "specialized_extractor",
                "version": "3.2.1",
                "provider": "LegalAI_Corp",
                "deployment_type": "cloud_api",
                "primary_skills": [
                    {
                        "skill_id": "TXT-001",
                        "accuracy": 0.96,
                        "speed_items_per_hour": 1000,
                        "confidence_calibration": 0.89
                    }
                ],
                "supported_domains": ["legal", "general"],
                "performance_guarantees": {"precision": 0.96, "recall": 0.94, "f1_score": 0.95},
                "cpu_cores": 4,
                "memory_gb": 16,
                "availability_sla": 0.99,
                "response_time_ms": 100,
                "throughput_per_minute": 1000,
                "price_per_1k_items": 12.50,
                "contract_start": datetime.now(),
                "contract_end": datetime.now() + timedelta(days=365)
            },
            {
                "agent_id": "AG-002-IMG",
                "agent_type": "specialized_extractor", 
                "version": "2.1.0",
                "provider": "VisionAI_Systems",
                "deployment_type": "cloud_api",
                "primary_skills": [
                    {
                        "skill_id": "IMG-001",
                        "accuracy": 0.94,
                        "speed_items_per_hour": 800,
                        "confidence_calibration": 0.91
                    },
                    {
                        "skill_id": "IMG-002",
                        "accuracy": 0.92,
                        "speed_items_per_hour": 400,
                        "confidence_calibration": 0.88
                    }
                ],
                "supported_domains": ["medical", "general"],
                "performance_guarantees": {"precision": 0.94, "recall": 0.92, "f1_score": 0.93},
                "cpu_cores": 8,
                "memory_gb": 32,
                "gpu_required": True,
                "gpu_memory_gb": 16,
                "availability_sla": 0.98,
                "response_time_ms": 200,
                "throughput_per_minute": 800,
                "price_per_1k_items": 25.00,
                "contract_start": datetime.now(),
                "contract_end": datetime.now() + timedelta(days=365)
            },
            {
                "agent_id": "AG-003-QA",
                "agent_type": "validator",
                "version": "1.5.2",
                "provider": "QualityAI_Solutions",
                "deployment_type": "cloud_api",
                "primary_skills": [
                    {
                        "skill_id": "QA-001",
                        "accuracy": 0.98,
                        "speed_items_per_hour": 1200,
                        "confidence_calibration": 0.95
                    }
                ],
                "supported_domains": ["general"],
                "performance_guarantees": {"precision": 0.98, "recall": 0.96, "f1_score": 0.97},
                "cpu_cores": 2,
                "memory_gb": 8,
                "availability_sla": 0.995,
                "response_time_ms": 50,
                "throughput_per_minute": 1200,
                "price_per_1k_items": 8.00,
                "contract_start": datetime.now(),
                "contract_end": datetime.now() + timedelta(days=365)
            }
        ]
        
        for agent_data in synthetic_agents:
            try:
                agent = AIAgentContract(**agent_data)
                ai_agent_repo.create(agent)
                print(f"✅ Created synthetic AI agent: {agent.agent_id}")
            except Exception as e:
                print(f"❌ Failed to create agent {agent_data['agent_id']}: {e}")
    
    async def create_synthetic_human_workers(self):
        """Create synthetic human workers for testing"""
        
        synthetic_workers = [
            {
                "worker_id": "HW-2847",
                "certification_level": "expert",
                "timezone": "PST",
                "location": "San Francisco, CA",
                "primary_skills": [
                    {
                        "skill_id": "TXT-001-LEG",
                        "accuracy": 0.97,
                        "speed_items_per_hour": 45,
                        "confidence_calibration": 0.96
                    }
                ],
                "languages": ["en", "es"],
                "domain_expertise": ["legal", "compliance"],
                "average_accuracy": 0.965,
                "consistency_score": 0.94,
                "tasks_completed": 1247,
                "peak_performance_hours": [10, 11, 12, 13, 14],
                "available_hours_per_week": 40,
                "base_hourly_rate": 35.0,
                "preferred_task_types": ["complex_legal_annotation", "relationship_mapping"]
            },
            {
                "worker_id": "HW-1892",
                "certification_level": "advanced",
                "timezone": "EST",
                "location": "New York, NY",
                "primary_skills": [
                    {
                        "skill_id": "IMG-001-MED",
                        "accuracy": 0.94,
                        "speed_items_per_hour": 25,
                        "confidence_calibration": 0.93
                    }
                ],
                "languages": ["en"],
                "domain_expertise": ["medical", "radiology"],
                "average_accuracy": 0.94,
                "consistency_score": 0.92,
                "tasks_completed": 892,
                "peak_performance_hours": [9, 10, 11, 15, 16],
                "available_hours_per_week": 30,
                "base_hourly_rate": 42.0,
                "preferred_task_types": ["medical_image_annotation", "pathology_detection"]
            }
        ]
        
        for worker_data in synthetic_workers:
            try:
                worker = HumanWorkerContract(**worker_data)
                human_worker_repo.create(worker)
                print(f"✅ Created synthetic human worker: {worker.worker_id}")
            except Exception as e:
                print(f"❌ Failed to create worker {worker_data['worker_id']}: {e}")
    
    async def find_matching_resources(
        self, 
        request: SkillMatchingRequest
    ) -> SkillMatchingResponse:
        """Find AI agents and human workers matching skill requirements"""
        
        # Find matching AI agents
        matching_agents = await self.find_matching_ai_agents(request)
        
        # Find matching human workers
        matching_humans = await self.find_matching_human_workers(request)
        
        # Analyze skill coverage
        skill_coverage = await self.analyze_skill_coverage(
            request.required_skills, 
            matching_agents + matching_humans
        )
        
        # Generate recommendations
        recommendations = await self.generate_recommendations(
            request, matching_agents, matching_humans, skill_coverage
        )
        
        return SkillMatchingResponse(
            matching_agents=matching_agents,
            matching_humans=matching_humans,
            skill_coverage_analysis=skill_coverage,
            recommendations=recommendations
        )
    
    async def find_matching_ai_agents(
        self, 
        request: SkillMatchingRequest
    ) -> List[ResourceMatch]:
        """Find AI agents matching the skill requirements"""
        
        required_skill_ids = [req.skill_id for req in request.required_skills]
        
        # Get agents with relevant skills
        matching_agents_contracts = ai_agent_repo.find_by_skills(required_skill_ids)
        
        resource_matches = []
        
        for agent in matching_agents_contracts:
            # Calculate match score
            match_score = await self.calculate_agent_match_score(agent, request.required_skills)
            
            # Calculate skill coverage
            skill_coverage = await self.calculate_skill_coverage(agent.primary_skills, request.required_skills)
            
            # Estimate accuracy and cost
            estimated_accuracy = await self.estimate_agent_accuracy(agent, request)
            estimated_cost = await self.estimate_agent_cost(agent, request)
            estimated_time = await self.estimate_agent_time(agent, request)
            
            if match_score >= 0.7:  # Minimum match threshold
                resource_matches.append(ResourceMatch(
                    resource_id=agent.agent_id,
                    resource_type="ai_agent",
                    match_score=match_score,
                    skill_coverage=skill_coverage,
                    estimated_accuracy=estimated_accuracy,
                    estimated_cost=estimated_cost,
                    estimated_time_hours=estimated_time,
                    availability_confidence=agent.availability_sla
                ))
        
        # Sort by match score
        resource_matches.sort(key=lambda x: x.match_score, reverse=True)
        
        return resource_matches
    
    async def find_matching_human_workers(
        self, 
        request: SkillMatchingRequest
    ) -> List[ResourceMatch]:
        """Find human workers matching the skill requirements"""
        
        # Get all human workers (in production, would filter by skills)
        all_workers = human_worker_repo.get_all(limit=100)
        
        resource_matches = []
        
        for worker in all_workers:
            # Check if worker has relevant skills
            worker_skills = {skill.skill_id for skill in worker.primary_skills}
            required_skills = {req.skill_id for req in request.required_skills}
            
            if worker_skills.intersection(required_skills):
                # Calculate match score
                match_score = await self.calculate_worker_match_score(worker, request.required_skills)
                
                # Calculate other metrics
                skill_coverage = await self.calculate_skill_coverage(worker.primary_skills, request.required_skills)
                estimated_accuracy = worker.average_accuracy
                estimated_cost = await self.estimate_worker_cost(worker, request)
                estimated_time = await self.estimate_worker_time(worker, request)
                availability = await self.estimate_worker_availability(worker, request)
                
                if match_score >= 0.6:  # Lower threshold for humans
                    resource_matches.append(ResourceMatch(
                        resource_id=worker.worker_id,
                        resource_type="human_worker",
                        match_score=match_score,
                        skill_coverage=skill_coverage,
                        estimated_accuracy=estimated_accuracy,
                        estimated_cost=estimated_cost,
                        estimated_time_hours=estimated_time,
                        availability_confidence=availability
                    ))
        
        # Sort by match score
        resource_matches.sort(key=lambda x: x.match_score, reverse=True)
        
        return resource_matches
    
    async def calculate_agent_match_score(
        self, 
        agent: AIAgentContract, 
        required_skills: List[SkillRequirement]
    ) -> float:
        """Calculate how well an AI agent matches the required skills"""
        
        total_score = 0.0
        total_weight = 0.0
        
        for req_skill in required_skills:
            # Find matching skills in agent
            matching_skills = [
                skill for skill in agent.primary_skills 
                if skill.skill_id == req_skill.skill_id
            ]
            
            if matching_skills:
                agent_skill = matching_skills[0]
                
                # Accuracy match (higher is better)
                accuracy_score = min(agent_skill.accuracy / req_skill.minimum_accuracy, 1.0)
                
                # Speed consideration (reasonable speed gets full points)
                speed_score = min(agent_skill.speed_items_per_hour / 100, 1.0)
                
                # Confidence calibration
                confidence_score = agent_skill.confidence_calibration
                
                # Combined score
                skill_score = (accuracy_score * 0.6 + speed_score * 0.2 + confidence_score * 0.2)
                
                total_score += skill_score * req_skill.importance_weight
                total_weight += req_skill.importance_weight
            else:
                # Check for similar skills using embeddings
                similarity_score = await self.calculate_skill_similarity(
                    req_skill.skill_id, 
                    [skill.skill_id for skill in agent.primary_skills]
                )
                
                # Penalize for missing skills, but give some credit for similar skills
                total_score += similarity_score * 0.3 * req_skill.importance_weight
                total_weight += req_skill.importance_weight
        
        return total_score / total_weight if total_weight > 0 else 0.0
    
    async def calculate_worker_match_score(
        self, 
        worker: HumanWorkerContract, 
        required_skills: List[SkillRequirement]
    ) -> float:
        """Calculate how well a human worker matches the required skills"""
        
        total_score = 0.0
        total_weight = 0.0
        
        for req_skill in required_skills:
            # Find matching skills
            matching_skills = [
                skill for skill in worker.primary_skills 
                if skill.skill_id == req_skill.skill_id
            ]
            
            if matching_skills:
                worker_skill = matching_skills[0]
                
                # Accuracy match
                accuracy_score = min(worker_skill.accuracy / req_skill.minimum_accuracy, 1.0)
                
                # Experience bonus based on tasks completed
                experience_score = min(worker.tasks_completed / 1000, 1.0)
                
                # Consistency score
                consistency_score = worker.consistency_score
                
                # Combined score
                skill_score = (accuracy_score * 0.5 + experience_score * 0.2 + consistency_score * 0.3)
                
                total_score += skill_score * req_skill.importance_weight
                total_weight += req_skill.importance_weight
            else:
                # Partial credit for domain expertise
                if any(domain in worker.domain_expertise for domain in ["medical", "legal", "financial"]):
                    total_score += 0.2 * req_skill.importance_weight
                total_weight += req_skill.importance_weight
        
        return total_score / total_weight if total_weight > 0 else 0.0
    
    async def calculate_skill_similarity(
        self, 
        target_skill: str, 
        available_skills: List[str]
    ) -> float:
        """Calculate similarity between target skill and available skills using embeddings"""
        
        if target_skill not in self.skill_embeddings:
            return 0.0
        
        target_embedding = self.skill_embeddings[target_skill].reshape(1, -1)
        max_similarity = 0.0
        
        for skill in available_skills:
            if skill in self.skill_embeddings:
                skill_embedding = self.skill_embeddings[skill].reshape(1, -1)
                similarity = cosine_similarity(target_embedding, skill_embedding)[0][0]
                max_similarity = max(max_similarity, similarity)
        
        return max_similarity
    
    async def calculate_skill_coverage(
        self, 
        available_skills: List[Any], 
        required_skills: List[SkillRequirement]
    ) -> float:
        """Calculate what percentage of required skills are covered"""
        
        available_skill_ids = {skill.skill_id for skill in available_skills}
        required_skill_ids = {req.skill_id for req in required_skills}
        
        covered_skills = available_skill_ids.intersection(required_skill_ids)
        
        return len(covered_skills) / len(required_skill_ids) if required_skill_ids else 0.0
    
    async def estimate_agent_accuracy(self, agent: AIAgentContract, request: SkillMatchingRequest) -> float:
        """Estimate agent accuracy for this specific request"""
        # Base accuracy from performance guarantees
        base_accuracy = agent.performance_guarantees.get("f1_score", 0.85)
        
        # Adjust based on domain match
        if request.domain in agent.supported_domains:
            return min(base_accuracy * 1.05, 1.0)
        else:
            return base_accuracy * 0.95
    
    async def estimate_agent_cost(self, agent: AIAgentContract, request: SkillMatchingRequest) -> float:
        """Estimate cost for agent to complete the request"""
        base_cost = agent.price_per_1k_items * (request.sample_count / 1000)
        
        # Apply volume discounts if available
        if agent.volume_discounts and request.sample_count >= 10000:
            base_cost *= 0.85  # 15% discount for large volumes
        
        return base_cost
    
    async def estimate_agent_time(self, agent: AIAgentContract, request: SkillMatchingRequest) -> float:
        """Estimate time for agent to complete the request"""
        # Average processing speed from primary skills
        avg_speed = sum(skill.speed_items_per_hour for skill in agent.primary_skills) / len(agent.primary_skills)
        return request.sample_count / avg_speed
    
    async def estimate_worker_cost(self, worker: HumanWorkerContract, request: SkillMatchingRequest) -> float:
        """Estimate cost for human worker to complete the request"""
        estimated_hours = await self.estimate_worker_time(worker, request)
        
        hourly_rate = worker.base_hourly_rate
        
        # Apply multipliers if needed
        if request.deadline < datetime.now() + timedelta(hours=24):
            hourly_rate *= worker.rush_multiplier
        
        return estimated_hours * hourly_rate
    
    async def estimate_worker_time(self, worker: HumanWorkerContract, request: SkillMatchingRequest) -> float:
        """Estimate time for human worker to complete the request"""
        # Average processing speed from primary skills
        if worker.primary_skills:
            avg_speed = sum(skill.speed_items_per_hour for skill in worker.primary_skills) / len(worker.primary_skills)
            return request.sample_count / avg_speed
        else:
            return request.sample_count / 20  # Default 20 items per hour
    
    async def estimate_worker_availability(self, worker: HumanWorkerContract, request: SkillMatchingRequest) -> float:
        """Estimate worker availability confidence"""
        # Simple heuristic based on hours per week and current time
        current_hour = datetime.now().hour
        
        if current_hour in worker.peak_performance_hours:
            return 0.9
        elif 9 <= current_hour <= 17:  # Business hours
            return 0.7
        else:
            return 0.4
    
    async def analyze_skill_coverage(
        self, 
        required_skills: List[SkillRequirement], 
        all_matches: List[ResourceMatch]
    ) -> Dict[str, float]:
        """Analyze overall skill coverage across all matches"""
        
        coverage = {}
        
        for req_skill in required_skills:
            skill_id = req_skill.skill_id
            
            # Find best match for this skill
            best_match = 0.0
            for match in all_matches:
                # Would need to look up actual skills - simplified for now
                if match.match_score > 0.8:  # Assume good matches cover the skill
                    best_match = max(best_match, match.skill_coverage)
            
            coverage[skill_id] = best_match
        
        return coverage
    
    async def generate_recommendations(
        self, 
        request: SkillMatchingRequest,
        ai_matches: List[ResourceMatch],
        human_matches: List[ResourceMatch],
        skill_coverage: Dict[str, float]
    ) -> List[str]:
        """Generate recommendations based on matching results"""
        
        recommendations = []
        
        # Check if we have good coverage
        avg_coverage = sum(skill_coverage.values()) / len(skill_coverage) if skill_coverage else 0
        
        if avg_coverage < 0.7:
            recommendations.append("Consider relaxing skill requirements - limited matching resources found")
        
        # Cost optimization
        if ai_matches and human_matches:
            ai_cost = min(match.estimated_cost for match in ai_matches)
            human_cost = min(match.estimated_cost for match in human_matches)
            
            if ai_cost < human_cost * 0.5:
                recommendations.append("AI agents provide significant cost savings for this task")
            elif human_cost < ai_cost * 0.8:
                recommendations.append("Human workers may provide better value for complex tasks")
        
        # Quality recommendations
        best_accuracy = max(
            (max(match.estimated_accuracy for match in ai_matches) if ai_matches else 0),
            (max(match.estimated_accuracy for match in human_matches) if human_matches else 0)
        )
        
        if best_accuracy < request.quality_threshold:
            recommendations.append(f"Best available accuracy ({best_accuracy:.2%}) is below threshold ({request.quality_threshold:.2%})")
        
        # Deadline recommendations
        if ai_matches:
            fastest_time = min(match.estimated_time_hours for match in ai_matches)
            time_until_deadline = (request.deadline - datetime.now()).total_seconds() / 3600
            
            if fastest_time > time_until_deadline:
                recommendations.append("Deadline may be challenging to meet with current resources")
        
        return recommendations

# Service instance
skill_service = SkillRegistryService()

# Health check endpoint
@app.get("/health", response_model=ServiceHealth)
async def health_check():
    db_health = db_manager.health_check()
    
    return ServiceHealth(
        service_id="skill-registry",
        status="healthy" if db_health["status"] == "healthy" else "degraded",
        version="1.0.0",
        uptime_seconds=int((datetime.now() - datetime.now()).total_seconds()),
        last_check=datetime.now()
    )

# Main endpoint for skill matching
@app.post("/skills/match", response_model=SkillMatchingResponse)
async def match_skills(request: SkillMatchingRequest):
    """Find resources matching the required skills"""
    try:
        result = await skill_service.find_matching_resources(request)
        
        # Track performance
        performance_repo.store_metric(
            metric_name="skill_matching_request",
            metric_value=len(result.matching_agents + result.matching_humans),
            dimensions={
                "domain": request.domain,
                "skill_count": str(len(request.required_skills))
            },
            service_id="skill-registry"
        )
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Skill matching failed: {str(e)}")

# Resource management endpoints
@app.post("/agents", response_model=APIResponse)
async def register_ai_agent(agent: AIAgentContract):
    """Register a new AI agent"""
    try:
        ai_agent_repo.create(agent)
        return APIResponse(success=True, data={"agent_id": agent.agent_id})
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/workers", response_model=APIResponse)
async def register_human_worker(worker: HumanWorkerContract):
    """Register a new human worker"""
    try:
        human_worker_repo.create(worker)
        return APIResponse(success=True, data={"worker_id": worker.worker_id})
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/agents/{agent_id}", response_model=AIAgentContract)
async def get_agent(agent_id: str):
    """Get AI agent by ID"""
    agent = ai_agent_repo.get_by_agent_id(agent_id)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    return agent

@app.get("/workers/{worker_id}", response_model=HumanWorkerContract)
async def get_worker(worker_id: str):
    """Get human worker by ID"""
    with db_manager.get_session() as session:
        worker_db = session.query(database.HumanWorkerContractDB).filter(
            database.HumanWorkerContractDB.worker_id == worker_id,
            database.HumanWorkerContractDB.is_active == True
        ).first()
        
        if not worker_db:
            raise HTTPException(status_code=404, detail="Worker not found")
        
        return HumanWorkerContract(**worker_db.contract_json)

# Analytics endpoints
@app.get("/analytics/skill-coverage")
async def get_skill_coverage_analytics(domain: Optional[str] = None):
    """Get analytics on skill coverage"""
    # Implementation would analyze available skills vs common requirements
    return {
        "total_skills_available": len(skill_service.skill_embeddings),
        "agents_count": len(ai_agent_repo.get_all()),
        "workers_count": len(human_worker_repo.get_all()),
        "domain_filter": domain
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8001,
        reload=True,
        log_level="info"
    )