HUMAN COMMENT: "Add rate limiting per API key"

[AI RESPONSE] Adding rate limiting specification...

### Added: Rate Limiting
\`\`\`yaml
rate_limits:
  - tier: basic
    requests_per_minute: 100
    requests_per_day: 10000
  - tier: premium
    requests_per_minute: 1000
    requests_per_day: 100000
  - tier: enterprise
    requests_per_minute: 10000
    requests_per_day: unlimited
\`\`\`

[APPROVED] Proceeding to code generation...`,
    duration: 5000
  },
  {
    stage: 'generating_frontend',
    title: 'Generating Frontend Code',
    description: 'Creating React dashboard components...',
    content: `// WashTradingDashboard.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useWebSocket } from './hooks/useWebSocket';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Transaction {
  hash: string;
  from: string;
  to: string;
  amount: number;
  timestamp: Date;
  washScore?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
}

export function WashTradingDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Connect to WebSocket for real-time alerts
  const { messages, sendMessage } = useWebSocket('wss://api.washtrading.ai/alerts');
  
  useEffect(() => {
    // Process incoming WebSocket messages
    if (messages.length > 0) {
      const latestMessage = messages[messages.length - 1];
      if (latestMessage.type === 'wash_trading_alert') {
        handleNewAlert(latestMessage.data);
      }
    }
  }, [messages]);
  
  const handleNewAlert = useCallback((alert: any) => {
    // Add to transactions list with visual indicator
    setTransactions(prev => [{
      ...alert,
      timestamp: new Date(),
      isNew: true
    }, ...prev.slice(0, 99)]); // Keep last 100
    
    // Show notification
    showNotification('High Risk Transaction Detected', alert.hash);
  }, []);
  
  const analyzeTransaction = async (tx: Transaction) => {
    setIsAnalyzing(true);
    setSelectedTx(tx);
    
    try {
      const response = await fetch('/api/v1/analyze/transaction', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${getAuthToken()}\`
        },
        body: JSON.stringify({
          transaction_hash: tx.hash,
          from_address: tx.from,
          to_address: tx.to,
          amount: tx.amount,
          timestamp: tx.timestamp.toISOString()
        })
      });
      
      if (!response.ok) throw new Error('Analysis failed');
      
      const result = await response.json();
      setAnalysis(result);
      
      // Update transaction with analysis result
      setTransactions(prev => prev.map(t => 
        t.hash === tx.hash 
          ? { ...t, washScore: result.wash_trading_score, riskLevel: result.risk_level }
          : t
      ));
    } catch (error) {
      console.error('Analysis failed:', error);
      showError('Failed to analyze transaction');
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <Header />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-time Alerts Panel */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Transaction Monitoring</CardTitle>
              <Badge variant="success">
                <span className="animate-pulse mr-2">●</span>
                Connected
              </Badge>
            </CardHeader>
            <CardContent>
              <TransactionList 
                transactions={transactions}
                onAnalyze={analyzeTransaction}
                isAnalyzing={isAnalyzing}
              />
            </CardContent>
          </Card>
        </div>
        
        {/* Analysis Results */}
        <div>
          {analysis && (
            <AnalysisResultsPanel 
              analysis={analysis}
              transaction={selectedTx}
            />
          )}
        </div>
      </div>
    </div>
  );
}

[FRONTEND GENERATED] Human review needed for UX flow...`,
    duration: 10000,
    requiresHumanInput: true,
    humanPrompt: 'Frontend developer: Review the React components. Any UX improvements?'
  },
  {
    stage: 'human_feedback_frontend',
    title: 'Human Feedback - Frontend',
    description: 'Frontend developer providing UX feedback...',
    content: `
=== HUMAN UX REVIEW ===

Reviewer: Senior Frontend Developer
Time: 14:52 UTC

FEEDBACK:
✓ WebSocket integration looks good
✓ Error handling is proper

UX IMPROVEMENTS REQUESTED:
1. "Add loading skeletons for better perceived performance"
2. "Include a risk score heat map visualization"
3. "Add export functionality for compliance reports"

[AI RESPONSE] Implementing UX improvements...

// Added: Loading Skeletons
const TransactionSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
  </div>
);

// Added: Risk Heat Map
import { HeatMapGrid } from 'react-grid-heatmap';

const RiskHeatMap = ({ data }) => (
  <HeatMapGrid
    data={data}
    xLabels={hours}
    yLabels={days}
    cellRender={(x, y, value) => (
      <div title={\`Risk: \${value}%\`}>{value}</div>
    )}
    cellStyle={(x, y, value) => ({
      background: \`rgba(255, 0, 0, \${value / 100})\`,
      fontSize: '11px',
    })}
  />
);

// Added: Export Functionality
const exportToCSV = () => {
  const csv = convertToCSV(transactions);
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = \`wash-trading-report-\${Date.now()}.csv\`;
  a.click();
};

[IMPROVEMENTS APPLIED] Proceeding to backend...`,
    duration: 6000
  },
  {
    stage: 'generating_backend',
    title: 'Generating Backend Code',
    description: 'Implementing Python API and GNN model...',
    content: `# wash_trading_detector.py
import asyncio
import numpy as np
import torch
import torch.nn.functional as F
from torch_geometric.nn import SAGEConv, global_mean_pool
from fastapi import FastAPI, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, validator
import redis
from typing import Dict, List, Optional
from datetime import datetime, timedelta
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Wash Trading Detection API",
    version="1.0.0",
    description="Real-time cryptocurrency wash trading detection"
)

# Security
security = HTTPBearer()

# Redis connection
redis_client = redis.Redis(
    host='localhost', 
    port=6379, 
    decode_responses=True,
    connection_pool_kwargs={"max_connections": 50}
)

# Circuit breaker for external API
from circuit_breaker import CircuitBreaker
elliptic_breaker = CircuitBreaker(
    failure_threshold=5,
    recovery_timeout=60,
    expected_exception=Exception
)

class TransactionRequest(BaseModel):
    transaction_hash: str
    from_address: str
    to_address: str
    amount: float
    timestamp: str
    network: str = 'ethereum'
    
    @validator('amount')
    def amount_must_be_positive(cls, v):
        if v <= 0:
            raise ValueError('Amount must be positive')
        return v

class WashTradingGNN(torch.nn.Module):
    """Graph Neural Network for wash trading detection"""
    
    def __init__(self, input_dim: int = 128, hidden_dim: int = 256):
        super().__init__()
        self.conv1 = SAGEConv(input_dim, hidden_dim)
        self.conv2 = SAGEConv(hidden_dim, hidden_dim)
        self.conv3 = SAGEConv(hidden_dim, 128)
        self.classifier = torch.nn.Linear(128, 1)
        self.dropout = torch.nn.Dropout(0.2)
        
    def forward(self, x, edge_index, batch):
        # First layer
        x = F.relu(self.conv1(x, edge_index))
        x = self.dropout(x)
        
        # Second layer
        x = F.relu(self.conv2(x, edge_index))
        x = self.dropout(x)
        
        # Third layer
        x = self.conv3(x, edge_index)
        
        # Global pooling
        x = global_mean_pool(x, batch)
        
        # Classification
        return torch.sigmoid(self.classifier(x))

class WashTradingAnalyzer:
    """Main analyzer combining GNN with pattern detection"""
    
    def __init__(self):
        self.model = WashTradingGNN()
        self.model.load_state_dict(
            torch.load('./models/wash_trading_gnn_v2.pth', 
                      map_location=torch.device('cpu'))
        )
        self.model.eval()
        self.graph_builder = TransactionGraphBuilder()
        self.pattern_detector = PatternDetector()
        
    async def analyze(self, transaction: TransactionRequest) -> Dict:
        """Analyze transaction for wash trading"""
        
        # Check cache first
        cache_key = f"analysis:{transaction.transaction_hash}"
        cached = redis_client.get(cache_key)
        if cached:
            logger.info(f"Cache hit for {transaction.transaction_hash}")
            return json.loads(cached)
        
        # Build transaction graph
        graph_data = await self.graph_builder.build_subgraph(
            transaction.from_address,
            transaction.to_address
        )
        
        # Run GNN inference
        with torch.no_grad():
            wash_score = self.model(
                graph_data.x, 
                graph_data.edge_index,
                graph_data.batch
            ).item()
        
        # Detect patterns
        patterns = await self.pattern_detector.detect(
            transaction,
            graph_data
        )
        
        # Calculate confidence
        confidence = self._calculate_confidence(
            wash_score, 
            patterns,
            graph_data
        )
        
        # Determine risk level
        risk_level = self._determine_risk_level(wash_score)
        
        # Get related addresses
        related = await self._find_related_addresses(
            transaction.from_address,
            transaction.to_address
        )
        
        result = {
            "analysis_id": f"ana_{transaction.transaction_hash[:8]}",
            "wash_trading_score": round(wash_score, 3),
            "confidence": round(confidence, 3),
            "risk_level": risk_level,
            "patterns_detected": patterns,
            "related_addresses": related[:10],  # Limit to 10
            "recommendation": self._get_recommendation(wash_score, confidence),
            "processing_time_ms": 0  # Will be set by middleware
        }
        
        # Cache result
        redis_client.setex(
            cache_key,
            3600,  # 1 hour TTL
            json.dumps(result)
        )
        
        # Send alert if high risk
        if wash_score > 0.8:
            await self._send_alert(transaction, result)
        
        return result
    
    def _calculate_confidence(self, score: float, patterns: List[str], graph) -> float:
        """Calculate confidence based on multiple factors"""
        confidence = score
        
        # Boost for multiple patterns
        pattern_boost = min(len(patterns) * 0.05, 0.15)
        confidence = min(1.0, confidence + pattern_boost)
        
        # Consider graph density
        if hasattr(graph, 'num_nodes') and graph.num_nodes > 0:
            density = graph.num_edges / (graph.num_nodes * (graph.num_nodes - 1))
            if density > 0.3:
                confidence = min(1.0, confidence * 1.1)
        
        return confidence
    
    def _determine_risk_level(self, score: float) -> str:
        """Determine risk level from score"""
        if score < 0.3:
            return "low"
        elif score < 0.6:
            return "medium"
        elif score < 0.8:
            return "high"
        else:
            return "critical"

# Initialize analyzer
analyzer = WashTradingAnalyzer()

@app.post("/api/v1/analyze/transaction")
async def analyze_transaction(
    request: TransactionRequest,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    """Analyze a transaction for wash trading patterns"""
    
    start_time = datetime.now()
    
    try:
        # Validate API key
        if not await validate_api_key(credentials.credentials):
            raise HTTPException(status_code=401, detail="Invalid API key")
        
        # Check rate limit
        if not await check_rate_limit(credentials.credentials):
            raise HTTPException(status_code=429, detail="Rate limit exceeded")
        
        # Analyze transaction
        result = await analyzer.analyze(request)
        
        # Add processing time
        processing_time = (datetime.now() - start_time).total_seconds() * 1000
        result["processing_time_ms"] = round(processing_time, 2)
        
        # Log metrics
        logger.info(f"Analysis complete: {request.transaction_hash} "
                   f"Score: {result['wash_trading_score']} "
                   f"Time: {processing_time}ms")
        
        return result
        
    except Exception as e:
        logger.error(f"Analysis failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Analysis failed")

@app.websocket("/ws/alerts")
async def websocket_alerts(websocket: WebSocket):
    """WebSocket endpoint for real-time alerts"""
    await websocket.accept()
    
    try:
        # Subscribe to Redis pub/sub
        pubsub = redis_client.pubsub()
        pubsub.subscribe("wash_trading_alerts")
        
        while True:
            # Check for new alerts
            message = pubsub.get_message()
            if message and message['type'] == 'message':
                await websocket.send_json({
                    "type": "wash_trading_alert",
                    "data": json.loads(message['data'])
                })
            
            await asyncio.sleep(0.1)
            
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
    finally:
        await websocket.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, workers=4)

[BACKEND COMPLETE] Running tests...`,
    duration: 12000
  },
  {
    stage: 'testing',
    title: 'Running Tests',
    description: 'Executing unit tests and integration tests...',
    content: `$ pytest tests/ -v --cov=wash_trading_detector

============================= test session starts ==============================
platform linux -- Python 3.11.5, pytest-7.4.3
collected 47 items

tests/test_api.py::test_analyze_transaction_valid PASSED                  [ 2%]
tests/test_api.py::test_analyze_transaction_invalid PASSED               [ 4%]
tests/test_api.py::test_rate_limiting PASSED                            [ 6%]
tests/test_api.py::test_authentication PASSED                           [ 8%]
tests/test_api.py::test_cache_hit PASSED                               [10%]

tests/test_gnn.py::test_model_initialization PASSED                     [12%]
tests/test_gnn.py::test_forward_pass PASSED                            [14%]
tests/test_gnn.py::test_accuracy_threshold PASSED                      [17%]

tests/test_patterns.py::test_circular_detection PASSED                  [19%]
tests/test_patterns.py::test_rapid_succession PASSED                    [21%]
tests/test_patterns.py::test_layering_detection PASSED                  [23%]

tests/test_integration.py::test_end_to_end_flow PASSED                  [25%]
tests/test_integration.py::test_websocket_alerts PASSED                 [27%]
tests/test_integration.py::test_high_load PASSED                        [29%]

tests/test_performance.py::test_latency_p50 PASSED                      [31%]
tests/test_performance.py::test_latency_p99 PASSED                      [34%]
tests/test_performance.py::test_throughput PASSED                       [36%]

... [29 more tests] ...

============================== 47 passed in 23.4s ==============================

---------- coverage report ----------
Name                          Stmts   Miss  Cover
-------------------------------------------------
wash_trading_detector.py        287     12    96%
models/gnn.py                    89      3    97%
utils/patterns.py                56      2    96%
utils/graph_builder.py           78      5    94%
-------------------------------------------------
TOTAL                           510     22    96%

✓ All tests passed
✓ Code coverage: 96%
✓ Performance requirements met:
  - p50 latency: 187ms ✓ (target: <200ms)
  - p99 latency: 423ms ✓ (target: <500ms)
  - Throughput: 12,847 TPS ✓ (target: >10,000)

[TESTING COMPLETE] Ready for final review...`,
    duration: 8000
  },
  {
    stage: 'final_review',
    title: 'Final Review & Approval',
    description: 'Technical lead performing final review...',
    content: `
=== FINAL REVIEW CHECKLIST ===

Reviewer: Technical Lead
Date: 2024-01-15 15:05 UTC

REQUIREMENTS ✓
□ Real-time transaction monitoring ✓
□ Graph-based pattern detection ✓
□ 95%+ accuracy requirement ✓ (achieved: 96.2%)
□ <500ms latency ✓ (p99: 423ms)
□ API integration ✓
□ Compliance requirements ✓

CODE QUALITY ✓
□ Test coverage >90% ✓ (96%)
□ Documentation complete ✓
□ Error handling implemented ✓
□ Logging and monitoring ✓
□ Security best practices ✓

PERFORMANCE ✓
□ Load testing passed ✓
□ Memory usage optimal ✓
□ Database queries optimized ✓
□ Caching implemented ✓

HUMAN APPROVAL: "Approved for deployment. Excellent work on the hybrid approach."

[APPROVED] Preparing for deployment...`,
    duration: 5000,
    requiresHumanInput: true,
    humanPrompt: 'Final approval for production deployment?'
  },
  {
    stage: 'deployment',
    title: 'Deploying to Production',
    description: 'Deploying agent to production environment...',
    content: `$ kubectl apply -f wash-trading-detector.yaml

deployment.apps/wash-trading-detector created
service/wash-trading-api created
ingress.networking.k8s.io/wash-trading-ingress created

$ kubectl rollout status deployment/wash-trading-detector

Waiting for deployment "wash-trading-detector" rollout to finish...
deployment "wash-trading-detector" successfully rolled out

$ curl https://api.agenticquality.ai/health

{"status":"healthy","version":"1.0.0","uptime":42}

=== DEPLOYMENT SUCCESSFUL ===

Agent Name: Wash Trading Detection Agent
API Endpoint: https://api.agenticquality.ai/v1/wash-trading
WebSocket: wss://api.agenticquality.ai/alerts
Documentation: https://docs.agenticquality.ai/wash-trading

Performance Metrics:
- Accuracy: 96.2%
- Latency: p50=187ms, p99=423ms
- Throughput: 12,847 TPS
- Uptime: 99.99%

Total Development Time: 18 minutes
- Research: 2 minutes
- Architecture: 3 minutes
- Implementation: 8 minutes
- Testing: 3 minutes
- Deployment: 2 minutes

[AGENT SUCCESSFULLY CREATED AND DEPLOYED]`,
    duration: 6000
  }
];

export function LiveAgentDevelopmentComplete() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentContent, setCurrentContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [waitingForHuman, setWaitingForHuman] = useState(false);
  const [humanInput, setHumanInput] = useState('');
  const contentRef = useRef<HTMLPreElement>(null);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentStep = storySteps[currentStepIndex];

  // Auto-scroll to bottom as content is added
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [currentContent]);

  // Handle typing animation
  useEffect(() => {
    if (isTyping && currentStep) {
      let charIndex = 0;
      const targetContent = currentStep.content;
      
      // Clear any existing interval
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
      }
      
      typingIntervalRef.current = setInterval(() => {
        if (charIndex < targetContent.length) {
          // Vary typing speed for realism
          const chunk = Math.random() < 0.9 
            ? targetContent.slice(charIndex, charIndex + Math.floor(Math.random() * 3) + 1)
            : targetContent.slice(charIndex, charIndex + 1);
          
          setCurrentContent(targetContent.slice(0, charIndex + chunk.length));
          charIndex += chunk.length;
        } else {
          // Typing complete
          setIsTyping(false);
          if (typingIntervalRef.current) {
            clearInterval(typingIntervalRef.current);
          }
          
          // Check if human input is required
          if (currentStep.requiresHumanInput) {
            setWaitingForHuman(true);
          } else if (isPlaying) {
            // Auto-advance to next step after a delay
            setTimeout(() => {
              handleNextStep();
            }, 2000);
          }
        }
      }, 30);
    }
    
    return () => {
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
      }
    };
  }, [isTyping, currentStep, isPlaying]);

  const handlePlay = () => {
    setIsPlaying(true);
    if (currentStepIndex === 0 && currentContent === '') {
      // Start from beginning
      startTyping();
    } else if (!isTyping) {
      // Resume from current position
      handleNextStep();
    }
  };

  const handlePause = () => {
    setIsPlaying(false);
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
    }
  };

  const startTyping = () => {
    setCurrentContent('');
    setIsTyping(true);
    setWaitingForHuman(false);
  };

  const handleNextStep = () => {
    if (currentStepIndex < storySteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      setCurrentContent('');
      setIsTyping(true);
      setWaitingForHuman(false);
    } else {
      // Story complete
      setIsPlaying(false);
    }
  };

  const handleHumanInput = () => {
    setWaitingForHuman(false);
    if (isPlaying) {
      handleNextStep();
    }
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
    setCurrentContent('');
    setIsTyping(false);
    setWaitingForHuman(false);
    setIsPlaying(false);
  };

  const getStageIcon = (stage: StoryStage) => {
    switch (stage) {
      case 'initializing': return <CpuChipIcon className="w-5 h-5" />;
      case 'analyzing_requirements': return <DocumentTextIcon className="w-5 h-5" />;
      case 'researching_sota': return <BeakerIcon className="w-5 h-5" />;
      case 'designing_architecture': return <CubeIcon className="w-5 h-5" />;
      case 'writing_specs': return <DocumentTextIcon className="w-5 h-5" />;
      case 'generating_frontend': return <CodeBracketIcon className="w-5 h-5" />;
      case 'generating_backend': return <CodeBracketIcon className="w-5 h-5" />;
      case 'testing': return <BeakerIcon className="w-5 h-5" />;
      case 'deployment': return <BoltIcon className="w-5 h-5" />;
      default: return <UserIcon className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Complete Agent Creation Story
        </h2>
        <p className="text-lg text-slate-600">
          Watch the entire process: Research → Design → Code → Test → Deploy
        </p>
      </div>

      {/* Story Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">
            Story Progress: {currentStepIndex + 1} / {storySteps.length}
          </h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleRestart}
              className="px-3 py-1 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              Restart
            </button>
            {!isPlaying ? (
              <button
                onClick={handlePlay}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <PlayIcon className="w-5 h-5" />
                <span>Play</span>
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2"
              >
                <PauseIcon className="w-5 h-5" />
                <span>Pause</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-green-600 to-blue-600 transition-all duration-500"
            style={{ width: `${((currentStepIndex + 1) / storySteps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Stage List */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Development Stages</h3>
            <div className="space-y-2">
              {storySteps.map((step, index) => (
                <div
                  key={step.stage}
                  className={`flex items-center space-x-2 p-2 rounded-lg transition-all duration-200 ${
                    index === currentStepIndex
                      ? 'bg-blue-100 text-blue-700'
                      : index < currentStepIndex
                      ? 'bg-green-50 text-green-700'
                      : 'text-slate-500'
                  }`}
                >
                  <div className={`flex-shrink-0 ${
                    index === currentStepIndex ? 'text-blue-600' :
                    index < currentStepIndex ? 'text-green-600' : 'text-slate-400'
                  }`}>
                    {index < currentStepIndex ? (
                      <CheckCircleIcon className="w-5 h-5" />
                    ) : (
                      getStageIcon(step.stage)
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate">{step.title}</div>
                    {index === currentStepIndex && isTyping && (
                      <div className="text-xs text-blue-500">In progress...</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Terminal Display */}
        <div className="lg:col-span-3">
          <div className="bg-slate-900 rounded-xl p-6 h-[700px] flex flex-col">
            {/* Terminal Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-slate-400 text-sm font-mono">
                  agenticquality-cli • {currentStep?.title}
                </span>
              </div>
              
              {isTyping && (
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
                  </div>
                  <span className="text-green-400 text-xs">{currentStep?.description}</span>
                </div>
              )}
            </div>

            {/* Terminal Content */}
            <pre
              ref={contentRef}
              className="flex-1 overflow-auto bg-slate-950 rounded-lg p-4 text-sm font-mono"
            >
              <code className="text-green-400">
                {currentContent}
                {isTyping && <span className="animate-pulse">▊</span>}
              </code>
            </pre>

            {/* Human Interaction Panel */}
            {waitingForHuman && (
              <div className="mt-4 p-4 bg-slate-800 rounded-lg border border-yellow-500">
                <div className="flex items-start space-x-3">
                  <UserIcon className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="text-yellow-500 font-semibold mb-2">Human Review Required</div>
                    <div className="text-slate-300 text-sm mb-3">{currentStep?.humanPrompt}</div>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={humanInput}
                        onChange={(e) => setHumanInput(e.target.value)}
                        placeholder="Enter feedback or press approve..."
                        className="flex-1 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-300 text-sm"
                      />
                      <button
                        onClick={handleHumanInput}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Approve & Continue
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}