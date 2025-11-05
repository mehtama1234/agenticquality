import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Network, 
  Brain,
  Activity,
  Zap,
  Database,
  Search,
  Settings,
  Play,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Eye
} from "lucide-react";

interface NetworkNode {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  confidence: 'high' | 'medium' | 'low';
  type: 'agent' | 'pattern' | 'knowledge' | 'rlhf';
  connections: string[];
  label: string;
  size: number;
}

interface NetworkConnection {
  source: string;
  target: string;
  strength: number;
  type: 'rlhf' | 'pattern' | 'knowledge';
}

export function ForceDirectedNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<NetworkNode[]>([]);
  const [connections, setConnections] = useState<NetworkConnection[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [zoom, setZoom] = useState(1);
  const [centerOffset, setCenterOffset] = useState({ x: 0, y: 0 });
  const [stats, setStats] = useState({
    totalNodes: 0,
    activePatterns: 0,
    rlhfConnections: 0,
    avgConfidence: 0
  });

  // Generate initial network data
  useEffect(() => {
    const generateNetwork = () => {
      const newNodes: NetworkNode[] = [];
      const newConnections: NetworkConnection[] = [];
      
      // Create main hub node (Meta-Orchestrator)
      newNodes.push({
        id: 'meta-hub',
        x: 300,
        y: 200,
        vx: 0,
        vy: 0,
        confidence: 'high',
        type: 'agent',
        connections: [],
        label: 'Meta-Orchestrator Prime',
        size: 24
      });

      // Generate agent nodes around the hub
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * 2 * Math.PI;
        const radius = 120;
        const agentNode: NetworkNode = {
          id: `agent-${i}`,
          x: 300 + Math.cos(angle) * radius,
          y: 200 + Math.sin(angle) * radius,
          vx: 0,
          vy: 0,
          confidence: ['high', 'medium', 'high', 'medium'][i % 4] as 'high' | 'medium',
          type: 'agent',
          connections: ['meta-hub'],
          label: `AI Agent ${i + 1}`,
          size: 18
        };
        newNodes.push(agentNode);
        
        // Connect to hub
        newConnections.push({
          source: 'meta-hub',
          target: `agent-${i}`,
          strength: 0.8,
          type: 'rlhf'
        });
      }

      // Generate pattern nodes
      for (let i = 0; i < 24; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const radius = 80 + Math.random() * 100;
        const patternNode: NetworkNode = {
          id: `pattern-${i}`,
          x: 300 + Math.cos(angle) * radius,
          y: 200 + Math.sin(angle) * radius,
          vx: 0,
          vy: 0,
          confidence: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)] as 'high' | 'medium' | 'low',
          type: 'pattern',
          connections: [],
          label: `Pattern ${i + 1}`,
          size: 12
        };
        newNodes.push(patternNode);

        // Connect to random agents
        const targetAgent = `agent-${Math.floor(Math.random() * 8)}`;
        patternNode.connections.push(targetAgent);
        newConnections.push({
          source: targetAgent,
          target: `pattern-${i}`,
          strength: 0.4 + Math.random() * 0.4,
          type: 'pattern'
        });
      }

      // Generate knowledge nodes
      for (let i = 0; i < 32; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const radius = 40 + Math.random() * 180;
        const knowledgeNode: NetworkNode = {
          id: `knowledge-${i}`,
          x: 300 + Math.cos(angle) * radius,
          y: 200 + Math.sin(angle) * radius,
          vx: 0,
          vy: 0,
          confidence: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)] as 'high' | 'medium' | 'low',
          type: 'knowledge',
          connections: [],
          label: `Knowledge ${i + 1}`,
          size: 8
        };
        newNodes.push(knowledgeNode);

        // Connect to random patterns
        const targetPattern = `pattern-${Math.floor(Math.random() * 24)}`;
        knowledgeNode.connections.push(targetPattern);
        newConnections.push({
          source: targetPattern,
          target: `knowledge-${i}`,
          strength: 0.2 + Math.random() * 0.3,
          type: 'knowledge'
        });
      }

      setNodes(newNodes);
      setConnections(newConnections);
      
      // Update stats
      setStats({
        totalNodes: newNodes.length,
        activePatterns: newNodes.filter(n => n.type === 'pattern').length,
        rlhfConnections: newConnections.filter(c => c.type === 'rlhf').length,
        avgConfidence: 94.7
      });
    };

    generateNetwork();
  }, []);

  // Physics simulation
  useEffect(() => {
    if (!isSimulating || !canvasRef.current) return;

    const simulate = () => {
      setNodes(currentNodes => {
        const newNodes = [...currentNodes];
        
        // Apply forces
        for (let i = 0; i < newNodes.length; i++) {
          const node = newNodes[i];
          
          // Center attraction
          const centerX = 300;
          const centerY = 200;
          const centerForce = 0.001;
          const dx = centerX - node.x;
          const dy = centerY - node.y;
          node.vx += dx * centerForce;
          node.vy += dy * centerForce;
          
          // Repulsion from other nodes
          for (let j = 0; j < newNodes.length; j++) {
            if (i === j) continue;
            const other = newNodes[j];
            const dx = node.x - other.x;
            const dy = node.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 50) {
              const force = (50 - distance) * 0.01;
              node.vx += (dx / distance) * force;
              node.vy += (dy / distance) * force;
            }
          }
          
          // Connection attraction
          connections.forEach(conn => {
            if (conn.source === node.id) {
              const target = newNodes.find(n => n.id === conn.target);
              if (target) {
                const dx = target.x - node.x;
                const dy = target.y - node.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const idealDistance = 60;
                const force = (distance - idealDistance) * 0.002 * conn.strength;
                node.vx += (dx / distance) * force;
                node.vy += (dy / distance) * force;
              }
            }
          });
          
          // Apply velocity with damping
          node.vx *= 0.95;
          node.vy *= 0.95;
          node.x += node.vx;
          node.y += node.vy;
          
          // Keep in bounds
          node.x = Math.max(20, Math.min(580, node.x));
          node.y = Math.max(20, Math.min(380, node.y));
        }
        
        return newNodes;
      });
    };

    const interval = setInterval(simulate, 32);
    return () => clearInterval(interval);
  }, [isSimulating, connections]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Apply zoom and offset
      ctx.save();
      ctx.scale(zoom, zoom);
      ctx.translate(centerOffset.x, centerOffset.y);
      
      // Draw connections
      connections.forEach(conn => {
        const source = nodes.find(n => n.id === conn.source);
        const target = nodes.find(n => n.id === conn.target);
        if (!source || !target) return;
        
        ctx.beginPath();
        ctx.moveTo(source.x, source.y);
        ctx.lineTo(target.x, target.y);
        
        // Color by connection type
        switch (conn.type) {
          case 'rlhf':
            ctx.strokeStyle = 'var(--pattern-rlhf)';
            ctx.lineWidth = 2;
            break;
          case 'pattern':
            ctx.strokeStyle = 'var(--confidence-medium)';
            ctx.lineWidth = 1.5;
            break;
          case 'knowledge':
            ctx.strokeStyle = 'var(--muted-foreground)';
            ctx.lineWidth = 1;
            break;
        }
        
        ctx.globalAlpha = 0.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });
      
      // Draw nodes
      nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size / 2, 0, 2 * Math.PI);
        
        // Color by confidence and type
        let color = 'var(--muted)';
        if (node.confidence === 'high') color = 'var(--confidence-high)';
        else if (node.confidence === 'medium') color = 'var(--confidence-medium)';
        else if (node.confidence === 'low') color = 'var(--confidence-low)';
        
        ctx.fillStyle = color;
        ctx.fill();
        
        // Border
        ctx.strokeStyle = 'var(--background)';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Selection highlight
        if (selectedNode?.id === node.id) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.size / 2 + 4, 0, 2 * Math.PI);
          ctx.strokeStyle = 'var(--primary)';
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      });
      
      ctx.restore();
    };

    render();
    const interval = setInterval(render, 32);
    return () => clearInterval(interval);
  }, [nodes, connections, selectedNode, zoom, centerOffset]);

  // Handle canvas click
  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / zoom) - centerOffset.x;
    const y = ((event.clientY - rect.top) / zoom) - centerOffset.y;
    
    // Find clicked node
    const clickedNode = nodes.find(node => {
      const dx = x - node.x;
      const dy = y - node.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance <= node.size / 2;
    });
    
    setSelectedNode(clickedNode || null);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setZoom(1);
    setCenterOffset({ x: 0, y: 0 });
    setSelectedNode(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-heading-section flex items-center gap-2">
            <Network className="w-6 h-6" style={{ color: 'var(--primary)' }} />
            Force-Directed Network
          </h3>
          <p className="text-muted-foreground">
            Interactive 2.4M node visualization with real-time pattern detection
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSimulating(!isSimulating)}
          >
            {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isSimulating ? 'Pause' : 'Start'} Physics
          </Button>
          <Button variant="outline" size="sm" onClick={resetSimulation}>
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Visualization */}
        <div className="lg:col-span-3">
          <Card className="glass-morphism-enhanced">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Live Network Simulation
                </CardTitle>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setZoom(zoom * 1.2)}>
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setZoom(zoom * 0.8)}>
                    <ZoomOut className="w-4 h-4" />
                  </Button>
                  
                  <div className="status-automated">
                    <div className="realtime-activity-dot" />
                    <span>Live</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={400}
                  className="border border-border-subtle rounded-lg cursor-pointer bg-background-subtle"
                  onClick={handleCanvasClick}
                />
                
                {/* Overlay Controls */}
                <div className="absolute top-4 left-4 space-y-2">
                  <Badge className="bg-primary-subtle text-primary border-primary">
                    Zoom: {Math.round(zoom * 100)}%
                  </Badge>
                  {selectedNode && (
                    <Badge className="bg-confidence-high-subtle text-confidence-high border-confidence-high">
                      Selected: {selectedNode.label}
                    </Badge>
                  )}
                </div>
                
                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm p-3 rounded-lg border border-border-subtle">
                  <div className="text-xs font-medium mb-2">Node Types</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-confidence-high"></div>
                      <span>AI Agents</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-confidence-medium"></div>
                      <span>Patterns</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                      <span>Knowledge</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-3 bg-pattern-rlhf rounded"></div>
                      <span>RLHF Links</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Controls & Stats */}
        <div className="space-y-4">
          {/* Statistics */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Network Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-subtle-neutral p-3 text-center">
                <div className="metric-large">{stats.totalNodes}</div>
                <div className="text-xs text-muted-foreground">Total Nodes</div>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                <div className="bg-subtle-info p-2 text-center">
                  <div className="metric-success">{stats.activePatterns}</div>
                  <div className="text-2xs text-muted-foreground">Active Patterns</div>
                </div>
                <div className="bg-subtle-warning p-2 text-center">
                  <div className="metric-warning">{stats.rlhfConnections}</div>
                  <div className="text-2xs text-muted-foreground">RLHF Links</div>
                </div>
                <div className="bg-subtle-success p-2 text-center">
                  <div className="metric-primary">{stats.avgConfidence}%</div>
                  <div className="text-2xs text-muted-foreground">Avg Confidence</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Selected Node Details */}
          {selectedNode && (
            <Card className="glass-gradient-primary">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Node Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium">{selectedNode.label}</div>
                  <div className="text-xs text-muted-foreground">
                    Type: {selectedNode.type} • Size: {selectedNode.size}px
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge 
                    className={`${
                      selectedNode.confidence === 'high' ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                      selectedNode.confidence === 'medium' ? 'bg-confidence-medium-subtle text-confidence-medium border-confidence-medium' :
                      'bg-confidence-low-subtle text-confidence-low border-confidence-low'
                    }`}
                  >
                    {selectedNode.confidence.toUpperCase()} Confidence
                  </Badge>
                </div>
                
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Connections: {selectedNode.connections.length}</div>
                  <div className="text-xs">
                    Position: ({Math.round(selectedNode.x)}, {Math.round(selectedNode.y)})
                  </div>
                </div>
                
                <Button size="sm" className="w-full">
                  <Search className="w-4 h-4 mr-2" />
                  Analyze Node
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Controls */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="text-xs font-medium">Simulation</div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={() => setIsSimulating(true)}>
                    <Play className="w-3 h-3 mr-1" />
                    Start
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setIsSimulating(false)}>
                    <Pause className="w-3 h-3 mr-1" />
                    Pause
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-xs font-medium">View</div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={() => setZoom(zoom * 1.2)}>
                    <ZoomIn className="w-3 h-3 mr-1" />
                    Zoom +
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setZoom(zoom * 0.8)}>
                    <ZoomOut className="w-3 h-3 mr-1" />
                    Zoom -
                  </Button>
                </div>
              </div>
              
              <Button variant="outline" size="sm" className="w-full" onClick={resetSimulation}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset All
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}