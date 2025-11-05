/**
 * Equity Trader Demo Dashboard
 * Built using latest shadcn components from the registry
 * Demonstrates live market data, portfolio management, and trading interface
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  BarChart3, 
  PieChart, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

// Mock market data - in real implementation would come from live feeds
const mockMarketData = {
  portfolio: {
    totalValue: 2847293.42,
    dayChange: 23847.29,
    dayChangePercent: 0.85,
    positions: [
      { symbol: 'AAPL', shares: 1500, currentPrice: 182.31, dayChange: 2.14, value: 273465 },
      { symbol: 'MSFT', shares: 800, currentPrice: 378.85, dayChange: -1.23, value: 303080 },
      { symbol: 'GOOGL', shares: 400, currentPrice: 138.42, dayChange: 0.87, value: 55368 },
      { symbol: 'TSLA', shares: 600, currentPrice: 234.56, dayChange: -3.21, value: 140736 },
      { symbol: 'NVDA', shares: 300, currentPrice: 875.28, dayChange: 12.45, value: 262584 }
    ]
  },
  watchlist: [
    { symbol: 'AMD', price: 142.67, change: 2.34, changePercent: 1.67 },
    { symbol: 'META', price: 487.23, change: -5.12, changePercent: -1.04 },
    { symbol: 'NFLX', price: 634.89, change: 8.45, changePercent: 1.35 },
    { symbol: 'CRM', price: 267.34, change: 1.23, changePercent: 0.46 }
  ],
  marketIndices: [
    { name: 'S&P 500', value: 4785.23, change: 45.67, changePercent: 0.96 },
    { name: 'NASDAQ', value: 15234.89, change: -23.45, changePercent: -0.15 },
    { name: 'DOW', value: 37892.34, change: 234.56, changePercent: 0.62 }
  ],
  recentTrades: [
    { symbol: 'AAPL', type: 'BUY', shares: 100, price: 182.31, time: '14:32:15', status: 'FILLED' },
    { symbol: 'MSFT', type: 'SELL', shares: 50, price: 378.85, time: '14:28:42', status: 'FILLED' },
    { symbol: 'GOOGL', type: 'BUY', shares: 75, price: 138.42, time: '14:15:23', status: 'PENDING' }
  ]
};

const EquityTraderDashboard: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [orderType, setOrderType] = useState('market');
  const [orderSide, setOrderSide] = useState('buy');
  const [shares, setShares] = useState('');
  const [price, setPrice] = useState('');
  const [isTrading, setIsTrading] = useState(false);

  // Real-time data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // In real implementation, this would update with live market data
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const handleTrade = () => {
    setIsTrading(true);
    // Simulate trade execution
    setTimeout(() => {
      setIsTrading(false);
      setShares('');
      setPrice('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Equity Trading Dashboard</h1>
            <p className="text-muted-foreground">Real-time market data and portfolio management</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="flex items-center space-x-1">
              <Activity className="h-3 w-3" />
              <span>LIVE</span>
            </Badge>
            <Badge variant={mockMarketData.portfolio.dayChange >= 0 ? "default" : "destructive"}>
              {formatPercent(mockMarketData.portfolio.dayChangePercent)}
            </Badge>
          </div>
        </div>

        {/* Market Overview */}
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(mockMarketData.portfolio.totalValue)}</div>
              <div className={`flex items-center text-xs ${mockMarketData.portfolio.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {mockMarketData.portfolio.dayChange >= 0 ? (
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 mr-1" />
                )}
                {formatCurrency(Math.abs(mockMarketData.portfolio.dayChange))} today
              </div>
            </CardContent>
          </Card>

          {mockMarketData.marketIndices.map((index) => (
            <Card key={index.name}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{index.name}</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{index.value.toLocaleString()}</div>
                <div className={`flex items-center text-xs ${index.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {index.change >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {formatPercent(index.changePercent)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Trading Interface */}
        <div className="grid gap-6 lg:grid-cols-3">
          
          {/* Left Column - Portfolio & Watchlist */}
          <div className="lg:col-span-2 space-y-6">
            
            <Tabs defaultValue="portfolio" className="space-y-4">
              <TabsList>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
                <TabsTrigger value="trades">Recent Trades</TabsTrigger>
              </TabsList>

              <TabsContent value="portfolio" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <PieChart className="h-5 w-5" />
                      <span>Current Positions</span>
                    </CardTitle>
                    <CardDescription>Your active stock positions and performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockMarketData.portfolio.positions.map((position) => (
                        <div key={position.symbol} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="font-semibold">{position.symbol}</div>
                            <div className="text-sm text-muted-foreground">
                              {position.shares.toLocaleString()} shares
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{formatCurrency(position.currentPrice)}</div>
                            <div className={`text-sm flex items-center ${position.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {position.dayChange >= 0 ? '+' : ''}{position.dayChange.toFixed(2)}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{formatCurrency(position.value)}</div>
                            <div className="text-sm text-muted-foreground">Market Value</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="watchlist" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Watchlist</CardTitle>
                    <CardDescription>Stocks you're monitoring</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockMarketData.watchlist.map((stock) => (
                        <div key={stock.symbol} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                          <div className="font-semibold">{stock.symbol}</div>
                          <div className="text-right">
                            <div className="font-medium">{formatCurrency(stock.price)}</div>
                            <div className={`text-sm ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {formatPercent(stock.changePercent)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="trades" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Trades</CardTitle>
                    <CardDescription>Your trading activity today</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockMarketData.recentTrades.map((trade, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Badge variant={trade.type === 'BUY' ? 'default' : 'secondary'}>
                              {trade.type}
                            </Badge>
                            <div className="font-semibold">{trade.symbol}</div>
                            <div className="text-sm text-muted-foreground">
                              {trade.shares} shares @ {formatCurrency(trade.price)}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="text-sm text-muted-foreground">{trade.time}</div>
                            <Badge variant={trade.status === 'FILLED' ? 'default' : 'outline'}>
                              {trade.status === 'FILLED' ? (
                                <CheckCircle className="h-3 w-3 mr-1" />
                              ) : (
                                <AlertTriangle className="h-3 w-3 mr-1" />
                              )}
                              {trade.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Trading Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Trade</CardTitle>
                <CardDescription>Execute trades with live market data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="stock-select">Stock Symbol</Label>
                  <Select value={selectedStock} onValueChange={setSelectedStock}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stock" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockMarketData.portfolio.positions.map((position) => (
                        <SelectItem key={position.symbol} value={position.symbol}>
                          {position.symbol} - {formatCurrency(position.currentPrice)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="order-side">Side</Label>
                    <Select value={orderSide} onValueChange={setOrderSide}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="buy">Buy</SelectItem>
                        <SelectItem value="sell">Sell</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="order-type">Type</Label>
                    <Select value={orderType} onValueChange={setOrderType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="market">Market</SelectItem>
                        <SelectItem value="limit">Limit</SelectItem>
                        <SelectItem value="stop">Stop</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shares">Shares</Label>
                  <Input
                    id="shares"
                    type="number"
                    placeholder="Number of shares"
                    value={shares}
                    onChange={(e) => setShares(e.target.value)}
                  />
                </div>

                {orderType !== 'market' && (
                  <div className="space-y-2">
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      placeholder="Price per share"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                )}

                <Button 
                  className="w-full" 
                  onClick={handleTrade}
                  disabled={!shares || isTrading || (orderType !== 'market' && !price)}
                >
                  {isTrading ? 'Processing...' : `${orderSide.toUpperCase()} ${shares} ${selectedStock}`}
                </Button>

                {isTrading && (
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Executing trade...</div>
                    <Progress value={75} className="w-full" />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Risk Management Alert */}
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Portfolio is well-diversified. Current risk level: <strong>Moderate</strong>
              </AlertDescription>
            </Alert>

            {/* Market Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Market Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Session</span>
                    <Badge variant="default">OPEN</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Next Close</span>
                    <span className="text-sm text-muted-foreground">4:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Volume</span>
                    <span className="text-sm text-muted-foreground">2.1B</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquityTraderDashboard;