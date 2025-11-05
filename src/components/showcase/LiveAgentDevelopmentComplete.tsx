import React, { useState, useEffect, useRef } from 'react';
import {
  FileText,
  Code,
  Cpu,
  Flask,
  CheckCircle,
  Edit,
  RotateCcw,
  Play,
  Pause,
  MessageSquare,
  Zap,
  Box,
  Clock,
  User,
  Terminal,
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

// Define the complete story stages
type StoryStage = 
  | 'initializing'
  | 'analyzing_requirements'
  | 'researching_sota'
  | 'designing_architecture'
  | 'human_review_architecture'
  | 'writing_specs'
  | 'human_review_specs'
  | 'generating_frontend'
  | 'human_feedback_frontend'
  | 'generating_backend'
  | 'testing'
  | 'final_review'
  | 'deployment';

interface StoryStep {
  stage: StoryStage;
  title: string;
  description: string;
  content: string;
  duration: number; // milliseconds
  requiresHumanInput?: boolean;
  humanPrompt?: string;
}

// Complete story with all steps
const storySteps: StoryStep[] = [
  {
    stage: 'initializing',
    title: 'Initializing AI Agents',
    description: 'Spinning up specialized AI agents for agent creation...',
    content: `$ agenticquality create-agent --requirement "wash-trading-detection"

[INFO] Initializing Agentic Quality Platform v2.0
[INFO] Loading requirement: "Detect wash trading patterns in cryptocurrency"
[INFO] Spinning up AI agent cluster...

✓ Research Agent initialized
✓ Architecture Agent initialized  
✓ Code Generation Agent initialized
✓ Testing Agent initialized
✓ Human Collaboration Interface ready

[SUCCESS] All systems operational. Beginning agent creation...`,
    duration: 4000
  },
  {
    stage: 'analyzing_requirements',
    title: 'Analyzing Requirements',
    description: 'Extracting functional and non-functional requirements...',
    content: `
=== REQUIREMENT ANALYSIS ===

Analyzing: "Detect wash trading patterns in cryptocurrency transactions"

Extracted Requirements:
1. ✓ Real-time transaction monitoring capability
2. ✓ Graph-based pattern detection algorithms
3. ✓ 95%+ accuracy on known wash trading patterns
4. ✓ <500ms latency per transaction analysis
5. ✓ API integration with major exchanges
6. ✓ Compliance with regulatory requirements

Technical Constraints:
- Must handle 10,000+ transactions/second
- Support for Ethereum, Bitcoin, and major altcoins
- GDPR and financial privacy compliance
- 99.9% uptime requirement

[ANALYSIS COMPLETE] Proceeding to research phase...`,
    duration: 5000
  },
  {
    stage: 'researching_sota',
    title: 'Researching State-of-the-Art',
    description: 'Searching academic papers, GitHub repos, and industry solutions...',
    content: `
=== AI RESEARCH PHASE ===

Searching academic databases...
> Found 47 relevant papers on arXiv
> Top paper: "Graph Neural Networks for Cryptocurrency Fraud Detection" (2024)
> Citations: 89 | Accuracy: 97.3%

Analyzing GitHub repositories...
> Repository: bitcoin-graph-analysis (★1,234)
> Last updated: 2 days ago
> License: MIT
> Test coverage: 87%

Evaluating commercial solutions...
> Elliptic API - 94.5% accuracy, $10K/month
> Chainalysis - 96.2% accuracy, Enterprise pricing
> CipherTrace - 93.8% accuracy, $5K/month

Benchmarking performance...
> Dataset: Elliptic Bitcoin Dataset (203K transactions)
> Best open-source: 91.2% accuracy
> Best commercial: 96.2% accuracy
> Best academic: 97.3% accuracy (requires custom implementation)

[RESEARCH COMPLETE] Recommendation: Hybrid approach using GNN + Elliptic API`,
    duration: 6000
  },
  {
    stage: 'designing_architecture',
    title: 'Designing System Architecture',
    description: 'Creating detailed system design and component architecture...',
    content: `# System Architecture Design

## Overview
Hybrid wash trading detection system combining Graph Neural Networks with commercial APIs

## Core Components

### 1. Data Ingestion Layer
\`\`\`python
class DataIngestionService:
    def __init__(self):
        self.kafka_consumer = KafkaConsumer('crypto-transactions')
        self.rate_limiter = RateLimiter(max_qps=10000)
        
    async def ingest_transaction(self, tx: Transaction):
        # Validate and normalize transaction data
        validated_tx = self.validate(tx)
        
        # Send to processing pipeline
        await self.pipeline.process(validated_tx)
\`\`\`

### 2. Graph Construction Module
\`\`\`python
class TransactionGraph:
    def __init__(self):
        self.graph = nx.DiGraph()
        self.embeddings = {}
        
    def add_transaction(self, tx: Transaction):
        # Add nodes for addresses
        self.graph.add_node(tx.from_addr, 
                          type='wallet',
                          first_seen=tx.timestamp)
        self.graph.add_node(tx.to_addr,
                          type='wallet')
        
        # Add edge with transaction metadata
        self.graph.add_edge(tx.from_addr, tx.to_addr,
                          amount=tx.amount,
                          timestamp=tx.timestamp,
                          tx_hash=tx.hash)
        
        # Update graph embeddings
        self.update_embeddings()
\`\`\`

### 3. GNN Detection Engine
\`\`\`python
class WashTradingGNN(torch.nn.Module):
    def __init__(self, input_dim=128, hidden_dim=256):
        super().__init__()
        self.conv1 = SAGEConv(input_dim, hidden_dim)
        self.conv2 = SAGEConv(hidden_dim, hidden_dim)
        self.conv3 = SAGEConv(hidden_dim, 128)
        self.classifier = nn.Linear(128, 1)
        
    def forward(self, x, edge_index):
        x = F.relu(self.conv1(x, edge_index))
        x = F.dropout(x, p=0.2, training=self.training)
        x = F.relu(self.conv2(x, edge_index))
        x = F.dropout(x, p=0.2, training=self.training)
        x = self.conv3(x, edge_index)
        return torch.sigmoid(self.classifier(x))
\`\`\`

[ARCHITECTURE READY] Awaiting human review...`,
    duration: 8000,
    requiresHumanInput: true,
    humanPrompt: 'Review the architecture design. Any changes needed?'
  },
  {
    stage: 'human_review_architecture',
    title: 'Human Review - Architecture',
    description: 'Human architect reviewing and providing feedback...',
    content: `
=== HUMAN REVIEW SESSION ===

Reviewer: Senior Architect
Time: 14:32 UTC

FEEDBACK:
✓ Graph construction approach looks solid
✓ GNN architecture is appropriate for the task

⚠ SUGGESTED CHANGES:
1. Add Redis caching layer for frequently accessed wallets
2. Implement circuit breaker pattern for API calls
3. Add monitoring/observability hooks

HUMAN INPUT: "Add Redis caching and implement circuit breaker for Elliptic API"

[AI RESPONSE] Understood. Updating architecture...

### Added: Redis Caching Layer
\`\`\`python
class CacheService:
    def __init__(self):
        self.redis = redis.Redis(host='localhost', port=6379)
        self.ttl = 3600  # 1 hour cache
        
    async def get_wallet_history(self, address: str):
        cached = self.redis.get(f"wallet:{address}")
        if cached:
            return json.loads(cached)
        return None
\`\`\`

### Added: Circuit Breaker
\`\`\`python
class EllipticAPIClient:
    def __init__(self):
        self.circuit_breaker = CircuitBreaker(
            failure_threshold=5,
            recovery_timeout=60,
            expected_exception=APIException
        )
        
    @circuit_breaker
    async def check_address(self, address: str):
        return await self.elliptic_api.analyze(address)
\`\`\`

[CHANGES APPLIED] Proceeding to specifications...`,
    duration: 7000
  },
  {
    stage: 'writing_specs',
    title: 'Writing Technical Specifications',
    description: 'Generating detailed API specs and documentation...',
    content: `# Technical Specifications

## API Specification

### POST /api/v1/analyze/transaction
Analyzes a single transaction for wash trading patterns

#### Request
\`\`\`yaml
Content-Type: application/json
Authorization: Bearer <token>

{
  "transaction_hash": "0xabc123...",
  "from_address": "0x742d35Cc...",
  "to_address": "0x5aAeb605...",
  "amount": "1000.50",
  "timestamp": "2024-01-15T10:30:00Z",
  "network": "ethereum"
}
\`\`\`

#### Response
\`\`\`yaml
{
  "analysis_id": "ana_123456",
  "wash_trading_score": 0.87,
  "confidence": 0.92,
  "risk_level": "high",
  "patterns_detected": [
    "circular_transaction",
    "rapid_succession",
    "price_manipulation"
  ],
  "related_addresses": [
    "0x123...",
    "0x456..."
  ],
  "recommendation": "flag_for_review",
  "processing_time_ms": 234
}
\`\`\`

## Database Schema

\`\`\`sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tx_hash VARCHAR(66) UNIQUE NOT NULL,
    from_address VARCHAR(42) NOT NULL,
    to_address VARCHAR(42) NOT NULL,
    amount DECIMAL(36, 18) NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL,
    network VARCHAR(20) NOT NULL,
    wash_score DECIMAL(3, 2),
    confidence DECIMAL(3, 2),
    patterns JSONB,
    analyzed_at TIMESTAMPTZ DEFAULT NOW(),
    
    INDEX idx_addresses (from_address, to_address),
    INDEX idx_timestamp (timestamp DESC),
    INDEX idx_wash_score (wash_score DESC)
);

CREATE TABLE address_clusters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cluster_id VARCHAR(100) NOT NULL,
    addresses TEXT[],
    risk_score DECIMAL(3, 2),
    last_activity TIMESTAMPTZ,
    metadata JSONB,
    
    INDEX idx_cluster (cluster_id),
    INDEX idx_risk (risk_score DESC)
);
\`\`\`

## Performance Requirements
- Latency: p50 < 200ms, p99 < 500ms
- Throughput: 10,000 TPS minimum
- Accuracy: >95% precision, >92% recall
- Availability: 99.9% uptime SLA

[SPECIFICATIONS COMPLETE] Ready for implementation...`,
    duration: 6000,
    requiresHumanInput: true,
    humanPrompt: 'Approve technical specifications?'
  },
  {
    stage: 'human_review_specs',
    title: 'Human Review - Specifications',
    description: 'Technical lead reviewing specifications...',
    content: `
=== HUMAN REVIEW ===

Reviewer: Technical Lead
Review Time: 14:45 UTC

✓ API design follows REST best practices
✓ Database schema is properly indexed
✓ Performance targets are realistic

FEEDBACK:
"Looks good. Please add GraphQL endpoint for real-time subscriptions"

[AI RESPONSE] Adding GraphQL specification...

### GraphQL Subscription
\`\`\`graphql
type Subscription {
  transactionAnalysis(
    addresses: [String!]
    minRiskScore: Float
  ): TransactionAnalysisUpdate!
}

type TransactionAnalysisUpdate {
  transactionHash: String!
  washTradingScore: Float!
  confidence: Float!
  riskLevel: RiskLevel!
  timestamp: DateTime!
}

enum RiskLevel {
  LOW
  MEDIUM
  HIGH
  CRITICAL
}
\`\`\`

[SPECS APPROVED] Starting code generation...`,
    duration: 5000
  },
  {
    stage: 'generating_frontend',
    title: 'Generating Frontend Code',
    description: 'AI agents writing React components and UI...',
    content: `// Frontend Generation in Progress...

import React, { useState, useEffect } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';
import { TransactionGraph } from '@/components/TransactionGraph';
import { RiskIndicator } from '@/components/RiskIndicator';

export const WashTradingMonitor: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTx, setSelectedTx] = useState<string | null>(null);
  const { subscribe, unsubscribe } = useWebSocket();
  
  useEffect(() => {
    const subscription = subscribe('transaction-analysis', (data) => {
      if (data.washTradingScore > 0.7) {
        // Flag high-risk transactions
        setTransactions(prev => [...prev, {
          ...data,
          flagged: true,
          timestamp: new Date()
        }]);
        
        // Send alert notification
        notifyRiskTeam(data);
      }
    });
    
    return () => unsubscribe(subscription);
  }, []);
  
  const analyzeTransaction = async (txHash: string) => {
    try {
      const response = await fetch('/api/v1/analyze/transaction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${getAuthToken()}\`
        },
        body: JSON.stringify({ transaction_hash: txHash })
      });
      
      const analysis = await response.json();
      
      // Update UI with analysis results
      updateTransactionView(analysis);
      
      // Visualize in graph
      renderGraphVisualization(analysis);
      
    } catch (error) {
      console.error('Analysis failed:', error);
      showErrorNotification('Failed to analyze transaction');
    }
  };
  
  return (
    <div className="wash-trading-monitor">
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <TransactionGraph 
            transactions={transactions}
            onSelectTransaction={setSelectedTx}
            highlightSuspicious={true}
          />
        </div>
        
        <div className="risk-panel">
          <RiskIndicator 
            transactions={transactions}
            threshold={0.7}
          />
          
          {selectedTx && (
            <TransactionDetails 
              txHash={selectedTx}
              onAnalyze={analyzeTransaction}
            />
          )}
        </div>
      </div>
      
      <AlertsPanel 
        alerts={transactions.filter(tx => tx.flagged)}
        onReview={handleReview}
      />
    </div>
  );
};

[FRONTEND COMPLETE] 2,847 lines generated. Awaiting feedback...`,
    duration: 7000,
    requiresHumanInput: true,
    humanPrompt: 'Review the frontend implementation. Any UI/UX improvements?'
  },
  {
    stage: 'human_feedback_frontend',
    title: 'Human Feedback - Frontend',
    description: 'UX designer providing feedback on interface...',
    content: `
=== UX REVIEW ===

Reviewer: Senior UX Designer
Review Time: 14:52 UTC

FEEDBACK:
✓ Clean component structure
✓ Real-time updates working well
✓ Graph visualization is intuitive

IMPROVEMENTS REQUESTED:
1. Add dark mode support
2. Include transaction timeline view
3. Add export functionality for reports

HUMAN INPUT: "Add dark mode and timeline view. Reports can be phase 2"

[AI RESPONSE] Implementing requested changes...

// Adding Dark Mode Support
\`\`\`tsx
import { useTheme } from '@/contexts/ThemeContext';

export const WashTradingMonitor: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className={\`monitor \${theme === 'dark' ? 'dark-mode' : ''}\`}>
      <ThemeToggle onToggle={toggleTheme} />
      {/* ... rest of component */}
    </div>
  );
};
\`\`\`

// Adding Timeline View
\`\`\`tsx
export const TransactionTimeline: React.FC<TimelineProps> = ({ 
  transactions,
  timeRange = '24h' 
}) => {
  const groupedByHour = groupTransactionsByTime(transactions, timeRange);
  
  return (
    <div className="timeline-container">
      {groupedByHour.map((group, idx) => (
        <TimelineSegment 
          key={idx}
          time={group.time}
          transactions={group.transactions}
          riskLevel={calculateGroupRisk(group)}
        />
      ))}
    </div>
  );
};
\`\`\`

[CHANGES APPLIED] Moving to backend implementation...`,
    duration: 6000
  },
  {
    stage: 'generating_backend',
    title: 'Generating Backend Services',
    description: 'Creating API endpoints, database models, and ML pipeline...',
    content: `# Backend Service Generation

## FastAPI Application
\`\`\`python
from fastapi import FastAPI, HTTPException, Depends
from fastapi.security import HTTPBearer
import asyncio
from typing import List, Optional
import torch
from models import WashTradingGNN
from database import get_db_session

app = FastAPI(title="Wash Trading Detection API")
security = HTTPBearer()

# Load pre-trained model
model = WashTradingGNN.load_pretrained("models/wash_trading_v2.3.pt")
model.eval()

@app.post("/api/v1/analyze/transaction")
async def analyze_transaction(
    tx: TransactionRequest,
    token: str = Depends(security),
    db = Depends(get_db_session)
):
    """Analyze a single transaction for wash trading patterns"""
    
    # Validate authentication
    if not validate_token(token):
        raise HTTPException(status_code=401, detail="Invalid token")
    
    # Check cache first
    cached_result = await redis_client.get(f"tx:{tx.transaction_hash}")
    if cached_result:
        return json.loads(cached_result)
    
    # Build transaction graph
    graph = await build_local_graph(tx, db, depth=3)
    
    # Extract features
    node_features = extract_node_features(graph)
    edge_index = get_edge_index(graph)
    
    # Run GNN inference
    with torch.no_grad():
        predictions = model(node_features, edge_index)
        wash_score = float(predictions[0].item())
    
    # Pattern detection
    patterns = detect_trading_patterns(graph, tx)
    
    # Risk assessment
    risk_level = calculate_risk_level(wash_score, patterns)
    
    # Build response
    result = {
        "analysis_id": generate_analysis_id(),
        "wash_trading_score": wash_score,
        "confidence": calculate_confidence(graph, predictions),
        "risk_level": risk_level,
        "patterns_detected": patterns,
        "related_addresses": find_related_addresses(graph, tx),
        "recommendation": get_recommendation(wash_score, risk_level),
        "processing_time_ms": int((time.time() - start_time) * 1000)
    }
    
    # Cache result
    await redis_client.setex(
        f"tx:{tx.transaction_hash}",
        3600,
        json.dumps(result)
    )
    
    # Store in database
    await store_analysis(db, tx, result)
    
    # Send to monitoring
    await send_to_monitoring(result)
    
    return result

@app.websocket("/ws/subscribe")
async def websocket_endpoint(websocket: WebSocket):
    """Real-time transaction monitoring via WebSocket"""
    await websocket.accept()
    
    try:
        # Subscribe to transaction stream
        async for transaction in transaction_stream():
            analysis = await analyze_transaction_async(transaction)
            
            if analysis["wash_trading_score"] > 0.5:
                await websocket.send_json({
                    "type": "high_risk_alert",
                    "data": analysis
                })
    except WebSocketDisconnect:
        await unsubscribe_client(websocket)
\`\`\`

## ML Pipeline
\`\`\`python
class WashTradingPipeline:
    def __init__(self):
        self.preprocessor = TransactionPreprocessor()
        self.feature_extractor = GraphFeatureExtractor()
        self.model = WashTradingGNN()
        self.postprocessor = ResultPostprocessor()
        
    async def process_batch(self, transactions: List[Transaction]):
        # Parallel preprocessing
        processed = await asyncio.gather(*[
            self.preprocessor.process(tx) for tx in transactions
        ])
        
        # Build graph batch
        graph_batch = self.build_graph_batch(processed)
        
        # Extract features in parallel
        features = self.feature_extractor.extract_batch(graph_batch)
        
        # Model inference
        predictions = self.model.predict_batch(features)
        
        # Post-process results
        results = self.postprocessor.process_batch(
            predictions, 
            transactions,
            graph_batch
        )
        
        return results
\`\`\`

[BACKEND COMPLETE] 4,532 lines generated. Running tests...`,
    duration: 8000
  },
  {
    stage: 'testing',
    title: 'Running Automated Tests',
    description: 'Executing test suites and performance benchmarks...',
    content: `
=== AUTOMATED TESTING ===

Running Unit Tests...
✓ test_transaction_validation ... passed (0.03s)
✓ test_graph_construction ... passed (0.12s)
✓ test_feature_extraction ... passed (0.08s)
✓ test_model_inference ... passed (0.45s)
✓ test_pattern_detection ... passed (0.21s)
✓ test_api_endpoints ... passed (0.67s)
✓ test_websocket_connection ... passed (0.34s)
✓ test_cache_operations ... passed (0.15s)
✓ test_database_operations ... passed (0.89s)

Unit Tests: 156 passed, 0 failed

Running Integration Tests...
✓ test_end_to_end_analysis ... passed (2.34s)
✓ test_high_volume_processing ... passed (5.67s)
✓ test_concurrent_requests ... passed (3.21s)
✓ test_circuit_breaker ... passed (1.45s)
✓ test_graceful_degradation ... passed (2.11s)

Integration Tests: 42 passed, 0 failed

Running Performance Benchmarks...
> Latency Test (1000 requests):
  - p50: 187ms ✓ (target: <200ms)
  - p95: 423ms ✓ (target: <500ms)
  - p99: 489ms ✓ (target: <500ms)

> Throughput Test:
  - Sustained: 12,450 TPS ✓ (target: >10,000)
  - Peak: 18,230 TPS

> Accuracy Test (Elliptic Dataset):
  - Precision: 96.3% ✓ (target: >95%)
  - Recall: 93.8% ✓ (target: >92%)
  - F1 Score: 95.0%

> Memory Test:
  - Baseline: 1.2GB
  - Under load: 3.8GB
  - No memory leaks detected ✓

[ALL TESTS PASSED] System ready for final review...`,
    duration: 6000
  },
  {
    stage: 'final_review',
    title: 'Final Review & Approval',
    description: 'Stakeholder review and sign-off...',
    content: `
=== FINAL REVIEW SESSION ===

Participants:
- Product Owner
- Technical Lead  
- Security Officer
- Compliance Officer

CHECKLIST:
✓ All functional requirements met
✓ Performance targets achieved
✓ Security audit passed
✓ Compliance requirements satisfied
✓ Documentation complete
✓ Monitoring/alerting configured
✓ Rollback plan prepared

APPROVAL STATUS:
- Product Owner: APPROVED ✓
- Technical Lead: APPROVED ✓
- Security: APPROVED with conditions*
- Compliance: APPROVED ✓

*Security Condition: Enable audit logging for all high-risk detections

[FINAL APPROVAL GRANTED] Ready for deployment...`,
    duration: 4000
  },
  {
    stage: 'deployment',
    title: 'Deploying to Production',
    description: 'Rolling out to production environment...',
    content: `
=== PRODUCTION DEPLOYMENT ===

$ kubectl apply -f k8s/wash-trading-detector.yaml

namespace/wash-trading created
deployment.apps/wash-trading-api created
service/wash-trading-api created
ingress.networking.k8s.io/wash-trading-api created
horizontalpodautoscaler.autoscaling/wash-trading-api created

Deployment Status:
✓ Docker images pushed to registry
✓ Kubernetes manifests applied
✓ Database migrations completed
✓ Redis cache warmed up
✓ Load balancer configured
✓ SSL certificates provisioned
✓ Monitoring dashboards created
✓ Alerts configured in PagerDuty

Health Check:
> GET https://api.wash-trading.ai/health
< 200 OK
< {
<   "status": "healthy",
<   "version": "1.0.0",
<   "model_version": "2.3",
<   "uptime": "42s"
< }

Performance Metrics (First 5 minutes):
- Requests processed: 3,847
- Average latency: 192ms
- Error rate: 0.0%
- Cache hit rate: 34%

🎉 DEPLOYMENT SUCCESSFUL! 🎉

Wash Trading Detection Agent v1.0.0 is now live!
Dashboard: https://dashboard.wash-trading.ai
API Docs: https://api.wash-trading.ai/docs

Total development time: 4 hours 23 minutes
- AI automation: 3 hours 15 minutes (74%)
- Human intervention: 1 hour 8 minutes (26%)

Time saved vs traditional development: ~2 weeks`,
    duration: 5000
  }
];

export function LiveAgentDevelopmentComplete() {
  const [currentStage, setCurrentStage] = useState<StoryStage>('initializing');
  const [content, setContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [humanInput, setHumanInput] = useState('');
  const [awaitingHuman, setAwaitingHuman] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(0); // 0 = instant, 1-20 = typing animation
  const [autoMode, setAutoMode] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const stageTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Get current step
  const currentStep = storySteps.find(step => step.stage === currentStage);
  const currentStepIndex = storySteps.findIndex(step => step.stage === currentStage);
  
  // Scroll component into view when mounted
  useEffect(() => {
    const element = document.querySelector('.live-agent-development-container');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Type content character by character or show instantly
  useEffect(() => {
    if (!currentStep || isPaused || awaitingHuman) return;

    const fullContent = currentStep.content;

    // If speed is 0, show content instantly
    if (typingSpeed === 0) {
      setContent(fullContent);
      setIsTyping(false);
      
      // Scroll to bottom
      if (contentRef.current) {
        contentRef.current.scrollTop = contentRef.current.scrollHeight;
      }
      
      // Check if human input required
      if (currentStep.requiresHumanInput) {
        setAwaitingHuman(true);
      } else if (autoMode) {
        // Auto-advance to next stage
        stageTimeoutRef.current = setTimeout(() => {
          advanceStage();
        }, 50);
      }
      return;
    }

    // Otherwise, do typing animation
    setIsTyping(true);
    let charIndex = 0;

    // Clear previous interval
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
    }

    // Type in chunks for much faster rendering
    // Larger chunks = faster typing
    const chunkSize = typingSpeed === 1 ? 100 : typingSpeed <= 2 ? 50 : typingSpeed <= 5 ? 20 : 10;
    
    typingIntervalRef.current = setInterval(() => {
      if (charIndex < fullContent.length) {
        // Add multiple characters at once
        const nextIndex = Math.min(charIndex + chunkSize, fullContent.length);
        setContent(fullContent.substring(0, nextIndex));
        charIndex = nextIndex;
        
        // Scroll to bottom
        if (contentRef.current) {
          contentRef.current.scrollTop = contentRef.current.scrollHeight;
        }
      } else {
        // Typing complete
        clearInterval(typingIntervalRef.current!);
        setIsTyping(false);

        // Check if human input required
        if (currentStep.requiresHumanInput) {
          setAwaitingHuman(true);
        } else if (autoMode) {
          // Auto-advance to next stage almost immediately
          stageTimeoutRef.current = setTimeout(() => {
            advanceStage();
          }, 50);
        }
      }
    }, 10); // Fixed fast interval, chunk size controls speed

    return () => {
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
      }
      if (stageTimeoutRef.current) {
        clearTimeout(stageTimeoutRef.current);
      }
    };
  }, [currentStage, isPaused, awaitingHuman, autoMode]);

  const advanceStage = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < storySteps.length) {
      setCurrentStage(storySteps[nextIndex].stage);
      setContent('');
      setAwaitingHuman(false);
      setHumanInput('');
    }
  };

  const handleHumanSubmit = () => {
    if (humanInput.trim()) {
      setAwaitingHuman(false);
      setHumanInput('');
      // Continue with next stage immediately
      setTimeout(() => {
        advanceStage();
      }, 100);
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const skipToStage = (stage: StoryStage) => {
    setCurrentStage(stage);
    setContent('');
    setAwaitingHuman(false);
    setHumanInput('');
  };

  return (
    <div className="h-full bg-background">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Terminal className="w-6 h-6 text-primary" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Live Agent Development Pipeline
              </h3>
              <p className="text-sm text-muted-foreground">
                {currentStep?.title || 'Initializing...'}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-3">
            {/* Auto Mode Toggle */}
            <Button
              onClick={() => setAutoMode(!autoMode)}
              variant={autoMode ? "default" : "outline"}
              size="sm"
            >
              {autoMode ? 'Auto Mode' : 'Manual'}
            </Button>

            {/* Speed Control */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Speed:</span>
              <input
                type="range"
                min="0"
                max="10"
                value={typingSpeed}
                onChange={(e) => setTypingSpeed(parseInt(e.target.value))}
                className="w-20 h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
              />
              <Badge variant="secondary" className="text-xs min-w-[60px]">
                {typingSpeed === 0 ? 'Instant' : `${typingSpeed}x`}
              </Badge>
            </div>

            {/* Play/Pause */}
            <Button
              onClick={togglePause}
              variant="outline"
              size="sm"
            >
              {isPaused ? (
                <Play className="w-4 h-4" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Stage {currentStepIndex + 1} of {storySteps.length}
            </span>
            <span className="text-muted-foreground">
              {Math.round(((currentStepIndex + 1) / storySteps.length) * 100)}% complete
            </span>
          </div>
          <Progress value={((currentStepIndex + 1) / storySteps.length) * 100} />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden p-6 gap-6">
        {/* Terminal/Editor */}
        <div className="flex-1">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Live Development Output
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 h-[calc(100%-5rem)]">
              <div 
                ref={contentRef}
                className="h-full p-6 font-mono text-sm overflow-y-auto bg-muted/20 rounded-b-lg"
                style={{ 
                  scrollBehavior: 'smooth',
                  overflowX: 'hidden'
                }}
              >
                <pre className="whitespace-pre-wrap text-foreground">
                  {content}
                  {isTyping && <span className="animate-pulse text-primary">▊</span>}
                </pre>

                {/* Human Input */}
                {awaitingHuman && (
                  <Card className="mt-6">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-3">
                        <User className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-primary">Human Review Required</span>
                      </div>
                      <p className="text-muted-foreground mb-3">{currentStep?.humanPrompt}</p>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={humanInput}
                          onChange={(e) => setHumanInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleHumanSubmit()}
                          placeholder="Enter your feedback..."
                          className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <Button onClick={handleHumanSubmit}>
                          Submit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Side Panel - Stage Navigator */}
        <div className="w-80">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Development Pipeline</CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-1">
              {storySteps.map((step, index) => {
                const isActive = step.stage === currentStage;
                const isComplete = index < currentStepIndex;
                const Icon = isComplete ? CheckCircle : 
                            isActive ? Zap : 
                            step.requiresHumanInput ? User : 
                            Cpu;

                return (
                  <button
                    key={step.stage}
                    onClick={() => skipToStage(step.stage)}
                    className={`w-full text-left p-3 rounded-lg transition-all border-l-2 ${
                      isActive 
                        ? 'bg-primary/5 border-l-primary' 
                        : isComplete
                        ? 'bg-green-500/5 border-l-green-500'
                        : 'bg-muted/20 border-l-transparent hover:bg-muted/40'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon className={`w-4 h-4 mt-0.5 ${
                        isActive ? 'text-primary' :
                        isComplete ? 'text-green-500' :
                        'text-muted-foreground'
                      }`} />
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${
                          isActive ? 'text-foreground' :
                          isComplete ? 'text-green-500' :
                          'text-muted-foreground'
                        }`}>
                          {step.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {step.description}
                        </div>
                        {step.requiresHumanInput && (
                          <div className="flex items-center space-x-1 mt-2">
                            <MessageSquare className="w-3 h-3 text-orange-500" />
                            <Badge variant="secondary" className="text-xs">
                              Human review
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="mt-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Development Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Stages:</span>
                <Badge variant="outline">{storySteps.length}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Completed:</span>
                <Badge className="bg-green-500/10 text-green-600">{currentStepIndex}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Human Reviews:</span>
                <Badge className="bg-orange-500/10 text-orange-600">
                  {storySteps.filter(s => s.requiresHumanInput).length}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. Time:</span>
                <Badge className="bg-blue-500/10 text-blue-600">~4.5 hours</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Status Bar */}
      <div className="border-t border-border bg-muted/20 px-6 py-2">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4">
            <span className="text-muted-foreground">Stage {currentStepIndex + 1} of {storySteps.length}</span>
            {isTyping && (
              <div className="flex items-center space-x-1 text-primary">
                <Sparkles className="w-3 h-3 animate-pulse" />
                <span>AI generating...</span>
              </div>
            )}
            {awaitingHuman && (
              <div className="flex items-center space-x-1 text-orange-500">
                <AlertTriangle className="w-3 h-3" />
                <span>Awaiting human input</span>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>Speed: {typingSpeed === 0 ? 'Instant' : typingSpeed === 1 ? 'Blazing' : typingSpeed <= 3 ? 'Ultra Fast' : typingSpeed <= 5 ? 'Fast' : 'Normal'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}