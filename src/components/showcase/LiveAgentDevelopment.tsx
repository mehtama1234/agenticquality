import React, { useState, useEffect } from 'react';
import {
  DocumentTextIcon,
  CodeBracketIcon,
  CpuChipIcon,
  BeakerIcon,
  CheckCircleIcon,
  PencilSquareIcon,
  ArrowPathIcon,
  PlayIcon,
  EyeIcon,
  FolderOpenIcon,
  CommandLineIcon,
  ChevronRightIcon,
  ChatBubbleLeftRightIcon,
  BoltIcon,
  DocumentDuplicateIcon,
  ServerIcon,
  CubeIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

interface DevelopmentStage {
  stage: 'architecture' | 'specs' | 'frontend' | 'backend' | 'testing' | 'review';
  progress: number;
  currentDocument?: string;
  isIterating?: boolean;
  iterationCount?: number;
}

interface LiveDocument {
  id: string;
  name: string;
  type: 'architecture' | 'specs' | 'code' | 'test';
  content: string;
  status: 'generating' | 'review' | 'approved' | 'iterating';
  lastUpdated: string;
  version: number;
}

interface HumanFeedback {
  documentId: string;
  feedback: string;
  severity: 'minor' | 'major' | 'critical';
  resolved: boolean;
}

export function LiveAgentDevelopment({ requirement }: { requirement?: string }) {
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [devState, setDevState] = useState<DevelopmentStage>({
    stage: 'architecture',
    progress: 0,
    iterationCount: 0
  });
  
  const [documents, setDocuments] = useState<LiveDocument[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<LiveDocument | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [feedbackItems, setFeedbackItems] = useState<HumanFeedback[]>([]);
  const [showVSCode, setShowVSCode] = useState(false);
  const [generationStatus, setGenerationStatus] = useState<string>('Initializing AI agents...');

  // Simulated architecture document content
  const architectureContent = `# Crypto Wash Trading Detection Agent Architecture

## System Overview
The Wash Trading Detection Agent employs a hybrid approach combining Graph Neural Networks (GNN) 
with traditional pattern recognition to identify suspicious trading patterns in cryptocurrency markets.

## Core Components

### 1. Data Ingestion Layer
- **Real-time Stream Processor**
  - Kafka consumer for exchange data feeds
  - WebSocket handlers for live order book data
  - Rate limiting and backpressure management

### 2. Graph Construction Module
\`\`\`python
class TransactionGraphBuilder:
    def __init__(self):
        self.graph = nx.DiGraph()
        self.temporal_edges = []
        
    def add_transaction(self, tx):
        # Add nodes for addresses
        self.graph.add_node(tx.from_addr, type='wallet')
        self.graph.add_node(tx.to_addr, type='wallet')
        
        # Add edge with transaction metadata
        self.graph.add_edge(
            tx.from_addr, 
            tx.to_addr,
            amount=tx.amount,
            timestamp=tx.timestamp,
            tx_hash=tx.hash
        )
\`\`\`

### 3. GNN Detection Engine
- **Architecture**: GraphSAGE with attention mechanisms
- **Input Features**: 
  - Node features: wallet age, transaction count, balance history
  - Edge features: amount, frequency, time patterns
- **Output**: Anomaly score (0-1) for wash trading probability

### 4. Pattern Recognition Module
- Circular transaction detection
- Time-window correlation analysis
- Volume spike detection algorithms

## Performance Requirements
- Latency: <500ms per transaction analysis
- Throughput: 10,000 transactions/second
- Accuracy: >95% precision, >92% recall

## Integration Points
- REST API: \`/api/v1/analyze/transaction\`
- WebSocket: Real-time alerts on \`wss://api/alerts\`
- Batch Processing: S3 bucket integration for historical analysis`;

  const specsContent = `# Technical Specifications - Wash Trading Detection

## API Specification

### Analyze Transaction Endpoint
\`\`\`yaml
POST /api/v1/analyze/transaction
Content-Type: application/json

Request:
{
  "transaction_hash": "0xabc123...",
  "from_address": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb5",
  "to_address": "0x5aAeb6053f3E94C9b9A09f33669435E7Ef1BeAed",
  "amount": "1000.50",
  "timestamp": "2024-01-15T10:30:00Z",
  "network": "ethereum"
}

Response:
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
  "related_addresses": [...],
  "recommendation": "flag_for_review"
}
\`\`\`

## Database Schema

### Transactions Table
\`\`\`sql
CREATE TABLE transactions (
    id UUID PRIMARY KEY,
    tx_hash VARCHAR(66) UNIQUE NOT NULL,
    from_address VARCHAR(42) NOT NULL,
    to_address VARCHAR(42) NOT NULL,
    amount DECIMAL(36, 18) NOT NULL,
    timestamp TIMESTAMP NOT NULL,
    network VARCHAR(20) NOT NULL,
    wash_score DECIMAL(3, 2),
    analyzed_at TIMESTAMP,
    INDEX idx_addresses (from_address, to_address),
    INDEX idx_timestamp (timestamp),
    INDEX idx_wash_score (wash_score)
);
\`\`\`

## Model Training Pipeline
1. Data Collection: Historical transaction data (6 months)
2. Feature Engineering: Graph features, temporal patterns
3. Model Training: GraphSAGE on labeled wash trading examples
4. Validation: Cross-validation with 80/20 split
5. Deployment: Model versioning with MLflow`;

  const frontendCodeContent = `// WashTradingDashboard.tsx
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Transaction {
  hash: string;
  from: string;
  to: string;
  amount: number;
  timestamp: Date;
  washScore?: number;
  riskLevel?: 'low' | 'medium' | 'high' | 'critical';
}

interface AnalysisResult {
  transactionHash: string;
  washTradingScore: number;
  confidence: number;
  patternsDetected: string[];
  relatedAddresses: string[];
}

export function WashTradingDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [ws, setWs] = useState<WebSocket | null>(null);

  useEffect(() => {
    // Connect to WebSocket for real-time alerts
    const websocket = new WebSocket('wss://api.washtrading.ai/alerts');
    
    websocket.onmessage = (event) => {
      const alert = JSON.parse(event.data);
      if (alert.type === 'wash_trading_detected') {
        handleNewAlert(alert);
      }
    };

    setWs(websocket);
    return () => websocket.close();
  }, []);

  const analyzeTr ansaction = async (tx: Transaction) => {
    setIsAnalyzing(true);
    setSelectedTx(tx);
    
    try {
      const response = await fetch('/api/v1/analyze/transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transaction_hash: tx.hash,
          from_address: tx.from,
          to_address: tx.to,
          amount: tx.amount,
          timestamp: tx.timestamp
        })
      });
      
      const result = await response.json();
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getRiskColor = (score: number) => {
    if (score < 0.3) return 'text-green-600';
    if (score < 0.6) return 'text-yellow-600';
    if (score < 0.8) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Wash Trading Detection Dashboard</h1>
      
      {/* Real-time Alerts */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Real-time Detection</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {transactions.slice(0, 5).map((tx) => (
              <Alert key={tx.hash} className="cursor-pointer" onClick={() => analyzeTr ansaction(tx)}>
                <AlertDescription className="flex items-center justify-between">
                  <span className="font-mono text-sm">{tx.hash.slice(0, 10)}...</span>
                  <Badge className={getRiskColor(tx.washScore || 0)}>
                    Score: {(tx.washScore || 0).toFixed(2)}
                  </Badge>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysis && (
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Wash Trading Score</p>
                <p className="text-2xl font-bold">{analysis.washTradingScore.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Confidence</p>
                <p className="text-2xl font-bold">{(analysis.confidence * 100).toFixed(1)}%</p>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-gray-500 mb-2">Patterns Detected:</p>
              <div className="flex flex-wrap gap-2">
                {analysis.patternsDetected.map((pattern) => (
                  <Badge key={pattern} variant="outline">{pattern}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}`;

  const backendCodeContent = `# wash_trading_detector.py
import numpy as np
import networkx as nx
import torch
import torch.nn.functional as F
from torch_geometric.nn import SAGEConv, global_mean_pool
from typing import Dict, List, Tuple, Optional
import asyncio
from datetime import datetime, timedelta
from dataclasses import dataclass
from kafka import KafkaConsumer
import redis
import logging

logger = logging.getLogger(__name__)

@dataclass
class Transaction:
    hash: str
    from_address: str
    to_address: str
    amount: float
    timestamp: datetime
    network: str = 'ethereum'
    
class WashTradingGNN(torch.nn.Module):
    """Graph Neural Network for wash trading detection"""
    
    def __init__(self, num_features: int, hidden_dim: int = 128):
        super(WashTradingGNN, self).__init__()
        self.conv1 = SAGEConv(num_features, hidden_dim)
        self.conv2 = SAGEConv(hidden_dim, hidden_dim)
        self.conv3 = SAGEConv(hidden_dim, 64)
        self.classifier = torch.nn.Linear(64, 1)
        self.dropout = torch.nn.Dropout(0.2)
        
    def forward(self, x, edge_index, batch):
        # First GraphSAGE layer
        x = self.conv1(x, edge_index)
        x = F.relu(x)
        x = self.dropout(x)
        
        # Second GraphSAGE layer
        x = self.conv2(x, edge_index)
        x = F.relu(x)
        x = self.dropout(x)
        
        # Third GraphSAGE layer
        x = self.conv3(x, edge_index)
        x = F.relu(x)
        
        # Global pooling
        x = global_mean_pool(x, batch)
        
        # Classification
        x = self.classifier(x)
        return torch.sigmoid(x)

class TransactionGraphAnalyzer:
    """Main analyzer combining GNN with pattern detection"""
    
    def __init__(self, model_path: str = './models/wash_trading_v2.pth'):
        self.graph = nx.DiGraph()
        self.model = WashTradingGNN(num_features=7)
        self.model.load_state_dict(torch.load(model_path))
        self.model.eval()
        self.redis_client = redis.Redis(host='localhost', port=6379, decode_responses=True)
        self.pattern_detector = PatternDetector()
        
    async def analyze_transaction(self, tx: Transaction) -> Dict:
        """Analyze a single transaction for wash trading"""
        
        # Add to graph
        self._update_graph(tx)
        
        # Extract subgraph around transaction
        subgraph = self._extract_local_subgraph(tx.from_address, tx.to_address)
        
        # Convert to PyTorch geometric data
        data = self._graph_to_torch_data(subgraph)
        
        # Run GNN inference
        with torch.no_grad():
            wash_score = self.model(data.x, data.edge_index, data.batch).item()
        
        # Detect specific patterns
        patterns = self.pattern_detector.detect_patterns(subgraph, tx)
        
        # Calculate confidence based on multiple factors
        confidence = self._calculate_confidence(wash_score, patterns, subgraph)
        
        # Generate analysis result
        result = {
            'analysis_id': f"ana_{tx.hash[:8]}",
            'wash_trading_score': wash_score,
            'confidence': confidence,
            'risk_level': self._determine_risk_level(wash_score),
            'patterns_detected': patterns,
            'related_addresses': self._find_related_addresses(subgraph, tx),
            'recommendation': self._generate_recommendation(wash_score, confidence)
        }
        
        # Cache result
        await self._cache_result(tx.hash, result)
        
        # Send alert if high risk
        if wash_score > 0.8:
            await self._send_alert(tx, result)
        
        return result
    
    def _update_graph(self, tx: Transaction):
        """Update the transaction graph with new transaction"""
        # Add nodes
        if not self.graph.has_node(tx.from_address):
            self.graph.add_node(tx.from_address, 
                              first_seen=tx.timestamp,
                              transaction_count=0,
                              total_volume=0)
        
        if not self.graph.has_node(tx.to_address):
            self.graph.add_node(tx.to_address,
                              first_seen=tx.timestamp, 
                              transaction_count=0,
                              total_volume=0)
        
        # Update node attributes
        self.graph.nodes[tx.from_address]['transaction_count'] += 1
        self.graph.nodes[tx.from_address]['total_volume'] += tx.amount
        self.graph.nodes[tx.to_address]['transaction_count'] += 1
        self.graph.nodes[tx.to_address]['total_volume'] += tx.amount
        
        # Add edge
        if self.graph.has_edge(tx.from_address, tx.to_address):
            self.graph[tx.from_address][tx.to_address]['transactions'].append(tx)
        else:
            self.graph.add_edge(tx.from_address, tx.to_address,
                              transactions=[tx],
                              total_amount=tx.amount,
                              first_tx=tx.timestamp)
    
    def _extract_local_subgraph(self, from_addr: str, to_addr: str, depth: int = 2) -> nx.DiGraph:
        """Extract local subgraph around the transaction"""
        nodes = set()
        
        # Get neighbors within depth
        for addr in [from_addr, to_addr]:
            if addr in self.graph:
                nodes.add(addr)
                for _ in range(depth):
                    new_nodes = set()
                    for node in nodes:
                        new_nodes.update(self.graph.predecessors(node))
                        new_nodes.update(self.graph.successors(node))
                    nodes.update(new_nodes)
        
        return self.graph.subgraph(nodes).copy()
    
    def _calculate_confidence(self, wash_score: float, patterns: List[str], subgraph: nx.DiGraph) -> float:
        """Calculate confidence score based on multiple factors"""
        confidence = wash_score
        
        # Boost confidence if multiple patterns detected
        if len(patterns) > 2:
            confidence = min(1.0, confidence * 1.15)
        
        # Consider graph density
        if subgraph.number_of_nodes() > 0:
            density = nx.density(subgraph)
            if density > 0.3:  # High connectivity suspicious
                confidence = min(1.0, confidence * 1.1)
        
        return confidence
    
    def _determine_risk_level(self, score: float) -> str:
        """Determine risk level based on wash trading score"""
        if score < 0.3:
            return 'low'
        elif score < 0.6:
            return 'medium'
        elif score < 0.8:
            return 'high'
        else:
            return 'critical'

class PatternDetector:
    """Detect specific wash trading patterns"""
    
    def detect_patterns(self, graph: nx.DiGraph, tx: Transaction) -> List[str]:
        patterns = []
        
        # Check for circular transactions
        if self._has_circular_pattern(graph, tx.from_address, tx.to_address):
            patterns.append('circular_transaction')
        
        # Check for rapid succession
        if self._has_rapid_succession(graph, tx):
            patterns.append('rapid_succession')
        
        # Check for price manipulation pattern
        if self._detect_price_manipulation(graph, tx):
            patterns.append('price_manipulation')
        
        # Check for layering pattern
        if self._detect_layering(graph, tx):
            patterns.append('layering')
        
        return patterns
    
    def _has_circular_pattern(self, graph: nx.DiGraph, from_addr: str, to_addr: str) -> bool:
        """Check if there's a path back from to_addr to from_addr"""
        try:
            path = nx.shortest_path(graph, to_addr, from_addr)
            return len(path) <= 5  # Circular within 5 hops is suspicious
        except nx.NetworkXNoPath:
            return False
    
    def _has_rapid_succession(self, graph: nx.DiGraph, tx: Transaction) -> bool:
        """Check for multiple transactions in short time window"""
        if graph.has_edge(tx.from_address, tx.to_address):
            edge_data = graph[tx.from_address][tx.to_address]
            transactions = edge_data.get('transactions', [])
            
            # Check if multiple transactions within 1 hour
            recent_txs = [t for t in transactions 
                         if abs((t.timestamp - tx.timestamp).total_seconds()) < 3600]
            
            return len(recent_txs) >= 3
        return False

# API Server
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="Wash Trading Detection API")
analyzer = TransactionGraphAnalyzer()

class TransactionRequest(BaseModel):
    transaction_hash: str
    from_address: str
    to_address: str
    amount: float
    timestamp: str
    network: str = 'ethereum'

@app.post("/api/v1/analyze/transaction")
async def analyze_transaction(request: TransactionRequest):
    """Analyze transaction for wash trading patterns"""
    try:
        tx = Transaction(
            hash=request.transaction_hash,
            from_address=request.from_address,
            to_address=request.to_address,
            amount=request.amount,
            timestamp=datetime.fromisoformat(request.timestamp),
            network=request.network
        )
        
        result = await analyzer.analyze_transaction(tx)
        return result
        
    except Exception as e:
        logger.error(f"Analysis failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)`;

  // Auto-start the pipeline when component mounts
  useEffect(() => {
    if (isAutoMode && documents.length === 0) {
      setTimeout(() => {
        startArchitectureGeneration();
      }, 1000);
    }
  }, [isAutoMode]);

  // Auto-progress through stages
  useEffect(() => {
    if (isAutoMode && !isGenerating && selectedDocument?.status === 'review') {
      // Auto-approve after 3 seconds of review
      const approveTimeout = setTimeout(() => {
        setSelectedDocument(prev => prev ? { ...prev, status: 'approved' } : null);
        setDocuments(prev => prev.map(doc => 
          doc.id === selectedDocument?.id ? { ...doc, status: 'approved' } : doc
        ));
        
        // Start next document generation
        setTimeout(() => {
          if (!documents.find(d => d.type === 'specs')) {
            startSpecsGeneration();
          } else if (!documents.find(d => d.name.includes('Frontend'))) {
            startCodeGeneration('frontend');
          } else if (!documents.find(d => d.name.includes('Backend'))) {
            startCodeGeneration('backend');
          }
        }, 1500);
      }, 3000);
      
      return () => clearTimeout(approveTimeout);
    }
  }, [isAutoMode, isGenerating, selectedDocument, documents]);

  // Simulate typing effect for live document generation
  useEffect(() => {
    if (isGenerating && selectedDocument) {
      let content = '';
      let targetContent = '';
      
      switch (selectedDocument.type) {
        case 'architecture':
          targetContent = architectureContent;
          break;
        case 'specs':
          targetContent = specsContent;
          break;
        case 'code':
          targetContent = selectedDocument.name.includes('Frontend') 
            ? frontendCodeContent 
            : backendCodeContent;
          break;
      }
      
      let index = 0;
      const interval = setInterval(() => {
        if (index < targetContent.length) {
          // Vary chunk size for more realistic typing
          const randomValue = Math.random();
          let chunkSize;
          if (randomValue < 0.1) {
            // Occasional pause (small chunk)
            chunkSize = 1;
          } else if (randomValue < 0.3) {
            // Slow typing
            chunkSize = Math.floor(Math.random() * 10) + 5;
          } else if (randomValue < 0.8) {
            // Normal typing
            chunkSize = Math.floor(Math.random() * 30) + 20;
          } else {
            // Fast typing (copying/pasting)
            chunkSize = Math.floor(Math.random() * 80) + 50;
          }
          
          content = targetContent.substring(0, index + chunkSize);
          setCurrentText(content);
          index += chunkSize;
          
          // Update document progress
          const progress = (index / targetContent.length) * 100;
          setDevState(prev => ({ ...prev, progress: Math.min(progress, 100) }));
        } else {
          clearInterval(interval);
          setIsGenerating(false);
          setSelectedDocument(prev => prev ? { ...prev, status: 'review', content: targetContent } : null);
          setDocuments(prev => prev.map(doc => 
            doc.id === selectedDocument.id 
              ? { ...doc, status: 'review', content: targetContent }
              : doc
          ));
        }
      }, 30); // Faster interval for smoother animation
      
      return () => clearInterval(interval);
    }
  }, [isGenerating, selectedDocument]);

  const startArchitectureGeneration = () => {
    const newDoc: LiveDocument = {
      id: 'arch-001',
      name: 'System Architecture',
      type: 'architecture',
      content: '',
      status: 'generating',
      lastUpdated: new Date().toISOString(),
      version: 1
    };
    
    setDocuments([newDoc]);
    setSelectedDocument(newDoc);
    setIsGenerating(true);
    setDevState({ stage: 'architecture', progress: 0 });
    setGenerationStatus('Analyzing requirements and designing system architecture...');
    
    // Update status messages during generation
    setTimeout(() => setGenerationStatus('Defining core components and data flow...'), 2000);
    setTimeout(() => setGenerationStatus('Creating integration points and API design...'), 4000);
    setTimeout(() => setGenerationStatus('Optimizing for performance requirements...'), 6000);
  };

  const startSpecsGeneration = () => {
    const newDoc: LiveDocument = {
      id: 'spec-001',
      name: 'Technical Specifications',
      type: 'specs',
      content: '',
      status: 'generating',
      lastUpdated: new Date().toISOString(),
      version: 1
    };
    
    setDocuments(prev => [...prev, newDoc]);
    setSelectedDocument(newDoc);
    setIsGenerating(true);
    setDevState({ stage: 'specs', progress: 0 });
    setGenerationStatus('Translating architecture into detailed specifications...');
    
    setTimeout(() => setGenerationStatus('Defining API contracts and data schemas...'), 2000);
    setTimeout(() => setGenerationStatus('Creating database models and relationships...'), 4000);
    setTimeout(() => setGenerationStatus('Documenting training pipeline requirements...'), 6000);
  };

  const startCodeGeneration = (type: 'frontend' | 'backend') => {
    const newDoc: LiveDocument = {
      id: type === 'frontend' ? 'code-fe-001' : 'code-be-001',
      name: type === 'frontend' ? 'Frontend - React Dashboard' : 'Backend - Python API',
      type: 'code',
      content: '',
      status: 'generating',
      lastUpdated: new Date().toISOString(),
      version: 1
    };
    
    setDocuments(prev => [...prev, newDoc]);
    setSelectedDocument(newDoc);
    setIsGenerating(true);
    setDevState({ stage: type, progress: 0 });
    
    if (type === 'frontend') {
      setGenerationStatus('Creating React components and hooks...');
      setTimeout(() => setGenerationStatus('Building real-time WebSocket connections...'), 2000);
      setTimeout(() => setGenerationStatus('Implementing data visualization with Recharts...'), 4000);
      setTimeout(() => setGenerationStatus('Adding responsive UI with Tailwind CSS...'), 6000);
    } else {
      setGenerationStatus('Implementing Graph Neural Network architecture...');
      setTimeout(() => setGenerationStatus('Creating transaction analysis algorithms...'), 2000);
      setTimeout(() => setGenerationStatus('Building FastAPI endpoints and validators...'), 4000);
      setTimeout(() => setGenerationStatus('Integrating with Kafka and Redis...'), 6000);
    }
  };

  const handleHumanFeedback = (feedback: string, severity: 'minor' | 'major' | 'critical') => {
    if (selectedDocument) {
      const newFeedback: HumanFeedback = {
        documentId: selectedDocument.id,
        feedback,
        severity,
        resolved: false
      };
      
      setFeedbackItems(prev => [...prev, newFeedback]);
      setSelectedDocument(prev => prev ? { ...prev, status: 'iterating', version: prev.version + 1 } : null);
      setDevState(prev => ({ 
        ...prev, 
        isIterating: true, 
        iterationCount: (prev.iterationCount || 0) + 1 
      }));
      
      // Simulate iteration
      setTimeout(() => {
        setIsGenerating(true);
        setDevState(prev => ({ ...prev, isIterating: false }));
      }, 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Live Agent Development Pipeline
        </h2>
        <p className="text-lg text-slate-600">
          Watch as AI creates architecture, specs, and code in real-time with human iteration
        </p>
        
        {/* Auto Mode Toggle */}
        <div className="mt-4 inline-flex items-center space-x-2">
          <span className="text-sm text-slate-500">Auto Mode</span>
          <button
            onClick={() => setIsAutoMode(!isAutoMode)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isAutoMode ? 'bg-green-600' : 'bg-gray-300'
            }`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isAutoMode ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
          <span className="text-sm text-slate-500">{isAutoMode ? 'ON' : 'OFF'}</span>
        </div>
      </div>

      {/* Development Pipeline */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-900">Development Pipeline</h3>
          {devState.iterationCount ? (
            <span className="text-sm text-slate-500">
              Iteration {devState.iterationCount}
            </span>
          ) : null}
        </div>
        
        <div className="flex space-x-2 mb-6">
          {['architecture', 'specs', 'frontend', 'backend', 'testing', 'review'].map((stage) => (
            <div
              key={stage}
              className={`flex-1 text-center py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                devState.stage === stage 
                  ? 'bg-indigo-600 text-white' 
                  : documents.find(d => 
                      (stage === 'architecture' && d.type === 'architecture') ||
                      (stage === 'specs' && d.type === 'specs') ||
                      ((stage === 'frontend' || stage === 'backend') && d.type === 'code')
                    )?.status === 'approved'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {stage.charAt(0).toUpperCase() + stage.slice(1)}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document List */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Generated Documents</h3>
            
            {documents.length === 0 ? (
              <div className="space-y-3">
                <button
                  onClick={startArchitectureGeneration}
                  className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <CubeIcon className="w-5 h-5" />
                  <span>Start Architecture Design</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDocument(doc)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                      selectedDocument?.id === doc.id 
                        ? 'border-indigo-400 bg-indigo-50' 
                        : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        {doc.type === 'architecture' ? <CubeIcon className="w-4 h-4" /> :
                         doc.type === 'specs' ? <DocumentTextIcon className="w-4 h-4" /> :
                         <CodeBracketIcon className="w-4 h-4" />}
                        <span className="font-medium text-sm">{doc.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        doc.status === 'generating' ? 'bg-blue-100 text-blue-700' :
                        doc.status === 'review' ? 'bg-yellow-100 text-yellow-700' :
                        doc.status === 'iterating' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">
                      Version {doc.version} • {new Date(doc.lastUpdated).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
                
                {/* Generate Next Document */}
                {documents.length > 0 && !isGenerating && (
                  <div className="pt-3 border-t border-slate-200">
                    {!documents.find(d => d.type === 'specs') && (
                      <button
                        onClick={startSpecsGeneration}
                        className="w-full px-3 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm"
                      >
                        Generate Technical Specs
                      </button>
                    )}
                    {documents.find(d => d.type === 'specs') && !documents.find(d => d.name.includes('Frontend')) && (
                      <button
                        onClick={() => startCodeGeneration('frontend')}
                        className="w-full px-3 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm mb-2"
                      >
                        Generate Frontend Code
                      </button>
                    )}
                    {documents.find(d => d.type === 'specs') && !documents.find(d => d.name.includes('Backend')) && (
                      <button
                        onClick={() => startCodeGeneration('backend')}
                        className="w-full px-3 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm"
                      >
                        Generate Backend Code
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* AI Agents Activity */}
          {isGenerating && (
            <div className="mt-6 bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">AI Agents Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BeakerIcon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Research Agent</div>
                    <div className="text-xs text-slate-500">Analyzing SOTA approaches</div>
                  </div>
                  <CheckCircleIcon className="w-4 h-4 text-green-600" />
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <CubeIcon className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Architecture Agent</div>
                    <div className="text-xs text-slate-500">Designing system components</div>
                  </div>
                  {devState.stage === 'architecture' ? (
                    <ArrowPathIcon className="w-4 h-4 text-purple-600 animate-spin" />
                  ) : (
                    <CheckCircleIcon className="w-4 h-4 text-green-600" />
                  )}
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <CodeBracketIcon className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Code Generator</div>
                    <div className="text-xs text-slate-500">Writing implementation</div>
                  </div>
                  {(devState.stage === 'frontend' || devState.stage === 'backend') ? (
                    <ArrowPathIcon className="w-4 h-4 text-green-600 animate-spin" />
                  ) : devState.stage === 'architecture' || devState.stage === 'specs' ? (
                    <ClockIcon className="w-4 h-4 text-slate-400" />
                  ) : (
                    <CheckCircleIcon className="w-4 h-4 text-green-600" />
                  )}
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <BeakerIcon className="w-4 h-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">Testing Agent</div>
                    <div className="text-xs text-slate-500">Validating implementation</div>
                  </div>
                  <ClockIcon className="w-4 h-4 text-slate-400" />
                </div>
              </div>
              
              {/* Resources Usage */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-500 mb-2">Resource Utilization</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">GPU</span>
                    <span className="font-mono text-green-600">87%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Memory</span>
                    <span className="font-mono text-yellow-600">64%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Tokens/sec</span>
                    <span className="font-mono text-blue-600">1,247</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">API Calls</span>
                    <span className="font-mono text-purple-600">142</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Human Feedback */}
          {feedbackItems.length > 0 && (
            <div className="mt-6 bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Human Feedback</h3>
              <div className="space-y-2">
                {feedbackItems.slice(-3).map((item, idx) => (
                  <div key={idx} className="p-2 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-medium ${
                        item.severity === 'critical' ? 'text-red-600' :
                        item.severity === 'major' ? 'text-orange-600' :
                        'text-yellow-600'
                      }`}>
                        {item.severity.toUpperCase()}
                      </span>
                      <span className="text-xs text-slate-500">
                        {item.resolved ? '✓ Resolved' : 'Pending'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{item.feedback}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live Document Editor */}
        <div className="lg:col-span-2">
          <div className="bg-slate-900 rounded-xl p-6 h-[800px] flex flex-col">
            {/* Editor Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-slate-400 text-sm font-mono">
                  {selectedDocument?.name || 'No document selected'} 
                  {selectedDocument && ` • ${selectedDocument.type === 'code' ? 
                    (selectedDocument.name.includes('Frontend') ? 'TypeScript' : 'Python') : 
                    'Markdown'}`}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                {selectedDocument?.status === 'generating' && (
                  <span className="text-blue-400 text-sm flex items-center">
                    <ArrowPathIcon className="w-4 h-4 mr-1 animate-spin" />
                    Generating... {Math.round(devState.progress)}%
                  </span>
                )}
                {selectedDocument?.status === 'review' && (
                  <button
                    onClick={() => setShowVSCode(true)}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors flex items-center space-x-1"
                  >
                    <FolderOpenIcon className="w-4 h-4" />
                    <span>Open in VS Code</span>
                  </button>
                )}
              </div>
            </div>
            
            {/* AI Activity Status */}
            {isGenerating && (
              <div className="mb-3 p-2 bg-slate-800 rounded-lg border border-slate-700">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
                  </div>
                  <span className="text-xs text-green-400 font-mono">{generationStatus}</span>
                </div>
              </div>
            )}
            
            {/* Code Display */}
            <div className="flex-1 overflow-auto bg-slate-950 rounded-lg p-4">
              <pre className="text-sm">
                <code className={`language-${
                  selectedDocument?.type === 'code' ? 
                    (selectedDocument.name.includes('Frontend') ? 'typescript' : 'python') : 
                    'markdown'
                }`}>
                  {isGenerating ? currentText : (selectedDocument?.content || '// Select or generate a document to begin')}
                  {isGenerating && <span className="animate-pulse">|</span>}
                </code>
              </pre>
            </div>
            
            {/* Human Review Controls */}
            {selectedDocument?.status === 'review' && (
              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <ChatBubbleLeftRightIcon className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-300 text-sm">Human Review</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleHumanFeedback('Add more error handling', 'minor')}
                      className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 transition-colors"
                    >
                      Request Minor Changes
                    </button>
                    <button
                      onClick={() => handleHumanFeedback('Refactor authentication logic', 'major')}
                      className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700 transition-colors"
                    >
                      Request Major Changes
                    </button>
                    <button
                      onClick={() => {
                        setSelectedDocument(prev => prev ? { ...prev, status: 'approved' } : null);
                        setDocuments(prev => prev.map(doc => 
                          doc.id === selectedDocument?.id ? { ...doc, status: 'approved' } : doc
                        ));
                      }}
                      className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors flex items-center space-x-1"
                    >
                      <CheckCircleIcon className="w-4 h-4" />
                      <span>Approve</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {/* Iteration Indicator */}
            {devState.isIterating && (
              <div className="mt-4 p-3 bg-orange-900/20 border border-orange-700 rounded-lg">
                <div className="flex items-center space-x-2 text-orange-400">
                  <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  <span className="text-sm">AI is iterating based on your feedback...</span>
                </div>
              </div>
            )}
          </div>
          
          {/* VS Code Modal */}
          {showVSCode && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl max-w-4xl w-full p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-900">Open in Visual Studio Code</h3>
                  <button
                    onClick={() => setShowVSCode(false)}
                    className="text-slate-500 hover:text-slate-700"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="bg-slate-100 rounded-lg p-4 mb-4">
                  <p className="text-sm text-slate-600 mb-3">
                    The generated code has been saved to your project directory:
                  </p>
                  <div className="bg-white rounded p-3 font-mono text-sm">
                    /home/user/wash-trading-detector/{selectedDocument?.name.toLowerCase().replace(/ /g, '-')}.{
                      selectedDocument?.type === 'code' ? 
                        (selectedDocument.name.includes('Frontend') ? 'tsx' : 'py') : 
                        'md'
                    }
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                    <CommandLineIcon className="w-5 h-5" />
                    <span>Open in VS Code</span>
                  </button>
                  <button className="flex-1 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center space-x-2">
                    <FolderOpenIcon className="w-5 h-5" />
                    <span>Open Project Folder</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}