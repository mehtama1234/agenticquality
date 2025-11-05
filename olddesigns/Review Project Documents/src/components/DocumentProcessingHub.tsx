import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner@2.0.3';
import { PDFUploadManager } from './PDFUploadManager';
import { 
  FileText,
  ThumbsUp,
  ThumbsDown,
  Edit3,
  ChevronDown,
  ChevronRight,
  Filter,
  Search,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Target,
  ArrowRight,
  Shield,
  CheckCircle2,
  Brain,
  Link,
  Upload,
  Download,
  BarChart3,
  Users,
  Settings
} from 'lucide-react';

// Simplified, focused types
interface ExtractionSource {
  page: number;
  quote: string;
  context: string;
  coordinates: { x: number; y: number; width: number; height: number };
}

interface Extraction {
  id: string;
  text: string;
  confidence: number;
  source: ExtractionSource;
  status: 'pending' | 'approved' | 'rejected' | 'modified';
  category: string;
  businessImpact?: string;
  isHighlighted: boolean;
}

interface ProcessingState {
  phase: 'upload' | 'processing' | 'review' | 'export';
  progress: number;
  message: string;
}

export function DocumentProcessingHub() {
  // Core state management - simplified and focused
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const [processingState, setProcessingState] = useState<ProcessingState>({
    phase: 'upload',
    progress: 0,
    message: 'Ready to upload documents'
  });
  
  // Review interface state
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExtraction, setSelectedExtraction] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['quality', 'workflow']));

  const pdfRef = useRef<HTMLDivElement>(null);
  const processingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const totalPages = 24;

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (processingIntervalRef.current) {
        clearInterval(processingIntervalRef.current);
      }
    };
  }, []); 

  // Mock extractions - this would come from real processing
  const [extractions, setExtractions] = useState<Extraction[]>([
    {
      id: 'ext-1',
      text: 'Must achieve 95% accuracy for medical image classification',
      confidence: 94,
      source: {
        page: 3,
        quote: 'All medical image classification systems must maintain a minimum accuracy rate of 95% as measured by expert radiologist validation against ground truth annotations.',
        context: 'Section 3.2 Quality Standards for Medical Imaging Systems',
        coordinates: { x: 50, y: 200, width: 400, height: 60 }
      },
      status: 'approved',
      category: 'quality',
      businessImpact: 'Critical for diagnostic reliability and patient safety',
      isHighlighted: false
    },
    {
      id: 'ext-2',
      text: 'Emergency radiology reports must be completed within 2 hours',
      confidence: 91,
      source: {
        page: 7,
        quote: 'Emergency radiology reports shall be completed and reviewed within two (2) hours of image acquisition to ensure timely patient care decisions.',
        context: 'Section 4.1 Emergency Response Time Requirements',
        coordinates: { x: 50, y: 220, width: 380, height: 45 }
      },
      status: 'pending',
      category: 'workflow',
      businessImpact: 'Critical for emergency department workflow',
      isHighlighted: false
    },
    {
      id: 'ext-3',
      text: 'HIPAA compliance required for all patient data handling',
      confidence: 98,
      source: {
        page: 9,
        quote: 'All patient data handling procedures must maintain strict HIPAA compliance with end-to-end encryption and audit trails.',
        context: 'Section 7.1 Regulatory Compliance Requirements',
        coordinates: { x: 50, y: 190, width: 410, height: 50 }
      },
      status: 'approved',
      category: 'compliance',
      businessImpact: 'Legal requirement - avoid fines and maintain certifications',
      isHighlighted: false
    }
  ]);

  // Categorize extractions
  const categorizedExtractions = {
    quality: extractions.filter(ext => ext.category === 'quality'),
    workflow: extractions.filter(ext => ext.category === 'workflow'),
    compliance: extractions.filter(ext => ext.category === 'compliance')
  };

  const categoryConfig = {
    quality: {
      name: 'Quality Requirements',
      icon: <Target className="w-4 h-4" />,
      color: 'var(--destructive)',
      priority: 'critical' as const
    },
    workflow: {
      name: 'Workflow Steps', 
      icon: <ArrowRight className="w-4 h-4" />,
      color: 'var(--primary)',
      priority: 'high' as const
    },
    compliance: {
      name: 'Compliance & Constraints',
      icon: <Shield className="w-4 h-4" />,
      color: 'var(--warning)',
      priority: 'critical' as const
    }
  };

  // Statistics
  const stats = {
    total: extractions.length,
    approved: extractions.filter(ext => ext.status === 'approved').length,
    pending: extractions.filter(ext => ext.status === 'pending').length,
    categories: Object.keys(categorizedExtractions).length
  };

  // Document upload handler
  const handleDocumentSelect = (fileId: string) => {
    // Clear any existing interval
    if (processingIntervalRef.current) {
      clearInterval(processingIntervalRef.current);
    }
    
    setSelectedDocumentId(fileId);
    setProcessingState({ phase: 'processing', progress: 0, message: 'Starting AI analysis...' });
    
    // Simulate processing phases
    const phases = [
      { progress: 20, message: 'Extracting text from PDF...' },
      { progress: 40, message: 'Identifying guideline patterns...' },
      { progress: 60, message: 'Categorizing requirements...' },
      { progress: 80, message: 'Calculating confidence scores...' },
      { progress: 100, message: 'Analysis complete!' }
    ];
    
    let phaseIndex = 0;
    processingIntervalRef.current = setInterval(() => {
      if (phaseIndex < phases.length) {
        setProcessingState({
          phase: 'processing',
          progress: phases[phaseIndex].progress,
          message: phases[phaseIndex].message
        });
        phaseIndex++;
      } else {
        if (processingIntervalRef.current) {
          clearInterval(processingIntervalRef.current);
          processingIntervalRef.current = null;
        }
        setProcessingState({ phase: 'review', progress: 100, message: 'Ready for review' });
        toast.success('Document analysis complete! Ready for review.');
      }
    }, 1500);
  };

  // Extraction actions
  const updateExtractionStatus = (extractionId: string, status: 'approved' | 'rejected' | 'modified') => {
    setExtractions(prev => prev.map(ext => 
      ext.id === extractionId ? { ...ext, status } : ext
    ));
    toast.success(`Extraction ${status}`);
  };

  const jumpToExtraction = (extraction: Extraction) => {
    setCurrentPage(extraction.source.page);
    setSelectedExtraction(extraction.id);
    
    // Clear existing highlights
    setExtractions(prev => prev.map(ext => ({ ...ext, isHighlighted: false })));
    
    // Highlight selected extraction
    setTimeout(() => {
      setExtractions(prev => prev.map(ext => 
        ext.id === extraction.id ? { ...ext, isHighlighted: true } : ext
      ));
    }, 100);
    
    toast.success(`Jumped to page ${extraction.source.page}`);
  };

  const toggleCategoryExpansion = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Render mock PDF content with highlighting
  const renderPDFPage = (pageNumber: number) => {
    const pageExtractions = extractions.filter(ext => ext.source.page === pageNumber);
    
    const getPageContent = (page: number) => {
      if (page === 3) {
        return {
          title: "Section 3.2 Quality Standards for Medical Imaging Systems",
          paragraphs: [
            "Medical imaging AI systems represent a critical component of modern healthcare infrastructure, requiring rigorous standards to ensure patient safety and diagnostic accuracy.",
            "All medical image classification systems must maintain a minimum accuracy rate of 95% as measured by expert radiologist validation against ground truth annotations."
          ]
        };
      } else if (page === 7) {
        return {
          title: "Section 4.1 Emergency Response Time Requirements", 
          paragraphs: [
            "Emergency radiology reports shall be completed and reviewed within two (2) hours of image acquisition to ensure timely patient care decisions."
          ]
        };
      } else if (page === 9) {
        return {
          title: "Section 7.1 Regulatory Compliance Requirements",
          paragraphs: [
            "All patient data handling procedures must maintain strict HIPAA compliance with end-to-end encryption and audit trails."
          ]
        };
      } else {
        return {
          title: `Page ${page}`,
          paragraphs: [
            `Document content for page ${page}. This would contain the actual PDF content.`
          ]
        };
      }
    };

    const content = getPageContent(pageNumber);

    const highlightText = (text: string) => {
      let highlightedText = text;
      
      pageExtractions.forEach(extraction => {
        if (extraction.isHighlighted || selectedExtraction === extraction.id) {
          const categoryColor = categoryConfig[extraction.category as keyof typeof categoryConfig]?.color || 'var(--primary)';
          // Safe text replacement without HTML injection
          const regex = new RegExp(extraction.source.quote.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
          highlightedText = highlightedText.replace(regex, (match) => 
            `<mark style="background-color: ${categoryColor}40; border: 1px solid ${categoryColor}; padding: 0.125rem 0.25rem; border-radius: 0.125rem;" data-extraction-id="${extraction.id}">${match}</mark>`
          );
        }
      });
      
      return highlightedText;
    };

    return (
      <div className="p-8 h-full w-full flex flex-col bg-white">
        <div className="text-center mb-6">
          <h1 className="text-xl font-bold text-gray-800 mb-2">Medical Imaging Standards v2.1</h1>
          <div className="h-0.5 bg-gray-300 mb-4"></div>
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{content.title}</h2>
          {content.paragraphs.map((paragraph, index) => (
            <p 
              key={index}
              className="mb-4 text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: highlightText(paragraph) }}
            />
          ))}
        </div>
        <div className="flex justify-between items-center pt-6 mt-auto text-xs text-gray-500 border-t border-gray-200">
          <span>Medical Imaging Standards v2.1</span>
          <span className="font-medium">Page {pageNumber} of {totalPages}</span>
          <span>Confidential</span>
        </div>
      </div>
    );
  };

  // Progress indicator component
  const ProgressIndicator = () => {
    if (!processingState) return null;
    
    return (
      <div className="flex items-center gap-4 mb-4 px-4 py-2 bg-muted/30 rounded-lg">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${processingState.phase === 'upload' ? 'bg-primary' : 'bg-success'}`} />
          <span className="text-xs">Upload</span>
        </div>
        <div className="flex-1 h-0.5 bg-muted" />
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${processingState.phase === 'processing' ? 'bg-primary animate-pulse' : (processingState.phase === 'review' || processingState.phase === 'export') ? 'bg-success' : 'bg-muted'}`} />
          <span className="text-xs">Process</span>
        </div>
        <div className="flex-1 h-0.5 bg-muted" />
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${processingState.phase === 'review' ? 'bg-primary' : processingState.phase === 'export' ? 'bg-success' : 'bg-muted'}`} />
          <span className="text-xs">Review</span>
        </div>
        <div className="flex-1 h-0.5 bg-muted" />
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${processingState.phase === 'export' ? 'bg-primary' : 'bg-muted'}`} />
          <span className="text-xs">Export</span>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Minimal Header - Maximum Content Space */}
      <div className="flex-shrink-0 bg-background border-b border-border px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <FileText className="w-4 h-4 text-primary flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <h1 className="text-sm font-medium truncate">
                {selectedDocumentId ? 'Medical_Imaging_Standards_v2.1.pdf' : 'Document Processing Hub'}
              </h1>
              {selectedDocumentId && processingState.phase === 'review' && (
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                  <span>📊 {stats.total}</span>
                  <span>✅ {stats.approved}</span>
                  <span>⏳ {stats.pending}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {processingState.phase === 'review' && (
              <Badge className="status-automated text-xs">
                <Brain className="w-3 h-3 mr-1" />
                AI Analysis Complete
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      {selectedDocumentId && <ProgressIndicator />}

      {/* Main Content Area - 90% of screen space */}
      <div className="flex-1 overflow-hidden">
        {processingState.phase === 'upload' && (
          <div className="h-full p-4">
            <PDFUploadManager
              onFileSelect={handleDocumentSelect}
              selectedFileId={selectedDocumentId}
            />
          </div>
        )}

        {processingState.phase === 'processing' && (
          <div className="h-full flex items-center justify-center">
            <Card className="p-8 text-center max-w-md">
              <Brain className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
              <h3 className="text-lg font-semibold mb-2">AI Processing Document</h3>
              <p className="text-muted-foreground mb-4">{processingState.message}</p>
              <Progress value={processingState.progress} className="w-full" />
              <p className="text-xs text-muted-foreground mt-2">{processingState.progress}% complete</p>
            </Card>
          </div>
        )}

        {processingState.phase === 'review' && (
          <div className="h-full flex overflow-hidden">
            {/* Extraction Panel - Left Side (1/3) */}
            <div className="w-1/3 flex flex-col bg-background overflow-hidden border-r border-border">
              {/* Search and Filter */}
              <div className="flex-shrink-0 px-3 py-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground w-3 h-3" />
                    <Input
                      placeholder="Search extractions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-7 h-6 text-xs"
                    />
                  </div>
                  <Button variant="outline" size="sm" className="h-6 px-2">
                    <Filter className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              {/* Categories and Extractions */}
              <ScrollArea className="flex-1">
                <div className="p-3 space-y-2">
                  {Object.entries(categorizedExtractions).map(([categoryKey, categoryExtractions]) => {
                    const config = categoryConfig[categoryKey as keyof typeof categoryConfig];
                    if (!config || categoryExtractions.length === 0) return null;

                    return (
                      <Card key={categoryKey} className="transition-all duration-300">
                        <CardHeader 
                          className="cursor-pointer pb-2 px-3 py-2"
                          onClick={() => toggleCategoryExpansion(categoryKey)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                                style={{ 
                                  backgroundColor: `${config.color}20`,
                                  color: config.color,
                                  border: `1px solid ${config.color}40`
                                }}
                              >
                                {config.icon}
                              </div>
                              <div className="min-w-0 flex-1">
                                <CardTitle className="text-xs flex items-center gap-2">
                                  <span className="truncate">{config.name}</span>
                                  <Badge variant="outline" className="text-xs h-4 px-1">
                                    {categoryExtractions.length}
                                  </Badge>
                                </CardTitle>
                              </div>
                            </div>
                            {expandedCategories.has(categoryKey) ? (
                              <ChevronDown className="w-3 h-3 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="w-3 h-3 text-muted-foreground" />
                            )}
                          </div>
                        </CardHeader>

                        {expandedCategories.has(categoryKey) && (
                          <CardContent className="space-y-1 pt-0 px-3 pb-3">
                            {categoryExtractions.map((extraction) => (
                              <div 
                                key={extraction.id}
                                className={`p-2 rounded border transition-all duration-300 cursor-pointer hover:shadow-sm ${
                                  selectedExtraction === extraction.id ? 'ring-2 ring-primary' : ''
                                }`}
                                onClick={() => jumpToExtraction(extraction)}
                                style={{ borderLeft: `3px solid ${config.color}` }}
                              >
                                <div className="flex items-start justify-between mb-2">
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium mb-1 leading-tight">
                                      {extraction.text}
                                    </p>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                      <span>Page {extraction.source.page}</span>
                                      <span>•</span>
                                      <span className="font-medium text-success">
                                        {extraction.confidence}% confidence
                                      </span>
                                    </div>
                                  </div>
                                  <Badge 
                                    variant="outline" 
                                    className="text-xs h-5 px-2 ml-2 flex-shrink-0"
                                    style={{ 
                                      borderColor: extraction.status === 'approved' ? 'var(--success)' : 'var(--warning)',
                                      color: extraction.status === 'approved' ? 'var(--success)' : 'var(--warning)'
                                    }}
                                  >
                                    {extraction.status}
                                  </Badge>
                                </div>

                                <div className="flex items-center gap-1">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      updateExtractionStatus(extraction.id, 'approved');
                                    }}
                                    className="h-6 w-6 p-0 hover:bg-success/10 hover:text-success"
                                  >
                                    <ThumbsUp className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      updateExtractionStatus(extraction.id, 'rejected');
                                    }}
                                    className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive"
                                  >
                                    <ThumbsDown className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      // Edit functionality
                                    }}
                                    className="h-6 w-6 p-0 hover:bg-primary/10 hover:text-primary"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </CardContent>
                        )}
                      </Card>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>

            {/* PDF Viewer - Right Side (2/3) */}
            <div className="w-2/3 flex flex-col bg-background overflow-hidden">
              {/* PDF Controls */}
              <div className="flex-shrink-0 px-4 py-1 border-b border-border bg-background">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage <= 1}
                      className="h-6 px-2"
                    >
                      <ChevronLeft className="w-3 h-3" />
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      Page {currentPage} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage >= totalPages}
                      className="h-6 px-2"
                    >
                      <ChevronRightIcon className="w-3 h-3" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setZoom(Math.max(50, zoom - 25))}
                      className="h-6 px-2"
                    >
                      <ZoomOut className="w-3 h-3" />
                    </Button>
                    <span className="text-xs text-muted-foreground w-12 text-center">
                      {zoom}%
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setZoom(Math.min(200, zoom + 25))}
                      className="h-6 px-2"
                    >
                      <ZoomIn className="w-3 h-3" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {extractions.filter(ext => ext.source.page === currentPage).length} extractions
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setProcessingState({ 
                        phase: 'export', 
                        progress: 100, 
                        message: 'Preparing export...' 
                      })}
                      className="h-6 px-2"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              </div>

              {/* PDF Content */}
              <div className="flex-1 min-h-0 overflow-auto bg-gray-100 p-4">
                <div className="mx-auto max-w-4xl">
                  <Card 
                    ref={pdfRef}
                    className="bg-white mx-auto shadow-xl"
                    style={{
                      transform: `scale(${zoom / 100})`,
                      transformOrigin: 'center top',
                      width: '8.5in',
                      minHeight: '11in'
                    }}
                  >
                    {renderPDFPage(currentPage)}
                  </Card>
                </div>
              </div>
            </div>
          </div>
        )}

        {processingState.phase === 'export' && (
          <div className="h-full flex items-center justify-center">
            <Card className="p-8 text-center max-w-md">
              <Download className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Export Complete</h3>
              <p className="text-muted-foreground mb-4">
                Your processed guidelines are ready for download.
              </p>
              <div className="space-y-2">
                <Button className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download JSON Export
                </Button>
                <Button variant="outline" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Download PDF Report
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full mt-4"
                  onClick={() => setProcessingState({ phase: 'review', progress: 100, message: 'Ready for review' })}
                >
                  Return to Review
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}