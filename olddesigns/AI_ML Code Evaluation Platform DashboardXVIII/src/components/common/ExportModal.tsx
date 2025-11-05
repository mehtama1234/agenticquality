import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { 
  Download, 
  FileText, 
  Database, 
  Code, 
  Mail, 
  CheckCircle2, 
  Loader2,
  FileImage,
  BarChart3,
  Lightbulb,
  ClipboardList,
  Eye
} from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  exportType: 'overview' | 'analysis' | 'patterns' | 'report';
  title: string;
  description?: string;
}

const exportFormats = [
  {
    id: 'pdf',
    name: 'PDF Report',
    description: 'Professional formatted document',
    icon: FileText,
    color: '#EF4444'
  },
  {
    id: 'csv',
    name: 'CSV Data',
    description: 'Spreadsheet-compatible format',
    icon: Database,
    color: '#10B981'
  },
  {
    id: 'json',
    name: 'JSON Data',
    description: 'Structured data format',
    icon: Code,
    color: '#3B82F6'
  }
];

const contentOptions = [
  {
    id: 'executive-summary',
    label: 'Executive Summary',
    description: 'High-level overview and key insights',
    icon: ClipboardList,
    defaultChecked: true
  },
  {
    id: 'detailed-analysis',
    label: 'Detailed Analysis',
    description: 'In-depth analysis and methodology',
    icon: BarChart3,
    defaultChecked: true
  },
  {
    id: 'visualizations',
    label: 'Visualizations',
    description: 'Charts, graphs, and visual elements',
    icon: FileImage,
    defaultChecked: true
  },
  {
    id: 'raw-data',
    label: 'Raw Data',
    description: 'Underlying datasets and metrics',
    icon: Database,
    defaultChecked: false
  },
  {
    id: 'recommendations',
    label: 'Recommendations',
    description: 'Actionable insights and next steps',
    icon: Lightbulb,
    defaultChecked: true
  }
];

export function ExportModal({ isOpen, onClose, exportType, title, description }: ExportModalProps) {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [selectedContent, setSelectedContent] = useState(
    contentOptions.filter(option => option.defaultChecked).map(option => option.id)
  );
  const [includeEmail, setIncludeEmail] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const handleContentToggle = (contentId: string, checked: boolean) => {
    if (checked) {
      setSelectedContent(prev => [...prev, contentId]);
    } else {
      setSelectedContent(prev => prev.filter(id => id !== contentId));
    }
  };

  const getExportTypeInfo = () => {
    switch (exportType) {
      case 'overview':
        return {
          title: 'Dashboard Overview Export',
          subtitle: 'Complete dashboard insights and metrics',
          estimatedSize: '2.3 MB',
          estimatedPages: '12-15 pages'
        };
      case 'analysis':
        return {
          title: 'Analysis Results Export',
          subtitle: 'Comprehensive analysis and findings',
          estimatedSize: '4.1 MB',
          estimatedPages: '18-25 pages'
        };
      case 'patterns':
        return {
          title: 'Pattern Intelligence Export',
          subtitle: 'Discovered patterns and insights',
          estimatedSize: '3.7 MB',
          estimatedPages: '15-20 pages'
        };
      case 'report':
        return {
          title: '6D Intelligence Report',
          subtitle: 'Multi-dimensional analysis report',
          estimatedSize: '5.2 MB',
          estimatedPages: '25-30 pages'
        };
      default:
        return {
          title: 'Export Report',
          subtitle: 'Data export',
          estimatedSize: '1.0 MB',
          estimatedPages: '5-10 pages'
        };
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);

    // Simulate export progress
    const progressSteps = [
      { step: 'Preparing data...', progress: 20 },
      { step: 'Generating visualizations...', progress: 40 },
      { step: 'Compiling report...', progress: 60 },
      { step: 'Applying formatting...', progress: 80 },
      { step: 'Finalizing export...', progress: 100 }
    ];

    for (const { step, progress } of progressSteps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setExportProgress(progress);
    }

    // Simulate file download
    const exportInfo = getExportTypeInfo();
    const fileName = `${exportInfo.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.${selectedFormat}`;
    
    // Create a mock blob and trigger download
    const mockContent = `Export generated for: ${title}\nFormat: ${selectedFormat.toUpperCase()}\nContent: ${selectedContent.join(', ')}\nGenerated: ${new Date().toISOString()}`;
    const blob = new Blob([mockContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setExportComplete(true);
    
    // Send email if requested
    if (includeEmail && emailAddress) {
      console.log(`Export sent to: ${emailAddress}`);
    }

    // Reset after delay
    setTimeout(() => {
      setIsExporting(false);
      setExportProgress(0);
      setExportComplete(false);
      onClose();
    }, 2000);
  };

  const exportInfo = getExportTypeInfo();
  const selectedFormatInfo = exportFormats.find(f => f.id === selectedFormat);

  if (exportComplete) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Export Complete!</h3>
            <p className="text-muted-foreground mb-4">
              Your {selectedFormat.toUpperCase()} export has been downloaded successfully.
            </p>
            {includeEmail && emailAddress && (
              <p className="text-sm text-muted-foreground">
                A copy has also been sent to {emailAddress}
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            {title}
          </DialogTitle>
          <DialogDescription>
            {description || `Export ${exportType} data in your preferred format`}
          </DialogDescription>
        </DialogHeader>

        {isExporting ? (
          <div className="py-8">
            <div className="text-center mb-6">
              <Loader2 className="h-12 w-12 mx-auto text-primary animate-spin mb-4" />
              <h3 className="text-lg font-semibold mb-2">Generating Export</h3>
              <p className="text-muted-foreground">Please wait while we prepare your export...</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Progress</span>
                <span className="text-sm font-medium">{exportProgress}%</span>
              </div>
              <Progress value={exportProgress} className="h-2" />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Export Type Info */}
            <div className="p-4 bg-muted/50 rounded-lg">
              <h4 className="font-medium mb-1">{exportInfo.title}</h4>
              <p className="text-sm text-muted-foreground mb-2">{exportInfo.subtitle}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>Est. Size: {exportInfo.estimatedSize}</span>
                <span>•</span>
                <span>Pages: {exportInfo.estimatedPages}</span>
              </div>
            </div>

            {/* Format Selection */}
            <div>
              <Label className="text-base font-medium mb-3 block">Export Format</Label>
              <RadioGroup value={selectedFormat} onValueChange={setSelectedFormat}>
                <div className="grid grid-cols-1 gap-3">
                  {exportFormats.map((format) => (
                    <div key={format.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={format.id} id={format.id} />
                      <Label 
                        htmlFor={format.id} 
                        className="flex items-center gap-3 flex-1 cursor-pointer p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                      >
                        <format.icon 
                          className="h-5 w-5" 
                          style={{ color: format.color }}
                        />
                        <div>
                          <div className="font-medium">{format.name}</div>
                          <div className="text-sm text-muted-foreground">{format.description}</div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <Separator />

            {/* Content Options */}
            <div>
              <Label className="text-base font-medium mb-3 block">Content Options</Label>
              <div className="space-y-3">
                {contentOptions.map((option) => (
                  <div key={option.id} className="flex items-start space-x-3">
                    <Checkbox
                      id={option.id}
                      checked={selectedContent.includes(option.id)}
                      onCheckedChange={(checked) => handleContentToggle(option.id, checked as boolean)}
                    />
                    <div className="flex-1">
                      <Label 
                        htmlFor={option.id}
                        className="flex items-center gap-2 cursor-pointer font-medium"
                      >
                        <option.icon className="h-4 w-4 text-muted-foreground" />
                        {option.label}
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        {option.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Email Option */}
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <Checkbox
                  id="include-email"
                  checked={includeEmail}
                  onCheckedChange={setIncludeEmail}
                />
                <Label htmlFor="include-email" className="flex items-center gap-2 cursor-pointer">
                  <Mail className="h-4 w-4" />
                  Email export copy
                </Label>
              </div>
              
              {includeEmail && (
                <div className="ml-6">
                  <Label htmlFor="email-address" className="text-sm">Email Address</Label>
                  <Input
                    id="email-address"
                    type="email"
                    placeholder="your.email@company.com"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="mt-1"
                  />
                </div>
              )}
            </div>

            {/* Preview Summary */}
            <div className="p-4 bg-accent/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Export Summary</h4>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setShowPreview(!showPreview)}
                  className="gap-1"
                >
                  <Eye className="h-3 w-3" />
                  {showPreview ? 'Hide' : 'Show'} Preview
                </Button>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Format:</span>
                  <Badge variant="outline" className="gap-1">
                    {selectedFormatInfo && <selectedFormatInfo.icon className="h-3 w-3" />}
                    {selectedFormat.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sections:</span>
                  <span>{selectedContent.length} of {contentOptions.length}</span>
                </div>
                {includeEmail && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email to:</span>
                    <span className="truncate max-w-48">{emailAddress}</span>
                  </div>
                )}
              </div>

              {showPreview && (
                <div className="mt-3 pt-3 border-t">
                  <h5 className="font-medium mb-2">Included Sections:</h5>
                  <div className="grid grid-cols-1 gap-1">
                    {selectedContent.map(contentId => {
                      const option = contentOptions.find(o => o.id === contentId);
                      return option ? (
                        <div key={contentId} className="flex items-center gap-2 text-xs">
                          <option.icon className="h-3 w-3 text-muted-foreground" />
                          <span>{option.label}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4">
              <Button variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={handleExport}
                disabled={selectedContent.length === 0 || (includeEmail && !emailAddress)}
                className="flex-1 gap-2"
              >
                <Download className="h-4 w-4" />
                Generate Export
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}