import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Layers3, 
  Camera,
  RotateCcw,
  Play,
  Pause,
  Maximize,
  Eye,
  Settings,
  Zap,
  MousePointer
} from "lucide-react";

interface Layer3D {
  id: string;
  name: string;
  depth: number;
  color: string;
  opacity: number;
  nodes: Node3D[];
  isVisible: boolean;
}

interface Node3D {
  id: string;
  x: number;
  y: number;
  z: number;
  size: number;
  confidence: 'high' | 'medium' | 'low';
  type: 'knowledge' | 'pattern' | 'agent' | 'connection';
  label: string;
  connections: string[];
  temporal: number; // temporal evolution position
}

interface CameraPosition {
  x: number;
  y: number;
  z: number;
  rotationX: number;
  rotationY: number;
  zoom: number;
}

export function LayeredThreeD() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [layers, setLayers] = useState<Layer3D[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node3D | null>(null);
  
  // Color resolution helper - gets actual color values from CSS custom properties
  const resolveColor = useCallback((cssVar: string): string => {
    if (typeof window === 'undefined') return '#666666';
    
    try {
      // Get the custom property value from the root element
      const rootStyle = getComputedStyle(document.documentElement);
      const customPropName = cssVar.match(/var\((--[^)]+)\)/)?.[1];
      
      if (customPropName) {
        const customPropValue = rootStyle.getPropertyValue(customPropName).trim();
        
        // If it's an oklch color, we need to convert it for canvas
        if (customPropValue.startsWith('oklch(')) {
          // For now, create a temp element to let the browser convert it
          const tempElement = document.createElement('div');
          tempElement.style.color = customPropValue;
          tempElement.style.position = 'absolute';
          tempElement.style.visibility = 'hidden';
          document.body.appendChild(tempElement);
          const computedColor = window.getComputedStyle(tempElement).color;
          document.body.removeChild(tempElement);
          return computedColor;
        }
        
        return customPropValue;
      }
      
      // Fallback: create temporary element
      const tempElement = document.createElement('div');
      tempElement.style.color = cssVar;
      tempElement.style.position = 'absolute';
      tempElement.style.visibility = 'hidden';
      document.body.appendChild(tempElement);
      const computedColor = window.getComputedStyle(tempElement).color;
      document.body.removeChild(tempElement);
      
      return computedColor || '#666666';
    } catch (error) {
      console.warn('Failed to resolve color:', cssVar, error);
      return '#666666';
    }
  }, []);
  const [camera, setCamera] = useState<CameraPosition>({
    x: 0,
    y: 0,
    z: 200,
    rotationX: -15,
    rotationY: 25,
    zoom: 1
  });
  const [isRotating, setIsRotating] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [temporalFrame, setTemporalFrame] = useState(0);

  // Initialize 3D layers
  useEffect(() => {
    const initializeLayers = () => {
      const newLayers: Layer3D[] = [
        {
          id: 'layer-knowledge',
          name: 'Knowledge Base',
          depth: 0,
          color: resolveColor('var(--chart-6)'),
          opacity: 0.3,
          isVisible: true,
          nodes: []
        },
        {
          id: 'layer-patterns',
          name: 'Pattern Recognition',
          depth: 50,
          color: resolveColor('var(--confidence-medium)'),
          opacity: 0.5,
          isVisible: true,
          nodes: []
        },
        {
          id: 'layer-learning',
          name: 'RLHF Learning',
          depth: 100,
          color: resolveColor('var(--pattern-rlhf)'),
          opacity: 0.7,
          isVisible: true,
          nodes: []
        },
        {
          id: 'layer-agents',
          name: 'AI Agents',
          depth: 150,
          color: resolveColor('var(--confidence-high)'),
          opacity: 0.8,
          isVisible: true,
          nodes: []
        },
        {
          id: 'layer-meta',
          name: 'Meta-Learning',
          depth: 200,
          color: resolveColor('var(--insight)'),
          opacity: 0.9,
          isVisible: true,
          nodes: []
        },
        {
          id: 'layer-evolution',
          name: 'Temporal Evolution',
          depth: 250,
          color: resolveColor('var(--primary)'),
          opacity: 1.0,
          isVisible: true,
          nodes: []
        },
        {
          id: 'layer-emergence',
          name: 'Emergent Properties',
          depth: 300,
          color: resolveColor('var(--chart-4)'),
          opacity: 0.95,
          isVisible: true,
          nodes: []
        }
      ];

      // Populate layers with nodes
      newLayers.forEach((layer, layerIndex) => {
        const nodeCount = Math.max(5, 20 - layerIndex * 2);
        
        for (let i = 0; i < nodeCount; i++) {
          const angle = (i / nodeCount) * 2 * Math.PI;
          const radius = 80 + Math.random() * 60;
          
          const node: Node3D = {
            id: `${layer.id}-node-${i}`,
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            z: layer.depth + (Math.random() - 0.5) * 30,
            size: 8 + Math.random() * 12,
            confidence: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)] as any,
            type: ['knowledge', 'pattern', 'agent', 'connection'][Math.floor(Math.random() * 4)] as any,
            label: `${layer.name} Node ${i + 1}`,
            connections: [],
            temporal: Math.random()
          };
          
          layer.nodes.push(node);
        }
      });

      setLayers(newLayers);
    };

    initializeLayers();
  }, [resolveColor]);

  // Animation loop
  useEffect(() => {
    if (!isAnimating) return;

    const interval = setInterval(() => {
      setTemporalFrame(frame => (frame + 0.01) % 1);
      
      if (isRotating) {
        setCamera(cam => ({
          ...cam,
          rotationY: (cam.rotationY + 0.5) % 360
        }));
      }
    }, 50);

    return () => clearInterval(interval);
  }, [isAnimating, isRotating]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      // Calculate view matrix
      const cos = Math.cos(camera.rotationY * Math.PI / 180);
      const sin = Math.sin(camera.rotationY * Math.PI / 180);
      
      // Collect all nodes with depth sorting
      const allNodes: Array<{node: Node3D, layer: Layer3D, projected: {x: number, y: number, z: number}}> = [];
      
      layers.forEach(layer => {
        if (!layer.isVisible) return;
        
        layer.nodes.forEach(node => {
          // Apply temporal animation
          const temporalOffset = Math.sin(temporalFrame * 2 * Math.PI + node.temporal * Math.PI * 2) * 10;
          
          // 3D to 2D projection with rotation
          const rotatedX = node.x * cos - (node.z - camera.z) * sin;
          const rotatedZ = node.x * sin + (node.z - camera.z) * cos;
          
          const perspective = 300 / (300 + rotatedZ);
          const projectedX = centerX + (rotatedX + camera.x) * perspective * camera.zoom;
          const projectedY = centerY + (node.y + camera.y + temporalOffset) * perspective * camera.zoom;
          
          allNodes.push({
            node,
            layer,
            projected: { x: projectedX, y: projectedY, z: rotatedZ }
          });
        });
      });
      
      // Sort by depth (z-buffer)
      allNodes.sort((a, b) => b.projected.z - a.projected.z);
      
      // Draw layer backgrounds first
      layers.forEach(layer => {
        if (!layer.isVisible) return;
        
        const layerZ = layer.depth - camera.z;
        const rotatedLayerZ = layerZ * cos;
        const perspective = 300 / (300 + rotatedLayerZ);
        
        if (perspective > 0.1) {
          ctx.globalAlpha = layer.opacity * 0.1;
          ctx.fillStyle = layer.color;
          ctx.fillRect(
            centerX - 150 * perspective * camera.zoom,
            centerY - 100 * perspective * camera.zoom,
            300 * perspective * camera.zoom,
            200 * perspective * camera.zoom
          );
        }
      });
      
      ctx.globalAlpha = 1;
      
      // Draw connections between nodes
      ctx.strokeStyle = resolveColor('var(--muted-foreground)');
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3;
      
      for (let i = 0; i < allNodes.length - 1; i++) {
        const node1 = allNodes[i];
        const node2 = allNodes[i + 1];
        
        if (Math.random() < 0.05) { // Random connections
          ctx.beginPath();
          ctx.moveTo(node1.projected.x, node1.projected.y);
          ctx.lineTo(node2.projected.x, node2.projected.y);
          ctx.stroke();
        }
      }
      
      ctx.globalAlpha = 1;
      
      // Draw nodes
      allNodes.forEach(({node, layer, projected}) => {
        if (projected.x < -50 || projected.x > canvas.width + 50 || 
            projected.y < -50 || projected.y > canvas.height + 50) return;
        
        const perspective = 300 / (300 + projected.z);
        const size = node.size * perspective * camera.zoom;
        
        if (size < 1) return;
        
        // Node shadow
        ctx.globalAlpha = 0.2;
        ctx.beginPath();
        ctx.arc(projected.x + 2, projected.y + 2, size, 0, 2 * Math.PI);
        ctx.fillStyle = '#000000';
        ctx.fill();
        
        // Node body
        ctx.globalAlpha = layer.opacity;
        ctx.beginPath();
        ctx.arc(projected.x, projected.y, size, 0, 2 * Math.PI);
        
        // Color by confidence
        let nodeColor = layer.color;
        if (node.confidence === 'high') nodeColor = resolveColor('var(--confidence-high)');
        else if (node.confidence === 'medium') nodeColor = resolveColor('var(--confidence-medium)');
        else if (node.confidence === 'low') nodeColor = resolveColor('var(--confidence-low)');
        
        ctx.fillStyle = nodeColor;
        ctx.fill();
        
        // Node border
        ctx.globalAlpha = 1;
        ctx.strokeStyle = resolveColor('var(--background)');
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Selection highlight
        if (selectedNode?.id === node.id) {
          ctx.strokeStyle = resolveColor('var(--primary)');
          ctx.lineWidth = 3;
          ctx.stroke();
          
          // Pulse effect
          ctx.globalAlpha = 0.3;
          ctx.beginPath();
          ctx.arc(projected.x, projected.y, size + 5 + Math.sin(temporalFrame * 4 * Math.PI) * 3, 0, 2 * Math.PI);
          ctx.strokeStyle = resolveColor('var(--primary)');
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        
        ctx.globalAlpha = 1;
      });
      
      // Draw layer depth indicators
      ctx.font = '12px system-ui';
      ctx.fillStyle = resolveColor('var(--muted-foreground)');
      layers.forEach((layer, index) => {
        if (!layer.isVisible) return;
        ctx.fillText(layer.name, 10, 20 + index * 15);
      });
    };

    render();
    const interval = setInterval(render, 50);
    return () => clearInterval(interval);
  }, [layers, camera, temporalFrame, selectedNode, resolveColor]);

  // Handle canvas interaction
  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    // Find clicked node (simplified)
    let closestNode: Node3D | null = null;
    let closestDistance = Infinity;
    
    layers.forEach(layer => {
      if (!layer.isVisible) return;
      
      layer.nodes.forEach(node => {
        // Approximate projection for hit testing
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const cos = Math.cos(camera.rotationY * Math.PI / 180);
        const sin = Math.sin(camera.rotationY * Math.PI / 180);
        
        const rotatedX = node.x * cos - (node.z - camera.z) * sin;
        const rotatedZ = node.x * sin + (node.z - camera.z) * cos;
        
        const perspective = 300 / (300 + rotatedZ);
        const projectedX = centerX + (rotatedX + camera.x) * perspective * camera.zoom;
        const projectedY = centerY + (node.y + camera.y) * perspective * camera.zoom;
        
        const distance = Math.sqrt((clickX - projectedX) ** 2 + (clickY - projectedY) ** 2);
        const size = node.size * perspective * camera.zoom;
        
        if (distance < size && distance < closestDistance) {
          closestDistance = distance;
          closestNode = node;
        }
      });
    });
    
    setSelectedNode(closestNode);
  };

  const resetCamera = () => {
    setCamera({
      x: 0,
      y: 0,
      z: 200,
      rotationX: -15,
      rotationY: 25,
      zoom: 1
    });
  };

  const toggleLayer = (layerId: string) => {
    setLayers(current =>
      current.map(layer =>
        layer.id === layerId
          ? { ...layer, isVisible: !layer.isVisible }
          : layer
      )
    );
  };

  const totalNodes = layers.reduce((sum, layer) => sum + layer.nodes.length, 0);
  const visibleNodes = layers.filter(l => l.isVisible).reduce((sum, layer) => sum + layer.nodes.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-heading-section flex items-center gap-2">
            <Layers3 className="w-6 h-6" style={{ color: 'var(--primary)' }} />
            3D Knowledge Layers
          </h3>
          <p className="text-muted-foreground">
            Immersive depth visualization with temporal pattern evolution
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsRotating(!isRotating)}
          >
            {isRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            Auto-Rotate
          </Button>
          <Button variant="outline" size="sm" onClick={resetCamera}>
            <RotateCcw className="w-4 h-4" />
            Reset View
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main 3D View */}
        <div className="lg:col-span-3">
          <Card className="glass-morphism-enhanced">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Immersive 3D Visualization
                </CardTitle>
                
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary-subtle text-primary border-primary">
                    {visibleNodes} of {totalNodes} nodes
                  </Badge>
                  
                  <div className="status-high-priority">
                    <Eye className="h-4 w-4" />
                    <span>Immersive</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={500}
                  className="border border-border-subtle rounded-lg cursor-pointer bg-gradient-to-br from-background to-background-subtle"
                  onClick={handleCanvasClick}
                />
                
                {/* 3D Controls Overlay */}
                <div className="absolute top-4 left-4 space-y-2">
                  <Badge className="bg-info-subtle text-info border-info">
                    Camera: {Math.round(camera.rotationY)}° | Zoom: {Math.round(camera.zoom * 100)}%
                  </Badge>
                  <Badge className="bg-insight-subtle text-insight border-insight">
                    Temporal: {Math.round(temporalFrame * 100)}%
                  </Badge>
                </div>
                
                {/* Layer Legend */}
                <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm p-3 rounded-lg border border-border-subtle max-w-xs">
                  <div className="text-xs font-medium mb-2">Knowledge Layers (7)</div>
                  <div className="grid grid-cols-1 gap-1 max-h-32 overflow-y-auto">
                    {layers.map((layer, index) => (
                      <div key={layer.id} className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded"
                          style={{ backgroundColor: layer.color, opacity: layer.opacity }}
                        ></div>
                        <span className="text-2xs flex-1">{layer.name}</span>
                        <span className="text-2xs text-muted-foreground">Z{index}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Instructions */}
                <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm p-3 rounded-lg border border-border-subtle">
                  <div className="text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <MousePointer className="w-3 h-3" />
                      <span>Click nodes to analyze</span>
                    </div>
                    <div>• Auto-rotation enabled</div>
                    <div>• Temporal evolution active</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Camera Controls */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Camera Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-medium">Rotation Y: {Math.round(camera.rotationY)}°</div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={camera.rotationY}
                  onChange={(e) => setCamera(c => ({ ...c, rotationY: parseFloat(e.target.value) }))}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <div className="text-xs font-medium">Zoom: {Math.round(camera.zoom * 100)}%</div>
                <input
                  type="range"
                  min="0.2"
                  max="3"
                  step="0.1"
                  value={camera.zoom}
                  onChange={(e) => setCamera(c => ({ ...c, zoom: parseFloat(e.target.value) }))}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <div className="text-xs font-medium">Depth: {Math.round(camera.z)}</div>
                <input
                  type="range"
                  min="50"
                  max="400"
                  value={camera.z}
                  onChange={(e) => setCamera(c => ({ ...c, z: parseFloat(e.target.value) }))}
                  className="w-full"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" onClick={() => setIsAnimating(!isAnimating)}>
                  {isAnimating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {isAnimating ? 'Pause' : 'Play'}
                </Button>
                <Button variant="outline" size="sm" onClick={resetCamera}>
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Layer Controls */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Layers3 className="w-5 h-5" />
                Layer Visibility
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {layers.map(layer => (
                <div key={layer.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: layer.color, opacity: layer.opacity }}
                    ></div>
                    <span className="text-xs">{layer.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-6 h-6 p-0"
                    onClick={() => toggleLayer(layer.id)}
                  >
                    <Eye className={`w-3 h-3 ${layer.isVisible ? 'text-primary' : 'text-muted-foreground'}`} />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Selected Node Details */}
          {selectedNode && (
            <Card className="glass-gradient-insight">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  3D Node Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium">{selectedNode.label}</div>
                  <div className="text-xs text-muted-foreground">
                    Type: {selectedNode.type} • Size: {selectedNode.size.toFixed(1)}
                  </div>
                </div>
                
                <div>
                  <div className="text-xs text-muted-foreground mb-1">3D Position</div>
                  <div className="text-xs grid grid-cols-3 gap-1">
                    <div>X: {selectedNode.x.toFixed(0)}</div>
                    <div>Y: {selectedNode.y.toFixed(0)}</div>
                    <div>Z: {selectedNode.z.toFixed(0)}</div>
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
                    {selectedNode.confidence.toUpperCase()}
                  </Badge>
                </div>
                
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Temporal Evolution</div>
                  <div className="confidence-bar-sophisticated h-2">
                    <div 
                      className="confidence-fill-sophisticated h-full bg-insight"
                      style={{ width: `${selectedNode.temporal * 100}%` }}
                    />
                  </div>
                </div>
                
                <Button size="sm" className="w-full">
                  <Maximize className="w-4 h-4 mr-2" />
                  Focus Layer
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Statistics */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                3D Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-subtle-neutral p-3 text-center">
                <div className="metric-large">7</div>
                <div className="text-xs text-muted-foreground">Knowledge Layers</div>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                <div className="bg-subtle-success p-2 text-center">
                  <div className="metric-success">{visibleNodes}</div>
                  <div className="text-2xs text-muted-foreground">Visible Nodes</div>
                </div>
                <div className="bg-subtle-info p-2 text-center">
                  <div className="metric-primary">{Math.round(temporalFrame * 168)}</div>
                  <div className="text-2xs text-muted-foreground">Temporal Frame</div>
                </div>
                <div className="bg-subtle-warning p-2 text-center">
                  <div className="metric-warning">∞</div>
                  <div className="text-2xs text-muted-foreground">Interaction Depth</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}