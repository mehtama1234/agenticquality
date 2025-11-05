import { useCallback, useMemo } from 'react';
import { TraceableItem, TraceabilityConfig } from './useTraceability';

export interface HighlightStyle {
  backgroundColor: string;
  borderColor: string;
  ringColor: string;
  opacity: number;
}

export interface SVGTraceConfig {
  showArrows: boolean;
  pathStyle: 'curved' | 'straight' | 'step';
  animationSpeed: 'slow' | 'normal' | 'fast';
  gradientEffect: boolean;
}

export function usePDFHighlighting(
  items: TraceableItem[],
  getCategoryColor: (categoryId: string) => string,
  config: TraceabilityConfig,
  selectedItem: string | null,
  hoveredItem: string | null
) {
  // Generate highlight styles for an item
  const getHighlightStyle = useCallback((item: TraceableItem): HighlightStyle => {
    const categoryColor = getCategoryColor(item.categoryId);
    const isActive = item.isTraceHighlighted || selectedItem === item.id || hoveredItem === item.id;
    
    return {
      backgroundColor: `${categoryColor}15`,
      borderColor: categoryColor,
      ringColor: categoryColor,
      opacity: isActive ? 1 : 0.7
    };
  }, [getCategoryColor, selectedItem, hoveredItem]);

  // Generate confidence indicator color
  const getConfidenceColor = useCallback((confidence: number) => {
    if (confidence >= 90) return 'var(--confidence-high)';
    if (confidence >= 80) return 'var(--confidence-medium)';
    return 'var(--confidence-low)';
  }, []);

  // Generate SVG trace path
  const generateTracePath = useCallback((
    item: TraceableItem, 
    traceConfig: SVGTraceConfig = {
      showArrows: true,
      pathStyle: 'curved',
      animationSpeed: 'normal',
      gradientEffect: true
    }
  ) => {
    const { position } = item;
    const startX = position.x - 60;
    const startY = position.y + 15;
    const endX = position.x - 180;
    const endY = position.y + 15;
    
    switch (traceConfig.pathStyle) {
      case 'curved':
        return `M ${startX} ${startY} Q ${startX - 120} ${startY} ${endX} ${endY}`;
      case 'step':
        const midX = startX - 90;
        return `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`;
      case 'straight':
      default:
        return `M ${startX} ${startY} L ${endX} ${endY}`;
    }
  }, []);

  // Render trace line SVG
  const renderTraceLine = useCallback((
    item: TraceableItem,
    traceConfig: SVGTraceConfig = {
      showArrows: true,
      pathStyle: 'curved',
      animationSpeed: 'normal',
      gradientEffect: true
    }
  ) => {
    if (!config.showTraceLines || !item.isTraceHighlighted) return null;

    const categoryColor = getCategoryColor(item.categoryId);
    const pathData = generateTracePath(item, traceConfig);
    const animationClass = config.enableAnimations ? 'animate-pulse' : '';

    return (
      <svg
        className="absolute inset-0 pointer-events-none z-10"
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          {traceConfig.showArrows && (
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
                fill={categoryColor}
              />
            </marker>
          )}
          {traceConfig.gradientEffect && (
            <linearGradient id={`gradient-${item.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={categoryColor} stopOpacity="0.8" />
              <stop offset="50%" stopColor={categoryColor} stopOpacity="0.4" />
              <stop offset="100%" stopColor={categoryColor} stopOpacity="0.1" />
            </linearGradient>
          )}
        </defs>
        <path
          d={pathData}
          stroke={traceConfig.gradientEffect ? `url(#gradient-${item.id})` : categoryColor}
          strokeWidth="3"
          fill="none"
          strokeDasharray="6,4"
          markerEnd={traceConfig.showArrows ? `url(#arrowhead-${item.id})` : undefined}
          className={animationClass}
        />
        {/* Connection pulse effect */}
        <circle
          cx={item.position.x + item.position.width / 2}
          cy={item.position.y + item.position.height / 2}
          r="4"
          fill={categoryColor}
          className="animate-ping"
          opacity="0.6"
        />
      </svg>
    );
  }, [config, getCategoryColor, generateTracePath]);

  // Render PDF annotation overlay
  const renderAnnotationOverlay = useCallback((
    item: TraceableItem,
    onMouseEnter?: () => void,
    onMouseLeave?: () => void,
    onClick?: () => void
  ) => {
    const style = getHighlightStyle(item);
    const isActive = item.isTraceHighlighted || selectedItem === item.id || hoveredItem === item.id;

    return (
      <div
        key={item.id}
        id={`trace-${item.id}`}
        className={`absolute pointer-events-auto cursor-pointer transition-all duration-300 z-20 ${
          isActive
            ? 'ring-2 ring-offset-2 ring-offset-background shadow-lg' 
            : 'hover:ring-1 hover:ring-offset-1 hover:ring-offset-background'
        }`}
        style={{
          left: item.position.x,
          top: item.position.y,
          width: item.position.width,
          height: item.position.height,
          backgroundColor: style.backgroundColor,
          border: `2px solid ${style.borderColor}`,
          borderRadius: '4px',
          ringColor: style.ringColor,
          opacity: style.opacity
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
      >
        {/* Confidence indicator */}
        <div 
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white shadow-sm"
          style={{ 
            backgroundColor: getConfidenceColor(item.confidence)
          }}
        />
      </div>
    );
  }, [getHighlightStyle, getConfidenceColor, selectedItem, hoveredItem]);

  // Render category badge
  const renderCategoryBadge = useCallback((
    item: TraceableItem,
    categoryName: string,
    categoryIcon?: React.ReactNode
  ) => {
    const categoryColor = getCategoryColor(item.categoryId);
    
    return (
      <div 
        className="absolute -top-8 -left-1 text-2xs px-2 py-1 rounded-md text-white shadow-md pointer-events-auto cursor-pointer z-30 font-medium"
        style={{ backgroundColor: categoryColor }}
      >
        <div className="flex items-center gap-1">
          {categoryIcon}
          <span>{categoryName.split(' ')[0]}</span>
          <span className="opacity-80">{item.confidence}%</span>
        </div>
      </div>
    );
  }, [getCategoryColor]);

  // Get all annotations for current page
  const getPageAnnotations = useCallback((
    currentPage: number,
    onItemHover: (itemId: string | null) => void,
    onItemClick: (itemId: string) => void,
    categoryData: Record<string, { name: string; icon?: React.ReactNode }>
  ) => {
    return items
      .filter(item => item.page === currentPage)
      .map(item => {
        const category = categoryData[item.categoryId];
        
        return (
          <div key={item.id}>
            {renderAnnotationOverlay(
              item,
              () => onItemHover(item.id),
              () => onItemHover(null),
              () => onItemClick(item.id)
            )}
            {category && renderCategoryBadge(item, category.name, category.icon)}
            {renderTraceLine(item)}
          </div>
        );
      });
  }, [items, renderAnnotationOverlay, renderCategoryBadge, renderTraceLine]);

  return {
    getHighlightStyle,
    getConfidenceColor,
    generateTracePath,
    renderTraceLine,
    renderAnnotationOverlay,
    renderCategoryBadge,
    getPageAnnotations
  };
}