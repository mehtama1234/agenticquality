import { useState, useCallback, useRef } from 'react';
import { toast } from 'sonner@2.0.3';

// Generic interfaces for reusable traceability system
export interface TraceablePosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TraceableItem {
  id: string;
  categoryId: string;
  text: string;
  confidence: number;
  page: number;
  position: TraceablePosition;
  sourceQuote: string;
  extractionType: 'direct' | 'inferred';
  isTraceHighlighted: boolean;
  metadata?: Record<string, any>;
}

export interface TraceableCategory {
  id: string;
  name: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  color: string;
  icon?: React.ReactNode;
  isActive: boolean;
  extractionCount: number;
  avgConfidence: number;
  metadata?: Record<string, any>;
}

export interface TraceabilityConfig {
  showTraceLines?: boolean;
  enableAnimations?: boolean;
  enableCrossTabSync?: boolean;
  enableToastNotifications?: boolean;
  highlightDuration?: number;
  animationDuration?: number;
  colors?: {
    primary?: string;
    success?: string;
    warning?: string;
    danger?: string;
  };
}

export interface TraceabilityState {
  hoveredItem: string | null;
  hoveredCategory: string | null;
  selectedItem: string | null;
  currentPage: number;
  items: TraceableItem[];
  categories: TraceableCategory[];
  config: TraceabilityConfig;
}

const defaultConfig: TraceabilityConfig = {
  showTraceLines: true,
  enableAnimations: true,
  enableCrossTabSync: true,
  enableToastNotifications: true,
  highlightDuration: 2500,
  animationDuration: 300,
};

export function useTraceability(
  initialItems: TraceableItem[],
  initialCategories: TraceableCategory[],
  config: Partial<TraceabilityConfig> = {}
) {
  const [state, setState] = useState<TraceabilityState>({
    hoveredItem: null,
    hoveredCategory: null,
    selectedItem: null,
    currentPage: 1,
    items: initialItems,
    categories: initialCategories,
    config: { ...defaultConfig, ...config },
  });

  const timeoutRef = useRef<NodeJS.Timeout>();

  // Category hover handler with bidirectional highlighting
  const handleCategoryHover = useCallback((categoryId: string | null) => {
    setState(prev => ({
      ...prev,
      hoveredCategory: categoryId,
      items: prev.items.map(item => ({
        ...item,
        isTraceHighlighted: categoryId ? item.categoryId === categoryId : false
      })),
      categories: prev.categories.map(cat => ({
        ...cat,
        isActive: cat.id === categoryId
      }))
    }));

    if (categoryId && state.config.enableToastNotifications) {
      const category = state.categories.find(cat => cat.id === categoryId);
      if (category) {
        toast.info(`🎯 Highlighting "${category.name}" extractions in PDF`, { duration: 2000 });
      }
    }
  }, [state.categories, state.config.enableToastNotifications]);

  // Item hover handler with category sync
  const handleItemHover = useCallback((itemId: string | null) => {
    setState(prev => {
      if (!itemId) {
        return {
          ...prev,
          hoveredItem: null,
          categories: prev.categories.map(cat => ({ ...cat, isActive: false }))
        };
      }

      const item = prev.items.find(it => it.id === itemId);
      if (!item) return prev;

      const category = prev.categories.find(cat => cat.id === item.categoryId);
      
      if (category && prev.config.enableToastNotifications) {
        toast.info(
          `🔍 Page ${item.page} • ${item.confidence}% confidence • ${category.name} • Click to view in document`,
          { duration: 1500 }
        );
      }

      return {
        ...prev,
        hoveredItem: itemId,
        categories: prev.categories.map(cat => ({
          ...cat,
          isActive: cat.id === item.categoryId
        }))
      };
    });
  }, []);

  // Item selection with cross-tab navigation
  const handleItemSelect = useCallback((itemId: string) => {
    const item = state.items.find(it => it.id === itemId);
    if (!item) return;

    setState(prev => ({
      ...prev,
      selectedItem: itemId,
      currentPage: item.page
    }));

    const category = state.categories.find(cat => cat.id === item.categoryId);

    // Cross-tab sync if enabled
    if (state.config.enableCrossTabSync) {
      localStorage.setItem('highlightExtraction', itemId);
    }

    if (state.config.enableToastNotifications) {
      toast.success(
        `🎯 Source Located: "${item.text.substring(0, 30)}..." • Page ${item.page} • ${category?.name} • ${item.confidence}% confidence • ${item.extractionType === 'direct' ? 'Direct Quote' : 'Inferred'}`,
        { duration: 5000 }
      );
    }

    // Auto-scroll with highlighting
    setTimeout(() => {
      const element = document.getElementById(`extraction-${itemId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (state.config.enableAnimations) {
          element.classList.add('highlight-extraction');
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          timeoutRef.current = setTimeout(() => {
            element.classList.remove('highlight-extraction');
          }, state.config.highlightDuration);
        }
      }
    }, 300);
  }, [state.items, state.categories, state.config]);

  // Page navigation
  const setCurrentPage = useCallback((page: number) => {
    setState(prev => ({ ...prev, currentPage: page }));
  }, []);

  // Configuration updates
  const updateConfig = useCallback((newConfig: Partial<TraceabilityConfig>) => {
    setState(prev => ({
      ...prev,
      config: { ...prev.config, ...newConfig }
    }));
  }, []);

  // Get items for current page
  const getCurrentPageItems = useCallback(() => {
    return state.items.filter(item => item.page === state.currentPage);
  }, [state.items, state.currentPage]);

  // Get category color helper
  const getCategoryColor = useCallback((categoryId: string) => {
    const category = state.categories.find(cat => cat.id === categoryId);
    return category?.color || 'var(--primary)';
  }, [state.categories]);

  // Clear all highlights
  const clearHighlights = useCallback(() => {
    setState(prev => ({
      ...prev,
      hoveredItem: null,
      hoveredCategory: null,
      selectedItem: null,
      items: prev.items.map(item => ({ ...item, isTraceHighlighted: false })),
      categories: prev.categories.map(cat => ({ ...cat, isActive: false }))
    }));
  }, []);

  // Cross-tab navigation handler
  const handleCrossTabNavigation = useCallback((tab: string, page: number, itemId?: string) => {
    setState(prev => ({
      ...prev,
      currentPage: page,
      selectedItem: itemId || null
    }));

    if (itemId && state.config.enableCrossTabSync) {
      localStorage.setItem('highlightExtraction', itemId);
    }

    if (state.config.enableToastNotifications) {
      toast.info(
        `🔄 Navigated to ${tab} • Page ${page}${itemId ? ' • Highlighting extraction' : ''}`,
        { duration: 3000 }
      );
    }
  }, [state.config]);

  return {
    // State
    ...state,
    
    // Handlers
    handleCategoryHover,
    handleItemHover,
    handleItemSelect,
    setCurrentPage,
    updateConfig,
    clearHighlights,
    handleCrossTabNavigation,
    
    // Utilities
    getCurrentPageItems,
    getCategoryColor,
    
    // Statistics
    stats: {
      totalItems: state.items.length,
      avgConfidence: Math.round(
        state.items.reduce((sum, item) => sum + item.confidence, 0) / state.items.length
      ),
      categoryCounts: state.categories.reduce((acc, cat) => ({
        ...acc,
        [cat.priority]: (acc[cat.priority] || 0) + 1
      }), {} as Record<string, number>),
      currentPageItemCount: state.items.filter(item => item.page === state.currentPage).length
    }
  };
}