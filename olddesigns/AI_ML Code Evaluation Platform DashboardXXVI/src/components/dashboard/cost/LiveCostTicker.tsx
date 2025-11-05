import { useState, useEffect } from 'react';
import { Card } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { ScrollArea } from '../../ui/scroll-area';
import { Separator } from '../../ui/separator';
import { 
  Activity, 
  DollarSign, 
  Zap,
  Clock,
  Wifi,
  WifiOff
} from 'lucide-react';

interface LiveTransaction {
  id: string;
  timestamp: Date;
  model: string;
  cost: number;
  tokens: number;
  type: 'completion' | 'embedding' | 'fine-tuning';
  team?: string;
}

interface LiveCostData {
  todayTotal: number;
  currentHourCost: number;
  transactionsCount: number;
  recentTransactions: LiveTransaction[];
}

export function LiveCostTicker() {
  const [liveData, setLiveData] = useState<LiveCostData>({
    todayTotal: 142.35,
    currentHourCost: 8.92,
    transactionsCount: 1247,
    recentTransactions: []
  });
  const [isConnected, setIsConnected] = useState(false);
  const [ws, setWs] = useState<WebSocket | null>(null);

  // Mock transaction generator for demo
  const generateMockTransaction = (): LiveTransaction => {
    const models = ['GPT-4', 'GPT-3.5', 'Claude-3', 'Codex'];
    const types: Array<'completion' | 'embedding' | 'fine-tuning'> = ['completion', 'embedding', 'fine-tuning'];
    const teams = ['Frontend Team', 'Backend Team', 'AI/ML Team'];
    
    return {
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      model: models[Math.floor(Math.random() * models.length)],
      cost: Math.random() * 2 + 0.1,
      tokens: Math.floor(Math.random() * 1000) + 100,
      type: types[Math.floor(Math.random() * types.length)],
      team: teams[Math.floor(Math.random() * teams.length)]
    };
  };

  // WebSocket connection
  useEffect(() => {
    let websocket: WebSocket;
    
    try {
      websocket = new WebSocket('ws://localhost:47890/api/v1/costs/live');
      
      websocket.onopen = () => {
        console.log('Connected to live cost updates');
        setIsConnected(true);
      };
      
      websocket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'transaction') {
            const newTransaction: LiveTransaction = {
              id: data.id,
              timestamp: new Date(data.timestamp),
              model: data.model,
              cost: data.cost,
              tokens: data.tokens,
              type: data.transactionType,
              team: data.team
            };
            
            setLiveData(prev => ({
              ...prev,
              todayTotal: prev.todayTotal + data.cost,
              currentHourCost: data.currentHourCost || prev.currentHourCost,
              transactionsCount: prev.transactionsCount + 1,
              recentTransactions: [newTransaction, ...prev.recentTransactions.slice(0, 9)]
            }));
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };
      
      websocket.onclose = () => {
        console.log('Disconnected from live cost updates');
        setIsConnected(false);
      };
      
      websocket.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
      };
      
      setWs(websocket);
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error);
      setIsConnected(false);
      
      // Fallback to mock data updates
      const mockInterval = setInterval(() => {
        const newTransaction = generateMockTransaction();
        setLiveData(prev => ({
          ...prev,
          todayTotal: prev.todayTotal + newTransaction.cost,
          transactionsCount: prev.transactionsCount + 1,
          recentTransactions: [newTransaction, ...prev.recentTransactions.slice(0, 9)]
        }));
      }, 3000);
      
      return () => clearInterval(mockInterval);
    }
    
    return () => {
      if (websocket) {
        websocket.close();
      }
    };
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getModelColor = (model: string) => {
    const colors: Record<string, string> = {
      'GPT-4': 'bg-primary/10 text-primary',
      'GPT-3.5': 'bg-accent/10 text-accent',
      'Claude-3': 'bg-success/10 text-success',
      'Codex': 'bg-warning/10 text-warning'
    };
    return colors[model] || 'bg-muted/10 text-muted-foreground';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'completion':
        return <Zap className="h-3 w-3" />;
      case 'embedding':
        return <Activity className="h-3 w-3" />;
      case 'fine-tuning':
        return <Clock className="h-3 w-3" />;
      default:
        return <DollarSign className="h-3 w-3" />;
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Activity className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-medium text-foreground">Live Cost Monitor</h3>
            <p className="text-xs text-muted-foreground">Real-time usage tracking</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {isConnected ? (
            <Wifi className="h-4 w-4 text-success" />
          ) : (
            <WifiOff className="h-4 w-4 text-muted-foreground" />
          )}
          <Badge variant={isConnected ? 'default' : 'secondary'} className="text-xs">
            {isConnected ? 'Live' : 'Demo'}
          </Badge>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-lg font-medium text-foreground">
            {formatCurrency(liveData.todayTotal)}
          </div>
          <div className="text-xs text-muted-foreground">Today's Total</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-medium text-foreground">
            {formatCurrency(liveData.currentHourCost)}
          </div>
          <div className="text-xs text-muted-foreground">This Hour</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-medium text-foreground">
            {liveData.transactionsCount.toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground">Transactions</div>
        </div>
      </div>

      <Separator className="mb-4" />

      {/* Recent Transactions Feed */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-3">Recent Activity</h4>
        <ScrollArea className="h-48">
          <div className="space-y-3">
            {liveData.recentTransactions.length === 0 ? (
              <div className="text-center py-4">
                <div className="text-sm text-muted-foreground">
                  {isConnected ? 'Waiting for transactions...' : 'Generating demo data...'}
                </div>
              </div>
            ) : (
              liveData.recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="p-1 bg-muted/10 rounded">
                      {getTypeIcon(transaction.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getModelColor(transaction.model)}`}
                        >
                          {transaction.model}
                        </Badge>
                        {transaction.team && (
                          <span className="text-xs text-muted-foreground">
                            {transaction.team}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {transaction.tokens.toLocaleString()} tokens • {formatTime(transaction.timestamp)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-sm font-medium text-foreground">
                    {formatCurrency(transaction.cost)}
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </Card>
  );
}