"""
Quality Metrics Service
Real-time tracking and alerting for all quality metrics
"""

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from typing import List, Dict, Optional, Any
import asyncio
import uvicorn
from datetime import datetime, timedelta
import json

from quality_metrics_tracker import (
    QualityMetricsTracker, MetricCategory, AlertSeverity, 
    MetricAlert, MetricSummary, MetricDataPoint
)

app = FastAPI(
    title="Quality Metrics Service",
    description="Real-time quality metrics tracking and alerting system",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://localhost:3001", "http://localhost:3002"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize metrics tracker
metrics_tracker = QualityMetricsTracker()

# WebSocket connections for real-time updates
websocket_connections: List[WebSocket] = []

# Alert history (in production, use database)
alert_history: List[MetricAlert] = []

async def alert_callback(alert: MetricAlert):
    """Handle new alerts"""
    # Add to history
    alert_history.append(alert)
    if len(alert_history) > 1000:  # Keep last 1000 alerts
        alert_history.pop(0)
    
    # Broadcast to WebSocket clients
    alert_data = {
        "type": "alert",
        "data": {
            "alert_id": alert.alert_id,
            "metric_id": alert.metric_id,
            "metric_name": alert.metric_name,
            "severity": alert.severity.value,
            "value": alert.value,
            "message": alert.message,
            "timestamp": alert.timestamp.isoformat()
        }
    }
    
    disconnected = []
    for websocket in websocket_connections:
        try:
            await websocket.send_json(alert_data)
        except Exception:
            disconnected.append(websocket)
    
    # Remove disconnected clients
    for ws in disconnected:
        websocket_connections.remove(ws)

# Register alert callback
metrics_tracker.add_alert_callback(alert_callback)

@app.on_event("startup")
async def startup_event():
    """Start background tasks on startup"""
    # Start metric simulation (for demo)
    asyncio.create_task(metrics_tracker.simulate_metrics())
    
    # Start periodic metric broadcast
    asyncio.create_task(broadcast_metrics_periodically())

async def broadcast_metrics_periodically():
    """Broadcast metric summaries periodically to WebSocket clients"""
    while True:
        await asyncio.sleep(5)  # Every 5 seconds
        
        if websocket_connections:
            # Get dashboard summary
            summary = metrics_tracker.get_dashboard_summary()
            
            message = {
                "type": "metrics_update",
                "data": summary
            }
            
            disconnected = []
            for websocket in websocket_connections:
                try:
                    await websocket.send_json(message)
                except Exception:
                    disconnected.append(websocket)
            
            # Remove disconnected clients
            for ws in disconnected:
                websocket_connections.remove(ws)

# API Endpoints

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "quality-metrics",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    }

@app.post("/metrics/{metric_id}")
async def record_metric(
    metric_id: str,
    value: float,
    dimensions: Optional[Dict[str, str]] = None,
    metadata: Optional[Dict[str, Any]] = None
):
    """Record a metric data point"""
    try:
        await metrics_tracker.record_metric(
            metric_id=metric_id,
            value=value,
            dimensions=dimensions,
            metadata=metadata
        )
        return {"success": True, "message": f"Metric {metric_id} recorded"}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/metrics/{metric_id}/summary")
async def get_metric_summary(
    metric_id: str,
    time_range_minutes: int = Query(default=60, ge=1, le=1440)
) -> Optional[MetricSummary]:
    """Get summary statistics for a specific metric"""
    summary = metrics_tracker.get_metric_summary(metric_id, time_range_minutes)
    if not summary:
        raise HTTPException(status_code=404, detail="No data found for metric")
    return summary

@app.get("/metrics/definitions")
async def get_metric_definitions():
    """Get all metric definitions"""
    definitions = {}
    for metric_id, definition in metrics_tracker.metric_definitions.items():
        definitions[metric_id] = {
            "id": definition.id,
            "name": definition.name,
            "description": definition.description,
            "category": definition.category.value,
            "type": definition.metric_type.value,
            "unit": definition.unit,
            "visualization": definition.visualization,
            "thresholds": {
                "normal_min": definition.thresholds.normal_min,
                "normal_max": definition.thresholds.normal_max,
                "warning_min": definition.thresholds.warning_min,
                "warning_max": definition.thresholds.warning_max,
                "critical_min": definition.thresholds.critical_min,
                "critical_max": definition.thresholds.critical_max
            }
        }
    return definitions

@app.get("/dashboard/summary")
async def get_dashboard_summary():
    """Get complete dashboard summary by category"""
    return metrics_tracker.get_dashboard_summary()

@app.get("/alerts/active")
async def get_active_alerts(severity: Optional[str] = None):
    """Get active alerts, optionally filtered by severity"""
    if severity:
        try:
            severity_enum = AlertSeverity(severity)
        except ValueError:
            raise HTTPException(status_code=400, detail="Invalid severity value")
    else:
        severity_enum = None
    
    alerts = metrics_tracker.get_active_alerts(severity_enum)
    return [
        {
            "alert_id": alert.alert_id,
            "metric_id": alert.metric_id,
            "metric_name": alert.metric_name,
            "severity": alert.severity.value,
            "value": alert.value,
            "threshold_violated": alert.threshold_violated,
            "message": alert.message,
            "timestamp": alert.timestamp.isoformat(),
            "resolved": alert.resolved
        }
        for alert in alerts
    ]

@app.get("/alerts/history")
async def get_alert_history(
    severity: Optional[str] = None,
    hours: int = Query(default=24, ge=1, le=168)
):
    """Get alert history"""
    cutoff_time = datetime.now() - timedelta(hours=hours)
    
    filtered_alerts = [
        alert for alert in alert_history
        if alert.timestamp > cutoff_time
    ]
    
    if severity:
        filtered_alerts = [
            alert for alert in filtered_alerts
            if alert.severity.value == severity
        ]
    
    # Sort by timestamp (newest first)
    filtered_alerts.sort(key=lambda x: x.timestamp, reverse=True)
    
    return [
        {
            "alert_id": alert.alert_id,
            "metric_id": alert.metric_id,
            "metric_name": alert.metric_name,
            "severity": alert.severity.value,
            "value": alert.value,
            "message": alert.message,
            "timestamp": alert.timestamp.isoformat()
        }
        for alert in filtered_alerts[:100]  # Limit to 100 most recent
    ]

@app.post("/alerts/{alert_id}/resolve")
async def resolve_alert(alert_id: str):
    """Mark an alert as resolved"""
    metrics_tracker.resolve_alert(alert_id)
    return {"success": True, "message": f"Alert {alert_id} resolved"}

@app.get("/metrics/by-category/{category}")
async def get_metrics_by_category(category: str):
    """Get all metrics for a specific category"""
    try:
        category_enum = MetricCategory(category)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid category")
    
    category_metrics = []
    for metric_id, definition in metrics_tracker.metric_definitions.items():
        if definition.category == category_enum:
            summary = metrics_tracker.get_metric_summary(metric_id)
            category_metrics.append({
                "id": metric_id,
                "name": definition.name,
                "description": definition.description,
                "current_value": summary.current_value if summary else None,
                "average": summary.average if summary else None,
                "trend": summary.trend if summary else "no_data",
                "severity": summary.severity.value if summary else "info",
                "unit": definition.unit,
                "visualization": definition.visualization
            })
    
    return {
        "category": category,
        "metrics": category_metrics,
        "count": len(category_metrics)
    }

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time metric updates"""
    await websocket.accept()
    websocket_connections.append(websocket)
    
    # Send initial dashboard state
    initial_data = {
        "type": "initial_state",
        "data": metrics_tracker.get_dashboard_summary()
    }
    await websocket.send_json(initial_data)
    
    try:
        while True:
            # Keep connection alive
            await websocket.receive_text()
    except WebSocketDisconnect:
        websocket_connections.remove(websocket)

@app.get("/", response_class=HTMLResponse)
async def root():
    """Simple dashboard viewer"""
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Quality Metrics Dashboard</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 20px; background-color: #f5f5f5; }
            .container { max-width: 1200px; margin: 0 auto; }
            .header { background-color: #333; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
            .category { background-color: white; border-radius: 8px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
            .category h2 { margin-top: 0; color: #333; }
            .metric { padding: 10px; margin: 10px 0; border-radius: 4px; display: flex; justify-content: space-between; align-items: center; }
            .metric.healthy { background-color: #d4edda; border: 1px solid #c3e6cb; }
            .metric.warning { background-color: #fff3cd; border: 1px solid #ffeeba; }
            .metric.critical { background-color: #f8d7da; border: 1px solid #f5c6cb; }
            .metric-name { font-weight: bold; }
            .metric-value { font-size: 1.2em; }
            .alert { background-color: #f8d7da; border: 1px solid #f5c6cb; padding: 10px; margin: 10px 0; border-radius: 4px; }
            .status { padding: 5px 10px; border-radius: 4px; color: white; font-weight: bold; }
            .status.healthy { background-color: #28a745; }
            .status.warning { background-color: #ffc107; }
            .status.critical { background-color: #dc3545; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>Quality Metrics Dashboard</h1>
                <p>Real-time monitoring of all quality metrics</p>
            </div>
            <div id="alerts"></div>
            <div id="metrics"></div>
        </div>
        
        <script>
            const ws = new WebSocket('ws://localhost:8005/ws');
            
            ws.onmessage = (event) => {
                const data = JSON.parse(event.data);
                
                if (data.type === 'alert') {
                    showAlert(data.data);
                } else if (data.type === 'metrics_update' || data.type === 'initial_state') {
                    updateDashboard(data.data);
                }
            };
            
            function showAlert(alert) {
                const alertsDiv = document.getElementById('alerts');
                const alertDiv = document.createElement('div');
                alertDiv.className = 'alert';
                alertDiv.innerHTML = `
                    <strong>${alert.severity.toUpperCase()}</strong>: ${alert.message}
                    <small>(${new Date(alert.timestamp).toLocaleTimeString()})</small>
                `;
                alertsDiv.insertBefore(alertDiv, alertsDiv.firstChild);
                
                // Keep only last 5 alerts
                while (alertsDiv.children.length > 5) {
                    alertsDiv.removeChild(alertsDiv.lastChild);
                }
            }
            
            function updateDashboard(data) {
                const metricsDiv = document.getElementById('metrics');
                metricsDiv.innerHTML = '';
                
                for (const [category, categoryData] of Object.entries(data)) {
                    const categoryDiv = document.createElement('div');
                    categoryDiv.className = 'category';
                    
                    const categoryTitle = category.replace(/_/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase());
                    categoryDiv.innerHTML = `
                        <h2>${categoryTitle} 
                            <span class="status ${categoryData.health}">${categoryData.health}</span>
                        </h2>
                    `;
                    
                    const metricsContainer = document.createElement('div');
                    
                    for (const metric of categoryData.metrics) {
                        const metricDiv = document.createElement('div');
                        metricDiv.className = `metric ${metric.severity === 'info' ? 'healthy' : metric.severity}`;
                        metricDiv.innerHTML = `
                            <div class="metric-name">${metric.name}</div>
                            <div class="metric-value">${metric.value.toFixed(2)}${metric.unit || ''}</div>
                        `;
                        metricsContainer.appendChild(metricDiv);
                    }
                    
                    categoryDiv.appendChild(metricsContainer);
                    metricsDiv.appendChild(categoryDiv);
                }
            }
        </script>
    </body>
    </html>
    """

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8005,
        reload=True,
        log_level="info"
    )