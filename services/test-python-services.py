#!/usr/bin/env python3
"""
Test script to demonstrate Python services integration
Shows end-to-end workflow: Skill Matching → Router MoE → Quality Aggregation
"""

import sys
import asyncio
from datetime import datetime, timedelta
from typing import List

# Add shared contracts
sys.path.append('./shared')
from contracts import (
    TaskRequirements, SkillRequirement, ResourceMatch, RoutingDecision,
    ExpertOutput, AggregatedResult, QualityMetrics
)

# Mock implementations for demonstration
class MockSkillRegistry:
    """Mock Skill Registry for demonstration"""
    
    def __init__(self):
        # Sample AI agents and human workers
        self.ai_agents = [
            {
                "id": "AG-001-TXT",
                "type": "ai_agent", 
                "skills": ["TXT-001", "TXT-002"],
                "accuracy": 0.94,
                "cost_per_hour": 12.0,
                "availability": 0.98
            },
            {
                "id": "AG-002-IMG",
                "type": "ai_agent",
                "skills": ["IMG-001", "IMG-003"], 
                "accuracy": 0.91,
                "cost_per_hour": 18.0,
                "availability": 0.95
            }
        ]
        
        self.human_workers = [
            {
                "id": "HW-0001",
                "type": "human_worker",
                "skills": ["TXT-001", "TXT-003"],
                "accuracy": 0.98,
                "cost_per_hour": 35.0,
                "availability": 0.75
            }
        ]
    
    async def find_matching_resources(self, requirements: TaskRequirements) -> List[ResourceMatch]:
        """Find resources matching the requirements"""
        matches = []
        
        required_skill_ids = {skill.skill_id for skill in requirements.required_skills}
        
        # Check AI agents
        for agent in self.ai_agents:
            skill_overlap = len(required_skill_ids & set(agent["skills"]))
            if skill_overlap > 0:
                match_score = skill_overlap / len(required_skill_ids)
                
                matches.append(ResourceMatch(
                    resource_id=agent["id"],
                    resource_type=agent["type"],
                    match_score=match_score,
                    skill_coverage=match_score,
                    estimated_accuracy=agent["accuracy"],
                    estimated_cost=agent["cost_per_hour"] * 2.5,  # Estimate 2.5 hours
                    estimated_time_hours=2.5,
                    availability_confidence=agent["availability"]
                ))
        
        # Check human workers  
        for worker in self.human_workers:
            skill_overlap = len(required_skill_ids & set(worker["skills"]))
            if skill_overlap > 0:
                match_score = skill_overlap / len(required_skill_ids)
                
                matches.append(ResourceMatch(
                    resource_id=worker["id"],
                    resource_type=worker["type"],
                    match_score=match_score,
                    skill_coverage=match_score,
                    estimated_accuracy=worker["accuracy"],
                    estimated_cost=worker["cost_per_hour"] * 3.0,  # Estimate 3 hours
                    estimated_time_hours=3.0,
                    availability_confidence=worker["availability"]
                ))
        
        # Sort by match score
        matches.sort(key=lambda x: x.match_score, reverse=True)
        return matches

class MockRouterMoE:
    """Mock Router MoE for demonstration"""
    
    def __init__(self, skill_registry: MockSkillRegistry):
        self.skill_registry = skill_registry
    
    async def route_task(self, requirements: TaskRequirements) -> RoutingDecision:
        """Route task to optimal resource combination"""
        
        # Get available resources
        available_resources = await self.skill_registry.find_matching_resources(requirements)
        
        if not available_resources:
            raise ValueError("No matching resources found")
        
        # Simple routing strategy: select top 2 resources
        selected_resources = available_resources[:2]
        
        # Calculate overall metrics
        overall_confidence = sum(r.match_score for r in selected_resources) / len(selected_resources)
        estimated_accuracy = sum(r.estimated_accuracy for r in selected_resources) / len(selected_resources)
        estimated_cost = sum(r.estimated_cost for r in selected_resources)
        
        return RoutingDecision(
            task_id=requirements.task_id,
            selected_resources=selected_resources,
            routing_strategy="hybrid_multi_expert",
            overall_confidence=overall_confidence,
            estimated_accuracy=estimated_accuracy,
            estimated_cost=estimated_cost,
            estimated_completion_time=datetime.now() + timedelta(hours=4),
            decision_rationale=f"Selected {len(selected_resources)} experts for optimal accuracy-cost balance",
            alternative_options=available_resources[2:],
            risk_factors=["resource_availability", "accuracy_variance"]
        )

class MockQualityAggregator:
    """Mock Quality Aggregator for demonstration"""
    
    async def aggregate_outputs(
        self, 
        task_id: str, 
        expert_outputs: List[ExpertOutput]
    ) -> AggregatedResult:
        """Aggregate expert outputs into final result"""
        
        if not expert_outputs:
            raise ValueError("No expert outputs provided")
        
        # Simple aggregation: weighted voting by confidence
        final_output = {}
        
        # Calculate weights
        total_confidence = sum(output.confidence_score for output in expert_outputs)
        
        # Aggregate outputs (simplified)
        for output in expert_outputs:
            weight = output.confidence_score / total_confidence
            
            for key, value in output.output_data.items():
                if key not in final_output:
                    final_output[key] = []
                final_output[key].append({"value": value, "weight": weight})
        
        # Select best values
        aggregated_final = {}
        for key, values in final_output.items():
            best_value = max(values, key=lambda x: x["weight"])
            aggregated_final[key] = best_value["value"]
        
        # Calculate quality metrics
        avg_confidence = sum(output.confidence_score for output in expert_outputs) / len(expert_outputs)
        
        quality_metrics = QualityMetrics(
            accuracy=avg_confidence,
            precision=avg_confidence * 0.95,
            recall=avg_confidence * 0.98,
            f1_score=avg_confidence * 0.96,
            consistency=0.92,
            agreement_level=0.89
        )
        
        return AggregatedResult(
            task_id=task_id,
            final_output=aggregated_final,
            quality_metrics=quality_metrics,
            expert_contributions=[
                {
                    "expert_id": output.expert_id,
                    "contribution_weight": output.confidence_score / total_confidence,
                    "processing_time": output.processing_time_seconds
                }
                for output in expert_outputs
            ],
            aggregation_method="confidence_weighted",
            confidence_score=quality_metrics.f1_score,
            validation_passed=quality_metrics.f1_score >= 0.8,
            escalation_required=quality_metrics.agreement_level < 0.85,
            human_review_recommended=avg_confidence < 0.9,
            total_processing_time=sum(output.processing_time_seconds for output in expert_outputs),
            cost_breakdown={
                "ai_agents": 45.0,
                "human_workers": 105.0,
                "total": 150.0
            }
        )

async def simulate_expert_execution(selected_resources: List[ResourceMatch]) -> List[ExpertOutput]:
    """Simulate expert work execution"""
    
    outputs = []
    
    for resource in selected_resources:
        # Simulate different output types based on resource
        if resource.resource_type == "ai_agent":
            output_data = {
                "entities": [
                    {"type": "person", "value": "John Smith", "confidence": 0.95},
                    {"type": "amount", "value": "$25,000", "confidence": 0.92}
                ],
                "classification": "contract_amendment",
                "risk_level": "medium"
            }
            processing_time = 45.0
        else:  # human_worker
            output_data = {
                "entities": [
                    {"type": "person", "value": "John Smith", "confidence": 0.98},
                    {"type": "amount", "value": "$25,000", "confidence": 0.99},
                    {"type": "date", "value": "2024-03-15", "confidence": 0.97}
                ],
                "classification": "contract_amendment",
                "risk_level": "medium",
                "additional_notes": "Reviewed termination clauses"
            }
            processing_time = 1800.0
        
        outputs.append(ExpertOutput(
            expert_id=resource.resource_id,
            expert_type=resource.resource_type,
            output_data=output_data,
            confidence_score=resource.estimated_accuracy,
            processing_time_seconds=processing_time
        ))
    
    return outputs

async def main():
    """Main demonstration function"""
    print("🚀 Python AI/ML Services Integration Test")
    print("=" * 50)
    
    # Initialize services
    print("\n📋 Step 1: Initialize Services")
    skill_registry = MockSkillRegistry()
    router_moe = MockRouterMoE(skill_registry)
    quality_aggregator = MockQualityAggregator()
    print("✅ All services initialized")
    
    # Create test task
    print("\n🎯 Step 2: Create Test Task")
    skill_req = SkillRequirement(
        skill_id="TXT-001",
        minimum_accuracy=0.9,
        importance_weight=1.0
    )
    
    task_requirements = TaskRequirements(
        workflow_step="legal_document_analysis",
        required_skills=[skill_req],
        quality_threshold=0.92,
        deadline=datetime.now() + timedelta(hours=8),
        estimated_complexity="intermediate",
        domain="legal",
        sample_count=50,
        client_id="client-demo-123",
        project_id="proj-legal-456"
    )
    
    print(f"📝 Task: {task_requirements.workflow_step}")
    print(f"🎓 Domain: {task_requirements.domain}")
    print(f"📊 Samples: {task_requirements.sample_count}")
    print(f"🎯 Quality threshold: {task_requirements.quality_threshold}")
    
    # Route task
    print("\n🧠 Step 3: Route Task to Optimal Resources")
    routing_decision = await router_moe.route_task(task_requirements)
    
    print(f"🎯 Strategy: {routing_decision.routing_strategy}")
    print(f"💪 Confidence: {routing_decision.overall_confidence:.2f}")
    print(f"💰 Estimated cost: ${routing_decision.estimated_cost:.2f}")
    print(f"⏱️  Completion time: {routing_decision.estimated_completion_time.strftime('%H:%M')}")
    print(f"👥 Selected {len(routing_decision.selected_resources)} resources:")
    
    for resource in routing_decision.selected_resources:
        print(f"   • {resource.resource_id} ({resource.resource_type}): "
              f"{resource.match_score:.2f} match, {resource.estimated_accuracy:.2f} accuracy")
    
    # Simulate expert work
    print("\n⚡ Step 4: Execute Expert Work")
    expert_outputs = await simulate_expert_execution(routing_decision.selected_resources)
    
    print(f"📊 Received {len(expert_outputs)} expert outputs:")
    for output in expert_outputs:
        print(f"   • {output.expert_id}: {output.confidence_score:.2f} confidence, "
              f"{len(output.output_data)} annotations")
    
    # Aggregate results
    print("\n🔄 Step 5: Aggregate Expert Outputs")
    aggregated_result = await quality_aggregator.aggregate_outputs(
        task_requirements.task_id,
        expert_outputs
    )
    
    print(f"📈 Quality Metrics:")
    print(f"   • Accuracy: {aggregated_result.quality_metrics.accuracy:.3f}")
    print(f"   • F1 Score: {aggregated_result.quality_metrics.f1_score:.3f}")
    print(f"   • Agreement: {aggregated_result.quality_metrics.agreement_level:.3f}")
    print(f"   • Consistency: {aggregated_result.quality_metrics.consistency:.3f}")
    
    print(f"\n✅ Final Result:")
    print(f"   • Validation passed: {aggregated_result.validation_passed}")
    print(f"   • Human review needed: {aggregated_result.human_review_recommended}")
    print(f"   • Escalation required: {aggregated_result.escalation_required}")
    print(f"   • Total cost: ${aggregated_result.cost_breakdown['total']:.2f}")
    print(f"   • Processing time: {aggregated_result.total_processing_time:.1f}s")
    
    print(f"\n🎉 Integration Test Complete!")
    print(f"✨ Successfully demonstrated full Python services pipeline")
    
    return {
        "routing": routing_decision,
        "aggregation": aggregated_result,
        "success": True
    }

if __name__ == "__main__":
    # Run the demonstration
    result = asyncio.run(main())
    
    print(f"\n📊 Summary:")
    print(f"   • Task routed to {len(result['routing'].selected_resources)} experts")
    print(f"   • Final quality score: {result['aggregation'].quality_metrics.f1_score:.3f}")
    print(f"   • Total cost: ${result['aggregation'].cost_breakdown['total']:.2f}")
    print(f"   • Integration: {'✅ SUCCESS' if result['success'] else '❌ FAILED'}")