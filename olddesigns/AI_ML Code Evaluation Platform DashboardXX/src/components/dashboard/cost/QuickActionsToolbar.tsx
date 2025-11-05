import { useState } from 'react';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu';
import { 
  Download, 
  Bell, 
  BarChart3, 
  Calendar,
  FileText,
  Settings,
  History,
  Share2,
  ChevronDown
} from 'lucide-react';

export function QuickActionsToolbar() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportReport = async (format: 'csv' | 'pdf') => {
    setIsExporting(true);
    
    try {
      // In a real implementation, this would call the export API
      const response = await fetch('http://localhost:47890/api/v1/costs/export', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          format,
          timeRange: 'last_30_days',
          includeBreakdown: true
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cost-report-${new Date().toISOString().split('T')[0]}.${format}`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        throw new Error('Export failed');
      }
    } catch (error) {
      console.error('Export error:', error);
      
      // Fallback: Generate mock CSV data for demo
      if (format === 'csv') {
        const csvContent = [
          ['Date', 'Model', 'Cost', 'Tokens', 'Team'].join(','),
          ['2024-01-15', 'GPT-4', '15.75', '2500', 'Frontend Team'].join(','),
          ['2024-01-15', 'Claude-3', '12.30', '1800', 'Backend Team'].join(','),
          ['2024-01-15', 'GPT-3.5', '5.45', '3200', 'AI/ML Team'].join(',')
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cost-report-demo.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      }
    } finally {
      setIsExporting(false);
    }
  };

  const handleSetBudgetAlert = () => {
    // In a real implementation, this would open a budget alert modal
    console.log('Opening budget alert configuration...');
  };

  const handleViewOptimizationHistory = () => {
    // In a real implementation, this would navigate to optimization history
    console.log('Viewing optimization history...');
  };

  const handleComparePeriods = () => {
    // In a real implementation, this would open a period comparison tool
    console.log('Opening period comparison...');
  };

  const handleShareReport = () => {
    // In a real implementation, this would open a sharing modal
    console.log('Opening share options...');
  };

  return (
    <div className="flex items-center gap-2">
      {/* Export Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="default" 
            size="sm" 
            disabled={isExporting}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            {isExporting ? 'Exporting...' : 'Export'}
            <ChevronDown className="h-3 w-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={() => handleExportReport('csv')} className="gap-2">
            <FileText className="h-4 w-4" />
            Export as CSV
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleExportReport('pdf')} className="gap-2">
            <FileText className="h-4 w-4" />
            Export as PDF
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleShareReport} className="gap-2">
            <Share2 className="h-4 w-4" />
            Share Report
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Quick Actions Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="h-4 w-4" />
            Actions
            <ChevronDown className="h-3 w-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem onClick={handleSetBudgetAlert} className="gap-2">
            <Bell className="h-4 w-4" />
            Set Budget Alert
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleComparePeriods} className="gap-2">
            <Calendar className="h-4 w-4" />
            Compare Periods
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleViewOptimizationHistory} className="gap-2">
            <History className="h-4 w-4" />
            Optimization History
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="gap-2">
            <BarChart3 className="h-4 w-4" />
            Advanced Analytics
            <Badge variant="secondary" className="ml-auto text-xs">
              Pro
            </Badge>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}