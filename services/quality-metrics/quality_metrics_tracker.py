"""
Quality Metrics Tracker Service
Comprehensive tracking of all quality metrics from SVG dashboards
"""

from typing import Dict, List, Optional, Any, Union
from enum import Enum
from datetime import datetime, timedelta
from pydantic import BaseModel, Field, validator
import asyncio
import numpy as np
from collections import deque, defaultdict
import json

class MetricCategory(str, Enum):
    TRUST_UX = "trust_user_experience"
    SYSTEM_PERFORMANCE = "system_performance"
    ACCURACY_QUALITY = "accuracy_quality"
    OPERATIONAL = "operational"
    SAFETY_COMPLIANCE = "safety_compliance"
    USER_BEHAVIOR = "user_behavior"
    TECHNICAL_HEALTH = "technical_health"
    BUSINESS_IMPACT = "business_impact"

class AlertSeverity(str, Enum):
    INFO = "info"
    WARNING = "warning"
    CRITICAL = "critical"

class MetricType(str, Enum):
    GAUGE = "gauge"
    COUNTER = "counter"
    HISTOGRAM = "histogram"
    RATE = "rate"
    PERCENTAGE = "percentage"

class ThresholdConfig(BaseModel):
    """Configuration for metric thresholds"""
    normal_min: Optional[float] = None
    normal_max: Optional[float] = None
    warning_min: Optional[float] = None
    warning_max: Optional[float] = None
    critical_min: Optional[float] = None
    critical_max: Optional[float] = None
    
    def get_severity(self, value: float) -> AlertSeverity:
        """Determine severity based on value"""
        # Check critical thresholds first
        if self.critical_min is not None and value < self.critical_min:
            return AlertSeverity.CRITICAL
        if self.critical_max is not None and value > self.critical_max:
            return AlertSeverity.CRITICAL
            
        # Check warning thresholds
        if self.warning_min is not None and value < self.warning_min:
            return AlertSeverity.WARNING
        if self.warning_max is not None and value > self.warning_max:
            return AlertSeverity.WARNING
            
        return AlertSeverity.INFO

class MetricDefinition(BaseModel):
    """Definition of a quality metric"""
    id: str
    name: str
    description: str
    category: MetricCategory
    metric_type: MetricType
    unit: Optional[str] = None
    thresholds: ThresholdConfig
    visualization: str = "line_chart"
    aggregation: str = "average"  # average, sum, min, max, last
    retention_days: int = 30

class MetricDataPoint(BaseModel):
    """Single data point for a metric"""
    metric_id: str
    value: float
    timestamp: datetime = Field(default_factory=datetime.now)
    dimensions: Dict[str, str] = Field(default_factory=dict)
    metadata: Dict[str, Any] = Field(default_factory=dict)

class MetricAlert(BaseModel):
    """Alert generated from metric threshold violation"""
    alert_id: str
    metric_id: str
    metric_name: str
    severity: AlertSeverity
    value: float
    threshold_violated: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.now)
    dimensions: Dict[str, str] = Field(default_factory=dict)
    resolved: bool = False
    resolved_at: Optional[datetime] = None

class MetricSummary(BaseModel):
    """Summary statistics for a metric"""
    metric_id: str
    current_value: float
    average: float
    min_value: float
    max_value: float
    percentile_50: float
    percentile_95: float
    percentile_99: float
    trend: str  # increasing, decreasing, stable
    severity: AlertSeverity
    data_points: int
    time_range: str

class QualityMetricsTracker:
    def __init__(self):
        # Metric definitions based on SVG dashboard analysis
        self.metric_definitions = self._initialize_metric_definitions()
        
        # Storage for metric data (in production, use time-series database)
        self.metric_data: Dict[str, deque] = defaultdict(lambda: deque(maxlen=10000))
        
        # Active alerts
        self.active_alerts: Dict[str, MetricAlert] = {}
        
        # Alert callbacks
        self.alert_callbacks: List[callable] = []
        
        # Background task for metric aggregation
        self.aggregation_task = None
        
    def _initialize_metric_definitions(self) -> Dict[str, MetricDefinition]:
        """Initialize all metric definitions from dashboard analysis"""
        definitions = {}
        
        # Trust & User Experience Metrics
        definitions["trust_survey_score"] = MetricDefinition(
            id="trust_survey_score",
            name="Trust Survey Score",
            description="Customer confidence in AI assistant recommendations",
            category=MetricCategory.TRUST_UX,
            metric_type=MetricType.GAUGE,
            unit="score",
            thresholds=ThresholdConfig(
                normal_min=5.5, normal_max=7.0,
                warning_min=4.5, warning_max=5.4,
                critical_min=0, critical_max=4.4
            ),
            visualization="gauge_chart"
        )
        
        definitions["quick_trust_check"] = MetricDefinition(
            id="quick_trust_check",
            name="Quick Trust Check (S-TIAS)",
            description="Immediate trust after first interaction",
            category=MetricCategory.TRUST_UX,
            metric_type=MetricType.GAUGE,
            unit="score",
            thresholds=ThresholdConfig(
                normal_min=5.5, warning_min=4.5, critical_min=0
            ),
            visualization="stacked_bar"
        )
        
        definitions["confusion_level"] = MetricDefinition(
            id="confusion_level",
            name="Confusion Level (NASA-TLX)",
            description="User cognitive load and ease of use",
            category=MetricCategory.TRUST_UX,
            metric_type=MetricType.GAUGE,
            unit="score",
            thresholds=ThresholdConfig(
                normal_max=60, warning_max=70, critical_max=100
            ),
            visualization="horizontal_bar"
        )
        
        # System Performance Metrics
        definitions["system_health"] = MetricDefinition(
            id="system_health",
            name="Overall System Health",
            description="Aggregate health of all AI components",
            category=MetricCategory.SYSTEM_PERFORMANCE,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=85, warning_min=75, critical_min=0
            ),
            visualization="large_percentage"
        )
        
        definitions["response_time"] = MetricDefinition(
            id="response_time",
            name="Response Time",
            description="Time to generate AI response",
            category=MetricCategory.SYSTEM_PERFORMANCE,
            metric_type=MetricType.GAUGE,
            unit="seconds",
            thresholds=ThresholdConfig(
                normal_max=1.0, warning_max=2.0, critical_max=5.0
            ),
            visualization="realtime_line"
        )
        
        definitions["ai_parts_running"] = MetricDefinition(
            id="ai_parts_running",
            name="AI Parts Running",
            description="Number of active AI agents/components",
            category=MetricCategory.SYSTEM_PERFORMANCE,
            metric_type=MetricType.COUNTER,
            unit="count",
            thresholds=ThresholdConfig(
                normal_min=24, warning_min=22, critical_min=20
            ),
            visualization="status_grid"
        )
        
        definitions["ai_cooperation"] = MetricDefinition(
            id="ai_cooperation",
            name="AI Parts Cooperation",
            description="How well AI components work together",
            category=MetricCategory.SYSTEM_PERFORMANCE,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=90, warning_min=85, critical_min=80
            ),
            visualization="network_diagram"
        )
        
        # Accuracy & Quality Metrics
        definitions["product_accuracy"] = MetricDefinition(
            id="product_accuracy",
            name="Finding Right Products",
            description="Accuracy of product recommendations",
            category=MetricCategory.ACCURACY_QUALITY,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=70, warning_min=65, critical_min=60
            ),
            visualization="progress_bar"
        )
        
        definitions["system_integration"] = MetricDefinition(
            id="system_integration",
            name="Using Store Systems Correctly",
            description="Integration accuracy with inventory, pricing, location",
            category=MetricCategory.ACCURACY_QUALITY,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=90, warning_min=85, critical_min=80
            ),
            visualization="multi_metric_card"
        )
        
        definitions["project_planning"] = MetricDefinition(
            id="project_planning",
            name="Planning Customer Projects",
            description="Quality of multi-step project planning",
            category=MetricCategory.ACCURACY_QUALITY,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=97.8, warning_min=94, critical_min=90
            ),
            visualization="gauge_chart"
        )
        
        definitions["explanation_quality"] = MetricDefinition(
            id="explanation_quality",
            name="AI Explains Its Suggestions",
            description="Quality of explanations for recommendations",
            category=MetricCategory.ACCURACY_QUALITY,
            metric_type=MetricType.GAUGE,
            unit="rating",
            thresholds=ThresholdConfig(
                normal_min=4.0, normal_max=5.0,
                warning_min=3.5, critical_min=0
            ),
            visualization="star_rating"
        )
        
        # Operational Metrics
        definitions["cost_per_conversation"] = MetricDefinition(
            id="cost_per_conversation",
            name="Cost Per Conversation",
            description="Operational cost efficiency",
            category=MetricCategory.OPERATIONAL,
            metric_type=MetricType.GAUGE,
            unit="$",
            thresholds=ThresholdConfig(
                normal_max=0.03, warning_max=0.04, critical_max=0.05
            ),
            visualization="time_series"
        )
        
        definitions["cost_savings"] = MetricDefinition(
            id="cost_savings",
            name="Cost Savings vs Baseline",
            description="Percentage cost reduction",
            category=MetricCategory.OPERATIONAL,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=30, warning_min=20, critical_min=10
            ),
            visualization="comparison_bar"
        )
        
        definitions["memory_retention"] = MetricDefinition(
            id="memory_retention",
            name="Memory/Context Retention",
            description="How well system remembers conversation context",
            category=MetricCategory.OPERATIONAL,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=95, warning_min=90, critical_min=85
            ),
            visualization="memory_icon"
        )
        
        # Safety & Compliance Metrics
        definitions["security_issues"] = MetricDefinition(
            id="security_issues",
            name="Security Problems Found",
            description="Percentage of interactions with security issues",
            category=MetricCategory.SAFETY_COMPLIANCE,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=2, warning_max=3, critical_max=5
            ),
            visualization="alert_counter"
        )
        
        definitions["fairness_score"] = MetricDefinition(
            id="fairness_score",
            name="Fairness Score",
            description="Bias detection across customer demographics",
            category=MetricCategory.SAFETY_COMPLIANCE,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=95, warning_min=90, critical_min=85
            ),
            visualization="demographic_heatmap"
        )
        
        definitions["anomalous_behavior"] = MetricDefinition(
            id="anomalous_behavior",
            name="AI Doing Strange Things",
            description="Anomalous or unexpected AI behavior",
            category=MetricCategory.SAFETY_COMPLIANCE,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=5, warning_max=7, critical_max=10
            ),
            visualization="anomaly_chart"
        )
        
        definitions["audit_completeness"] = MetricDefinition(
            id="audit_completeness",
            name="Decision Audit Trail",
            description="Completeness of AI decision logging",
            category=MetricCategory.SAFETY_COMPLIANCE,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_min=100, warning_min=99.9, critical_min=99.5
            ),
            visualization="compliance_checkbox"
        )
        
        # User Behavior Metrics
        definitions["repeat_questions"] = MetricDefinition(
            id="repeat_questions",
            name="Asking Same Question 3+ Times",
            description="User frustration indicator",
            category=MetricCategory.USER_BEHAVIOR,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=5, warning_max=10, critical_max=15
            ),
            visualization="alert_card"
        )
        
        definitions["abandonment_rate"] = MetricDefinition(
            id="abandonment_rate",
            name="Leaving Without Buying",
            description="Session abandonment rate",
            category=MetricCategory.USER_BEHAVIOR,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=30, warning_max=40, critical_max=50
            ),
            visualization="funnel_chart"
        )
        
        definitions["escalation_rate"] = MetricDefinition(
            id="escalation_rate",
            name="Switching to Phone Support",
            description="Rate of escalation to human support",
            category=MetricCategory.USER_BEHAVIOR,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=5, warning_max=10, critical_max=15
            ),
            visualization="escalation_flow"
        )
        
        # Technical Health Metrics
        definitions["component_conflicts"] = MetricDefinition(
            id="component_conflicts",
            name="Component Conflict Rate",
            description="Different answers from AI parts",
            category=MetricCategory.TECHNICAL_HEALTH,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=5, warning_max=7, critical_max=10
            ),
            visualization="conflict_matrix"
        )
        
        definitions["loop_detection"] = MetricDefinition(
            id="loop_detection",
            name="Loop Detection",
            description="AI getting stuck in conversation loops",
            category=MetricCategory.TECHNICAL_HEALTH,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=3, warning_max=5, critical_max=7
            ),
            visualization="loop_counter"
        )
        
        definitions["wrong_suggestions"] = MetricDefinition(
            id="wrong_suggestions",
            name="Wrong Product Suggestion Rate",
            description="Incorrect recommendations",
            category=MetricCategory.TECHNICAL_HEALTH,
            metric_type=MetricType.PERCENTAGE,
            unit="%",
            thresholds=ThresholdConfig(
                normal_max=5, warning_max=7, critical_max=10
            ),
            visualization="error_trend"
        )
        
        # Business Impact Metrics
        definitions["trust_conversion_correlation"] = MetricDefinition(
            id="trust_conversion_correlation",
            name="Trust to Purchase Correlation",
            description="Relationship between trust score and conversion",
            category=MetricCategory.BUSINESS_IMPACT,
            metric_type=MetricType.GAUGE,
            unit="correlation",
            thresholds=ThresholdConfig(
                normal_min=0.7, warning_min=0.5, critical_min=0.3
            ),
            visualization="scatter_plot"
        )
        
        definitions["time_to_resolution"] = MetricDefinition(
            id="time_to_resolution",
            name="Time to Resolution",
            description="Average time to help customer complete task",
            category=MetricCategory.BUSINESS_IMPACT,
            metric_type=MetricType.GAUGE,
            unit="minutes",
            thresholds=ThresholdConfig(
                normal_max=2, warning_max=3, critical_max=5
            ),
            visualization="distribution_histogram"
        )
        
        return definitions
    
    async def record_metric(self, metric_id: str, value: float, 
                          dimensions: Optional[Dict[str, str]] = None,
                          metadata: Optional[Dict[str, Any]] = None):
        """Record a metric data point"""
        if metric_id not in self.metric_definitions:
            raise ValueError(f"Unknown metric: {metric_id}")
        
        # Create data point
        data_point = MetricDataPoint(
            metric_id=metric_id,
            value=value,
            dimensions=dimensions or {},
            metadata=metadata or {}
        )
        
        # Store data point
        self.metric_data[metric_id].append(data_point)
        
        # Check thresholds and generate alerts
        await self._check_thresholds(metric_id, value)
    
    async def _check_thresholds(self, metric_id: str, value: float):
        """Check if metric violates thresholds and generate alerts"""
        definition = self.metric_definitions[metric_id]
        severity = definition.thresholds.get_severity(value)
        
        if severity != AlertSeverity.INFO:
            # Generate alert
            alert = MetricAlert(
                alert_id=f"{metric_id}_{datetime.now().timestamp()}",
                metric_id=metric_id,
                metric_name=definition.name,
                severity=severity,
                value=value,
                threshold_violated=self._get_violated_threshold(definition, value),
                message=f"{definition.name} is {value}{definition.unit or ''} ({severity.value})"
            )
            
            self.active_alerts[alert.alert_id] = alert
            
            # Notify callbacks
            for callback in self.alert_callbacks:
                await callback(alert)
    
    def _get_violated_threshold(self, definition: MetricDefinition, value: float) -> str:
        """Get which threshold was violated"""
        thresholds = definition.thresholds
        
        if thresholds.critical_min and value < thresholds.critical_min:
            return f"below critical minimum ({thresholds.critical_min})"
        if thresholds.critical_max and value > thresholds.critical_max:
            return f"above critical maximum ({thresholds.critical_max})"
        if thresholds.warning_min and value < thresholds.warning_min:
            return f"below warning minimum ({thresholds.warning_min})"
        if thresholds.warning_max and value > thresholds.warning_max:
            return f"above warning maximum ({thresholds.warning_max})"
        
        return "unknown"
    
    def get_metric_summary(self, metric_id: str, 
                          time_range_minutes: int = 60) -> Optional[MetricSummary]:
        """Get summary statistics for a metric"""
        if metric_id not in self.metric_data or not self.metric_data[metric_id]:
            return None
        
        # Filter data points by time range
        cutoff_time = datetime.now() - timedelta(minutes=time_range_minutes)
        recent_data = [
            dp for dp in self.metric_data[metric_id]
            if dp.timestamp > cutoff_time
        ]
        
        if not recent_data:
            return None
        
        values = [dp.value for dp in recent_data]
        current_value = recent_data[-1].value
        
        # Calculate trend
        if len(values) > 2:
            first_half = np.mean(values[:len(values)//2])
            second_half = np.mean(values[len(values)//2:])
            if second_half > first_half * 1.05:
                trend = "increasing"
            elif second_half < first_half * 0.95:
                trend = "decreasing"
            else:
                trend = "stable"
        else:
            trend = "insufficient_data"
        
        # Get current severity
        definition = self.metric_definitions[metric_id]
        severity = definition.thresholds.get_severity(current_value)
        
        return MetricSummary(
            metric_id=metric_id,
            current_value=current_value,
            average=np.mean(values),
            min_value=np.min(values),
            max_value=np.max(values),
            percentile_50=np.percentile(values, 50),
            percentile_95=np.percentile(values, 95),
            percentile_99=np.percentile(values, 99),
            trend=trend,
            severity=severity,
            data_points=len(values),
            time_range=f"{time_range_minutes} minutes"
        )
    
    def get_dashboard_summary(self) -> Dict[str, Any]:
        """Get summary for all metrics by category"""
        summary = {}
        
        for category in MetricCategory:
            category_metrics = []
            
            for metric_id, definition in self.metric_definitions.items():
                if definition.category == category:
                    metric_summary = self.get_metric_summary(metric_id)
                    if metric_summary:
                        category_metrics.append({
                            "id": metric_id,
                            "name": definition.name,
                            "value": metric_summary.current_value,
                            "unit": definition.unit,
                            "severity": metric_summary.severity.value,
                            "trend": metric_summary.trend,
                            "visualization": definition.visualization
                        })
            
            if category_metrics:
                # Calculate category health
                severities = [m["severity"] for m in category_metrics]
                if any(s == "critical" for s in severities):
                    category_health = "critical"
                elif any(s == "warning" for s in severities):
                    category_health = "warning"
                else:
                    category_health = "healthy"
                
                summary[category.value] = {
                    "metrics": category_metrics,
                    "health": category_health,
                    "metric_count": len(category_metrics)
                }
        
        return summary
    
    def get_active_alerts(self, severity: Optional[AlertSeverity] = None) -> List[MetricAlert]:
        """Get active alerts, optionally filtered by severity"""
        alerts = list(self.active_alerts.values())
        
        if severity:
            alerts = [a for a in alerts if a.severity == severity]
        
        # Sort by timestamp (newest first)
        alerts.sort(key=lambda x: x.timestamp, reverse=True)
        
        return alerts
    
    def resolve_alert(self, alert_id: str):
        """Mark an alert as resolved"""
        if alert_id in self.active_alerts:
            self.active_alerts[alert_id].resolved = True
            self.active_alerts[alert_id].resolved_at = datetime.now()
    
    def add_alert_callback(self, callback: callable):
        """Add a callback for alert notifications"""
        self.alert_callbacks.append(callback)
    
    async def simulate_metrics(self):
        """Simulate metric data for demonstration"""
        import random
        
        while True:
            # Trust metrics
            await self.record_metric("trust_survey_score", 
                                   random.uniform(4.5, 6.8))
            await self.record_metric("confusion_level", 
                                   random.uniform(30, 75))
            
            # System performance
            await self.record_metric("system_health", 
                                   random.uniform(75, 98))
            await self.record_metric("response_time", 
                                   random.uniform(0.3, 2.5))
            await self.record_metric("ai_parts_running", 
                                   random.randint(20, 24))
            
            # Accuracy metrics
            await self.record_metric("product_accuracy", 
                                   random.uniform(60, 85))
            await self.record_metric("explanation_quality", 
                                   random.uniform(3.2, 4.8))
            
            # Operational metrics
            await self.record_metric("cost_per_conversation", 
                                   random.uniform(0.015, 0.045))
            await self.record_metric("memory_retention", 
                                   random.uniform(88, 98))
            
            # Safety metrics
            await self.record_metric("security_issues", 
                                   random.uniform(0, 4))
            await self.record_metric("fairness_score", 
                                   random.uniform(88, 98))
            
            # User behavior
            await self.record_metric("repeat_questions", 
                                   random.uniform(2, 12))
            await self.record_metric("abandonment_rate", 
                                   random.uniform(20, 45))
            
            # Technical health
            await self.record_metric("component_conflicts", 
                                   random.uniform(2, 8))
            await self.record_metric("loop_detection", 
                                   random.uniform(1, 6))
            
            # Business impact
            await self.record_metric("trust_conversion_correlation", 
                                   random.uniform(0.4, 0.85))
            await self.record_metric("time_to_resolution", 
                                   random.uniform(1, 4))
            
            await asyncio.sleep(5)  # Update every 5 seconds

# Example usage
if __name__ == "__main__":
    async def alert_handler(alert: MetricAlert):
        print(f"🚨 ALERT: {alert.message}")
    
    async def main():
        tracker = QualityMetricsTracker()
        tracker.add_alert_callback(alert_handler)
        
        # Start simulation
        simulation_task = asyncio.create_task(tracker.simulate_metrics())
        
        # Print dashboard summary every 30 seconds
        while True:
            await asyncio.sleep(30)
            summary = tracker.get_dashboard_summary()
            print("\n📊 Dashboard Summary:")
            print(json.dumps(summary, indent=2))
            
            # Show critical alerts
            critical_alerts = tracker.get_active_alerts(AlertSeverity.CRITICAL)
            if critical_alerts:
                print(f"\n🚨 Critical Alerts: {len(critical_alerts)}")
                for alert in critical_alerts[:5]:
                    print(f"  - {alert.metric_name}: {alert.value}")
    
    asyncio.run(main())