"""
Contract Enforcement Service
Ensures AI agents follow their quality contracts with real-time monitoring and automated enforcement
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Optional, Any, Set
import numpy as np
import asyncio
import uvicorn
from datetime import datetime, timedelta
import json
from enum import Enum
import uuid
from collections import defaultdict
import logging

# Import shared contracts
import sys
sys.path.append('../shared')
from contracts import (
    AIAgentContract, QualityMetrics, ServiceHealth, 
    APIResponse, PerformanceMetric, ExpertOutput
)

app = FastAPI(
    title="Contract Enforcement Service",
    description="Real-time quality contract enforcement for AI agents",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://localhost:3002", "http://localhost:3003"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ViolationType(str, Enum):
    SLA_BREACH = "SLA_BREACH"
    QUALITY_BREACH = "QUALITY_BREACH"
    PERFORMANCE_BREACH = "PERFORMANCE_BREACH"
    AVAILABILITY_BREACH = "AVAILABILITY_BREACH"

class Severity(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"

class ActionType(str, Enum):
    PAUSE_AGENT = "PAUSE_AGENT"
    REDUCE_LOAD = "REDUCE_LOAD"
    ESCALATE_TO_HUMAN = "ESCALATE_TO_HUMAN"
    REQUEST_RETRAINING = "REQUEST_RETRAINING"
    TERMINATE_CONTRACT = "TERMINATE_CONTRACT"

class ContractViolation:
    def __init__(self, agent_id: str, violation_type: ViolationType, 
                 contract_field: str, expected_value: Any, actual_value: Any,
                 severity: Severity = Severity.MEDIUM):
        self.violation_id = str(uuid.uuid4())
        self.agent_id = agent_id
        self.violation_type = violation_type
        self.contract_field = contract_field
        self.expected_value = expected_value
        self.actual_value = actual_value
        self.severity = severity
        self.timestamp = datetime.now()
        self.auto_remediation = True
        self.resolved = False

class EnforcementAction:
    def __init__(self, agent_id: str, action_type: ActionType, 
                 triggered_by: ContractViolation):
        self.action_id = str(uuid.uuid4())
        self.agent_id = agent_id
        self.action_type = action_type
        self.triggered_by = triggered_by
        self.executed_at = datetime.now()
        self.success = False
        self.impact = ""

class ContractComplianceStatus:
    def __init__(self, agent_id: str):
        self.agent_id = agent_id
        self.overall_compliance = 100.0
        self.sla_compliance = 100.0
        self.quality_compliance = 100.0
        self.performance_compliance = 100.0
        self.active_violations: List[ContractViolation] = []
        self.last_checked = datetime.now()

class ContractEnforcementEngine:
    def __init__(self):
        # Agent contract storage
        self.agent_contracts: Dict[str, AIAgentContract] = {}
        
        # Violation tracking
        self.violations: Dict[str, List[ContractViolation]] = defaultdict(list)
        self.enforcement_actions: List[EnforcementAction] = []
        
        # Performance metrics storage
        self.agent_metrics: Dict[str, Dict[str, List[float]]] = defaultdict(lambda: defaultdict(list))
        
        # Real-time monitoring
        self.monitoring_tasks: Dict[str, asyncio.Task] = {}
        self.paused_agents: Set[str] = set()
        
        # WebSocket connections for real-time updates
        self.websocket_connections: Set[WebSocket] = set()
        
        # Initialize enforcement engine (will be called by startup event)
        self.initialized = False

    async def initialize_engine(self):
        """Initialize the contract enforcement engine"""
        logger.info("🚀 Initializing Contract Enforcement Engine...")
        
        # Load existing contracts (mock data)
        await self.load_mock_contracts()
        
        # Start background monitoring tasks
        asyncio.create_task(self.periodic_compliance_check())
        asyncio.create_task(self.cleanup_old_violations())
        
        logger.info("✅ Contract Enforcement Engine initialized successfully!")

    async def load_mock_contracts(self):
        """Load mock agent contracts for demonstration"""
        mock_contracts = [
            {
                "agent_id": "AG-001-MED",
                "agent_type": "specialized_extractor",
                "version": "2.1.0",
                "provider": "MedVision Corp",
                "deployment_type": "cloud_api",
                "primary_skills": [
                    {
                        "skill_id": "IMG-001-MED",
                        "accuracy": 0.95,
                        "speed_items_per_hour": 120,
                        "confidence_calibration": 0.92
                    }
                ],
                "supported_domains": ["medical"],
                "performance_guarantees": {"accuracy": 0.95, "precision": 0.92, "recall": 0.94},
                "cpu_cores": 4,
                "memory_gb": 8,
                "gpu_required": True,
                "availability_sla": 0.99,
                "response_time_ms": 500,
                "throughput_per_minute": 120,
                "price_per_1k_items": 0.05,
                "contract_start": datetime.now() - timedelta(days=30),
                "contract_end": datetime.now() + timedelta(days=335)
            },
            {
                "agent_id": "AG-002-DOC",
                "agent_type": "validator",
                "version": "3.0.1",
                "provider": "DocIntel AI",
                "deployment_type": "cloud_api",
                "primary_skills": [
                    {
                        "skill_id": "IMG-001-MED",
                        "accuracy": 0.95,
                        "speed_items_per_hour": 120,
                        "confidence_calibration": 0.92
                    }
                ],
                "supported_domains": ["document"],
                "performance_guarantees": {"accuracy": 0.92, "precision": 0.90, "recall": 0.93},
                "cpu_cores": 2,
                "memory_gb": 4,
                "gpu_required": False,
                "availability_sla": 0.995,
                "response_time_ms": 200,
                "throughput_per_minute": 300,
                "price_per_1k_items": 0.02,
                "contract_start": datetime.now() - timedelta(days=60),
                "contract_end": datetime.now() + timedelta(days=305)
            },
            {
                "agent_id": "AG-003-VIS",
                "agent_type": "aggregator",
                "version": "1.8.2",
                "provider": "VisionAI Labs",
                "deployment_type": "hybrid",
                "primary_skills": [
                    {
                        "skill_id": "IMG-001-MED",
                        "accuracy": 0.95,
                        "speed_items_per_hour": 120,
                        "confidence_calibration": 0.92
                    }
                ],
                "supported_domains": ["image"],
                "performance_guarantees": {"accuracy": 0.88, "precision": 0.87, "recall": 0.89},
                "cpu_cores": 6,
                "memory_gb": 12,
                "gpu_required": True,
                "availability_sla": 0.98,
                "response_time_ms": 800,
                "throughput_per_minute": 80,
                "price_per_1k_items": 0.08,
                "contract_start": datetime.now() - timedelta(days=15),
                "contract_end": datetime.now() + timedelta(days=350)
            }
        ]
        
        for contract_data in mock_contracts:
            try:
                contract = AIAgentContract(**contract_data)
                self.agent_contracts[contract.agent_id] = contract
                
                # Start monitoring for this agent
                await self.start_agent_monitoring(contract.agent_id)
                
                logger.info(f"✅ Loaded contract for agent {contract.agent_id}")
            except Exception as e:
                logger.error(f"❌ Failed to load mock contract: {e}")

    async def register_agent_contract(self, contract: AIAgentContract) -> Dict[str, Any]:
        """Register a new agent contract with validation"""
        try:
            # Store contract
            self.agent_contracts[contract.agent_id] = contract
            
            # Start monitoring
            await self.start_agent_monitoring(contract.agent_id)
            
            logger.info(f"📝 Registered contract for agent {contract.agent_id}")
            
            return {
                "success": True,
                "agent_id": contract.agent_id,
                "message": "Contract registered successfully",
                "monitoring_started": True
            }
            
        except Exception as e:
            logger.error(f"❌ Contract registration failed: {e}")
            return {
                "success": False,
                "error": str(e),
                "violations": []
            }

    async def start_agent_monitoring(self, agent_id: str):
        """Start real-time monitoring for an agent"""
        if agent_id in self.monitoring_tasks:
            # Cancel existing monitoring task
            self.monitoring_tasks[agent_id].cancel()
        
        # Start new monitoring task
        self.monitoring_tasks[agent_id] = asyncio.create_task(
            self.monitor_agent_performance(agent_id)
        )
        
        logger.info(f"📊 Started monitoring for agent {agent_id}")

    async def monitor_agent_performance(self, agent_id: str):
        """Continuously monitor agent performance against contract"""
        try:
            while agent_id in self.agent_contracts:
                await asyncio.sleep(30)  # Check every 30 seconds
                
                if agent_id in self.paused_agents:
                    continue  # Skip monitoring for paused agents
                
                # Simulate performance metrics (in real system, get from monitoring)
                await self.simulate_agent_metrics(agent_id)
                
                # Check contract compliance
                violations = await self.check_contract_compliance(agent_id)
                
                if violations:
                    logger.warning(f"⚠️ Contract violations detected for {agent_id}: {len(violations)}")
                    
                    # Store violations
                    self.violations[agent_id].extend(violations)
                    
                    # Trigger enforcement actions
                    for violation in violations:
                        await self.trigger_enforcement_action(violation)
                
        except asyncio.CancelledError:
            logger.info(f"🛑 Monitoring stopped for agent {agent_id}")
        except Exception as e:
            logger.error(f"❌ Monitoring error for agent {agent_id}: {e}")

    async def simulate_agent_metrics(self, agent_id: str):
        """Simulate agent performance metrics for demonstration"""
        import random
        
        # Simulate realistic performance metrics with occasional violations
        base_response_time = 200 if agent_id == "AG-002-DOC" else (500 if agent_id == "AG-001-MED" else 800)
        base_accuracy = 0.92 if agent_id == "AG-002-DOC" else (0.95 if agent_id == "AG-001-MED" else 0.88)
        
        # Add some random variation
        response_time = base_response_time * random.uniform(0.8, 1.4)
        accuracy = base_accuracy * random.uniform(0.92, 1.02)
        availability = random.uniform(0.97, 1.0)
        
        # Occasionally simulate violations for demonstration
        if random.random() < 0.1:  # 10% chance of violation
            response_time *= random.uniform(1.5, 3.0)  # Spike in response time
        
        if random.random() < 0.05:  # 5% chance of quality drop
            accuracy *= random.uniform(0.8, 0.9)  # Drop in accuracy
        
        # Store metrics
        self.agent_metrics[agent_id]["response_time_ms"].append(response_time)
        self.agent_metrics[agent_id]["accuracy"].append(accuracy)
        self.agent_metrics[agent_id]["availability"].append(availability)
        
        # Keep only recent metrics (last 100 data points)
        for metric_type in self.agent_metrics[agent_id]:
            if len(self.agent_metrics[agent_id][metric_type]) > 100:
                self.agent_metrics[agent_id][metric_type] = self.agent_metrics[agent_id][metric_type][-100:]

    async def check_contract_compliance(self, agent_id: str) -> List[ContractViolation]:
        """Check if agent is complying with its contract"""
        if agent_id not in self.agent_contracts:
            return []
        
        contract = self.agent_contracts[agent_id]
        violations = []
        
        # Get recent metrics
        metrics = self.agent_metrics[agent_id]
        
        if not metrics:
            return violations
        
        # Check response time SLA
        if metrics["response_time_ms"]:
            avg_response_time = np.mean(metrics["response_time_ms"][-10:])  # Last 10 measurements
            if avg_response_time > contract.response_time_ms:
                severity = Severity.HIGH if avg_response_time > contract.response_time_ms * 2 else Severity.MEDIUM
                violations.append(ContractViolation(
                    agent_id=agent_id,
                    violation_type=ViolationType.SLA_BREACH,
                    contract_field="response_time_ms",
                    expected_value=contract.response_time_ms,
                    actual_value=avg_response_time,
                    severity=severity
                ))
        
        # Check accuracy requirements
        if metrics["accuracy"]:
            avg_accuracy = np.mean(metrics["accuracy"][-10:])
            expected_accuracy = contract.performance_guarantees.get("accuracy", 0.9)
            if avg_accuracy < expected_accuracy:
                severity = Severity.CRITICAL if avg_accuracy < expected_accuracy * 0.8 else Severity.HIGH
                violations.append(ContractViolation(
                    agent_id=agent_id,
                    violation_type=ViolationType.QUALITY_BREACH,
                    contract_field="accuracy",
                    expected_value=expected_accuracy,
                    actual_value=avg_accuracy,
                    severity=severity
                ))
        
        # Check availability SLA
        if metrics["availability"]:
            avg_availability = np.mean(metrics["availability"][-10:])
            if avg_availability < contract.availability_sla:
                severity = Severity.CRITICAL if avg_availability < contract.availability_sla * 0.9 else Severity.HIGH
                violations.append(ContractViolation(
                    agent_id=agent_id,
                    violation_type=ViolationType.AVAILABILITY_BREACH,
                    contract_field="availability_sla",
                    expected_value=contract.availability_sla,
                    actual_value=avg_availability,
                    severity=severity
                ))
        
        return violations

    async def trigger_enforcement_action(self, violation: ContractViolation):
        """Trigger appropriate enforcement action for a violation"""
        try:
            # Determine action based on violation severity and type
            action_type = self.determine_enforcement_action(violation)
            
            # Create enforcement action
            action = EnforcementAction(
                agent_id=violation.agent_id,
                action_type=action_type,
                triggered_by=violation
            )
            
            # Execute the action
            success = await self.execute_enforcement_action(action)
            action.success = success
            
            # Store action
            self.enforcement_actions.append(action)
            
            # Broadcast to WebSocket clients
            await self.broadcast_enforcement_action(action)
            
            logger.info(f"🚨 Executed {action_type} for agent {violation.agent_id} due to {violation.violation_type}")
            
        except Exception as e:
            logger.error(f"❌ Failed to execute enforcement action: {e}")

    def determine_enforcement_action(self, violation: ContractViolation) -> ActionType:
        """Determine appropriate enforcement action based on violation"""
        if violation.severity == Severity.CRITICAL:
            return ActionType.PAUSE_AGENT
        elif violation.severity == Severity.HIGH:
            if violation.violation_type == ViolationType.QUALITY_BREACH:
                return ActionType.REQUEST_RETRAINING
            else:
                return ActionType.REDUCE_LOAD
        elif violation.severity == Severity.MEDIUM:
            return ActionType.ESCALATE_TO_HUMAN
        else:
            return ActionType.ESCALATE_TO_HUMAN

    async def execute_enforcement_action(self, action: EnforcementAction) -> bool:
        """Execute the enforcement action"""
        try:
            if action.action_type == ActionType.PAUSE_AGENT:
                self.paused_agents.add(action.agent_id)
                action.impact = "Agent paused from receiving new tasks"
                
            elif action.action_type == ActionType.REDUCE_LOAD:
                # Simulate load reduction (in real system, update load balancer)
                action.impact = "Agent load reduced to 50% capacity"
                
            elif action.action_type == ActionType.ESCALATE_TO_HUMAN:
                # Simulate human escalation (in real system, create support ticket)
                action.impact = "Violation escalated to human operations team"
                
            elif action.action_type == ActionType.REQUEST_RETRAINING:
                # Simulate retraining request (in real system, trigger ML pipeline)
                action.impact = "Retraining request submitted to ML team"
                
            elif action.action_type == ActionType.TERMINATE_CONTRACT:
                # Simulate contract termination
                if action.agent_id in self.agent_contracts:
                    del self.agent_contracts[action.agent_id]
                action.impact = "Agent contract terminated"
            
            return True
            
        except Exception as e:
            logger.error(f"❌ Failed to execute {action.action_type}: {e}")
            return False

    async def get_compliance_status(self, agent_id: Optional[str] = None) -> List[ContractComplianceStatus]:
        """Get compliance status for agents"""
        statuses = []
        
        agents = [agent_id] if agent_id else list(self.agent_contracts.keys())
        
        for aid in agents:
            if aid not in self.agent_contracts:
                continue
                
            status = ContractComplianceStatus(aid)
            
            # Get recent violations
            recent_violations = [
                v for v in self.violations[aid] 
                if v.timestamp > datetime.now() - timedelta(hours=24) and not v.resolved
            ]
            status.active_violations = recent_violations
            
            # Calculate compliance scores
            if self.agent_metrics[aid]:
                contract = self.agent_contracts[aid]
                metrics = self.agent_metrics[aid]
                
                # SLA compliance (response time)
                if metrics["response_time_ms"]:
                    avg_response = np.mean(metrics["response_time_ms"][-20:])
                    status.sla_compliance = min(100, max(0, (1 - (avg_response - contract.response_time_ms) / contract.response_time_ms) * 100))
                
                # Quality compliance (accuracy)
                if metrics["accuracy"]:
                    avg_accuracy = np.mean(metrics["accuracy"][-20:])
                    expected_accuracy = contract.performance_guarantees.get("accuracy", 0.9)
                    status.quality_compliance = min(100, (avg_accuracy / expected_accuracy) * 100)
                
                # Availability compliance
                if metrics["availability"]:
                    avg_availability = np.mean(metrics["availability"][-20:])
                    status.performance_compliance = min(100, (avg_availability / contract.availability_sla) * 100)
                
                # Overall compliance (weighted average)
                status.overall_compliance = (
                    status.sla_compliance * 0.3 +
                    status.quality_compliance * 0.4 +
                    status.performance_compliance * 0.3
                )
            
            statuses.append(status)
        
        return statuses

    async def get_recent_violations(self, agent_id: Optional[str] = None, 
                                  severity: Optional[str] = None, 
                                  limit: int = 50) -> List[Dict[str, Any]]:
        """Get recent contract violations"""
        all_violations = []
        
        # Collect violations from all agents or specific agent
        if agent_id:
            all_violations.extend(self.violations.get(agent_id, []))
        else:
            for violations in self.violations.values():
                all_violations.extend(violations)
        
        # Filter by severity if specified
        if severity:
            all_violations = [v for v in all_violations if v.severity == severity]
        
        # Sort by timestamp (most recent first)
        all_violations.sort(key=lambda x: x.timestamp, reverse=True)
        
        # Limit results
        all_violations = all_violations[:limit]
        
        # Convert to dict format
        return [
            {
                "violation_id": v.violation_id,
                "agent_id": v.agent_id,
                "violation_type": v.violation_type,
                "contract_field": v.contract_field,
                "expected_value": v.expected_value,
                "actual_value": v.actual_value,
                "severity": v.severity,
                "timestamp": v.timestamp.isoformat(),
                "auto_remediation": v.auto_remediation,
                "resolved": v.resolved
            }
            for v in all_violations
        ]

    async def get_enforcement_history(self, agent_id: Optional[str] = None, 
                                    limit: int = 100) -> List[Dict[str, Any]]:
        """Get enforcement action history"""
        actions = self.enforcement_actions
        
        # Filter by agent if specified
        if agent_id:
            actions = [a for a in actions if a.agent_id == agent_id]
        
        # Sort by execution time (most recent first)
        actions.sort(key=lambda x: x.executed_at, reverse=True)
        
        # Limit results
        actions = actions[:limit]
        
        # Convert to dict format
        return [
            {
                "action_id": a.action_id,
                "agent_id": a.agent_id,
                "action_type": a.action_type,
                "executed_at": a.executed_at.isoformat(),
                "success": a.success,
                "impact": a.impact,
                "triggered_by": {
                    "violation_id": a.triggered_by.violation_id,
                    "violation_type": a.triggered_by.violation_type,
                    "severity": a.triggered_by.severity
                }
            }
            for a in actions
        ]

    async def broadcast_enforcement_action(self, action: EnforcementAction):
        """Broadcast enforcement action to WebSocket clients"""
        if not self.websocket_connections:
            return
        
        message = {
            "type": "enforcement_action",
            "payload": {
                "action_id": action.action_id,
                "agent_id": action.agent_id,
                "action_type": action.action_type,
                "executed_at": action.executed_at.isoformat(),
                "success": action.success,
                "impact": action.impact
            }
        }
        
        # Send to all connected clients
        disconnected = set()
        for websocket in self.websocket_connections:
            try:
                await websocket.send_text(json.dumps(message))
            except Exception:
                disconnected.add(websocket)
        
        # Remove disconnected clients
        self.websocket_connections -= disconnected

    async def periodic_compliance_check(self):
        """Periodic background task to check overall compliance"""
        while True:
            try:
                await asyncio.sleep(300)  # Run every 5 minutes
                
                logger.info("🔍 Running periodic compliance check...")
                
                # Generate compliance summary
                total_agents = len(self.agent_contracts)
                if total_agents > 0:
                    compliance_statuses = await self.get_compliance_status()
                    avg_compliance = np.mean([s.overall_compliance for s in compliance_statuses])
                    
                    active_violations = sum(len(s.active_violations) for s in compliance_statuses)
                    
                    logger.info(f"📊 Compliance Summary: {avg_compliance:.1f}% avg, {active_violations} active violations")
                
            except Exception as e:
                logger.error(f"❌ Periodic compliance check failed: {e}")

    async def cleanup_old_violations(self):
        """Clean up old resolved violations"""
        while True:
            try:
                await asyncio.sleep(3600)  # Run every hour
                
                cutoff_time = datetime.now() - timedelta(days=7)  # Keep violations for 7 days
                
                for agent_id in self.violations:
                    old_violations = [
                        v for v in self.violations[agent_id]
                        if v.timestamp < cutoff_time and v.resolved
                    ]
                    
                    for violation in old_violations:
                        self.violations[agent_id].remove(violation)
                
                # Clean up old enforcement actions
                self.enforcement_actions = [
                    a for a in self.enforcement_actions
                    if a.executed_at > cutoff_time
                ]
                
                logger.info("🧹 Cleaned up old violations and enforcement actions")
                
            except Exception as e:
                logger.error(f"❌ Cleanup task failed: {e}")

# Global enforcement engine instance
enforcement_engine = ContractEnforcementEngine()

@app.on_event("startup")
async def startup_event():
    """Initialize the enforcement engine on startup"""
    if not enforcement_engine.initialized:
        await enforcement_engine.initialize_engine()
        enforcement_engine.initialized = True

# API Endpoints

@app.get("/health", response_model=ServiceHealth)
async def health_check():
    return ServiceHealth(
        service_id="contract-enforcement",
        status="healthy",
        version="1.0.0",
        uptime_seconds=0,
        last_check=datetime.now()
    )

@app.post("/contracts/register")
async def register_agent_contract(contract: AIAgentContract):
    """Register a new agent contract"""
    result = await enforcement_engine.register_agent_contract(contract)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result)
    return result

@app.get("/contracts/compliance-status")
async def get_compliance_status():
    """Get compliance status for all agents"""
    statuses = await enforcement_engine.get_compliance_status()
    return [
        {
            "agent_id": s.agent_id,
            "overall_compliance": s.overall_compliance,
            "sla_compliance": s.sla_compliance,
            "quality_compliance": s.quality_compliance,
            "performance_compliance": s.performance_compliance,
            "active_violations": len(s.active_violations),
            "last_checked": s.last_checked.isoformat()
        }
        for s in statuses
    ]

@app.get("/contracts/agents/{agent_id}/compliance")
async def get_agent_compliance(agent_id: str):
    """Get compliance status for specific agent"""
    statuses = await enforcement_engine.get_compliance_status(agent_id)
    if not statuses:
        raise HTTPException(status_code=404, detail="Agent not found")
    
    status = statuses[0]
    return {
        "agent_id": status.agent_id,
        "overall_compliance": status.overall_compliance,
        "sla_compliance": status.sla_compliance,
        "quality_compliance": status.quality_compliance,
        "performance_compliance": status.performance_compliance,
        "active_violations": [
            {
                "violation_id": v.violation_id,
                "violation_type": v.violation_type,
                "severity": v.severity,
                "contract_field": v.contract_field,
                "expected_value": v.expected_value,
                "actual_value": v.actual_value,
                "timestamp": v.timestamp.isoformat()
            }
            for v in status.active_violations
        ],
        "last_checked": status.last_checked.isoformat()
    }

@app.get("/contracts/violations")
async def get_recent_violations(agent_id: Optional[str] = None, 
                               severity: Optional[str] = None, 
                               limit: int = 50):
    """Get recent contract violations"""
    return await enforcement_engine.get_recent_violations(agent_id, severity, limit)

@app.get("/contracts/enforcement/history")
async def get_enforcement_history(agent_id: Optional[str] = None, limit: int = 100):
    """Get enforcement action history"""
    return await enforcement_engine.get_enforcement_history(agent_id, limit)

@app.get("/contracts/analytics")
async def get_contract_analytics(time_range: str = "24h"):
    """Get contract performance analytics"""
    # Calculate analytics based on time range
    if time_range == "1h":
        cutoff = datetime.now() - timedelta(hours=1)
    elif time_range == "7d":
        cutoff = datetime.now() - timedelta(days=7)
    elif time_range == "30d":
        cutoff = datetime.now() - timedelta(days=30)
    else:  # 24h default
        cutoff = datetime.now() - timedelta(days=1)
    
    # Get recent violations
    all_violations = []
    for violations in enforcement_engine.violations.values():
        all_violations.extend([v for v in violations if v.timestamp > cutoff])
    
    # Calculate metrics
    total_agents = len(enforcement_engine.agent_contracts)
    violation_count = len(all_violations)
    
    violations_by_type = defaultdict(int)
    for violation in all_violations:
        violations_by_type[violation.violation_type] += 1
    
    # Top violators
    violator_counts = defaultdict(int)
    for violation in all_violations:
        violator_counts[violation.agent_id] += 1
    
    top_violators = [
        {"agentId": agent_id, "violationCount": count}
        for agent_id, count in sorted(violator_counts.items(), key=lambda x: x[1], reverse=True)[:5]
    ]
    
    # Enforcement effectiveness (mock calculation)
    total_actions = len([a for a in enforcement_engine.enforcement_actions if a.executed_at > cutoff])
    successful_actions = len([a for a in enforcement_engine.enforcement_actions if a.executed_at > cutoff and a.success])
    enforcement_effectiveness = (successful_actions / total_actions * 100) if total_actions > 0 else 100
    
    # Overall compliance rate
    if total_agents > 0:
        compliance_statuses = await enforcement_engine.get_compliance_status()
        overall_compliance_rate = np.mean([s.overall_compliance for s in compliance_statuses])
    else:
        overall_compliance_rate = 100
    
    return {
        "overallComplianceRate": overall_compliance_rate,
        "violationsByType": dict(violations_by_type),
        "topViolators": top_violators,
        "enforcementEffectiveness": enforcement_effectiveness,
        "costImpact": violation_count * 50.0  # Mock cost calculation
    }

@app.websocket("/contracts/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time contract enforcement updates"""
    await websocket.accept()
    enforcement_engine.websocket_connections.add(websocket)
    
    try:
        while True:
            # Keep connection alive
            await websocket.receive_text()
    except WebSocketDisconnect:
        enforcement_engine.websocket_connections.discard(websocket)

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8004,
        reload=True,
        log_level="info"
    )