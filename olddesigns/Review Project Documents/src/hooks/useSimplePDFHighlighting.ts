import { useCallback } from 'react';
import type { SimpleTraceableItem } from './useSimpleTraceability';

export interface SimpleHighlightStyle {
  backgroundColor: string;
  borderColor: string;
  ringColor: string;
}

export interface TraceLine {
  id: string;
  path: string;
  color: string;
  animated: boolean;
}

export function useSimplePDFHighlighting(
  items: SimpleTraceableItem[],
  getCategoryColor: (categoryId: string) => string,
  showTraceLines: boolean,
  selectedItem: string | null,
  hoveredItem: string | null
) {
  // Generate highlight styles for an item (matches original exactly)
  const getHighlightStyle = useCallback((item: SimpleTraceableItem): SimpleHighlightStyle => {
    const categoryColor = getCategoryColor(item.categoryId);
    
    return {
      backgroundColor: `${categoryColor}20`, // Same 20% transparency as original
      borderColor: categoryColor,
      ringColor: categoryColor
    };
  }, [getCategoryColor]);

  // Generate SVG trace line path for an item (matches original exactly)
  const generateTracePath = useCallback((item: SimpleTraceableItem): string => {
    const { position } = item;
    // This matches the original TraceablePDFExtractionInterface path exactly
    return `M ${position.x - 50} ${position.y + 10} 
            Q ${position.x - 100} ${position.y + 10} 
            ${position.x - 150} ${position.y + 10}`;
  }, []);

  // Render annotation overlay for a single item (matches original TraceablePDFExtractionInterface exactly)
  const renderAnnotationOverlay = useCallback((
    item: SimpleTraceableItem,
    onItemClick: (itemId: string) => void,
    categoryName?: string
  ) => {
    const style = getHighlightStyle(item);
    // CRITICAL: Ring effect only appears when traced or selected (matches original exactly)
    const showRingEffect = item.isTraceHighlighted || selectedItem === item.id;

    return (
      <div key={item.id}>
        {/* Main annotation highlight - SOPHISTICATED styling matching original */}
        <div
          className={`absolute pointer-events-none transition-all duration-300 ${
            showRingEffect ? 'ring-2 ring-offset-2 ring-offset-background' : ''
          }`}
          style={{
            left: item.position.x,
            top: item.position.y,
            width: item.position.width,
            height: item.position.height,
            backgroundColor: `${style.borderColor}20`,  // More sophisticated transparency
            border: `2px solid ${style.borderColor}`,
            borderRadius: '6px',                        // Slightly more rounded
            boxShadow: showRingEffect ? `0 0 0 4px ${style.borderColor}20` : 'none',
            ringColor: style.ringColor
          }}
        >
          {/* Sophisticated category badge matching original */}
          <div 
            className="absolute -top-7 left-0 text-2xs px-3 py-1.5 rounded-md text-white pointer-events-auto cursor-pointer z-10 font-medium shadow-sm"
            style={{ 
              backgroundColor: style.borderColor,
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onClick={() => onItemClick(item.id)}
          >
            {categoryName || item.categoryId}
          </div>
        </div>

        {/* SVG trace line - ONLY when trace lines enabled AND item is highlighted */}
        {showTraceLines && item.isTraceHighlighted && (
          <svg
            className="absolute inset-0 pointer-events-none z-20"
            style={{ width: '100%', height: '100%' }}
          >
            <defs>
              <marker
                id={`arrowhead-${item.id}`}
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3.5, 0 7"
                  fill={style.borderColor}
                />
              </marker>
            </defs>
            <path
              d={`M ${item.position.x - 50} ${item.position.y + 10} 
                 Q ${item.position.x - 100} ${item.position.y + 10} 
                 ${item.position.x - 150} ${item.position.y + 10}`}
              stroke={style.borderColor}
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              markerEnd={`url(#arrowhead-${item.id})`}
              className="animate-pulse"
            />
          </svg>
        )}
      </div>
    );
  }, [getHighlightStyle, showTraceLines, selectedItem]);

  // Render all annotations for current page (matches original - shows ALL extractions)
  const renderPageAnnotations = useCallback((
    currentPage: number,
    onItemClick: (itemId: string) => void,
    getCategoryName?: (categoryId: string) => string
  ) => {
    // CRITICAL: Like original, ALL extractions on current page are visible as colored rectangles
    return items
      .filter(item => item.page === currentPage)
      .map(item => 
        renderAnnotationOverlay(
          item, 
          onItemClick, 
          getCategoryName ? getCategoryName(item.categoryId) : undefined
        )
      );
  }, [items, renderAnnotationOverlay]);

  // Get confidence indicator color
  const getConfidenceColor = useCallback((confidence: number) => {
    if (confidence >= 90) return 'var(--confidence-high)';
    if (confidence >= 80) return 'var(--confidence-medium)';
    return 'var(--confidence-low)';
  }, []);

  // Generate confidence badge classes
  const getConfidenceBadgeClass = useCallback((confidence: number) => {
    if (confidence >= 90) return 'border-confidence-high text-confidence-high';
    if (confidence >= 80) return 'border-confidence-medium text-confidence-medium';
    return 'border-confidence-low text-confidence-low';
  }, []);

  return {
    getHighlightStyle,
    generateTracePath,
    renderAnnotationOverlay,
    renderPageAnnotations,
    getConfidenceColor,
    getConfidenceBadgeClass
  };
}