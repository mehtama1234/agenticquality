"""
Router MoE Service
Core intelligence for routing tasks to optimal expert combinations
"""

from fastapi import FastAPI, HTTPException, Depends, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Optional, Any, Tuple
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
import asyncio
import httpx
import uvicorn
import os
from datetime import datetime, timedelta
import json
import pickle

# Import shared contracts
import sys
sys.path.append('../shared')
from contracts import (
    TaskRequirements, RoutingDecision, ResourceMatch, SkillMatchingRequest,
    ServiceHealth, APIResponse, PerformanceMetric
)
from database import db_manager, routing_pattern_repo, performance_repo

app = FastAPI(
    title="Router MoE Service", 
    description="Intelligent routing for multi-expert annotation workflows",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SkillRegistryClient:
    """Client for communicating with Skill Registry service"""
    
    def __init__(self, base_url: str = "http://skill-registry:8001"):
        self.base_url = base_url
    
    async def find_matching_resources(self, request: SkillMatchingRequest) -> Dict[str, Any]:
        """Query skill registry for matching resources"""
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/skills/match",
                json=request.dict(),
                timeout=10.0
            )
            response.raise_for_status()
            return response.json()

class RouterMoEService:
    def __init__(self):
        self.skill_registry = SkillRegistryClient()
        self.performance_model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.cost_model = RandomForestRegressor(n_estimators=50, random_state=42)
        self.scaler = StandardScaler()
        self.models_trained = False
        
        # Initialize with training data
        asyncio.create_task(self.initialize_models())
    
    async def initialize_models(self):
        """Initialize ML models with historical data"""
        print("🚀 Initializing Router MoE Service...")
        
        # Create database tables
        db_manager.create_tables()
        
        # Load historical routing patterns
        historical_patterns = routing_pattern_repo.get_patterns("general")
        
        if len(historical_patterns) < 10:
            # Generate synthetic training data
            await self.generate_synthetic_training_data()
            historical_patterns = routing_pattern_repo.get_patterns("general")
        
        # Train models
        await self.train_models(historical_patterns)
        
        print("✅ Router MoE Service initialized successfully!")
    
    async def generate_synthetic_training_data(self):
        """Generate synthetic routing patterns for initial model training"""
        
        synthetic_patterns = []
        domains = ["medical", "legal", "financial", "general"]
        task_types = ["entity_annotation", "image_annotation", "quality_review", "relationship_mapping"]
        
        for i in range(100):
            domain = np.random.choice(domains)
            task_type = np.random.choice(task_types)
            
            # Generate realistic feature combinations
            sample_count = np.random.randint(100, 10000)
            complexity = np.random.choice(["basic", "intermediate", "advanced", "expert"])
            quality_threshold = 0.8 + np.random.random() * 0.19  # 0.8 to 0.99
            
            # Generate routing decision based on realistic patterns
            if domain == "medical":
                # Medical tasks typically need higher accuracy, prefer specialists
                selected_resources = [
                    {
                        "resource_id": "AG-002-IMG" if "image" in task_type else "AG-001-NER",
                        "resource_type": "ai_agent",
                        "match_score": 0.85 + np.random.random() * 0.14,
                        "estimated_accuracy": 0.92 + np.random.random() * 0.07
                    }
                ]
                if quality_threshold > 0.95:
                    # Add human expert for high-quality requirements
                    selected_resources.append({
                        "resource_id": "HW-1892",
                        "resource_type": "human_worker", 
                        "match_score": 0.90 + np.random.random() * 0.09,
                        "estimated_accuracy": 0.94 + np.random.random() * 0.05
                    })
            else:
                # Other domains can use more general approaches
                selected_resources = [
                    {
                        "resource_id": f"AG-00{np.random.randint(1,4)}-{np.random.choice(['NER', 'IMG', 'QA'])}",
                        "resource_type": "ai_agent",
                        "match_score": 0.75 + np.random.random() * 0.24,
                        "estimated_accuracy": 0.85 + np.random.random() * 0.14
                    }
                ]
            
            # Calculate performance metrics
            actual_accuracy = np.mean([r["estimated_accuracy"] for r in selected_resources])
            actual_cost = sample_count * (0.01 + np.random.random() * 0.02)  # $0.01-$0.03 per item
            success_rate = 0.7 + (actual_accuracy - 0.8) * 1.5  # Higher accuracy = higher success
            
            routing_decision = {
                "selected_resources": selected_resources,
                "routing_strategy": "ml_optimized",
                "features": {
                    "domain": domain,
                    "task_type": task_type,
                    "sample_count": sample_count,
                    "complexity": complexity,
                    "quality_threshold": quality_threshold
                },
                "performance": {
                    "actual_accuracy": actual_accuracy,
                    "actual_cost": actual_cost,
                    "completion_time_hours": sample_count / 500  # Assume 500 items/hour avg
                }
            }
            
            pattern_key = f"synthetic_{domain}_{task_type}_{i}"
            
            routing_pattern_repo.store_pattern(
                pattern_key=pattern_key,
                routing_decision=routing_decision,
                domain=domain,
                task_type=task_type
            )
            
            # Update with performance metrics
            with db_manager.get_session() as session:
                pattern = session.query(database.RoutingPattern).filter(
                    database.RoutingPattern.pattern_key == pattern_key
                ).first()
                
                if pattern:
                    pattern.success_rate = success_rate
                    pattern.average_accuracy = actual_accuracy
                    pattern.average_cost = actual_cost
        
        print(f"✅ Generated 100 synthetic training patterns")
    
    async def train_models(self, historical_patterns: List[Dict[str, Any]]):
        """Train ML models on historical routing patterns"""
        
        if len(historical_patterns) < 5:
            print("⚠️ Insufficient training data, using default models")
            return
        
        # Prepare training data
        features = []
        accuracy_targets = []
        cost_targets = []
        
        for pattern in historical_patterns:
            routing_decision = pattern["routing_decision"]
            if "features" in routing_decision and "performance" in routing_decision:
                # Extract features
                feature_vector = self.extract_features(routing_decision["features"])
                features.append(feature_vector)
                
                # Extract targets
                perf = routing_decision["performance"]
                accuracy_targets.append(perf.get("actual_accuracy", 0.85))
                cost_targets.append(perf.get("actual_cost", 100.0))
        
        if len(features) < 5:
            print("⚠️ Insufficient feature data for training")
            return
        
        # Convert to numpy arrays
        X = np.array(features)
        y_accuracy = np.array(accuracy_targets)
        y_cost = np.array(cost_targets)
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Train performance model
        self.performance_model.fit(X_scaled, y_accuracy)
        
        # Train cost model
        self.cost_model.fit(X_scaled, y_cost)
        
        self.models_trained = True
        
        # Calculate training scores
        accuracy_score = self.performance_model.score(X_scaled, y_accuracy)
        cost_score = self.cost_model.score(X_scaled, y_cost)
        
        print(f"✅ Models trained - Accuracy R²: {accuracy_score:.3f}, Cost R²: {cost_score:.3f}")
    
    def extract_features(self, task_features: Dict[str, Any]) -> List[float]:
        """Extract numerical features for ML models"""
        
        features = []
        
        # Domain encoding (one-hot)
        domains = ["medical", "legal", "financial", "general"]
        domain = task_features.get("domain", "general")
        for d in domains:
            features.append(1.0 if domain == d else 0.0)
        
        # Task type encoding
        task_types = ["entity_annotation", "image_annotation", "quality_review", "relationship_mapping"]
        task_type = task_features.get("task_type", "general")
        for t in task_types:
            features.append(1.0 if task_type == t else 0.0)
        
        # Numerical features
        features.append(np.log1p(task_features.get("sample_count", 1000)))  # Log scale for sample count
        features.append(task_features.get("quality_threshold", 0.9))
        
        # Complexity encoding
        complexity_map = {"basic": 0.25, "intermediate": 0.5, "advanced": 0.75, "expert": 1.0}
        features.append(complexity_map.get(task_features.get("complexity", "intermediate"), 0.5))
        
        return features
    
    async def route_task(self, task_requirements: TaskRequirements) -> RoutingDecision:
        """Main routing logic - find optimal expert combination"""
        
        # Step 1: Query skill registry for matching resources
        skill_request = SkillMatchingRequest(
            required_skills=task_requirements.required_skills,
            quality_threshold=task_requirements.quality_threshold,
            domain=task_requirements.domain,
            deadline=task_requirements.deadline
        )
        
        try:
            skill_response = await self.skill_registry.find_matching_resources(skill_request)
            available_agents = skill_response["matching_agents"]
            available_humans = skill_response["matching_humans"]
        except Exception as e:
            print(f"⚠️ Skill registry unavailable, using fallback: {e}")
            available_agents, available_humans = await self.get_fallback_resources()
        
        # Step 2: Apply routing strategy
        routing_strategy = await self.determine_routing_strategy(
            task_requirements, available_agents, available_humans
        )
        
        # Step 3: Select optimal resource combination
        selected_resources = await self.select_optimal_combination(
            task_requirements, available_agents, available_humans, routing_strategy
        )
        
        # Step 4: Calculate overall metrics
        overall_confidence = await self.calculate_overall_confidence(selected_resources)
        estimated_accuracy = await self.estimate_overall_accuracy(
            task_requirements, selected_resources
        )
        estimated_cost = sum(resource.estimated_cost for resource in selected_resources)
        estimated_completion = await self.estimate_completion_time(
            task_requirements, selected_resources
        )
        
        # Step 5: Generate decision rationale
        rationale = await self.generate_rationale(
            task_requirements, selected_resources, routing_strategy
        )
        
        # Step 6: Store routing pattern for learning
        await self.store_routing_pattern(task_requirements, selected_resources)
        
        return RoutingDecision(
            task_id=task_requirements.task_id,
            selected_resources=selected_resources,
            routing_strategy=routing_strategy,
            overall_confidence=overall_confidence,
            estimated_accuracy=estimated_accuracy,
            estimated_cost=estimated_cost,
            estimated_completion_time=estimated_completion,
            decision_rationale=rationale,
            alternative_options=available_agents + available_humans,
            risk_factors=await self.identify_risk_factors(task_requirements, selected_resources)
        )
    
    async def determine_routing_strategy(
        self, 
        task_requirements: TaskRequirements,
        available_agents: List[Dict[str, Any]],
        available_humans: List[Dict[str, Any]]
    ) -> str:
        """Determine the best routing strategy for this task"""
        
        # Strategy 1: High accuracy required -> AI + Human validation
        if task_requirements.quality_threshold >= 0.95:
            if available_agents and available_humans:
                return "ai_with_human_validation"
            elif available_humans:
                return "human_only_high_quality"
            else:
                return "ai_only_best_effort"
        
        # Strategy 2: Large volume -> AI primary with human oversight
        elif task_requirements.sample_count > 5000:
            if available_agents:
                return "ai_primary_with_oversight"
            else:
                return "human_distributed"
        
        # Strategy 3: Complex domain -> Hybrid approach
        elif task_requirements.domain in ["medical", "legal"]:
            if available_agents and available_humans:
                return "hybrid_domain_expert"
            elif available_humans:
                return "human_domain_specialist"
            else:
                return "ai_domain_adapted"
        
        # Strategy 4: Standard workflow -> Cost optimized
        else:
            agent_cost = min([a["estimated_cost"] for a in available_agents]) if available_agents else float('inf')
            human_cost = min([h["estimated_cost"] for h in available_humans]) if available_humans else float('inf')
            
            if agent_cost < human_cost * 0.7:
                return "ai_cost_optimized"
            else:
                return "human_quality_optimized"
    
    async def select_optimal_combination(
        self,
        task_requirements: TaskRequirements,
        available_agents: List[Dict[str, Any]],
        available_humans: List[Dict[str, Any]],
        routing_strategy: str
    ) -> List[ResourceMatch]:
        """Select optimal combination of resources based on strategy"""
        
        selected_resources = []
        
        if routing_strategy == "ai_with_human_validation":
            # Best AI agent + best human for validation
            if available_agents:
                best_agent = max(available_agents, key=lambda x: x["match_score"])
                selected_resources.append(ResourceMatch(**best_agent))
            
            if available_humans:
                best_human = max(available_humans, key=lambda x: x["estimated_accuracy"])
                selected_resources.append(ResourceMatch(**best_human))
        
        elif routing_strategy == "ai_primary_with_oversight":
            # Primary AI + lightweight human oversight
            if available_agents:
                # Select top 2 AI agents for redundancy
                top_agents = sorted(available_agents, key=lambda x: x["match_score"], reverse=True)[:2]
                for agent in top_agents:
                    selected_resources.append(ResourceMatch(**agent))
            
            # Add one human for oversight
            if available_humans:
                oversight_human = max(available_humans, key=lambda x: x["estimated_accuracy"])
                selected_resources.append(ResourceMatch(**oversight_human))
        
        elif routing_strategy == "hybrid_domain_expert":
            # Balanced AI + Human approach
            if available_agents:
                domain_agent = self.find_domain_specialist(available_agents, task_requirements.domain)
                if domain_agent:
                    selected_resources.append(ResourceMatch(**domain_agent))
            
            if available_humans:
                domain_human = self.find_domain_specialist(available_humans, task_requirements.domain)
                if domain_human:
                    selected_resources.append(ResourceMatch(**domain_human))
        
        elif routing_strategy == "ai_cost_optimized":
            # Single best value AI agent
            if available_agents:
                best_value = min(available_agents, key=lambda x: x["estimated_cost"] / x["estimated_accuracy"])
                selected_resources.append(ResourceMatch(**best_value))
        
        elif routing_strategy == "human_quality_optimized":
            # Best human worker
            if available_humans:
                best_human = max(available_humans, key=lambda x: x["estimated_accuracy"])
                selected_resources.append(ResourceMatch(**best_human))
        
        else:
            # Fallback: best available resource
            all_resources = available_agents + available_humans
            if all_resources:
                best_resource = max(all_resources, key=lambda x: x["match_score"])
                selected_resources.append(ResourceMatch(**best_resource))
        
        return selected_resources
    
    def find_domain_specialist(self, resources: List[Dict[str, Any]], domain: str) -> Optional[Dict[str, Any]]:
        """Find resource with domain specialization"""
        # Simplified - would check actual domain expertise in resource details
        for resource in resources:
            if resource["match_score"] > 0.8:  # Assume high match score indicates domain expertise
                return resource
        return resources[0] if resources else None
    
    async def calculate_overall_confidence(self, selected_resources: List[ResourceMatch]) -> float:
        """Calculate confidence in the routing decision"""
        if not selected_resources:
            return 0.0
        
        # Combine individual match scores with diminishing returns
        match_scores = [resource.match_score for resource in selected_resources]
        
        # Weighted average with redundancy bonus
        base_confidence = np.mean(match_scores)
        redundancy_bonus = min(0.1, (len(selected_resources) - 1) * 0.05)  # Bonus for multiple resources
        
        return min(1.0, base_confidence + redundancy_bonus)
    
    async def estimate_overall_accuracy(
        self, 
        task_requirements: TaskRequirements,
        selected_resources: List[ResourceMatch]
    ) -> float:
        """Estimate overall accuracy of the resource combination"""
        
        if not selected_resources:
            return 0.0
        
        # If we have trained models, use them
        if self.models_trained:
            features = self.extract_features({
                "domain": task_requirements.domain,
                "task_type": task_requirements.workflow_step,
                "sample_count": task_requirements.sample_count,
                "complexity": task_requirements.estimated_complexity,
                "quality_threshold": task_requirements.quality_threshold
            })
            
            features_scaled = self.scaler.transform([features])
            predicted_accuracy = self.performance_model.predict(features_scaled)[0]
            
            # Adjust based on selected resources
            resource_adjustment = np.mean([r.estimated_accuracy for r in selected_resources]) - 0.85
            
            return min(1.0, max(0.0, predicted_accuracy + resource_adjustment))
        
        # Fallback calculation
        individual_accuracies = [resource.estimated_accuracy for resource in selected_resources]
        
        if len(selected_resources) == 1:
            return individual_accuracies[0]
        elif len(selected_resources) == 2:
            # Assume second resource validates first
            primary = individual_accuracies[0]
            validator = individual_accuracies[1]
            return primary + (1 - primary) * validator * 0.5  # Partial improvement from validation
        else:
            # Multiple resources - ensemble effect
            return min(1.0, np.mean(individual_accuracies) * 1.1)  # 10% ensemble bonus
    
    async def estimate_completion_time(
        self,
        task_requirements: TaskRequirements,
        selected_resources: List[ResourceMatch]
    ) -> datetime:
        """Estimate when the task will be completed"""
        
        if not selected_resources:
            return task_requirements.deadline
        
        # Find the bottleneck (slowest resource)
        max_time = max(resource.estimated_time_hours for resource in selected_resources)
        
        return datetime.now() + timedelta(hours=max_time)
    
    async def generate_rationale(
        self,
        task_requirements: TaskRequirements,
        selected_resources: List[ResourceMatch],
        routing_strategy: str
    ) -> str:
        """Generate human-readable rationale for the routing decision"""
        
        rationale_parts = []
        
        # Strategy explanation
        strategy_explanations = {
            "ai_with_human_validation": "High accuracy required - using AI for efficiency with human validation",
            "ai_primary_with_oversight": "Large volume task - AI primary processing with human oversight",
            "hybrid_domain_expert": "Complex domain - balanced AI and human expertise",
            "ai_cost_optimized": "Cost-efficient solution using best-value AI agent",
            "human_quality_optimized": "Quality-focused approach using expert human annotator"
        }
        
        rationale_parts.append(strategy_explanations.get(routing_strategy, f"Strategy: {routing_strategy}"))
        
        # Resource breakdown
        ai_resources = [r for r in selected_resources if r.resource_type == "ai_agent"]
        human_resources = [r for r in selected_resources if r.resource_type == "human_worker"]
        
        if ai_resources:
            rationale_parts.append(f"AI agents: {len(ai_resources)} selected with avg accuracy {np.mean([r.estimated_accuracy for r in ai_resources]):.1%}")
        
        if human_resources:
            rationale_parts.append(f"Human workers: {len(human_resources)} selected with avg accuracy {np.mean([r.estimated_accuracy for r in human_resources]):.1%}")
        
        # Performance prediction
        total_cost = sum(r.estimated_cost for r in selected_resources)
        max_time = max(r.estimated_time_hours for r in selected_resources) if selected_resources else 0
        
        rationale_parts.append(f"Estimated cost: ${total_cost:.2f}, completion: {max_time:.1f} hours")
        
        return ". ".join(rationale_parts)
    
    async def identify_risk_factors(
        self,
        task_requirements: TaskRequirements,
        selected_resources: List[ResourceMatch]
    ) -> List[str]:
        """Identify potential risk factors"""
        
        risks = []
        
        # Timeline risks
        max_time = max(r.estimated_time_hours for r in selected_resources) if selected_resources else 0
        time_until_deadline = (task_requirements.deadline - datetime.now()).total_seconds() / 3600
        
        if max_time > time_until_deadline * 0.9:
            risks.append("Tight deadline - completion time close to deadline")
        
        # Quality risks
        estimated_accuracy = await self.estimate_overall_accuracy(task_requirements, selected_resources)
        if estimated_accuracy < task_requirements.quality_threshold:
            risks.append(f"Quality risk - estimated accuracy {estimated_accuracy:.1%} below threshold {task_requirements.quality_threshold:.1%}")
        
        # Resource risks
        if len(selected_resources) == 1:
            risks.append("Single point of failure - no backup resources")
        
        # Budget risks
        if task_requirements.budget_limit:
            total_cost = sum(r.estimated_cost for r in selected_resources)
            if total_cost > task_requirements.budget_limit:
                risks.append(f"Budget exceeded - estimated ${total_cost:.2f} vs limit ${task_requirements.budget_limit:.2f}")
        
        # Domain complexity risks
        if task_requirements.domain in ["medical", "legal"] and not any(r.match_score > 0.9 for r in selected_resources):
            risks.append("Complex domain with no high-confidence domain experts")
        
        return risks
    
    async def store_routing_pattern(
        self,
        task_requirements: TaskRequirements,
        selected_resources: List[ResourceMatch]
    ):
        """Store routing pattern for future learning"""
        
        pattern_key = f"routing_{task_requirements.domain}_{task_requirements.workflow_step}_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        
        routing_decision = {
            "selected_resources": [resource.dict() for resource in selected_resources],
            "task_requirements": task_requirements.dict(),
            "timestamp": datetime.now().isoformat()
        }
        
        routing_pattern_repo.store_pattern(
            pattern_key=pattern_key,
            routing_decision=routing_decision,
            domain=task_requirements.domain,
            task_type=task_requirements.workflow_step
        )
    
    async def get_fallback_resources(self) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
        """Fallback resources when skill registry is unavailable"""
        
        fallback_agents = [
            {
                "resource_id": "AG-001-NER",
                "resource_type": "ai_agent",
                "match_score": 0.8,
                "skill_coverage": 0.7,
                "estimated_accuracy": 0.88,
                "estimated_cost": 50.0,
                "estimated_time_hours": 2.0,
                "availability_confidence": 0.95
            }
        ]
        
        fallback_humans = [
            {
                "resource_id": "HW-2847",
                "resource_type": "human_worker",
                "match_score": 0.85,
                "skill_coverage": 0.8,
                "estimated_accuracy": 0.92,
                "estimated_cost": 120.0,
                "estimated_time_hours": 4.0,
                "availability_confidence": 0.7
            }
        ]
        
        return fallback_agents, fallback_humans

# Service instance
router_service = RouterMoEService()

# Health check
@app.get("/health", response_model=ServiceHealth)
async def health_check():
    return ServiceHealth(
        service_id="router-moe",
        status="healthy",
        version="1.0.0",
        uptime_seconds=0,
        last_check=datetime.now()
    )

# Main routing endpoint
@app.post("/route", response_model=RoutingDecision)
async def route_task(task_requirements: TaskRequirements):
    """Route task to optimal expert combination"""
    try:
        decision = await router_service.route_task(task_requirements)
        
        # Track performance
        performance_repo.store_metric(
            metric_name="routing_decision",
            metric_value=decision.overall_confidence,
            dimensions={
                "domain": task_requirements.domain,
                "strategy": decision.routing_strategy,
                "resource_count": str(len(decision.selected_resources))
            },
            service_id="router-moe"
        )
        
        return decision
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Routing failed: {str(e)}")

# Analytics endpoints
@app.get("/analytics/routing-patterns")
async def get_routing_patterns(domain: Optional[str] = None, limit: int = 50):
    """Get routing pattern analytics"""
    patterns = routing_pattern_repo.get_patterns(domain or "general")
    return {
        "total_patterns": len(patterns),
        "patterns": patterns[:limit],
        "domain_filter": domain
    }

@app.get("/analytics/performance")
async def get_performance_analytics():
    """Get routing performance analytics"""
    metrics = performance_repo.get_metrics("routing_decision", limit=100)
    
    if metrics:
        avg_confidence = np.mean([m["metric_value"] for m in metrics])
        return {
            "average_confidence": avg_confidence,
            "total_routings": len(metrics),
            "recent_metrics": metrics[:10]
        }
    else:
        return {"message": "No performance data available"}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0", 
        port=8002,
        reload=True,
        log_level="info"
    )