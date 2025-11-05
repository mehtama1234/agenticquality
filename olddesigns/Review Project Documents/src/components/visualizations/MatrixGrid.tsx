import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  Grid3X3, 
  TrendingUp,
  Activity,
  Filter,
  Download,
  RefreshCw,
  Zap,
  Eye,
  Settings,
  BarChart3
} from "lucide-react";

interface MatrixCell {
  id: string;
  x: number;
  y: number;
  value: number;
  confidence: 'high' | 'medium' | 'low';
  pattern: 'rlhf' | 'edge-case' | 'optimization' | 'drift' | 'normal';
  frequency: number;
  agent: string;
  lastUpdated: Date;
}

interface FilterOptions {
  confidence: 'all' | 'high' | 'medium' | 'low';
  pattern: 'all' | 'rlhf' | 'edge-case' | 'optimization' | 'drift';
  minFrequency: number;
}

export function MatrixGrid() {
  const [matrixData, setMatrixData] = useState<MatrixCell[]>([]);
  const [selectedCell, setSelectedCell] = useState<MatrixCell | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    confidence: 'all',
    pattern: 'all',
    minFrequency: 0
  });
  const [isLive, setIsLive] = useState(true);
  const [gridSize] = useState({ rows: 12, cols: 16 });

  // Generate matrix data
  useEffect(() => {
    const generateMatrix = () => {
      const agents = ['Agent-Alpha', 'Agent-Beta', 'Agent-Gamma', 'Agent-Delta', 'Agent-Epsilon'];
      const patterns = ['rlhf', 'edge-case', 'optimization', 'drift', 'normal'] as const;
      const confidences = ['high', 'medium', 'low'] as const;
      
      const newData: MatrixCell[] = [];
      
      for (let y = 0; y < gridSize.rows; y++) {
        for (let x = 0; x < gridSize.cols; x++) {
          const cell: MatrixCell = {
            id: `cell-${x}-${y}`,
            x,
            y,
            value: Math.random() * 100,
            confidence: confidences[Math.floor(Math.random() * confidences.length)],
            pattern: patterns[Math.floor(Math.random() * patterns.length)],
            frequency: Math.floor(Math.random() * 50) + 1,
            agent: agents[Math.floor(Math.random() * agents.length)],
            lastUpdated: new Date(Date.now() - Math.random() * 3600000)
          };
          newData.push(cell);
        }
      }
      
      setMatrixData(newData);
    };

    generateMatrix();
  }, [gridSize]);

  // Live updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setMatrixData(current => 
        current.map(cell => {
          // Randomly update some cells
          if (Math.random() < 0.05) { // 5% chance per cell
            return {
              ...cell,
              value: Math.max(0, Math.min(100, cell.value + (Math.random() - 0.5) * 20)),
              frequency: cell.frequency + (Math.random() < 0.3 ? 1 : 0),
              lastUpdated: new Date()
            };
          }
          return cell;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isLive]);

  // Filter data
  const filteredData = matrixData.filter(cell => {
    if (filters.confidence !== 'all' && cell.confidence !== filters.confidence) return false;
    if (filters.pattern !== 'all' && cell.pattern !== filters.pattern) return false;
    if (cell.frequency < filters.minFrequency) return false;
    return true;
  });

  const getCellColor = (cell: MatrixCell) => {
    // Base color on confidence
    let baseColor = '';
    switch (cell.confidence) {
      case 'high':
        baseColor = 'var(--confidence-high)';
        break;
      case 'medium':
        baseColor = 'var(--confidence-medium)';
        break;
      case 'low':
        baseColor = 'var(--confidence-low)';
        break;
    }
    
    // Adjust opacity based on value
    const opacity = 0.2 + (cell.value / 100) * 0.8;
    return `${baseColor}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`;
  };

  const getPatternColor = (pattern: string) => {
    switch (pattern) {
      case 'rlhf': return 'var(--pattern-rlhf)';
      case 'edge-case': return 'var(--pattern-edge-case)';
      case 'optimization': return 'var(--pattern-optimization)';
      case 'drift': return 'var(--pattern-drift)';
      default: return 'var(--muted)';
    }
  };

  const generateReport = () => {
    const totalCells = filteredData.length;
    const highConfidence = filteredData.filter(c => c.confidence === 'high').length;
    const avgValue = filteredData.reduce((sum, c) => sum + c.value, 0) / totalCells;
    const patternCounts = filteredData.reduce((acc, c) => {
      acc[c.pattern] = (acc[c.pattern] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    alert(`Matrix Report:
    Total Cells: ${totalCells}
    High Confidence: ${highConfidence} (${((highConfidence/totalCells)*100).toFixed(1)}%)
    Average Value: ${avgValue.toFixed(1)}
    Pattern Distribution: ${Object.entries(patternCounts).map(([k,v]) => `${k}: ${v}`).join(', ')}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-heading-section flex items-center gap-2">
            <Grid3X3 className="w-6 h-6" style={{ color: 'var(--primary)' }} />
            Intelligence Matrix View
          </h3>
          <p className="text-muted-foreground">
            Confidence correlation heatmap with pattern frequency analysis
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsLive(!isLive)}
          >
            {isLive ? <Activity className="w-4 h-4" /> : <RefreshCw className="w-4 h-4" />}
            {isLive ? 'Live' : 'Paused'}
          </Button>
          <Button variant="outline" size="sm" onClick={generateReport}>
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Matrix View */}
        <div className="lg:col-span-3">
          <Card className="glass-morphism-enhanced">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Confidence Correlation Matrix ({gridSize.cols}×{gridSize.rows})
                </CardTitle>
                
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary-subtle text-primary border-primary">
                    {filteredData.length} cells visible
                  </Badge>
                  
                  {isLive && (
                    <div className="status-automated">
                      <div className="realtime-activity-dot" />
                      <span>Live Updates</span>
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {/* Matrix Grid */}
                <div 
                  className="grid gap-1 p-4 bg-background-subtle rounded-lg"
                  style={{ 
                    gridTemplateColumns: `repeat(${gridSize.cols}, 1fr)`,
                    aspectRatio: `${gridSize.cols}/${gridSize.rows}`
                  }}
                >
                  {filteredData.map(cell => (
                    <div
                      key={cell.id}
                      className={`aspect-square rounded cursor-pointer transition-all duration-200 hover:scale-110 hover:z-10 relative ${
                        selectedCell?.id === cell.id ? 'ring-2 ring-primary scale-110' : ''
                      }`}
                      style={{ 
                        backgroundColor: getCellColor(cell),
                        border: `1px solid ${getPatternColor(cell.pattern)}`
                      }}
                      onClick={() => setSelectedCell(cell)}
                      title={`${cell.agent} - ${cell.pattern} - ${cell.value.toFixed(1)}%`}
                    >
                      {/* High value indicator */}
                      {cell.value > 80 && (
                        <div className="absolute top-0 right-0 w-2 h-2 bg-confidence-high rounded-full transform translate-x-1 -translate-y-1" />
                      )}
                      
                      {/* Pattern indicator */}
                      {cell.pattern === 'rlhf' && (
                        <div className="absolute bottom-0 left-0 w-2 h-2 bg-pattern-rlhf rounded-full transform -translate-x-1 translate-y-1" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-card/50 rounded-lg">
                  <div>
                    <div className="text-xs font-medium mb-2">Confidence</div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--confidence-high)' }}></div>
                        <span className="text-xs">High</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--confidence-medium)' }}></div>
                        <span className="text-xs">Medium</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--confidence-low)' }}></div>
                        <span className="text-xs">Low</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs font-medium mb-2">Patterns</div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--pattern-rlhf)' }}></div>
                        <span className="text-xs">RLHF</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--pattern-edge-case)' }}></div>
                        <span className="text-xs">Edge Case</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--pattern-optimization)' }}></div>
                        <span className="text-xs">Optimization</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs font-medium mb-2">Indicators</div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-confidence-high rounded-full"></div>
                        <span className="text-xs">High Value (&gt;80%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-pattern-rlhf rounded-full"></div>
                        <span className="text-xs">RLHF Pattern</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs font-medium mb-2">Opacity</div>
                    <div className="text-xs text-muted-foreground">
                      Intensity represents correlation strength (0-100%)
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Filters */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-medium">Confidence Level</div>
                <div className="grid grid-cols-2 gap-1">
                  {(['all', 'high', 'medium', 'low'] as const).map(level => (
                    <Button
                      key={level}
                      variant={filters.confidence === level ? "default" : "outline"}
                      size="sm"
                      className="text-xs"
                      onClick={() => setFilters(f => ({ ...f, confidence: level }))}
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium">Pattern Type</div>
                <div className="grid grid-cols-1 gap-1">
                  {(['all', 'rlhf', 'edge-case', 'optimization', 'drift'] as const).map(pattern => (
                    <Button
                      key={pattern}
                      variant={filters.pattern === pattern ? "default" : "outline"}
                      size="sm"
                      className="text-xs"
                      onClick={() => setFilters(f => ({ ...f, pattern }))}
                    >
                      {pattern}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium">Min Frequency: {filters.minFrequency}</div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={filters.minFrequency}
                  onChange={(e) => setFilters(f => ({ ...f, minFrequency: parseInt(e.target.value) }))}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="glass-morphism">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Matrix Analytics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-subtle-neutral p-3 text-center">
                <div className="metric-large">{filteredData.length}</div>
                <div className="text-xs text-muted-foreground">Active Cells</div>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                <div className="bg-subtle-success p-2 text-center">
                  <div className="metric-success">
                    {filteredData.filter(c => c.confidence === 'high').length}
                  </div>
                  <div className="text-2xs text-muted-foreground">High Confidence</div>
                </div>
                <div className="bg-subtle-warning p-2 text-center">
                  <div className="metric-warning">
                    {filteredData.filter(c => c.pattern === 'rlhf').length}
                  </div>
                  <div className="text-2xs text-muted-foreground">RLHF Patterns</div>
                </div>
                <div className="bg-subtle-info p-2 text-center">
                  <div className="metric-primary">
                    {(filteredData.reduce((sum, c) => sum + c.value, 0) / filteredData.length).toFixed(1)}%
                  </div>
                  <div className="text-2xs text-muted-foreground">Avg Correlation</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Selected Cell Details */}
          {selectedCell && (
            <Card className="glass-gradient-primary">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Cell Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium">Position ({selectedCell.x}, {selectedCell.y})</div>
                  <div className="text-xs text-muted-foreground">
                    Agent: {selectedCell.agent}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Correlation</span>
                    <span className="font-medium">{selectedCell.value.toFixed(1)}%</span>
                  </div>
                  <div className="confidence-bar-sophisticated h-2">
                    <div 
                      className="confidence-fill-sophisticated h-full bg-primary"
                      style={{ width: `${selectedCell.value}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge 
                    className={`${
                      selectedCell.confidence === 'high' ? 'bg-confidence-high-subtle text-confidence-high border-confidence-high' :
                      selectedCell.confidence === 'medium' ? 'bg-confidence-medium-subtle text-confidence-medium border-confidence-medium' :
                      'bg-confidence-low-subtle text-confidence-low border-confidence-low'
                    }`}
                  >
                    {selectedCell.confidence.toUpperCase()}
                  </Badge>
                  
                  <Badge 
                    className="text-xs"
                    style={{
                      backgroundColor: `${getPatternColor(selectedCell.pattern)}20`,
                      color: getPatternColor(selectedCell.pattern),
                      borderColor: getPatternColor(selectedCell.pattern)
                    }}
                  >
                    {selectedCell.pattern}
                  </Badge>
                </div>
                
                <div className="space-y-1">
                  <div className="text-xs">
                    <span className="text-muted-foreground">Frequency:</span> {selectedCell.frequency}
                  </div>
                  <div className="text-xs">
                    <span className="text-muted-foreground">Updated:</span> {selectedCell.lastUpdated.toLocaleTimeString()}
                  </div>
                </div>
                
                <Button size="sm" className="w-full">
                  <Zap className="w-4 h-4 mr-2" />
                  Analyze Pattern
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
                <Button variant="outline" size="sm" className="w-full" onClick={generateReport}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
                
                <Button variant="outline" size="sm" className="w-full" onClick={() => setIsLive(!isLive)}>
                  {isLive ? <Activity className="w-4 h-4 mr-2" /> : <RefreshCw className="w-4 h-4 mr-2" />}
                  {isLive ? 'Pause Updates' : 'Resume Live'}
                </Button>
              </div>
              
              <div className="text-xs text-muted-foreground p-2 bg-subtle-info">
                💡 Click any cell to analyze correlation patterns
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}