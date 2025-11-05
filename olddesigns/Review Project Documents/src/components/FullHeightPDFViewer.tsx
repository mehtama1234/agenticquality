import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  MoreHorizontal
} from 'lucide-react';

interface PDFViewerProps {
  currentPage: number;
  totalPages: number;
  zoom: number;
  onPageChange: (page: number) => void;
  onZoomChange: (zoom: number) => void;
  selectedExtraction?: string | null;
  hoveredExtraction?: string | null;
  pdfRef?: React.RefObject<HTMLDivElement>;
}

export function FullHeightPDFViewer({
  currentPage,
  totalPages,
  zoom,
  onPageChange,
  onZoomChange,
  selectedExtraction,
  hoveredExtraction,
  pdfRef
}: PDFViewerProps) {

  const mockPages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const renderMockPDFPage = (pageNumber: number) => {
    const extractions = [
      {
        id: 'ext-1',
        text: 'All medical image classification systems must maintain a minimum accuracy rate of 95% as measured by expert radiologist validation against ground truth annotations.',
        position: { x: 50, y: 200, width: 400, height: 60 },
        page: 3
      },
      {
        id: 'ext-2',
        text: 'For critical findings such as acute hemorrhage, pneumothorax, or mass lesions, the system sensitivity must exceed 92%.',
        position: { x: 50, y: 300, width: 450, height: 40 },
        page: 3
      },
      {
        id: 'ext-3',
        text: 'To minimize false positive rates and reduce unnecessary follow-up procedures, specificity must meet or exceed 90% across all diagnostic categories.',
        position: { x: 50, y: 180, width: 420, height: 50 },
        page: 4
      },
      {
        id: 'ext-4',
        text: 'Emergency radiology reports shall be completed and reviewed within two (2) hours of image acquisition to ensure timely patient care decisions.',
        position: { x: 50, y: 220, width: 380, height: 45 },
        page: 7
      },
      {
        id: 'ext-5',
        text: 'Complex diagnostic cases requiring multi-annotator review must achieve at least 85% inter-annotator agreement before finalization.',
        position: { x: 50, y: 160, width: 440, height: 55 },
        page: 12
      },
      {
        id: 'ext-7',
        text: 'All patient data handling procedures must maintain strict HIPAA compliance with end-to-end encryption and audit trails.',
        position: { x: 50, y: 190, width: 410, height: 50 },
        page: 9
      },
      {
        id: 'ext-8',
        text: 'The Meta-Agentic Orchestration system shall coordinate 8 specialized AI agents for autonomous learning workflows.',
        position: { x: 50, y: 210, width: 430, height: 45 },
        page: 8
      },
      {
        id: 'ext-9',
        text: 'The system must demonstrate a minimum 60% reduction in manual annotation time with measurable ROI within 6 months.',
        position: { x: 50, y: 170, width: 420, height: 50 },
        page: 10
      },
      {
        id: 'ext-10',
        text: 'System must support DICOM file formats with seamless HL7 FHIR integration for hospital information systems.',
        position: { x: 50, y: 200, width: 400, height: 45 },
        page: 14
      },
      {
        id: 'ext-11',
        text: 'All data transmission and storage must implement end-to-end encryption with AES-256 standards.',
        position: { x: 50, y: 180, width: 440, height: 50 },
        page: 16
      },
      {
        id: 'ext-6',
        text: 'All practicing radiologists must complete a minimum 40-hour annual continuing education program focused on AI-assisted diagnostic techniques.',
        position: { x: 50, y: 250, width: 390, height: 45 },
        page: 15
      }
    ];

    const pageExtractions = extractions.filter(ext => ext.page === pageNumber);

    return (
      <div 
        key={pageNumber}
        className="p-8 relative h-full w-full flex flex-col"
        style={{ 
          minHeight: '100%'
        }}
      >
        {/* Page Header */}
        <div className="text-center mb-6 flex-shrink-0">
          <h1 className="text-xl font-bold text-gray-800 mb-2">
            Medical Imaging Standards v2.1
          </h1>
          <div className="h-0.5 bg-gray-300 mb-4"></div>
        </div>

        {/* Page Content - Flexible Height */}
        <div className="flex-1 space-y-4 text-sm text-gray-700 leading-relaxed">
          {pageNumber === 1 && (
            <>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Table of Contents</h2>
              <div className="space-y-2">
                <div className="flex justify-between border-b border-dotted border-gray-300 pb-1">
                  <span>1. Introduction</span>
                  <span>3</span>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-300 pb-1">
                  <span>2. System Requirements</span>
                  <span>5</span>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-300 pb-1">
                  <span>3. Quality Standards</span>
                  <span>8</span>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-300 pb-1">
                  <span>4. Workflow Processes</span>
                  <span>12</span>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-300 pb-1">
                  <span>5. Compliance Framework</span>
                  <span>16</span>
                </div>
                <div className="flex justify-between border-b border-dotted border-gray-300 pb-1">
                  <span>6. Technical Specifications</span>
                  <span>20</span>
                </div>
              </div>
            </>
          )}

          {pageNumber === 2 && (
            <>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Executive Summary</h2>
              <p className="mb-4">
                This document establishes comprehensive standards for medical imaging AI systems, 
                ensuring regulatory compliance, clinical effectiveness, and operational excellence.
              </p>
              <p className="mb-4">
                Key requirements include minimum 95% accuracy thresholds, emergency response protocols, 
                and comprehensive data security measures aligned with HIPAA and FDA guidelines.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-6">
                <h3 className="text-sm font-semibold text-blue-800 mb-2">Critical Success Factors</h3>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• Accuracy thresholds for patient safety</li>
                  <li>• Workflow integration requirements</li>
                  <li>• Regulatory compliance framework</li>
                  <li>• Technical infrastructure standards</li>
                </ul>
              </div>
            </>
          )}

          {pageNumber >= 3 && (
            <>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                {pageNumber === 3 && "Section 3.2 Quality Standards for Medical Imaging Systems"}
                {pageNumber === 4 && "Section 3.3 Performance Thresholds"}
                {pageNumber === 7 && "Section 4.1 Emergency Response Time Requirements"}
                {pageNumber === 8 && "Section 4.3 AI Agent Architecture"}
                {pageNumber === 9 && "Section 7.1 Regulatory Compliance Requirements"}
                {pageNumber === 10 && "Section 5.1 Performance Targets"}
                {pageNumber === 12 && "Section 5.3 Multi-Annotator Consensus Requirements"}
                {pageNumber === 14 && "Section 6.2 Technical Integration Requirements"}
                {pageNumber === 15 && "Section 6.2 Training Requirements"}
                {pageNumber === 16 && "Section 8.1 Data Security Requirements"}
                {pageNumber > 16 && `Section ${pageNumber - 10}.${pageNumber % 5} Additional Requirements`}
              </h2>
              
              <p className="mb-4">
                Medical imaging AI systems represent a critical component of modern healthcare infrastructure, 
                requiring rigorous standards to ensure patient safety and diagnostic accuracy.
              </p>

              {/* Render extracted text with highlighting */}
              {pageExtractions.map((extraction) => (
                <div
                  key={extraction.id}
                  id={`trace-${extraction.id}`}
                  className={`
                    relative my-4 p-3 rounded-md transition-all duration-300 cursor-pointer
                    ${selectedExtraction === extraction.id 
                      ? 'bg-yellow-200 border-2 border-yellow-400 shadow-md ring-2 ring-primary' 
                      : hoveredExtraction === extraction.id
                      ? 'bg-yellow-100 border border-yellow-300'
                      : 'hover:bg-gray-50 border border-transparent'
                    }
                    ${selectedExtraction === extraction.id ? 'highlight-extraction' : ''}
                  `}
                  style={{
                    position: 'relative',
                    marginLeft: `${(extraction.position.x / 612) * 10}%`,
                    width: `${Math.min((extraction.position.width / 612) * 100, 90)}%`,
                    minHeight: `${Math.max(extraction.position.height, 60)}px`
                  }}
                >
                  <p className="text-sm leading-relaxed text-gray-800 font-medium">
                    {extraction.text}
                  </p>
                  {selectedExtraction === extraction.id && (
                    <div className="absolute -top-2 -right-2">
                      <Badge className="bg-primary text-primary-foreground text-xs px-2 py-1 shadow-md">
                        📍 Active
                      </Badge>
                    </div>
                  )}
                </div>
              ))}

              <p className="mb-4">
                The implementation of these standards requires careful consideration of both technical 
                capabilities and clinical workflows to ensure seamless integration into existing 
                healthcare systems.
              </p>

              <div className="bg-gray-50 border border-gray-200 rounded p-4 my-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-2">Implementation Notes</h3>
                <p className="text-xs text-gray-600">
                  These requirements have been developed in consultation with leading medical professionals, 
                  regulatory experts, and technology partners to ensure comprehensive coverage of 
                  critical success factors.
                </p>
              </div>

              <p className="mb-4">
                Continuous monitoring and validation processes must be established to maintain 
                compliance with these standards throughout the system lifecycle.
              </p>
            </>
          )}
        </div>

        {/* Page Footer */}
        <div className="flex justify-between items-center pt-6 mt-auto text-xs text-gray-500 border-t border-gray-200 flex-shrink-0">
          <span>Medical Imaging Standards v2.1</span>
          <span className="font-medium">Page {pageNumber} of {totalPages}</span>
          <span>Confidential</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-muted/30 overflow-hidden">
      {/* PDF Toolbar - Ultra Compact */}
      <div className="flex-shrink-0 px-4 py-2 border-b border-border bg-background flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="h-7 px-2"
          >
            <ChevronLeft className="w-3 h-3" />
          </Button>
          
          <span className="text-xs font-medium px-2">
            {currentPage} / {totalPages}
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="h-7 px-2"
          >
            <ChevronRightIcon className="w-3 h-3" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onZoomChange(Math.max(50, zoom - 25))}
            className="h-7 px-2"
          >
            <ZoomOut className="w-3 h-3" />
          </Button>
          
          <span className="text-xs font-medium px-2 min-w-12 text-center">
            {zoom}%
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onZoomChange(Math.min(200, zoom + 25))}
            className="h-7 px-2"
          >
            <ZoomIn className="w-3 h-3" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="h-7 px-2"
          >
            <MoreHorizontal className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* SMART FULL-HEIGHT LAYOUT */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* PDF VIEWER - Takes most space, scales intelligently */}
        <div className="flex-1 min-h-0 bg-muted/30 overflow-auto">
          <div className="h-full w-full flex items-center justify-center p-2">
            <div 
              ref={pdfRef}
              className="bg-white border border-border rounded-lg shadow-lg w-full h-full max-w-none"
              style={{ 
                maxHeight: '100%',
                minHeight: '500px'
              }}
            >
              {/* Render ONLY the current page - FULL SIZE */}
              {renderMockPDFPage(currentPage)}
            </div>
          </div>
        </div>

        {/* CONTEXT PANEL - Complementary content */}
        <div className="flex-shrink-0 border-t border-border bg-background p-3">
          <div className="flex items-center justify-between">
            {/* Page Progress */}
            <div className="flex items-center gap-4">
              <div className="text-xs text-muted-foreground">
                {(() => {
                  const pageExtractions = [
                    { page: 3, count: 2 },
                    { page: 4, count: 1 },
                    { page: 7, count: 1 },
                    { page: 8, count: 1 },
                    { page: 9, count: 1 },
                    { page: 10, count: 1 },
                    { page: 12, count: 1 },
                    { page: 14, count: 1 },
                    { page: 15, count: 1 },
                    { page: 16, count: 1 }
                  ];
                  const currentPageExtractions = pageExtractions.find(p => p.page === currentPage);
                  return currentPageExtractions 
                    ? `${currentPageExtractions.count} extraction${currentPageExtractions.count !== 1 ? 's' : ''} on this page`
                    : 'No extractions on this page';
                })()}
              </div>
              
              {/* Extraction Progress Bar */}
              <div className="w-32 h-1 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(currentPage / totalPages) * 100}%` }}
                />
              </div>
            </div>
            
            {/* Quick Navigation Thumbnails */}
            <div className="flex items-center gap-1">
              {[3, 4, 7, 8, 9, 10, 12, 14, 15, 16].map((pageNum) => (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => onPageChange(pageNum)}
                  className="h-6 w-8 p-0 text-xs"
                >
                  {pageNum}
                </Button>
              ))}
            </div>
            
            {/* Document Stats */}
            <div className="text-xs text-muted-foreground text-right">
              <div>Medical Standards v2.1</div>
              <div className="text-[10px]">11 extractions across {totalPages} pages</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}