"""
Project Quality Service
Manages quality metrics and tracking at the project level
"""

from typing import Dict, List, Optional, Any, Tuple
from datetime import datetime, timedelta
from collections import defaultdict
import asyncio
import json

from project_models import (
    Project, ProjectStatus, Team, TeamMember, TeamMemberRole,
    ProjectQualitySnapshot, ProjectMetricsConfig, AnnotationDomain,
    GuidelineReference
)

# Import quality metrics from parent service
import sys
sys.path.append('../quality-metrics')
from quality_metrics_tracker import (
    QualityMetricsTracker, MetricDataPoint, MetricAlert,
    AlertSeverity, ThresholdConfig, MetricDefinition, MetricCategory
)
from guideline_based_metrics import GuidelineBasedMetrics, GuidelineMetricDefinition

class ProjectQualityService:
    """Service for managing quality metrics at the project level"""
    
    def __init__(self):
        # Core services
        self.metrics_tracker = QualityMetricsTracker()
        self.guideline_metrics = GuidelineBasedMetrics()
        
        # Project-specific storage
        self.project_metrics: Dict[str, Dict[str, List[MetricDataPoint]]] = defaultdict(lambda: defaultdict(list))
        self.project_alerts: Dict[str, List[MetricAlert]] = defaultdict(list)
        self.project_snapshots: Dict[str, List[ProjectQualitySnapshot]] = defaultdict(list)
        
        # Team performance tracking
        self.team_member_metrics: Dict[str, Dict[str, float]] = defaultdict(dict)
        
        # Alert callbacks by project
        self.project_alert_callbacks: Dict[str, List[callable]] = defaultdict(list)
    
    async def initialize_project_metrics(self, project: Project):
        """Initialize metrics tracking for a new project"""
        project_id = project.project_id
        
        # 1. Load domain-specific metrics from guidelines
        domain_metrics = self.guideline_metrics.get_domain_metrics(project.domain)
        
        # 2. Create project-specific metric definitions
        for guideline_metric in domain_metrics:
            # Create threshold config based on project quality targets
            threshold = ThresholdConfig(
                normal_min=guideline_metric.warning_threshold,
                normal_max=100.0 if "error" not in guideline_metric.name.lower() else guideline_metric.warning_threshold,
                warning_min=guideline_metric.critical_threshold,
                warning_max=guideline_metric.warning_threshold if "error" in guideline_metric.name.lower() else 100.0,
                critical_min=0.0,
                critical_max=guideline_metric.critical_threshold if "error" in guideline_metric.name.lower() else 100.0
            )
            
            # Create project-namespaced metric
            metric_def = MetricDefinition(
                id=f"{project_id}_{guideline_metric.metric_id}",
                name=f"[{project.project_name}] {guideline_metric.name}",
                description=guideline_metric.description,
                category=self._map_domain_to_category(project.domain),
                metric_type="percentage" if guideline_metric.measurement_type == "percentage" else "gauge",
                unit="%",
                thresholds=threshold,
                visualization="gauge_chart"
            )
            
            # Register with metrics tracker
            self.metrics_tracker.metric_definitions[metric_def.id] = metric_def
        
        # 3. Add custom project metrics
        for custom_metric in project.custom_metrics:
            threshold = ThresholdConfig(
                normal_min=custom_metric.warning_threshold,
                normal_max=100.0,
                warning_min=custom_metric.critical_threshold,
                warning_max=custom_metric.warning_threshold,
                critical_min=0.0,
                critical_max=custom_metric.critical_threshold
            )
            
            metric_def = MetricDefinition(
                id=f"{project_id}_{custom_metric.metric_id}",
                name=f"[{project.project_name}] {custom_metric.metric_name}",
                description=custom_metric.description,
                category=MetricCategory.ACCURACY_QUALITY,
                metric_type="percentage",
                unit="%",
                thresholds=threshold,
                visualization="gauge_chart"
            )
            
            self.metrics_tracker.metric_definitions[metric_def.id] = metric_def
        
        # 4. Set up alert callback for this project
        async def project_alert_handler(alert: MetricAlert):
            if alert.metric_id.startswith(project_id):
                self.project_alerts[project_id].append(alert)
                
                # Notify project-specific callbacks
                for callback in self.project_alert_callbacks[project_id]:
                    await callback(alert)
        
        self.metrics_tracker.add_alert_callback(project_alert_handler)
        
        print(f"✅ Initialized metrics for project {project.project_name} with {len(domain_metrics)} domain metrics")
    
    def _map_domain_to_category(self, domain: AnnotationDomain) -> MetricCategory:
        """Map annotation domain to metric category"""
        mapping = {
            AnnotationDomain.E_COMMERCE: MetricCategory.ACCURACY_QUALITY,
            AnnotationDomain.COMPUTER_VISION: MetricCategory.ACCURACY_QUALITY,
            AnnotationDomain.AUDIO_SPEECH: MetricCategory.ACCURACY_QUALITY,
            AnnotationDomain.AI_SAFETY: MetricCategory.SAFETY_COMPLIANCE,
            AnnotationDomain.TEXT_NLP: MetricCategory.ACCURACY_QUALITY,
            AnnotationDomain.MEDICAL: MetricCategory.SAFETY_COMPLIANCE,
            AnnotationDomain.FINANCIAL: MetricCategory.SAFETY_COMPLIANCE,
            AnnotationDomain.GENERAL: MetricCategory.ACCURACY_QUALITY
        }
        return mapping.get(domain, MetricCategory.ACCURACY_QUALITY)
    
    async def record_project_metric(self, project_id: str, metric_id: str, value: float,
                                  team_member_id: Optional[str] = None,
                                  metadata: Optional[Dict[str, Any]] = None):
        """Record a metric value for a specific project"""
        # Create project-namespaced metric ID
        full_metric_id = f"{project_id}_{metric_id}"
        
        # Add project and team member to dimensions
        dimensions = {
            "project_id": project_id,
            "metric_id": metric_id
        }
        if team_member_id:
            dimensions["team_member_id"] = team_member_id
        
        # Record with main metrics tracker
        await self.metrics_tracker.record_metric(
            metric_id=full_metric_id,
            value=value,
            dimensions=dimensions,
            metadata=metadata
        )
        
        # Store in project-specific storage
        data_point = MetricDataPoint(
            metric_id=metric_id,
            value=value,
            dimensions=dimensions,
            metadata=metadata or {}
        )
        self.project_metrics[project_id][metric_id].append(data_point)
        
        # Update team member metrics if applicable
        if team_member_id:
            self._update_team_member_metrics(team_member_id, metric_id, value)
    
    def _update_team_member_metrics(self, team_member_id: str, metric_id: str, value: float):
        """Update team member performance metrics"""
        key = f"{team_member_id}_{metric_id}_avg"
        
        if key not in self.team_member_metrics[team_member_id]:
            self.team_member_metrics[team_member_id][key] = value
            self.team_member_metrics[team_member_id][f"{key}_count"] = 1
        else:
            # Calculate running average
            count = self.team_member_metrics[team_member_id][f"{key}_count"]
            current_avg = self.team_member_metrics[team_member_id][key]
            new_avg = (current_avg * count + value) / (count + 1)
            
            self.team_member_metrics[team_member_id][key] = new_avg
            self.team_member_metrics[team_member_id][f"{key}_count"] = count + 1
    
    async def generate_project_quality_snapshot(self, project: Project) -> ProjectQualitySnapshot:
        """Generate a quality snapshot for a project"""
        project_id = project.project_id
        
        # Calculate scores for each quality dimension
        quality_scores = await self._calculate_quality_scores(project)
        
        # Get volume metrics
        volume_metrics = self._get_volume_metrics(project)
        
        # Get team performance metrics
        team_metrics = self._calculate_team_metrics(project)
        
        # Get custom metric scores
        custom_scores = {}
        for custom_metric in project.custom_metrics:
            metric_data = self.project_metrics[project_id].get(custom_metric.metric_id, [])
            if metric_data:
                recent_values = [dp.value for dp in metric_data[-100:]]  # Last 100 values
                custom_scores[custom_metric.metric_id] = sum(recent_values) / len(recent_values)
        
        # Get active alerts
        active_alerts = [
            alert.message for alert in self.project_alerts[project_id]
            if not alert.resolved
        ]
        
        # Identify quality issues
        quality_issues = []
        for metric_name, score in quality_scores.items():
            if score < 80:  # Below 80% is considered an issue
                quality_issues.append(f"{metric_name} is below target at {score:.1f}%")
        
        snapshot = ProjectQualitySnapshot(
            project_id=project_id,
            overall_quality_score=quality_scores["overall"],
            accuracy_score=quality_scores["accuracy"],
            completeness_score=quality_scores["completeness"],
            consistency_score=quality_scores["consistency"],
            timeliness_score=quality_scores["timeliness"],
            items_completed=volume_metrics["completed"],
            items_reviewed=volume_metrics["reviewed"],
            items_rejected=volume_metrics["rejected"],
            active_annotators=team_metrics["active_annotators"],
            average_annotator_quality=team_metrics["avg_quality"],
            inter_annotator_agreement_score=team_metrics.get("inter_agreement"),
            custom_metric_scores=custom_scores,
            active_alerts=active_alerts[:10],  # Limit to 10 most recent
            quality_issues=quality_issues
        )
        
        # Store snapshot
        self.project_snapshots[project_id].append(snapshot)
        
        return snapshot
    
    async def _calculate_quality_scores(self, project: Project) -> Dict[str, float]:
        """Calculate quality scores for all dimensions"""
        project_id = project.project_id
        scores = {}
        
        # Get all project metrics
        project_metric_ids = [
            mid for mid in self.metrics_tracker.metric_definitions.keys()
            if mid.startswith(project_id)
        ]
        
        # Calculate accuracy score
        accuracy_metrics = ["accuracy", "precision", "recall", "correct"]
        accuracy_values = []
        for metric_id in project_metric_ids:
            metric_def = self.metrics_tracker.metric_definitions[metric_id]
            if any(term in metric_def.name.lower() for term in accuracy_metrics):
                summary = self.metrics_tracker.get_metric_summary(metric_id)
                if summary:
                    accuracy_values.append(summary.current_value)
        
        scores["accuracy"] = sum(accuracy_values) / len(accuracy_values) if accuracy_values else 0.0
        
        # Calculate completeness score
        completeness_metrics = ["complete", "coverage", "filled"]
        completeness_values = []
        for metric_id in project_metric_ids:
            metric_def = self.metrics_tracker.metric_definitions[metric_id]
            if any(term in metric_def.name.lower() for term in completeness_metrics):
                summary = self.metrics_tracker.get_metric_summary(metric_id)
                if summary:
                    completeness_values.append(summary.current_value)
        
        scores["completeness"] = sum(completeness_values) / len(completeness_values) if completeness_values else 100.0
        
        # Calculate consistency score
        consistency_metrics = ["consistency", "agreement", "uniform"]
        consistency_values = []
        for metric_id in project_metric_ids:
            metric_def = self.metrics_tracker.metric_definitions[metric_id]
            if any(term in metric_def.name.lower() for term in consistency_metrics):
                summary = self.metrics_tracker.get_metric_summary(metric_id)
                if summary:
                    consistency_values.append(summary.current_value)
        
        scores["consistency"] = sum(consistency_values) / len(consistency_values) if consistency_values else 0.0
        
        # Calculate timeliness (based on project progress vs time elapsed)
        if project.is_active:
            time_elapsed_pct = ((datetime.now() - project.start_date).days / 
                               (project.end_date - project.start_date).days * 100)
            progress_pct = project.progress_percentage
            
            if progress_pct >= time_elapsed_pct:
                scores["timeliness"] = min(100.0, 100 + (progress_pct - time_elapsed_pct))
            else:
                scores["timeliness"] = max(0.0, 100 - (time_elapsed_pct - progress_pct))
        else:
            scores["timeliness"] = 100.0
        
        # Calculate overall score (weighted average)
        weights = {
            "accuracy": project.quality_targets.accuracy_target / 100,
            "completeness": project.quality_targets.completeness_target / 100,
            "consistency": project.quality_targets.consistency_target / 100,
            "timeliness": project.quality_targets.timeliness_target / 100
        }
        
        total_weight = sum(weights.values())
        scores["overall"] = sum(
            scores[metric] * weight / total_weight 
            for metric, weight in weights.items()
        )
        
        return scores
    
    def _get_volume_metrics(self, project: Project) -> Dict[str, int]:
        """Get volume-related metrics"""
        # In production, these would come from the annotation platform
        # For now, return based on project progress
        completed = project.completed_volume
        review_rate = 0.95  # 95% of items get reviewed
        rejection_rate = 0.03  # 3% rejection rate
        
        reviewed = int(completed * review_rate)
        rejected = int(reviewed * rejection_rate)
        
        return {
            "completed": completed,
            "reviewed": reviewed,
            "rejected": rejected
        }
    
    def _calculate_team_metrics(self, project: Project) -> Dict[str, Any]:
        """Calculate team performance metrics"""
        active_annotators = len(project.get_annotators())
        
        # Calculate average annotator quality
        annotator_qualities = []
        for annotator in project.get_annotators():
            member_key = f"{annotator.member_id}_accuracy_avg"
            if member_key in self.team_member_metrics.get(annotator.member_id, {}):
                annotator_qualities.append(
                    self.team_member_metrics[annotator.member_id][member_key]
                )
        
        avg_quality = sum(annotator_qualities) / len(annotator_qualities) if annotator_qualities else 0.0
        
        # Inter-annotator agreement (if dual annotation enabled)
        inter_agreement = None
        if project.requires_dual_annotation:
            # In production, calculate actual Cohen's Kappa
            # For now, simulate based on team quality
            inter_agreement = min(0.95, avg_quality / 100 + 0.1)
        
        return {
            "active_annotators": active_annotators,
            "avg_quality": avg_quality,
            "inter_agreement": inter_agreement
        }
    
    def get_project_metrics_summary(self, project_id: str) -> Dict[str, Any]:
        """Get comprehensive metrics summary for a project"""
        summary = {
            "project_id": project_id,
            "metrics": {},
            "alerts": {
                "total": len(self.project_alerts[project_id]),
                "active": len([a for a in self.project_alerts[project_id] if not a.resolved]),
                "by_severity": defaultdict(int)
            },
            "latest_snapshot": None,
            "trend_analysis": {}
        }
        
        # Get all project metrics
        for metric_id, data_points in self.project_metrics[project_id].items():
            if data_points:
                recent_values = [dp.value for dp in data_points[-100:]]
                summary["metrics"][metric_id] = {
                    "current": recent_values[-1],
                    "average": sum(recent_values) / len(recent_values),
                    "min": min(recent_values),
                    "max": max(recent_values),
                    "trend": self._calculate_trend(recent_values),
                    "data_points": len(data_points)
                }
        
        # Alert breakdown
        for alert in self.project_alerts[project_id]:
            summary["alerts"]["by_severity"][alert.severity.value] += 1
        
        # Latest snapshot
        if project_id in self.project_snapshots and self.project_snapshots[project_id]:
            latest = self.project_snapshots[project_id][-1]
            summary["latest_snapshot"] = {
                "timestamp": latest.timestamp.isoformat(),
                "overall_score": latest.overall_quality_score,
                "items_completed": latest.items_completed,
                "active_alerts_count": len(latest.active_alerts)
            }
        
        return summary
    
    def _calculate_trend(self, values: List[float]) -> str:
        """Calculate trend from a list of values"""
        if len(values) < 3:
            return "insufficient_data"
        
        # Simple trend calculation
        first_third = sum(values[:len(values)//3]) / (len(values)//3)
        last_third = sum(values[-len(values)//3:]) / (len(values)//3)
        
        if last_third > first_third * 1.05:
            return "improving"
        elif last_third < first_third * 0.95:
            return "declining"
        else:
            return "stable"
    
    def get_team_member_performance(self, project: Project, member_id: str) -> Dict[str, Any]:
        """Get performance metrics for a specific team member"""
        member = next((m for m in project.team.members if m.member_id == member_id), None)
        if not member:
            return {}
        
        performance = {
            "member_id": member_id,
            "name": member.name,
            "role": member.role.value,
            "metrics": {},
            "overall_score": 0.0
        }
        
        # Get all metrics for this member
        member_metrics = self.team_member_metrics.get(member_id, {})
        
        metric_scores = []
        for key, value in member_metrics.items():
            if key.endswith("_avg") and not key.endswith("_count"):
                metric_name = key.replace(f"{member_id}_", "").replace("_avg", "")
                performance["metrics"][metric_name] = {
                    "average": value,
                    "count": member_metrics.get(f"{key}_count", 0)
                }
                metric_scores.append(value)
        
        # Calculate overall score
        if metric_scores:
            performance["overall_score"] = sum(metric_scores) / len(metric_scores)
        
        return performance
    
    def generate_project_report(self, project: Project) -> Dict[str, Any]:
        """Generate comprehensive quality report for a project"""
        project_id = project.project_id
        
        report = {
            "project": {
                "id": project_id,
                "name": project.project_name,
                "client": project.client_name,
                "domain": project.domain.value,
                "status": project.status.value,
                "progress": f"{project.progress_percentage:.1f}%",
                "days_remaining": project.days_remaining
            },
            "quality": {},
            "team_performance": {},
            "alerts_summary": {},
            "recommendations": []
        }
        
        # Latest quality snapshot
        if project_id in self.project_snapshots and self.project_snapshots[project_id]:
            latest_snapshot = self.project_snapshots[project_id][-1]
            report["quality"] = {
                "overall_score": latest_snapshot.overall_quality_score,
                "accuracy": latest_snapshot.accuracy_score,
                "completeness": latest_snapshot.completeness_score,
                "consistency": latest_snapshot.consistency_score,
                "timeliness": latest_snapshot.timeliness_score,
                "items_completed": latest_snapshot.items_completed,
                "rejection_rate": (latest_snapshot.items_rejected / 
                                  latest_snapshot.items_reviewed * 100 
                                  if latest_snapshot.items_reviewed > 0 else 0)
            }
            
            # Check against targets
            if latest_snapshot.overall_quality_score < project.quality_targets.overall_quality_target:
                report["recommendations"].append(
                    f"Overall quality ({latest_snapshot.overall_quality_score:.1f}%) is below target "
                    f"({project.quality_targets.overall_quality_target}%). Consider additional training."
                )
        
        # Team performance
        for member in project.team.get_active_members():
            perf = self.get_team_member_performance(project, member.member_id)
            if perf:
                report["team_performance"][member.name] = {
                    "role": member.role.value,
                    "overall_score": perf["overall_score"],
                    "metrics_tracked": len(perf["metrics"])
                }
        
        # Alerts summary
        active_alerts = [a for a in self.project_alerts[project_id] if not a.resolved]
        report["alerts_summary"] = {
            "total_active": len(active_alerts),
            "critical": len([a for a in active_alerts if a.severity == AlertSeverity.CRITICAL]),
            "warning": len([a for a in active_alerts if a.severity == AlertSeverity.WARNING]),
            "most_recent": active_alerts[-5:] if active_alerts else []
        }
        
        # Generate recommendations based on data
        if report["alerts_summary"]["critical"] > 0:
            report["recommendations"].append(
                "Address critical quality alerts immediately to prevent further degradation."
            )
        
        if project.days_remaining < 7 and project.progress_percentage < 90:
            report["recommendations"].append(
                f"Project deadline approaching ({project.days_remaining} days) with only "
                f"{project.progress_percentage:.1f}% complete. Consider increasing capacity."
            )
        
        return report

# Example usage
if __name__ == "__main__":
    import asyncio
    from project_models import ProjectRepository
    
    async def test_project_quality():
        # Create service
        quality_service = ProjectQualityService()
        
        # Create sample project (from previous example)
        repo = ProjectRepository()
        
        # Get or create a project
        projects = repo.get_active_projects()
        if not projects:
            print("No active projects found. Please create a project first.")
            return
        
        project = projects[0]
        
        # Initialize metrics for project
        await quality_service.initialize_project_metrics(project)
        
        # Simulate some metric recordings
        for i in range(10):
            # Record consistency score
            await quality_service.record_project_metric(
                project_id=project.project_id,
                metric_id="ecom_consistency_score",
                value=90 + i * 0.5,
                team_member_id="TM-001"
            )
            
            # Record completeness
            await quality_service.record_project_metric(
                project_id=project.project_id,
                metric_id="ecom_completeness",
                value=95 + i * 0.3,
                team_member_id="TM-001"
            )
            
            await asyncio.sleep(0.1)
        
        # Generate quality snapshot
        snapshot = await quality_service.generate_project_quality_snapshot(project)
        print(f"\n📊 Quality Snapshot for {project.project_name}:")
        print(f"Overall Score: {snapshot.overall_quality_score:.1f}%")
        print(f"Items Completed: {snapshot.items_completed}")
        print(f"Active Alerts: {len(snapshot.active_alerts)}")
        
        # Get project summary
        summary = quality_service.get_project_metrics_summary(project.project_id)
        print(f"\n📈 Metrics Summary:")
        print(json.dumps(summary, indent=2, default=str))
        
        # Generate report
        report = quality_service.generate_project_report(project)
        print(f"\n📑 Project Report:")
        print(json.dumps(report, indent=2, default=str))
    
    # Run test
    asyncio.run(test_project_quality())