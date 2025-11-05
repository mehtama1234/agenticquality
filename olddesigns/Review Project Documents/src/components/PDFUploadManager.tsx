import { useState, useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  X, 
  Download,
  Search,
  Filter,
  Eye,
  Trash2,
  Clock,
  FileCheck
} from 'lucide-react';

interface PDFFile {
  id: string;
  name: string;
  size: number;
  uploadTime: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  extractionCount?: number;
  confidence?: number;
  lastAnalyzed?: string;
}

interface PDFUploadManagerProps {
  onFileSelect: (fileId: string) => void;
  selectedFileId?: string;
}

const mockFiles: PDFFile[] = [
  {
    id: 'file-1',
    name: 'Medical_Imaging_Guidelines_v2.1.pdf',
    size: 2450000, // 2.45 MB
    uploadTime: '2024-01-15 14:30',
    status: 'completed',
    progress: 100,
    extractionCount: 47,
    confidence: 94,
    lastAnalyzed: '2 min ago'
  },
  {
    id: 'file-2', 
    name: 'HIPAA_Compliance_Requirements.pdf',
    size: 1850000, // 1.85 MB
    uploadTime: '2024-01-15 13:45',
    status: 'completed',
    progress: 100,
    extractionCount: 23,
    confidence: 91,
    lastAnalyzed: '1 hour ago'
  },
  {
    id: 'file-3',
    name: 'AI_Training_Protocols_Draft.pdf', 
    size: 3200000, // 3.2 MB
    uploadTime: '2024-01-15 12:15',
    status: 'processing',
    progress: 67,
    extractionCount: 0,
    confidence: 0,
    lastAnalyzed: 'Processing...'
  }
];

export function PDFUploadManager({ onFileSelect, selectedFileId }: PDFUploadManagerProps) {
  const [files, setFiles] = useState<PDFFile[]>(mockFiles);
  const [dragActive, setDragActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    const pdfFiles = droppedFiles.filter(file => file.type === 'application/pdf');
    
    if (pdfFiles.length === 0) {
      toast.error('Please upload PDF files only');
      return;
    }

    pdfFiles.forEach(file => {
      const newFile: PDFFile = {
        id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        uploadTime: new Date().toLocaleString(),
        status: 'uploading',
        progress: 0
      };

      setFiles(prev => [newFile, ...prev]);
      
      // Simulate upload progress
      simulateUpload(newFile.id);
    });
  };

  const simulateUpload = (fileId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setFiles(prev => prev.map(file => 
          file.id === fileId 
            ? { 
                ...file, 
                status: 'processing', 
                progress: 100 
              }
            : file
        ));
        
        // Simulate processing
        setTimeout(() => {
          setFiles(prev => prev.map(file => 
            file.id === fileId 
              ? { 
                  ...file, 
                  status: 'completed',
                  extractionCount: Math.floor(Math.random() * 50) + 15,
                  confidence: Math.floor(Math.random() * 20) + 80,
                  lastAnalyzed: 'Just now'
                }
              : file
          ));
          toast.success('PDF analysis completed!');
        }, 3000);
      } else {
        setFiles(prev => prev.map(file => 
          file.id === fileId ? { ...file, progress } : file
        ));
      }
    }, 500);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const droppedFiles = Array.from(files);
      const pdfFiles = droppedFiles.filter(file => file.type === 'application/pdf');
      
      if (pdfFiles.length === 0) {
        toast.error('Please upload PDF files only');
        return;
      }

      pdfFiles.forEach(file => {
        const newFile: PDFFile = {
          id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          name: file.name,
          size: file.size,
          uploadTime: new Date().toLocaleString(),
          status: 'uploading',
          progress: 0
        };

        setFiles(prev => [newFile, ...prev]);
        simulateUpload(newFile.id);
      });
    }
  };

  const deleteFile = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
    toast.success('File deleted');
  };

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <Card className="card-sophisticated p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-heading-subsection">Document Management</h3>
            <Badge className="status-automated">
              <FileCheck className="w-3 h-3" />
              {files.filter(f => f.status === 'completed').length} analyzed
            </Badge>
          </div>
          
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
              dragActive 
                ? 'border-primary bg-primary-subtle' 
                : 'border-border-subtle hover:border-primary/50'
            }`}
            onDrop={handleDrop}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
          >
            <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h4 className="text-label mb-2">Drop PDF files here or click to browse</h4>
            <p className="text-caption text-muted-foreground mb-4">
              Supports: PDF files up to 50MB • Multiple files allowed
            </p>
            <Button 
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="hover-sophisticated"
            >
              <Upload className="w-4 h-4 mr-2" />
              Choose Files
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        </div>
      </Card>

      {/* Search and Filters */}
      <Card className="card-sophisticated p-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border-subtle rounded-lg bg-input-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </Card>

      {/* File List */}
      <div className="space-y-3">
        {filteredFiles.map((file) => (
          <Card 
            key={file.id} 
            className={`card-sophisticated p-4 cursor-pointer transition-all ${
              selectedFileId === file.id ? 'ring-2 ring-primary bg-primary-subtle' : ''
            }`}
            onClick={() => file.status === 'completed' && onFileSelect(file.id)}
          >
            <div className="flex items-start gap-4">
              {/* File Icon */}
              <div className={`icon-container icon-container-md ${
                file.status === 'completed' ? 'icon-confidence-high' :
                file.status === 'processing' ? 'icon-confidence-medium' :
                file.status === 'error' ? 'icon-confidence-low' : 'icon-confidence-medium'
              }`}>
                <FileText className="w-4 h-4" />
              </div>

              {/* File Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-label font-medium truncate">{file.name}</h4>
                    <p className="text-caption text-muted-foreground">
                      {formatFileSize(file.size)} • {file.uploadTime}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    {file.status === 'completed' && (
                      <>
                        <Badge variant="outline" className="text-2xs">
                          {file.extractionCount} extractions
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={`text-2xs ${
                            file.confidence! >= 90 ? 'bg-confidence-high-subtle text-confidence-high' :
                            file.confidence! >= 80 ? 'bg-confidence-medium-subtle text-confidence-medium' :
                            'bg-confidence-low-subtle text-confidence-low'
                          }`}
                        >
                          {file.confidence}%
                        </Badge>
                      </>
                    )}
                  </div>
                </div>

                {/* Progress or Status */}
                {file.status === 'uploading' || file.status === 'processing' ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-caption">
                        {file.status === 'uploading' ? 'Uploading...' : 'Processing...'}
                      </span>
                      <span className="text-caption">{Math.round(file.progress)}%</span>
                    </div>
                    <Progress value={file.progress} className="h-2" />
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-caption text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      Last analyzed: {file.lastAnalyzed}
                    </div>
                    
                    <div className="flex gap-2">
                      {file.status === 'completed' && (
                        <>
                          <Button variant="ghost" size="sm" className="text-2xs">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm" className="text-2xs">
                            <Download className="w-3 h-3 mr-1" />
                            Export
                          </Button>
                        </>
                      )}
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-2xs text-destructive hover:bg-destructive-subtle"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteFile(file.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredFiles.length === 0 && searchQuery && (
        <Card className="card-sophisticated p-8 text-center">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h4 className="text-label mb-2">No documents found</h4>
          <p className="text-caption text-muted-foreground">
            Try adjusting your search terms or upload a new document
          </p>
        </Card>
      )}
    </div>
  );
}