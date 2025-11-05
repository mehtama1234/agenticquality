import { useState, useCallback, useRef } from 'react';
import { toast } from 'sonner@2.0.3';

// Simplified interfaces for the TraceablePDFExtractionInterface pattern
export interface SimpleTraceableItem {
  id: string;
  categoryId: string;
  text: string;
  confidence: number;
  page: number;
  position: { x: number; y: number; width: number; height: number };
  sourceQuote: string;
  businessImpact: string;
  isTraceHighlighted: boolean;
}

export interface SimpleTraceableCategory {
  id: string;
  question: string;
  icon: React.ReactNode;
  description: string;
  extractionCount: number;
  avgConfidence: number;
  isActive: boolean;
  hasNewExtractions: boolean;
}

export interface SimpleTraceabilityConfig {
  showTraceLines?: boolean;
  enableToastNotifications?: boolean;
  enableAutoScroll?: boolean;
  colorScheme?: Record<string, string>;
}

const defaultConfig: SimpleTraceabilityConfig = {
  showTraceLines: true,
  enableToastNotifications: true,
  enableAutoScroll: true,
  colorScheme: {
    goal: 'var(--confidence-high)',
    process: 'var(--info)',
    tools: 'var(--warning)',
    roles: 'var(--insight)',
    quality: 'var(--chart-1)',
    exceptions: 'var(--destructive)'
  }
};

export function useSimpleTraceability(
  initialItems: SimpleTraceableItem[],
  initialCategories: SimpleTraceableCategory[],
  config: Partial<SimpleTraceabilityConfig> = {}
) {
  const mergedConfig = { ...defaultConfig, ...config };
  
  const [categories, setCategories] = useState(initialCategories);
  const [items, setItems] = useState(initialItems);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showTraceLines, setShowTraceLines] = useState(mergedConfig.showTraceLines || true);

  // Category hover handler with bidirectional highlighting
  const handleCategoryHover = useCallback((categoryId: string | null) => {
    setHoveredCategory(categoryId);
    
    // Highlight all items in this category
    setItems(prev => prev.map(item => ({
      ...item,
      isTraceHighlighted: categoryId ? item.categoryId === categoryId : false
    })));

    // Update categories to show active state
    setCategories(prev => prev.map(cat => ({
      ...cat,
      isActive: cat.id === categoryId
    })));

    if (categoryId && mergedConfig.enableToastNotifications) {
      const category = categories.find(cat => cat.id === categoryId);
      if (category) {
        toast.info(`🎯 Highlighting "${category.question}" extractions in PDF`, { duration: 1500 });
      }
    }
  }, [categories, mergedConfig.enableToastNotifications]);

  // Item hover handler with category sync
  const handleItemHover = useCallback((itemId: string | null) => {
    setHoveredItem(itemId);
    
    if (itemId) {
      const item = items.find(it => it.id === itemId);
      if (item) {
        // Highlight the parent category
        setCategories(prev => prev.map(cat => ({
          ...cat,
          isActive: cat.id === item.categoryId
        })));

        if (mergedConfig.enableToastNotifications) {
          const category = categories.find(cat => cat.id === item.categoryId);
          toast.info(
            `🔍 Page ${item.page} • ${item.confidence}% confidence • ${category?.question}`,
            { duration: 1000 }
          );
        }
      }
    } else {
      setCategories(prev => prev.map(cat => ({ ...cat, isActive: false })));
    }
  }, [items, categories, mergedConfig.enableToastNotifications]);

  // Item selection with page navigation
  const handleItemClick = useCallback((itemId: string) => {
    const item = items.find(it => it.id === itemId);
    if (!item) return;

    setCurrentPage(item.page);
    setSelectedItem(itemId);

    if (mergedConfig.enableToastNotifications) {
      toast.success(`Jumped to page ${item.page}`, { duration: 2000 });
    }

    // Auto-scroll if enabled
    if (mergedConfig.enableAutoScroll) {
      setTimeout(() => {
        const element = document.getElementById(`item-${itemId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }, [items, mergedConfig.enableToastNotifications, mergedConfig.enableAutoScroll]);

  // Get category color helper
  const getCategoryColor = useCallback((categoryId: string) => {
    return mergedConfig.colorScheme?.[categoryId] || 'var(--primary)';
  }, [mergedConfig.colorScheme]);

  // Clear all highlights
  const clearHighlights = useCallback(() => {
    setHoveredItem(null);
    setHoveredCategory(null);
    setSelectedItem(null);
    setItems(prev => prev.map(item => ({ ...item, isTraceHighlighted: false })));
    setCategories(prev => prev.map(cat => ({ ...cat, isActive: false })));
  }, []);

  // Toggle trace lines
  const toggleTraceLines = useCallback(() => {
    setShowTraceLines(prev => !prev);
  }, []);

  // Get items for current page
  const getCurrentPageItems = useCallback(() => {
    return items.filter(item => item.page === currentPage);
  }, [items, currentPage]);

  // Get statistics
  const getStats = useCallback(() => {
    const totalItems = items.length;
    const avgConfidence = Math.round(
      items.reduce((sum, item) => sum + item.confidence, 0) / totalItems
    );
    const currentPageItemCount = items.filter(item => item.page === currentPage).length;

    return {
      totalItems,
      avgConfidence,
      currentPageItemCount,
      categoriesWithItems: categories.filter(cat => 
        items.some(item => item.categoryId === cat.id)
      ).length
    };
  }, [items, categories, currentPage]);

  return {
    // State
    categories,
    items,
    hoveredItem,
    hoveredCategory,
    selectedItem,
    currentPage,
    showTraceLines,
    config: mergedConfig,

    // Actions
    handleCategoryHover,
    handleItemHover,
    handleItemClick,
    setCurrentPage,
    clearHighlights,
    toggleTraceLines,

    // Utilities
    getCategoryColor,
    getCurrentPageItems,
    getStats,

    // State setters for advanced use cases
    setCategories,
    setItems,
    setShowTraceLines
  };
}