import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import { 
  Download, 
  FileText, 
  Table, 
  FileSpreadsheet,
  FileImage,
  Share2,
  Settings,
  CheckCircle2,
  Clock,
  Mail,
  Link,
  Copy
} from 'lucide-react';

interface ExportFormat {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  fileExtension: string;
  estimatedSize: string;
}

interface ExportJob {
  id: string;
  format: string;
  status: 'preparing' | 'exporting' | 'completed' | 'error';
  progress: number;
  fileName: string;
  createdAt: string;
  downloadUrl?: string;
}

interface PDFExportManagerProps {
  documentName: string;
  extractionCount: number;
  onExport: (format: string, options: ExportOptions) => void;
}

interface ExportOptions {
  includeMetadata: boolean;
  includeConfidenceScores: boolean;
  includeSourcePages: boolean;
  includeBusinessImpact: boolean;
  categoriesOnly: boolean;
  selectedCategories: string[];
  format: string;
}

const exportFormats: ExportFormat[] = [
  {
    id: 'pdf-report',
    name: 'PDF Report',
    description: 'Comprehensive analysis report with charts and visualizations',
    icon: <FileText className="w-5 h-5" />,
    fileExtension: '.pdf',
    estimatedSize: '~2.5 MB'
  },
  {
    id: 'excel',
    name: 'Excel Spreadsheet',
    description: 'Structured data in Excel format with multiple sheets',
    icon: <FileSpreadsheet className="w-5 h-5" />,
    fileExtension: '.xlsx',
    estimatedSize: '~850 KB'
  },
  {
    id: 'csv',
    name: 'CSV Data',
    description: 'Raw extraction data in comma-separated format',
    icon: <Table className="w-5 h-5" />,
    fileExtension: '.csv',
    estimatedSize: '~125 KB'
  },
  {
    id: 'json',
    name: 'JSON Data',
    description: 'Machine-readable structured data with full metadata',
    icon: <FileText className="w-5 h-5" />,
    fileExtension: '.json',
    estimatedSize: '~340 KB'
  }
];

const mockExportJobs: ExportJob[] = [
  {
    id: 'job-1',
    format: 'PDF Report',
    status: 'completed',
    progress: 100,
    fileName: 'Medical_Guidelines_Analysis_Report.pdf',
    createdAt: '2024-01-15 14:30',
    downloadUrl: '#'
  },
  {
    id: 'job-2',
    format: 'Excel Spreadsheet',
    status: 'completed',
    progress: 100,
    fileName: 'Medical_Guidelines_Extractions.xlsx',
    createdAt: '2024-01-15 13:45',
    downloadUrl: '#'
  }
];

export function PDFExportManager({ documentName, extractionCount, onExport }: PDFExportManagerProps) {
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat | null>(null);
  const [exportJobs, setExportJobs] = useState<ExportJob[]>(mockExportJobs);
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    includeMetadata: true,
    includeConfidenceScores: true,
    includeSourcePages: true,
    includeBusinessImpact: true,
    categoriesOnly: false,
    selectedCategories: [],
    format: ''
  });

  const handleExportStart = (format: ExportFormat) => {
    setSelectedFormat(format);
    setExportOptions(prev => ({ ...prev, format: format.id }));
    setShowExportDialog(true);
  };

  const handleExportConfirm = () => {
    if (!selectedFormat) return;

    const newJob: ExportJob = {
      id: `job-${Date.now()}`,
      format: selectedFormat.name,
      status: 'preparing',
      progress: 0,
      fileName: `${documentName.replace('.pdf', '')}_${selectedFormat.name.replace(' ', '_')}.${selectedFormat.fileExtension.replace('.', '')}`,
      createdAt: new Date().toLocaleString()
    };

    setExportJobs(prev => [newJob, ...prev]);
    setShowExportDialog(false);
    
    // Simulate export process
    simulateExport(newJob.id);
    
    onExport(selectedFormat.id, exportOptions);
    toast.success(`Export started: ${selectedFormat.name}`);
  };

  const simulateExport = (jobId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setExportJobs(prev => prev.map(job => 
          job.id === jobId 
            ? { 
                ...job, 
                status: 'completed', 
                progress: 100,
                downloadUrl: '#'
              }
            : job
        ));
        
        toast.success('Export completed! Ready for download.');
      } else {
        setExportJobs(prev => prev.map(job => 
          job.id === jobId 
            ? { 
                ...job, 
                status: 'exporting', 
                progress: Math.min(progress, 100) 
              }
            : job
        ));
      }
    }, 800);
  };

  const copyShareLink = (jobId: string) => {
    const shareUrl = `${window.location.origin}/shared-export/${jobId}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success('Share link copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Export Options */}
      <Card className="card-sophisticated p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-heading-subsection">Export Analysis</h3>
            <Badge className="status-automated">
              <FileText className="w-3 h-3" />
              {extractionCount} extractions
            </Badge>
          </div>
          
          <p className="text-body-small text-muted-foreground">
            Export your analysis findings in various formats for sharing, reporting, or further analysis.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exportFormats.map((format) => (
              <Card 
                key={format.id}
                className="glass-morphism-card p-4 cursor-pointer hover-sophisticated"
                onClick={() => handleExportStart(format)}
              >
                <div className="flex items-start gap-3">
                  <div className="icon-container icon-container-md icon-confidence-high">
                    {format.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-label font-medium mb-1">{format.name}</h4>
                    <p className="text-caption text-muted-foreground mb-2">
                      {format.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-2xs">
                        {format.fileExtension}
                      </Badge>
                      <span className="text-2xs text-muted-foreground">
                        {format.estimatedSize}
                      </span>
                    </div>
                  </div>
                  <Download className="w-4 h-4 text-muted-foreground" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>

      {/* Export History */}
      <Card className="card-sophisticated p-6">
        <div className="space-y-4">
          <h3 className="text-heading-subsection">Export History</h3>
          
          <div className="space-y-3">
            {exportJobs.map((job) => (
              <Card key={job.id} className="glass-morphism-card p-4">
                <div className="flex items-center gap-4">
                  <div className={`icon-container icon-container-sm ${
                    job.status === 'completed' ? 'icon-confidence-high' :
                    job.status === 'exporting' ? 'icon-confidence-medium' :
                    job.status === 'error' ? 'icon-confidence-low' : 'icon-confidence-medium'
                  }`}>
                    {job.status === 'completed' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : job.status === 'error' ? (
                      <FileText className="w-4 h-4" />
                    ) : (
                      <Clock className="w-4 h-4" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-label font-medium">{job.fileName}</h4>
                      <Badge 
                        variant="outline" 
                        className={`text-2xs ${
                          job.status === 'completed' ? 'border-confidence-high text-confidence-high' :
                          job.status === 'exporting' ? 'border-confidence-medium text-confidence-medium' :
                          job.status === 'error' ? 'border-destructive text-destructive' :
                          'border-muted-foreground text-muted-foreground'
                        }`}
                      >
                        {job.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-caption text-muted-foreground">
                        {job.format} • {job.createdAt}
                      </span>
                      
                      {job.status === 'exporting' && (
                        <div className="flex items-center gap-2">
                          <Progress value={job.progress} className="h-2 w-20" />
                          <span className="text-2xs text-muted-foreground">
                            {Math.round(job.progress)}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {job.status === 'completed' && job.downloadUrl && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => copyShareLink(job.id)}
                      >
                        <Share2 className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>

      {/* Export Configuration Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Export Configuration</DialogTitle>
          </DialogHeader>
          
          {selectedFormat && (
            <div className="space-y-6 py-4">
              {/* Format Info */}
              <div className="flex items-center gap-3 p-3 bg-primary-subtle rounded-lg">
                <div className="icon-container icon-container-sm icon-confidence-high">
                  {selectedFormat.icon}
                </div>
                <div>
                  <h4 className="text-label font-medium">{selectedFormat.name}</h4>
                  <p className="text-caption text-muted-foreground">
                    {selectedFormat.description}
                  </p>
                </div>
              </div>

              {/* Export Options */}
              <div className="space-y-4">
                <h4 className="text-label">Include in Export</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Checkbox 
                      id="metadata"
                      checked={exportOptions.includeMetadata}
                      onCheckedChange={(checked) => 
                        setExportOptions(prev => ({ ...prev, includeMetadata: checked as boolean }))
                      }
                    />
                    <label htmlFor="metadata" className="text-sm">Document metadata and timestamps</label>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Checkbox 
                      id="confidence"
                      checked={exportOptions.includeConfidenceScores}
                      onCheckedChange={(checked) => 
                        setExportOptions(prev => ({ ...prev, includeConfidenceScores: checked as boolean }))
                      }
                    />
                    <label htmlFor="confidence" className="text-sm">Confidence scores and accuracy metrics</label>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Checkbox 
                      id="sourcePages"
                      checked={exportOptions.includeSourcePages}
                      onCheckedChange={(checked) => 
                        setExportOptions(prev => ({ ...prev, includeSourcePages: checked as boolean }))
                      }
                    />
                    <label htmlFor="sourcePages" className="text-sm">Source page references and quotes</label>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Checkbox 
                      id="businessImpact"
                      checked={exportOptions.includeBusinessImpact}
                      onCheckedChange={(checked) => 
                        setExportOptions(prev => ({ ...prev, includeBusinessImpact: checked as boolean }))
                      }
                    />
                    <label htmlFor="businessImpact" className="text-sm">Business impact analysis</label>
                  </div>
                </div>
              </div>

              {/* File Size Estimate */}
              <div className="bg-subtle-neutral p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-caption text-muted-foreground">Estimated file size:</span>
                  <span className="text-caption font-medium">{selectedFormat.estimatedSize}</span>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExportDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleExportConfirm} className="button-primary-sophisticated">
              <Download className="w-4 h-4 mr-2" />
              Start Export
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}