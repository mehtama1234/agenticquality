import React from 'react';
import { FullHeightPDFViewer } from './FullHeightPDFViewer';

interface FixedPDFViewerContainerProps {
  currentPage: number;
  totalPages: number;
  zoom: number;
  onPageChange: (page: number) => void;
  onZoomChange: (zoom: number) => void;
  selectedExtraction?: string | null;
  hoveredExtraction?: string | null;
  pdfRef?: React.RefObject<HTMLDivElement>;
}

export function FixedPDFViewerContainer(props: FixedPDFViewerContainerProps) {
  return (
    <div className="w-full lg:w-2/3 flex flex-col min-h-0 h-full">
      <FullHeightPDFViewer {...props} />
    </div>
  );
}