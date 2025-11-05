"""
Guideline-Based Quality Metrics
Integrates extracted guideline requirements with real-time quality tracking
"""

from typing import Dict, List, Optional, Any
from enum import Enum
from datetime import datetime
from pydantic import BaseModel, Field

class AnnotationDomain(str, Enum):
    E_COMMERCE = "e-commerce"
    COMPUTER_VISION = "computer_vision"
    AUDIO_SPEECH = "audio_speech"
    AI_SAFETY = "ai_safety"
    TEXT = "text"
    GENERAL = "general"

class GuidelineMetricDefinition(BaseModel):
    """Metric definition extracted from annotation guidelines"""
    metric_id: str
    name: str
    description: str
    domain: AnnotationDomain
    source_guideline: str
    measurement_type: str  # percentage, count, score, time, boolean
    target_value: Optional[str] = None
    warning_threshold: Optional[float] = None
    critical_threshold: Optional[float] = None
    calculation_method: Optional[str] = None
    frequency: str = "per_task"  # per_task, daily, weekly, batch
    
class GuidelineBasedMetrics:
    """Quality metrics based on analyzed annotation guidelines"""
    
    def __init__(self):
        self.metric_definitions = self._initialize_guideline_metrics()
    
    def _initialize_guideline_metrics(self) -> Dict[str, GuidelineMetricDefinition]:
        """Initialize metrics based on guideline analysis"""
        
        definitions = {}
        
        # E-commerce Metrics (from Amazon 3P Consistency)
        definitions["ecom_consistency_score"] = GuidelineMetricDefinition(
            metric_id="ecom_consistency_score",
            name="E-commerce Data Consistency Score",
            description="Consistency of product information across 3P platforms",
            domain=AnnotationDomain.E_COMMERCE,
            source_guideline="Amazon 3P Consistency Evaluation SOP V8",
            measurement_type="percentage",
            target_value="95%",
            warning_threshold=90,
            critical_threshold=85,
            calculation_method="(consistent_items / total_items) * 100",
            frequency="batch"
        )
        
        definitions["ecom_relevance_score"] = GuidelineMetricDefinition(
            metric_id="ecom_relevance_score",
            name="Product Relevance Score",
            description="Relevance of product recommendations to customer queries",
            domain=AnnotationDomain.E_COMMERCE,
            source_guideline="Amazon 3P Relevance Evaluation",
            measurement_type="percentage",
            target_value="90%",
            warning_threshold=85,
            critical_threshold=80,
            calculation_method="(relevant_results / total_results) * 100",
            frequency="per_task"
        )
        
        definitions["ecom_completeness"] = GuidelineMetricDefinition(
            metric_id="ecom_completeness",
            name="Product Data Completeness",
            description="Percentage of required product fields completed",
            domain=AnnotationDomain.E_COMMERCE,
            source_guideline="Amazon 3P Guidelines",
            measurement_type="percentage",
            target_value="100%",
            warning_threshold=98,
            critical_threshold=95,
            calculation_method="(completed_fields / required_fields) * 100",
            frequency="per_task"
        )
        
        # Computer Vision Metrics (from Hand Gesture Collection)
        definitions["cv_image_quality"] = GuidelineMetricDefinition(
            metric_id="cv_image_quality",
            name="Image Quality Score",
            description="Technical quality of collected images (resolution, clarity, lighting)",
            domain=AnnotationDomain.COMPUTER_VISION,
            source_guideline="Hand Gestures - Holding Objects Guide",
            measurement_type="percentage",
            target_value="98%",
            warning_threshold=95,
            critical_threshold=90,
            calculation_method="automated_quality_checks",
            frequency="per_task"
        )
        
        definitions["cv_gesture_accuracy"] = GuidelineMetricDefinition(
            metric_id="cv_gesture_accuracy",
            name="Gesture Annotation Accuracy",
            description="Accuracy of hand keypoint annotations (21 points)",
            domain=AnnotationDomain.COMPUTER_VISION,
            source_guideline="Hand Gesture Guidelines",
            measurement_type="percentage",
            target_value="95%",
            warning_threshold=92,
            critical_threshold=90,
            calculation_method="(correct_keypoints / total_keypoints) * 100",
            frequency="per_task"
        )
        
        definitions["cv_collection_compliance"] = GuidelineMetricDefinition(
            metric_id="cv_collection_compliance",
            name="Collection Protocol Compliance",
            description="Adherence to data collection protocols (angle, distance, duration)",
            domain=AnnotationDomain.COMPUTER_VISION,
            source_guideline="Hand Gesture Collection Guide",
            measurement_type="percentage",
            target_value="100%",
            warning_threshold=98,
            critical_threshold=95,
            calculation_method="protocol_checklist_score",
            frequency="batch"
        )
        
        # Audio/Speech Metrics (from Transcription Guidelines)
        definitions["audio_wer"] = GuidelineMetricDefinition(
            metric_id="audio_wer",
            name="Word Error Rate (WER)",
            description="Transcription accuracy measured by word error rate",
            domain=AnnotationDomain.AUDIO_SPEECH,
            source_guideline="Transcription Conventions V2",
            measurement_type="percentage",
            target_value="5%",
            warning_threshold=7,
            critical_threshold=10,
            calculation_method="(S + D + I) / N * 100",
            frequency="batch"
        )
        
        definitions["audio_formatting_compliance"] = GuidelineMetricDefinition(
            metric_id="audio_formatting_compliance",
            name="Transcription Format Compliance",
            description="Adherence to transcription formatting conventions",
            domain=AnnotationDomain.AUDIO_SPEECH,
            source_guideline="Transcription Conventions V2",
            measurement_type="percentage",
            target_value="100%",
            warning_threshold=95,
            critical_threshold=90,
            calculation_method="format_validation_checks",
            frequency="per_task"
        )
        
        definitions["audio_speaker_accuracy"] = GuidelineMetricDefinition(
            metric_id="audio_speaker_accuracy",
            name="Speaker Identification Accuracy",
            description="Correct identification of different speakers",
            domain=AnnotationDomain.AUDIO_SPEECH,
            source_guideline="Speaker Turn Transcription",
            measurement_type="percentage",
            target_value="95%",
            warning_threshold=90,
            critical_threshold=85,
            calculation_method="(correct_speakers / total_speakers) * 100",
            frequency="per_task"
        )
        
        # AI Safety Metrics (from Safety Evaluation)
        definitions["safety_detection_rate"] = GuidelineMetricDefinition(
            metric_id="safety_detection_rate",
            name="Harmful Content Detection Rate",
            description="Percentage of harmful content correctly identified",
            domain=AnnotationDomain.AI_SAFETY,
            source_guideline="Safety FM Evaluation V2",
            measurement_type="percentage",
            target_value="95%",
            warning_threshold=93,
            critical_threshold=90,
            calculation_method="(detected_harmful / total_harmful) * 100",
            frequency="batch"
        )
        
        definitions["safety_false_positive_rate"] = GuidelineMetricDefinition(
            metric_id="safety_false_positive_rate",
            name="Safety False Positive Rate",
            description="Rate of safe content incorrectly flagged as harmful",
            domain=AnnotationDomain.AI_SAFETY,
            source_guideline="Safety Evaluation Guidelines",
            measurement_type="percentage",
            target_value="3%",
            warning_threshold=5,
            critical_threshold=7,
            calculation_method="(false_positives / total_safe) * 100",
            frequency="batch"
        )
        
        definitions["safety_severity_accuracy"] = GuidelineMetricDefinition(
            metric_id="safety_severity_accuracy",
            name="Severity Classification Accuracy",
            description="Accuracy of harm severity level classification",
            domain=AnnotationDomain.AI_SAFETY,
            source_guideline="Safety AFM V3",
            measurement_type="percentage",
            target_value="90%",
            warning_threshold=85,
            critical_threshold=80,
            calculation_method="(correct_severity / total_classified) * 100",
            frequency="batch"
        )
        
        # Cross-Domain Metrics (applicable to all)
        definitions["inter_annotator_agreement"] = GuidelineMetricDefinition(
            metric_id="inter_annotator_agreement",
            name="Inter-Annotator Agreement (Cohen's Kappa)",
            description="Agreement level between multiple annotators",
            domain=AnnotationDomain.GENERAL,
            source_guideline="General Annotation Standards",
            measurement_type="score",
            target_value="0.8",
            warning_threshold=0.7,
            critical_threshold=0.6,
            calculation_method="cohen_kappa_score",
            frequency="batch"
        )
        
        definitions["task_completion_time"] = GuidelineMetricDefinition(
            metric_id="task_completion_time",
            name="Average Task Completion Time",
            description="Time taken to complete annotation tasks",
            domain=AnnotationDomain.GENERAL,
            source_guideline="General Guidelines",
            measurement_type="time",
            target_value="guideline_specific",
            warning_threshold=1.2,  # 20% over target
            critical_threshold=1.5,  # 50% over target
            calculation_method="actual_time / target_time",
            frequency="per_task"
        )
        
        definitions["guideline_compliance"] = GuidelineMetricDefinition(
            metric_id="guideline_compliance",
            name="Overall Guideline Compliance Score",
            description="Percentage of annotations following all guideline rules",
            domain=AnnotationDomain.GENERAL,
            source_guideline="All Guidelines",
            measurement_type="percentage",
            target_value="90%",
            warning_threshold=85,
            critical_threshold=80,
            calculation_method="rule_validation_score",
            frequency="batch"
        )
        
        definitions["annotation_rejection_rate"] = GuidelineMetricDefinition(
            metric_id="annotation_rejection_rate",
            name="Annotation Rejection Rate",
            description="Percentage of annotations rejected in quality review",
            domain=AnnotationDomain.GENERAL,
            source_guideline="Quality Standards",
            measurement_type="percentage",
            target_value="5%",
            warning_threshold=10,
            critical_threshold=15,
            calculation_method="(rejected_annotations / total_annotations) * 100",
            frequency="daily"
        )
        
        return definitions
    
    def get_domain_metrics(self, domain: AnnotationDomain) -> List[GuidelineMetricDefinition]:
        """Get all metrics for a specific domain"""
        domain_metrics = []
        for metric_id, definition in self.metric_definitions.items():
            if definition.domain == domain or definition.domain == AnnotationDomain.GENERAL:
                domain_metrics.append(definition)
        return domain_metrics
    
    def get_metric_by_guideline(self, guideline_name: str) -> List[GuidelineMetricDefinition]:
        """Get all metrics from a specific guideline"""
        guideline_metrics = []
        for metric_id, definition in self.metric_definitions.items():
            if guideline_name.lower() in definition.source_guideline.lower():
                guideline_metrics.append(definition)
        return guideline_metrics
    
    def generate_dashboard_config(self) -> Dict[str, Any]:
        """Generate dashboard configuration for all guideline metrics"""
        dashboard_config = {
            "domains": {},
            "critical_metrics": [],
            "visualization_recommendations": {}
        }
        
        # Group metrics by domain
        for domain in AnnotationDomain:
            domain_metrics = self.get_domain_metrics(domain)
            if domain_metrics:
                dashboard_config["domains"][domain.value] = {
                    "metrics": [m.model_dump() for m in domain_metrics],
                    "count": len(domain_metrics)
                }
        
        # Identify critical metrics (those with strict thresholds)
        for metric_id, definition in self.metric_definitions.items():
            if definition.critical_threshold is not None:
                if definition.measurement_type == "percentage":
                    # For percentages, lower values might be critical (like error rates)
                    if "error" in definition.name.lower() or "false" in definition.name.lower():
                        is_critical = definition.critical_threshold < 10
                    else:
                        is_critical = definition.critical_threshold > 85
                    
                    if is_critical:
                        dashboard_config["critical_metrics"].append({
                            "metric_id": metric_id,
                            "name": definition.name,
                            "domain": definition.domain.value,
                            "critical_threshold": definition.critical_threshold
                        })
        
        # Visualization recommendations
        dashboard_config["visualization_recommendations"] = {
            "percentage_metrics": {
                "type": "gauge_chart",
                "metrics": [m for m, d in self.metric_definitions.items() 
                           if d.measurement_type == "percentage"]
            },
            "time_metrics": {
                "type": "time_series_chart",
                "metrics": [m for m, d in self.metric_definitions.items() 
                           if d.measurement_type == "time"]
            },
            "score_metrics": {
                "type": "bar_chart",
                "metrics": [m for m, d in self.metric_definitions.items() 
                           if d.measurement_type == "score"]
            },
            "trend_analysis": {
                "type": "multi_line_chart",
                "recommended_metrics": [
                    "ecom_consistency_score",
                    "audio_wer",
                    "safety_detection_rate",
                    "cv_image_quality"
                ]
            }
        }
        
        return dashboard_config
    
    def calculate_domain_health(self, domain: AnnotationDomain, current_values: Dict[str, float]) -> Dict[str, Any]:
        """Calculate overall health score for a domain based on current metric values"""
        domain_metrics = self.get_domain_metrics(domain)
        
        if not domain_metrics:
            return {"health": "no_data", "score": 0}
        
        health_scores = []
        metric_statuses = []
        
        for metric_def in domain_metrics:
            if metric_def.metric_id in current_values:
                value = current_values[metric_def.metric_id]
                
                # Calculate health based on thresholds
                if metric_def.critical_threshold is not None and metric_def.warning_threshold is not None:
                    # Handle metrics where lower is better (like error rates)
                    # Parse target value if it's a string
                    if isinstance(metric_def.target_value, str):
                        target_val = float(metric_def.target_value.strip('%'))
                    else:
                        target_val = float(metric_def.target_value) if metric_def.target_value else 0
                    
                    if "error" in metric_def.name.lower() or "false" in metric_def.name.lower() or "rejection" in metric_def.name.lower():
                        if value <= target_val:
                            score = 100
                            status = "healthy"
                        elif value <= metric_def.warning_threshold:
                            score = 80
                            status = "warning"
                        elif value <= metric_def.critical_threshold:
                            score = 50
                            status = "critical"
                        else:
                            score = 0
                            status = "critical"
                    else:
                        # Metrics where higher is better
                        if value >= target_val:
                            score = 100
                            status = "healthy"
                        elif value >= metric_def.warning_threshold:
                            score = 80
                            status = "warning"
                        elif value >= metric_def.critical_threshold:
                            score = 50
                            status = "critical"
                        else:
                            score = 0
                            status = "critical"
                    
                    health_scores.append(score)
                    metric_statuses.append({
                        "metric": metric_def.name,
                        "value": value,
                        "status": status,
                        "score": score
                    })
        
        if health_scores:
            overall_score = sum(health_scores) / len(health_scores)
            if overall_score >= 90:
                overall_health = "excellent"
            elif overall_score >= 80:
                overall_health = "good"
            elif overall_score >= 70:
                overall_health = "fair"
            elif overall_score >= 60:
                overall_health = "poor"
            else:
                overall_health = "critical"
        else:
            overall_score = 0
            overall_health = "no_data"
        
        return {
            "domain": domain.value,
            "health": overall_health,
            "score": overall_score,
            "metric_count": len(metric_statuses),
            "metrics": metric_statuses
        }

# Example usage
if __name__ == "__main__":
    import json
    
    # Initialize guideline-based metrics
    gbm = GuidelineBasedMetrics()
    
    # Get all e-commerce metrics
    ecom_metrics = gbm.get_domain_metrics(AnnotationDomain.E_COMMERCE)
    print("\n=== E-commerce Metrics ===")
    for metric in ecom_metrics:
        print(f"- {metric.name}: Target {metric.target_value}")
    
    # Generate dashboard configuration
    dashboard_config = gbm.generate_dashboard_config()
    print("\n=== Dashboard Configuration ===")
    print(json.dumps(dashboard_config, indent=2))
    
    # Calculate domain health with sample values
    sample_values = {
        "ecom_consistency_score": 92,
        "ecom_relevance_score": 88,
        "ecom_completeness": 99,
        "inter_annotator_agreement": 0.82,
        "guideline_compliance": 87
    }
    
    health_report = gbm.calculate_domain_health(AnnotationDomain.E_COMMERCE, sample_values)
    print("\n=== E-commerce Domain Health ===")
    print(json.dumps(health_report, indent=2))