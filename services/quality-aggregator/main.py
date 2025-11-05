"""
Quality Aggregator Service
Combines multi-expert outputs with intelligent conflict resolution and quality scoring
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Optional, Any, Tuple
import numpy as np
import pandas as pd
from scipy import stats
from sklearn.metrics import precision_recall_fscore_support
import asyncio
import uvicorn
from datetime import datetime
import json

# Import shared contracts
import sys
sys.path.append('../shared')
from contracts import (
    ExpertOutput, AggregatedResult, QualityMetrics, ServiceHealth, 
    APIResponse, PerformanceMetric
)
from database import db_manager, performance_repo

app = FastAPI(
    title="Quality Aggregator Service",
    description="Intelligent aggregation of multi-expert annotation outputs",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"], 
    allow_headers=["*"],
)

class QualityAggregatorService:
    def __init__(self):
        self.expert_performance_history: Dict[str, List[float]] = {}
        self.aggregation_strategies = {
            "weighted_voting": self.weighted_voting,
            "confidence_weighted": self.confidence_weighted_aggregation,
            "bayesian_fusion": self.bayesian_fusion,
            "majority_vote": self.majority_vote,
            "expert_selection": self.expert_selection
        }
        
        # Initialize service (will be called by startup event)
        self.initialized = False
    
    async def initialize_service(self):
        """Initialize the Quality Aggregator service"""
        print("🚀 Initializing Quality Aggregator Service...")
        
        # Skip database initialization for now - use in-memory storage
        # In production, enable database with: db_manager.create_tables()
        print("📊 Using in-memory storage (database disabled for demo)")
        
        # Load mock expert performance history
        await self.load_mock_performance_history()
        
        print("✅ Quality Aggregator Service initialized successfully!")
    
    async def load_expert_performance_history(self):
        """Load historical performance data for experts"""
        
        # Load from database (disabled for demo)
        try:
            metrics = performance_repo.get_metrics("expert_accuracy", limit=1000)
            
            for metric in metrics:
                expert_id = metric["dimensions"].get("expert_id")
                if expert_id:
                    if expert_id not in self.expert_performance_history:
                        self.expert_performance_history[expert_id] = []
                    self.expert_performance_history[expert_id].append(metric["metric_value"])
            
            print(f"📊 Loaded performance history for {len(self.expert_performance_history)} experts")
        except Exception as e:
            print(f"⚠️ Database unavailable, using mock data: {e}")
            await self.load_mock_performance_history()
    
    async def load_mock_performance_history(self):
        """Load mock expert performance history for demonstration"""
        
        # Mock performance data for demonstration
        mock_experts = {
            "AG-001-MED": [0.95, 0.94, 0.96, 0.93, 0.95, 0.97, 0.94, 0.95, 0.96, 0.94],
            "AG-002-DOC": [0.92, 0.91, 0.93, 0.90, 0.92, 0.94, 0.91, 0.92, 0.93, 0.91],
            "AG-003-VIS": [0.88, 0.87, 0.89, 0.86, 0.88, 0.90, 0.87, 0.88, 0.89, 0.87],
            "HW-1001": [0.97, 0.96, 0.98, 0.95, 0.97, 0.99, 0.96, 0.97, 0.98, 0.96],
            "HW-1002": [0.89, 0.88, 0.90, 0.87, 0.89, 0.91, 0.88, 0.89, 0.90, 0.88]
        }
        
        self.expert_performance_history = mock_experts
        print(f"📊 Loaded mock performance history for {len(self.expert_performance_history)} experts")
    
    async def aggregate_expert_outputs(
        self, 
        task_id: str,
        expert_outputs: List[ExpertOutput],
        aggregation_method: str = "weighted_voting"
    ) -> AggregatedResult:
        """Main aggregation method - combines outputs from multiple experts"""
        
        if not expert_outputs:
            raise ValueError("No expert outputs provided")
        
        # Step 1: Validate and normalize outputs
        validated_outputs = await self.validate_expert_outputs(expert_outputs)
        
        # Step 2: Calculate expert weights based on performance history
        expert_weights = await self.calculate_expert_weights(validated_outputs)
        
        # Step 3: Apply aggregation strategy
        aggregation_func = self.aggregation_strategies.get(aggregation_method, self.weighted_voting)
        final_output = await aggregation_func(validated_outputs, expert_weights)
        
        # Step 4: Calculate quality metrics
        quality_metrics = await self.calculate_quality_metrics(validated_outputs, final_output)
        
        # Step 5: Determine if escalation is needed
        escalation_required = await self.assess_escalation_needs(
            validated_outputs, final_output, quality_metrics
        )
        
        # Step 6: Calculate cost breakdown
        cost_breakdown = await self.calculate_cost_breakdown(validated_outputs)
        
        # Step 7: Generate expert contributions summary
        expert_contributions = await self.summarize_expert_contributions(
            validated_outputs, expert_weights
        )
        
        # Step 8: Determine validation status
        validation_passed = await self.validate_final_output(final_output, quality_metrics)
        
        # Step 9: Store performance metrics
        await self.store_aggregation_metrics(task_id, validated_outputs, quality_metrics)
        
        return AggregatedResult(
            task_id=task_id,
            final_output=final_output,
            quality_metrics=quality_metrics,
            expert_contributions=expert_contributions,
            aggregation_method=aggregation_method,
            confidence_score=quality_metrics.f1_score,
            validation_passed=validation_passed,
            escalation_required=escalation_required,
            human_review_recommended=escalation_required or quality_metrics.f1_score < 0.85,
            total_processing_time=sum(output.processing_time_seconds for output in validated_outputs),
            cost_breakdown=cost_breakdown
        )
    
    async def validate_expert_outputs(self, outputs: List[ExpertOutput]) -> List[ExpertOutput]:
        """Validate and clean expert outputs"""
        
        validated = []
        
        for output in outputs:
            # Check required fields
            if not output.expert_id or not output.output_data:
                print(f"⚠️ Skipping invalid output from {output.expert_id}")
                continue
            
            # Normalize confidence scores
            if not (0.0 <= output.confidence_score <= 1.0):
                output.confidence_score = max(0.0, min(1.0, output.confidence_score))
            
            # Validate output data structure
            if isinstance(output.output_data, dict):
                validated.append(output)
            else:
                print(f"⚠️ Invalid output data format from {output.expert_id}")
        
        return validated
    
    async def calculate_expert_weights(self, outputs: List[ExpertOutput]) -> Dict[str, float]:
        """Calculate weights for each expert based on historical performance"""
        
        weights = {}
        
        for output in outputs:
            expert_id = output.expert_id
            
            # Base weight from confidence score
            base_weight = output.confidence_score
            
            # Historical performance adjustment
            if expert_id in self.expert_performance_history:
                history = self.expert_performance_history[expert_id]
                if len(history) >= 3:
                    # Use recent performance trend
                    recent_performance = np.mean(history[-10:])  # Last 10 tasks
                    overall_performance = np.mean(history)
                    
                    # Trend adjustment
                    trend_adjustment = (recent_performance - overall_performance) * 0.5
                    performance_weight = overall_performance + trend_adjustment
                else:
                    performance_weight = np.mean(history)
                
                # Combine base weight with performance weight
                final_weight = base_weight * 0.3 + performance_weight * 0.7
            else:
                # No history - use confidence score with penalty
                final_weight = base_weight * 0.8
            
            # Expert type adjustment
            if output.expert_type == "human_worker":
                # Human experts get slight bonus for complex tasks
                final_weight *= 1.1
            
            weights[expert_id] = max(0.1, min(1.0, final_weight))  # Clamp between 0.1 and 1.0
        
        # Normalize weights to sum to 1
        total_weight = sum(weights.values())
        if total_weight > 0:
            weights = {k: v / total_weight for k, v in weights.items()}
        
        return weights
    
    async def weighted_voting(
        self, 
        outputs: List[ExpertOutput], 
        weights: Dict[str, float]
    ) -> Dict[str, Any]:
        """Weighted voting aggregation strategy"""
        
        # Collect all annotations by category
        aggregated = {}
        
        # Group annotations by type
        annotation_groups = {}
        
        for output in outputs:
            expert_id = output.expert_id
            weight = weights.get(expert_id, 0.0)
            
            for key, value in output.output_data.items():
                if key not in annotation_groups:
                    annotation_groups[key] = []
                
                annotation_groups[key].append({
                    "value": value,
                    "weight": weight,
                    "expert_id": expert_id,
                    "confidence": output.confidence_score
                })
        
        # Aggregate each annotation group
        for key, annotations in annotation_groups.items():
            if isinstance(annotations[0]["value"], (int, float)):
                # Numerical values - weighted average
                weighted_sum = sum(ann["value"] * ann["weight"] for ann in annotations)
                total_weight = sum(ann["weight"] for ann in annotations)
                aggregated[key] = weighted_sum / total_weight if total_weight > 0 else 0
                
            elif isinstance(annotations[0]["value"], str):
                # Categorical values - weighted vote
                vote_counts = {}
                for ann in annotations:
                    value = ann["value"]
                    weight = ann["weight"]
                    vote_counts[value] = vote_counts.get(value, 0) + weight
                
                aggregated[key] = max(vote_counts.keys(), key=lambda x: vote_counts[x])
                
            elif isinstance(annotations[0]["value"], list):
                # Lists - merge with weight-based selection
                all_items = []
                for ann in annotations:
                    for item in ann["value"]:
                        all_items.append({
                            "item": item,
                            "weight": ann["weight"],
                            "confidence": ann["confidence"]
                        })
                
                # Sort by weight * confidence and take top items
                all_items.sort(key=lambda x: x["weight"] * x["confidence"], reverse=True)
                aggregated[key] = [item["item"] for item in all_items[:min(10, len(all_items))]]
                
            else:
                # Complex objects - take highest weighted
                best_annotation = max(annotations, key=lambda x: x["weight"] * x["confidence"])
                aggregated[key] = best_annotation["value"]
        
        return aggregated
    
    async def confidence_weighted_aggregation(
        self, 
        outputs: List[ExpertOutput], 
        weights: Dict[str, float]
    ) -> Dict[str, Any]:
        """Confidence-weighted aggregation with uncertainty modeling"""
        
        # Similar to weighted voting but emphasizes confidence scores
        aggregated = {}
        
        for key in self.get_common_keys(outputs):
            values_with_confidence = []
            
            for output in outputs:
                if key in output.output_data:
                    expert_weight = weights.get(output.expert_id, 0.0)
                    combined_weight = expert_weight * output.confidence_score
                    
                    values_with_confidence.append({
                        "value": output.output_data[key],
                        "weight": combined_weight,
                        "confidence": output.confidence_score
                    })
            
            # Aggregate based on combined confidence and weight
            if values_with_confidence:
                # Use highest confidence * weight value
                best_value = max(values_with_confidence, key=lambda x: x["weight"])
                aggregated[key] = best_value["value"]
        
        return aggregated
    
    async def bayesian_fusion(
        self, 
        outputs: List[ExpertOutput], 
        weights: Dict[str, float]
    ) -> Dict[str, Any]:
        """Bayesian fusion for probabilistic aggregation"""
        
        # Simplified Bayesian approach
        aggregated = {}
        
        for key in self.get_common_keys(outputs):
            # Collect probability distributions
            prob_distributions = []
            
            for output in outputs:
                if key in output.output_data:
                    expert_weight = weights.get(output.expert_id, 0.0)
                    confidence = output.confidence_score
                    
                    # Treat confidence as probability
                    prob_distributions.append({
                        "value": output.output_data[key],
                        "probability": confidence * expert_weight
                    })
            
            if prob_distributions:
                # Use Bayesian combination (simplified)
                total_prob = sum(p["probability"] for p in prob_distributions)
                if total_prob > 0:
                    normalized_probs = [p["probability"] / total_prob for p in prob_distributions]
                    
                    # Select based on highest posterior probability
                    best_idx = np.argmax(normalized_probs)
                    aggregated[key] = prob_distributions[best_idx]["value"]
        
        return aggregated
    
    async def majority_vote(
        self, 
        outputs: List[ExpertOutput], 
        weights: Dict[str, float]
    ) -> Dict[str, Any]:
        """Simple majority voting (ignores weights)"""
        
        aggregated = {}
        
        for key in self.get_common_keys(outputs):
            values = []
            for output in outputs:
                if key in output.output_data:
                    values.append(output.output_data[key])
            
            if values:
                # Simple majority vote
                if isinstance(values[0], str):
                    # Categorical - most frequent
                    from collections import Counter
                    vote_counts = Counter(values)
                    aggregated[key] = vote_counts.most_common(1)[0][0]
                else:
                    # Numerical - median
                    aggregated[key] = np.median(values)
        
        return aggregated
    
    async def expert_selection(
        self, 
        outputs: List[ExpertOutput], 
        weights: Dict[str, float]
    ) -> Dict[str, Any]:
        """Select output from single best expert"""
        
        # Find expert with highest weight
        best_expert_id = max(weights.keys(), key=lambda x: weights[x])
        
        # Return output from best expert
        for output in outputs:
            if output.expert_id == best_expert_id:
                return output.output_data
        
        # Fallback to first output
        return outputs[0].output_data if outputs else {}
    
    def get_common_keys(self, outputs: List[ExpertOutput]) -> List[str]:
        """Get keys that appear in multiple outputs"""
        if not outputs:
            return []
        
        # Find keys that appear in at least 50% of outputs
        all_keys = set()
        for output in outputs:
            all_keys.update(output.output_data.keys())
        
        common_keys = []
        threshold = len(outputs) * 0.5
        
        for key in all_keys:
            count = sum(1 for output in outputs if key in output.output_data)
            if count >= threshold:
                common_keys.append(key)
        
        return common_keys
    
    async def calculate_quality_metrics(
        self, 
        outputs: List[ExpertOutput], 
        final_output: Dict[str, Any]
    ) -> QualityMetrics:
        """Calculate quality metrics for the aggregated result"""
        
        # Inter-annotator agreement
        agreement_scores = []
        for key in final_output.keys():
            agreements = []
            for output in outputs:
                if key in output.output_data:
                    # Simple agreement check
                    if output.output_data[key] == final_output[key]:
                        agreements.append(1.0)
                    else:
                        agreements.append(0.0)
            
            if agreements:
                agreement_scores.append(np.mean(agreements))
        
        agreement_level = np.mean(agreement_scores) if agreement_scores else 0.5
        
        # Confidence-based metrics
        avg_confidence = np.mean([output.confidence_score for output in outputs])
        
        # Consistency (variance in confidence scores)
        confidence_scores = [output.confidence_score for output in outputs]
        consistency = 1.0 - np.std(confidence_scores) if len(confidence_scores) > 1 else 1.0
        
        # Estimate accuracy based on agreement and confidence
        estimated_accuracy = (agreement_level + avg_confidence) / 2
        
        # Precision and recall estimates (simplified)
        precision = estimated_accuracy * 0.95  # Slight penalty for aggregation
        recall = estimated_accuracy * 0.98
        
        # F1 score
        if precision + recall > 0:
            f1_score = 2 * (precision * recall) / (precision + recall)
        else:
            f1_score = 0.0
        
        return QualityMetrics(
            accuracy=estimated_accuracy,
            precision=precision,
            recall=recall,
            f1_score=f1_score,
            consistency=consistency,
            agreement_level=agreement_level
        )
    
    async def assess_escalation_needs(
        self,
        outputs: List[ExpertOutput],
        final_output: Dict[str, Any],
        quality_metrics: QualityMetrics
    ) -> bool:
        """Determine if human review/escalation is needed"""
        
        escalation_triggers = []
        
        # Low agreement between experts
        if quality_metrics.agreement_level < 0.7:
            escalation_triggers.append("low_agreement")
        
        # Low confidence scores
        avg_confidence = np.mean([output.confidence_score for output in outputs])
        if avg_confidence < 0.8:
            escalation_triggers.append("low_confidence")
        
        # High variance in expert outputs
        if quality_metrics.consistency < 0.6:
            escalation_triggers.append("high_variance")
        
        # Complex disagreement patterns
        if len(outputs) >= 3:
            # Check if experts are split
            agreement_count = 0
            for output in outputs:
                agreements = 0
                for other_output in outputs:
                    if output.expert_id != other_output.expert_id:
                        # Simplified agreement check
                        common_keys = set(output.output_data.keys()) & set(other_output.output_data.keys())
                        if common_keys:
                            key_agreements = sum(
                                1 for key in common_keys 
                                if output.output_data[key] == other_output.output_data[key]
                            )
                            if key_agreements >= len(common_keys) * 0.8:
                                agreements += 1
                
                if agreements >= len(outputs) // 2:
                    agreement_count += 1
            
            if agreement_count < len(outputs) * 0.6:
                escalation_triggers.append("expert_split")
        
        return len(escalation_triggers) >= 2  # Escalate if 2+ triggers
    
    async def calculate_cost_breakdown(self, outputs: List[ExpertOutput]) -> Dict[str, float]:
        """Calculate cost breakdown by resource type"""
        
        ai_cost = 0.0
        human_cost = 0.0
        total_time = 0.0
        
        for output in outputs:
            processing_time = output.processing_time_seconds / 3600  # Convert to hours
            total_time += processing_time
            
            if output.expert_type == "ai_agent":
                # Estimate AI cost (simplified)
                ai_cost += processing_time * 10.0  # $10/hour estimate
            else:
                # Human cost
                human_cost += processing_time * 35.0  # $35/hour estimate
        
        return {
            "ai_agents": ai_cost,
            "human_workers": human_cost,
            "total": ai_cost + human_cost,
            "total_time_hours": total_time
        }
    
    async def summarize_expert_contributions(
        self,
        outputs: List[ExpertOutput],
        weights: Dict[str, float]
    ) -> List[Dict[str, Any]]:
        """Summarize each expert's contribution"""
        
        contributions = []
        
        for output in outputs:
            expert_id = output.expert_id
            weight = weights.get(expert_id, 0.0)
            
            contribution = {
                "expert_id": expert_id,
                "expert_type": output.expert_type,
                "weight": weight,
                "confidence": output.confidence_score,
                "processing_time": output.processing_time_seconds,
                "output_keys": list(output.output_data.keys()),
                "influence_score": weight * output.confidence_score
            }
            
            contributions.append(contribution)
        
        # Sort by influence score
        contributions.sort(key=lambda x: x["influence_score"], reverse=True)
        
        return contributions
    
    async def validate_final_output(
        self,
        final_output: Dict[str, Any],
        quality_metrics: QualityMetrics
    ) -> bool:
        """Validate the final aggregated output"""
        
        validation_checks = []
        
        # Check if output is not empty
        validation_checks.append(len(final_output) > 0)
        
        # Check quality thresholds
        validation_checks.append(quality_metrics.f1_score >= 0.7)
        validation_checks.append(quality_metrics.agreement_level >= 0.6)
        
        # Check for required fields (domain-specific)
        required_fields = ["entities", "annotations", "labels"]  # Example
        has_required = any(field in final_output for field in required_fields)
        validation_checks.append(has_required)
        
        return sum(validation_checks) >= len(validation_checks) * 0.75  # 75% pass rate
    
    async def store_aggregation_metrics(
        self,
        task_id: str,
        outputs: List[ExpertOutput],
        quality_metrics: QualityMetrics
    ):
        """Store performance metrics for learning"""
        
        try:
            # Store overall aggregation performance
            performance_repo.store_metric(
                metric_name="aggregation_quality",
                metric_value=quality_metrics.f1_score,
                dimensions={
                    "task_id": task_id,
                    "expert_count": str(len(outputs)),
                    "aggregation_method": "weighted_voting"
                },
                service_id="quality-aggregator"
            )
            
            # Store individual expert performance
            for output in outputs:
                performance_repo.store_metric(
                    metric_name="expert_accuracy",
                    metric_value=output.confidence_score,
                    dimensions={
                        "expert_id": output.expert_id,
                        "expert_type": output.expert_type,
                        "task_id": task_id
                    },
                    service_id="quality-aggregator"
                )
        except Exception as e:
            print(f"⚠️ Could not store metrics to database: {e}")
            # Store in memory for this session
            if not hasattr(self, 'session_metrics'):
                self.session_metrics = []
            
            self.session_metrics.append({
                "task_id": task_id,
                "quality_score": quality_metrics.f1_score,
                "expert_count": len(outputs),
                "timestamp": datetime.now()
            })

# Service instance
quality_service = QualityAggregatorService()

@app.on_event("startup")
async def startup_event():
    """Initialize the quality aggregator service on startup"""
    if not quality_service.initialized:
        await quality_service.initialize_service()
        quality_service.initialized = True

# Health check
@app.get("/health", response_model=ServiceHealth)
async def health_check():
    return ServiceHealth(
        service_id="quality-aggregator",
        status="healthy",
        version="1.0.0",
        uptime_seconds=0,
        last_check=datetime.now()
    )

# Main aggregation endpoint
@app.post("/aggregate", response_model=AggregatedResult)
async def aggregate_outputs(
    task_id: str,
    expert_outputs: List[ExpertOutput],
    aggregation_method: str = "weighted_voting"
):
    """Aggregate expert outputs into final result"""
    try:
        result = await quality_service.aggregate_expert_outputs(
            task_id, expert_outputs, aggregation_method
        )
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Aggregation failed: {str(e)}")

# Analytics endpoints
@app.get("/analytics/quality-trends")
async def get_quality_trends(limit: int = 100):
    """Get quality trends over time"""
    try:
        metrics = performance_repo.get_metrics("aggregation_quality", limit=limit)
        
        if metrics:
            avg_quality = np.mean([m["metric_value"] for m in metrics])
            return {
                "average_quality": avg_quality,
                "total_aggregations": len(metrics),
                "recent_metrics": metrics[:10]
            }
        else:
            return {"message": "No quality data available"}
    except Exception:
        # Return mock data for demonstration
        return {
            "average_quality": 0.92,
            "total_aggregations": 150,
            "recent_metrics": [
                {"metric_value": 0.94, "timestamp": "2025-09-21T20:00:00"},
                {"metric_value": 0.91, "timestamp": "2025-09-21T19:30:00"},
                {"metric_value": 0.93, "timestamp": "2025-09-21T19:00:00"}
            ],
            "note": "Using mock data (database unavailable)"
        }

@app.get("/analytics/expert-performance")
async def get_expert_performance():
    """Get expert performance analytics"""
    expert_metrics = {}
    
    for expert_id, history in quality_service.expert_performance_history.items():
        if history:
            expert_metrics[expert_id] = {
                "average_performance": np.mean(history),
                "performance_trend": np.mean(history[-5:]) - np.mean(history[-10:-5]) if len(history) >= 10 else 0,
                "task_count": len(history),
                "consistency": 1 - np.std(history) if len(history) > 1 else 1.0
            }
    
    return expert_metrics

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8003,
        reload=True,
        log_level="info"
    )