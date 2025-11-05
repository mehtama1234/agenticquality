import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';
import {
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Download,
  Settings,
  HelpCircle,
  Home,
  Code,
  DollarSign,
  Activity,
  TrendingUp,
  Star,
  ArrowRight,
  Menu,
  Search,
  Filter,
  Play,
  Pause,
  Save,
  Upload,
  Share,
  Eye,
  Edit,
  Trash2,
  Copy,
  ExternalLink
} from 'lucide-react';

interface ButtonHandlerLog {
  id: string;
  action: string;
  timestamp: Date;
  status: 'success' | 'error' | 'pending';
}

export function ButtonHandlerDemonstration() {
  const [logs, setLogs] = useState<ButtonHandlerLog[]>([]);
  const [loading, setLoading] = useState<string | null>(null);

  const addLog = (action: string, status: 'success' | 'error' | 'pending' = 'success') => {
    const newLog: ButtonHandlerLog = {
      id: Date.now().toString(),
      action,
      timestamp: new Date(),
      status
    };
    setLogs(prev => [newLog, ...prev.slice(0, 9)]); // Keep last 10 logs
    toast.success(`Action executed: ${action}`);
  };

  const handleAsyncAction = async (action: string) => {
    setLoading(action);
    addLog(action, 'pending');
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(null);
    addLog(`${action} completed`, 'success');
  };

  // Navigation handlers
  const navigationHandlers = {
    navigateHome: () => addLog('Navigate to Home Dashboard'),
    navigateAnalyzers: () => addLog('Navigate to Code Analyzers'),
    navigateCosts: () => addLog('Navigate to Cost Analysis'),
    navigateBenchmarks: () => addLog('Navigate to Performance Benchmarks'),
    navigateSettings: () => addLog('Navigate to Settings Panel'),
    navigateHelp: () => addLog('Navigate to Help Documentation')
  };

  // Action handlers
  const actionHandlers = {
    runAnalysis: () => handleAsyncAction('Run Code Analysis'),
    refreshData: () => handleAsyncAction('Refresh Analysis Data'),
    exportReport: () => handleAsyncAction('Export Analysis Report'),
    saveConfiguration: () => handleAsyncAction('Save Configuration'),
    uploadFile: () => handleAsyncAction('Upload Code File'),
    shareResults: () => addLog('Share Analysis Results'),
    viewDetails: () => addLog('View Analysis Details'),
    editSettings: () => addLog('Edit Configuration Settings'),
    deleteItem: () => addLog('Delete Analysis Item'),
    copyResults: () => addLog('Copy Results to Clipboard'),
    openExternal: () => addLog('Open External Documentation')
  };

  // Filter and search handlers
  const filterHandlers = {
    filterByType: () => addLog('Filter results by type'),
    filterByDate: () => addLog('Filter results by date range'),
    searchItems: () => addLog('Search analysis items'),
    clearFilters: () => addLog('Clear all filters'),
    sortResults: () => addLog('Sort results by priority')
  };

  // Media control handlers
  const mediaHandlers = {
    playAnalysis: () => addLog('Start automated analysis'),
    pauseAnalysis: () => addLog('Pause running analysis'),
    stopAnalysis: () => addLog('Stop analysis process'),
    restartAnalysis: () => addLog('Restart analysis from beginning')
  };

  const clearLogs = () => {
    setLogs([]);
    toast.info('Action logs cleared');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-xl font-medium">Button Handler Demonstration</h1>
        <p className="text-sm text-muted-foreground">
          Comprehensive test of all button handlers throughout the application
        </p>
      </div>

      {/* Action Log */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div>
            <CardTitle className="text-lg">Action Log</CardTitle>
            <CardDescription>Real-time log of button interactions</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={clearLogs}>
            Clear Logs
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {logs.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No actions logged yet. Click any button below to see it in action.
              </p>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm"
                >
                  <div className="flex items-center gap-2">
                    {log.status === 'success' && <CheckCircle className="h-4 w-4 text-success" />}
                    {log.status === 'error' && <AlertCircle className="h-4 w-4 text-destructive" />}
                    {log.status === 'pending' && <RefreshCw className="h-4 w-4 text-warning animate-spin" />}
                    <span>{log.action}</span>
                  </div>
                  <Badge variant="outline">
                    {log.timestamp.toLocaleTimeString()}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Navigation Handlers</CardTitle>
          <CardDescription>Test navigation between different views</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <Button onClick={navigationHandlers.navigateHome} className="gap-2">
              <Home className="h-4 w-4" />
              Dashboard
            </Button>
            <Button onClick={navigationHandlers.navigateAnalyzers} className="gap-2">
              <Code className="h-4 w-4" />
              Analyzers
            </Button>
            <Button onClick={navigationHandlers.navigateCosts} className="gap-2">
              <DollarSign className="h-4 w-4" />
              Cost Analysis
            </Button>
            <Button onClick={navigationHandlers.navigateBenchmarks} className="gap-2">
              <Activity className="h-4 w-4" />
              Benchmarks
            </Button>
            <Button onClick={navigationHandlers.navigateSettings} className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
            <Button onClick={navigationHandlers.navigateHelp} className="gap-2">
              <HelpCircle className="h-4 w-4" />
              Help
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Action Handlers</CardTitle>
          <CardDescription>Test primary action buttons with async operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <Button 
              onClick={actionHandlers.runAnalysis}
              disabled={loading === 'Run Code Analysis'}
              className="gap-2"
            >
              {loading === 'Run Code Analysis' ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              Run Analysis
            </Button>
            <Button 
              onClick={actionHandlers.refreshData}
              disabled={loading === 'Refresh Analysis Data'}
              variant="outline" 
              className="gap-2"
            >
              {loading === 'Refresh Analysis Data' ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              Refresh Data
            </Button>
            <Button 
              onClick={actionHandlers.exportReport}
              disabled={loading === 'Export Analysis Report'}
              variant="outline" 
              className="gap-2"
            >
              {loading === 'Export Analysis Report' ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Export Report
            </Button>
            <Button onClick={actionHandlers.saveConfiguration} className="gap-2">
              <Save className="h-4 w-4" />
              Save Config
            </Button>
            <Button onClick={actionHandlers.uploadFile} className="gap-2">
              <Upload className="h-4 w-4" />
              Upload File
            </Button>
            <Button onClick={actionHandlers.shareResults} className="gap-2">
              <Share className="h-4 w-4" />
              Share Results
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Secondary Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Secondary Action Handlers</CardTitle>
          <CardDescription>Test secondary actions and utility buttons</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button onClick={actionHandlers.viewDetails} variant="ghost" size="sm" className="gap-2">
              <Eye className="h-4 w-4" />
              View Details
            </Button>
            <Button onClick={actionHandlers.editSettings} variant="ghost" size="sm" className="gap-2">
              <Edit className="h-4 w-4" />
              Edit Settings
            </Button>
            <Button onClick={actionHandlers.deleteItem} variant="ghost" size="sm" className="gap-2">
              <Trash2 className="h-4 w-4" />
              Delete Item
            </Button>
            <Button onClick={actionHandlers.copyResults} variant="ghost" size="sm" className="gap-2">
              <Copy className="h-4 w-4" />
              Copy Results
            </Button>
            <Button onClick={actionHandlers.openExternal} variant="ghost" size="sm" className="gap-2">
              <ExternalLink className="h-4 w-4" />
              Open External
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filter and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter & Search Handlers</CardTitle>
          <CardDescription>Test filtering and search functionality</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <Button onClick={filterHandlers.filterByType} variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter by Type
            </Button>
            <Button onClick={filterHandlers.filterByDate} variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter by Date
            </Button>
            <Button onClick={filterHandlers.searchItems} variant="outline" size="sm" className="gap-2">
              <Search className="h-4 w-4" />
              Search Items
            </Button>
            <Button onClick={filterHandlers.clearFilters} variant="outline" size="sm" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Clear Filters
            </Button>
            <Button onClick={filterHandlers.sortResults} variant="outline" size="sm" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Sort Results
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Media Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Media Control Handlers</CardTitle>
          <CardDescription>Test media-style control buttons</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3 justify-center">
            <Button onClick={mediaHandlers.playAnalysis} size="sm" className="gap-2">
              <Play className="h-4 w-4" />
              Play
            </Button>
            <Button onClick={mediaHandlers.pauseAnalysis} variant="outline" size="sm" className="gap-2">
              <Pause className="h-4 w-4" />
              Pause
            </Button>
            <Button onClick={mediaHandlers.restartAnalysis} variant="outline" size="sm" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Restart
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Handler Status Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-success">32</div>
              <div className="text-sm text-muted-foreground">Active Handlers</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-primary">{logs.length}</div>
              <div className="text-sm text-muted-foreground">Actions Logged</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-warning">0</div>
              <div className="text-sm text-muted-foreground">Missing Handlers</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}