"""
Shared database utilities for Python services
Provides SQLAlchemy setup with type safety
"""

from sqlalchemy import create_engine, Column, String, Float, Integer, Boolean, DateTime, JSON, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.dialects.postgresql import UUID
from contextlib import contextmanager
from typing import Generator, Optional, Dict, Any
import uuid
import os
from datetime import datetime

Base = declarative_base()

# Database Models
class SkillDefinition(Base):
    __tablename__ = "skill_definitions"
    
    skill_id = Column(String(50), primary_key=True)
    skill_name = Column(String(200), nullable=False)
    skill_category = Column(String(100))
    parent_skill_id = Column(String(50))
    complexity_level = Column(Integer)  # 1-5
    typical_accuracy_range = Column(JSON)  # {min: 0.7, max: 0.95}
    required_training_tasks = Column(Integer)
    is_synthetic = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    will_be_replaced_by = Column(String(50))  # Real skill ID when available

class AIAgentContractDB(Base):
    __tablename__ = "ai_agent_contracts"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    agent_id = Column(String(20), unique=True, nullable=False)
    contract_json = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_active = Column(Boolean, default=True)

class HumanWorkerContractDB(Base):
    __tablename__ = "human_worker_contracts"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    worker_id = Column(String(20), unique=True, nullable=False)
    contract_json = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    is_active = Column(Boolean, default=True)

class TaskExecution(Base):
    __tablename__ = "task_executions"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    task_id = Column(String(100), unique=True, nullable=False)
    task_requirements = Column(JSON, nullable=False)
    routing_decision = Column(JSON)
    execution_results = Column(JSON)
    quality_metrics = Column(JSON)
    
    # Status tracking
    status = Column(String(50), default="pending")  # pending, in_progress, completed, failed
    created_at = Column(DateTime, default=datetime.utcnow)
    started_at = Column(DateTime)
    completed_at = Column(DateTime)
    
    # Performance
    total_cost = Column(Float)
    total_time_seconds = Column(Float)
    final_accuracy = Column(Float)

class RoutingPattern(Base):
    __tablename__ = "routing_patterns"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    pattern_key = Column(String(200), nullable=False)
    domain = Column(String(100))
    task_type = Column(String(100))
    routing_decision = Column(JSON, nullable=False)
    
    # Performance metrics
    success_rate = Column(Float)
    average_accuracy = Column(Float)
    average_cost = Column(Float)
    usage_count = Column(Integer, default=1)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    last_used = Column(DateTime, default=datetime.utcnow)

class PerformanceMetricDB(Base):
    __tablename__ = "performance_metrics"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    metric_name = Column(String(100), nullable=False)
    metric_value = Column(Float, nullable=False)
    dimensions = Column(JSON)  # {expert: "medical-extractor", domain: "medical"}
    service_id = Column(String(100))
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    # Indexes for fast queries
    __table_args__ = (
        {'postgresql_tablespace': 'pg_default'}
    )

# Database Manager
class DatabaseManager:
    def __init__(self, database_url: Optional[str] = None):
        self.database_url = database_url or os.getenv(
            'DATABASE_URL', 
            'postgresql://user:pass@localhost:5432/agentic_quality'
        )
        self.engine = create_engine(self.database_url, echo=False)
        self.SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=self.engine)
        
    def create_tables(self):
        """Create all tables"""
        Base.metadata.create_all(bind=self.engine)
        
    @contextmanager
    def get_session(self) -> Generator[Session, None, None]:
        """Get database session with automatic cleanup"""
        session = self.SessionLocal()
        try:
            yield session
            session.commit()
        except Exception:
            session.rollback()
            raise
        finally:
            session.close()
    
    def health_check(self) -> Dict[str, Any]:
        """Check database connectivity"""
        try:
            with self.get_session() as session:
                session.execute("SELECT 1")
                return {
                    "status": "healthy",
                    "database_url": self.database_url.split('@')[1] if '@' in self.database_url else "local",
                    "timestamp": datetime.utcnow()
                }
        except Exception as e:
            return {
                "status": "unhealthy",
                "error": str(e),
                "timestamp": datetime.utcnow()
            }

# Repository Pattern for Type-Safe Database Operations
from typing import TypeVar, Generic, Type, List
from contracts import AIAgentContract, HumanWorkerContract

T = TypeVar('T')

class BaseRepository(Generic[T]):
    def __init__(self, db_manager: DatabaseManager, model_class: Type[Base]):
        self.db_manager = db_manager
        self.model_class = model_class
    
    def create(self, entity: T) -> T:
        with self.db_manager.get_session() as session:
            db_entity = self.model_class(**entity.dict())
            session.add(db_entity)
            session.flush()
            return entity
    
    def get_by_id(self, entity_id: str) -> Optional[T]:
        with self.db_manager.get_session() as session:
            db_entity = session.query(self.model_class).filter(
                self.model_class.id == entity_id
            ).first()
            return self._to_pydantic(db_entity) if db_entity else None
    
    def get_all(self, limit: int = 100) -> List[T]:
        with self.db_manager.get_session() as session:
            db_entities = session.query(self.model_class).limit(limit).all()
            return [self._to_pydantic(db_entity) for db_entity in db_entities]
    
    def update(self, entity_id: str, updates: Dict[str, Any]) -> Optional[T]:
        with self.db_manager.get_session() as session:
            db_entity = session.query(self.model_class).filter(
                self.model_class.id == entity_id
            ).first()
            if db_entity:
                for key, value in updates.items():
                    setattr(db_entity, key, value)
                session.flush()
                return self._to_pydantic(db_entity)
            return None
    
    def delete(self, entity_id: str) -> bool:
        with self.db_manager.get_session() as session:
            db_entity = session.query(self.model_class).filter(
                self.model_class.id == entity_id
            ).first()
            if db_entity:
                session.delete(db_entity)
                return True
            return False
    
    def _to_pydantic(self, db_entity: Base) -> Optional[T]:
        """Override in subclasses for proper conversion"""
        return None

class AIAgentRepository(BaseRepository[AIAgentContract]):
    def __init__(self, db_manager: DatabaseManager):
        super().__init__(db_manager, AIAgentContractDB)
    
    def _to_pydantic(self, db_entity: AIAgentContractDB) -> Optional[AIAgentContract]:
        if db_entity:
            return AIAgentContract(**db_entity.contract_json)
        return None
    
    def create(self, contract: AIAgentContract) -> AIAgentContract:
        with self.db_manager.get_session() as session:
            db_contract = AIAgentContractDB(
                agent_id=contract.agent_id,
                contract_json=contract.dict()
            )
            session.add(db_contract)
            session.flush()
            return contract
    
    def get_by_agent_id(self, agent_id: str) -> Optional[AIAgentContract]:
        with self.db_manager.get_session() as session:
            db_entity = session.query(AIAgentContractDB).filter(
                AIAgentContractDB.agent_id == agent_id,
                AIAgentContractDB.is_active == True
            ).first()
            return self._to_pydantic(db_entity) if db_entity else None
    
    def find_by_skills(self, skill_ids: List[str]) -> List[AIAgentContract]:
        """Find agents with specific skills"""
        with self.db_manager.get_session() as session:
            # Query agents whose primary_skills contain any of the skill_ids
            agents = session.query(AIAgentContractDB).filter(
                AIAgentContractDB.is_active == True
            ).all()
            
            matching_agents = []
            for agent_db in agents:
                contract = self._to_pydantic(agent_db)
                if contract:
                    agent_skills = {skill.skill_id for skill in contract.primary_skills}
                    if any(skill_id in agent_skills for skill_id in skill_ids):
                        matching_agents.append(contract)
            
            return matching_agents

class HumanWorkerRepository(BaseRepository[HumanWorkerContract]):
    def __init__(self, db_manager: DatabaseManager):
        super().__init__(db_manager, HumanWorkerContractDB)
    
    def _to_pydantic(self, db_entity: HumanWorkerContractDB) -> Optional[HumanWorkerContract]:
        if db_entity:
            return HumanWorkerContract(**db_entity.contract_json)
        return None
    
    def create(self, contract: HumanWorkerContract) -> HumanWorkerContract:
        with self.db_manager.get_session() as session:
            db_contract = HumanWorkerContractDB(
                worker_id=contract.worker_id,
                contract_json=contract.dict()
            )
            session.add(db_contract)
            session.flush()
            return contract

class RoutingPatternRepository:
    def __init__(self, db_manager: DatabaseManager):
        self.db_manager = db_manager
    
    def store_pattern(self, pattern_key: str, routing_decision: Dict[str, Any], 
                     domain: str, task_type: str) -> None:
        with self.db_manager.get_session() as session:
            existing = session.query(RoutingPattern).filter(
                RoutingPattern.pattern_key == pattern_key
            ).first()
            
            if existing:
                existing.usage_count += 1
                existing.last_used = datetime.utcnow()
            else:
                pattern = RoutingPattern(
                    pattern_key=pattern_key,
                    domain=domain,
                    task_type=task_type,
                    routing_decision=routing_decision
                )
                session.add(pattern)
    
    def get_patterns(self, domain: str, task_type: Optional[str] = None) -> List[Dict[str, Any]]:
        with self.db_manager.get_session() as session:
            query = session.query(RoutingPattern).filter(
                RoutingPattern.domain == domain
            )
            
            if task_type:
                query = query.filter(RoutingPattern.task_type == task_type)
            
            patterns = query.order_by(RoutingPattern.last_used.desc()).limit(10).all()
            
            return [
                {
                    "pattern_key": p.pattern_key,
                    "routing_decision": p.routing_decision,
                    "success_rate": p.success_rate,
                    "usage_count": p.usage_count
                }
                for p in patterns
            ]

class PerformanceRepository:
    def __init__(self, db_manager: DatabaseManager):
        self.db_manager = db_manager
    
    def store_metric(self, metric_name: str, metric_value: float, 
                    dimensions: Dict[str, str], service_id: str) -> None:
        with self.db_manager.get_session() as session:
            metric = PerformanceMetricDB(
                metric_name=metric_name,
                metric_value=metric_value,
                dimensions=dimensions,
                service_id=service_id
            )
            session.add(metric)
    
    def get_metrics(self, metric_name: str, dimensions: Optional[Dict[str, str]] = None,
                   limit: int = 100) -> List[Dict[str, Any]]:
        with self.db_manager.get_session() as session:
            query = session.query(PerformanceMetricDB).filter(
                PerformanceMetricDB.metric_name == metric_name
            )
            
            if dimensions:
                for key, value in dimensions.items():
                    query = query.filter(
                        PerformanceMetricDB.dimensions[key].astext == value
                    )
            
            metrics = query.order_by(
                PerformanceMetricDB.timestamp.desc()
            ).limit(limit).all()
            
            return [
                {
                    "metric_name": m.metric_name,
                    "metric_value": m.metric_value,
                    "dimensions": m.dimensions,
                    "timestamp": m.timestamp
                }
                for m in metrics
            ]

# Global database manager instance
db_manager = DatabaseManager()

# Repository instances
ai_agent_repo = AIAgentRepository(db_manager)
human_worker_repo = HumanWorkerRepository(db_manager)
routing_pattern_repo = RoutingPatternRepository(db_manager)
performance_repo = PerformanceRepository(db_manager)