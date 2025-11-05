import React, { useState, useMemo, useCallback } from 'react';
import { usePatterns, usePatternSearch } from '../../data/hooks/usePatterns';
import { Layers, CheckCircle, XCircle, Star, TrendingUp, Code, Search, Filter, RefreshCw } from 'lucide-react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { VirtualizedPatternSearch, useCachedAPIData } from '../../../components/common/SpecializedOptimizations';
import { useDebouncedSearch } from '../../../components/common/PerformanceOptimizations';

interface PatternDashboardProps {
  onPatternClick?: (pattern: any) => void;
  onViewAll?: () => void;
}

const PatternStatCard = ({ 
  label, 
  value, 
  icon: Icon, 
  color = '#0066CC', 
  trend,
  subtitle 
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
  trend?: 'up' | 'down' | 'stable';
  subtitle?: string;
}) => (
  <Card className="border-[#E5E7EB] p-4 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div 
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="h-5 w-5" style={{ color }} />
        </div>
        <div>
          <div className="text-lg font-medium text-[#1A1A1A]">{value}</div>
          <div className="text-sm text-[#6B7280]">{label}</div>
          {subtitle && (
            <div className="text-xs text-[#6B7280] mt-1">{subtitle}</div>
          )}
        </div>
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-xs ${
          trend === 'up' ? 'text-[#22C55E]' : 
          trend === 'down' ? 'text-[#DC2626]' : 
          'text-[#71717A]'
        }`}>
          <TrendingUp className={`h-3 w-3 ${trend === 'down' ? 'rotate-180' : ''}`} />
          <span>{trend === 'up' ? '+12%' : trend === 'down' ? '-8%' : '0%'}</span>
        </div>
      )}
    </div>
  </Card>
);

const PatternGrid = ({ patterns, onPatternClick }: { 
  patterns: any[]; 
  onPatternClick?: (pattern: any) => void;
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'best-practice': return '#059669';
      case 'anti-pattern': return '#DC2626';
      case 'emerging': return '#0066CC';
      case 'deprecated': return '#6B7280';
      default: return '#6B7280';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'best-practice': return 'Best Practice';
      case 'anti-pattern': return 'Anti-Pattern';
      case 'emerging': return 'Emerging';
      case 'deprecated': return 'Deprecated';
      default: return category;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return '#DC2626';
      case 'medium': return '#D97706';
      case 'low': return '#059669';
      default: return '#6B7280';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {patterns.map((pattern) => (
        <Card 
          key={pattern.id}
          className="border-[#E5E7EB] p-4 cursor-pointer"
          onClick={() => onPatternClick?.(pattern)}
        >
          <div className="space-y-3">
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <h3 className="text-base font-medium text-[#1A1A1A] line-clamp-2">
                  {pattern.name}
                </h3>
                <p className="text-sm text-[#6B7280] mt-1 line-clamp-2">
                  {pattern.description}
                </p>
              </div>
              <Badge 
                style={{ 
                  backgroundColor: getCategoryColor(pattern.category),
                  color: 'white' 
                }}
                className="text-xs shrink-0"
              >
                {getCategoryLabel(pattern.category)}
              </Badge>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-[#6B7280]">Frequency</div>
                <div className="font-medium text-[#1A1A1A]">{pattern.frequency.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[#6B7280]">Examples</div>
                <div className="font-medium text-[#1A1A1A]">{pattern.examples?.length || 0}</div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-[#E5E7EB]">
              <div className="flex items-center gap-1">
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: getImpactColor(pattern.impact) }}
                />
                <span className="text-xs text-[#6B7280] capitalize">{pattern.impact} impact</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-[#6B7280]">
                <TrendingUp className={`h-3 w-3 ${
                  pattern.trend === 'decreasing' ? 'rotate-180 text-[#DC2626]' : 
                  pattern.trend === 'increasing' ? 'text-[#059669]' : 
                  'text-[#6B7280]'
                }`} />
                <span className="capitalize">{pattern.trend}</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export function PatternDashboard({
  onPatternClick,
  onViewAll
}: PatternDashboardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [useVirtualization, setUseVirtualization] = useState(true);
  
  // Enhanced data fetching with caching
  const { 
    data: allPatterns, 
    loading: patternsLoading, 
    error: patternsError, 
    revalidate: revalidatePatterns 
  } = useCachedAPIData(
    'patterns-all',
    async () => {
      // This would normally fetch from API
      const mockPatterns = [
        {
          id: '1',
          name: 'Singleton Pattern',
          description: 'Ensures a class has only one instance and provides global access to it',
          category: 'best-practice',
          frequency: 1250,
          examples: [1, 2, 3],
          impact: 'medium',
          trend: 'stable',
          tags: ['creational', 'instance-control']
        },
        {
          id: '2',
          name: 'Observer Pattern',
          description: 'Defines a dependency between objects so that when one changes, all dependents are notified',
          category: 'best-practice',
          frequency: 2100,
          examples: [1, 2, 3, 4],
          impact: 'high',
          trend: 'increasing',
          tags: ['behavioral', 'event-driven']
        },
        // Add more mock patterns...
      ];
      return mockPatterns;
    },
    { ttl: 5 * 60 * 1000, revalidateOnFocus: true }
  );

  // Enhanced search with debouncing
  const searchFn = useCallback(async (query: string) => {
    if (!allPatterns) return [];
    
    // Simulate API search with filtering
    const filtered = allPatterns.filter(pattern => 
      pattern.name.toLowerCase().includes(query.toLowerCase()) || 
      pattern.description.toLowerCase().includes(query.toLowerCase()) || 
      pattern.tags.some((tag: string) => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    return filtered;
  }, [allPatterns]);

  const { 
    query: debouncedSearchTerm,
    setQuery: setDebouncedSearchTerm,
    results: searchResults,
    loading: searchLoading
  } = useDebouncedSearch(searchFn, 300);

  // Memoized filtering and sorting
  const filteredPatterns = useMemo(() => {
    if (!allPatterns) return [];
    
    let patterns = debouncedSearchTerm ? searchResults : allPatterns;
    
    // Filter by category
    if (selectedCategory !== 'all') {
      patterns = patterns.filter((pattern: any) => pattern.category === selectedCategory);
    }
    
    // Sort patterns by frequency (most used first)
    return patterns.sort((a: any, b: any) => b.frequency - a.frequency);
  }, [allPatterns, searchResults, selectedCategory, debouncedSearchTerm]);

  // Memoized stats calculation
  const stats = useMemo(() => {
    if (!allPatterns) {
      return {
        totalPatterns: 0,
        bestPractices: 0,
        antiPatterns: 0,
        emergingPatterns: 0,
        deprecatedPatterns: 0
      };
    }

    return {
      totalPatterns: allPatterns.length,
      bestPractices: allPatterns.filter((p: any) => p.category === 'best-practice').length,
      antiPatterns: allPatterns.filter((p: any) => p.category === 'anti-pattern').length,
      emergingPatterns: allPatterns.filter((p: any) => p.category === 'emerging').length,
      deprecatedPatterns: allPatterns.filter((p: any) => p.category === 'deprecated').length
    };
  }, [allPatterns]);

  const handleRefresh = useCallback(() => {
    revalidatePatterns();
  }, [revalidatePatterns]);

  const handlePatternSelect = useCallback((pattern: any) => {
    onPatternClick?.(pattern);
  }, [onPatternClick]);

  // Early return for loading state
  if (patternsLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (patternsError) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-4">Failed to load patterns</p>
          <Button onClick={handleRefresh} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const categories = [
    { value: 'all', label: 'All Patterns', count: stats.totalPatterns },
    { value: 'best-practice', label: 'Best Practices', count: stats.bestPractices },
    { value: 'anti-pattern', label: 'Anti-Patterns', count: stats.antiPatterns },
    { value: 'emerging', label: 'Emerging', count: stats.emergingPatterns },
    { value: 'deprecated', label: 'Deprecated', count: stats.deprecatedPatterns }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-medium text-[#1A1A1A]">
          Code Pattern Analysis
        </h1>
        <div className="flex items-center gap-3">
          <Button 
            size="sm" 
            variant="outline"
            onClick={handleRefresh}
            disabled={patternsLoading}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            onClick={onViewAll}
          >
            View All Patterns
          </Button>
          <Button 
            size="sm"
            className="bg-[#0066CC] text-white"
          >
            <Star className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <PatternStatCard
          label="Total Patterns"
          value={stats.totalPatterns.toString()}
          icon={Layers}
          color="#0066CC"
          subtitle="Across all categories"
        />
        <PatternStatCard
          label="Best Practices"
          value={stats.bestPractices.toString()}
          icon={CheckCircle}
          color="#22C55E"
          trend="up"
          subtitle="High impact patterns"
        />
        <PatternStatCard
          label="Anti-Patterns"
          value={stats.antiPatterns.toString()}
          icon={XCircle}
          color="#DC2626"
          trend="down"
          subtitle="Issues to avoid"
        />
        <PatternStatCard
          label="Emerging Trends"
          value={stats.emergingPatterns.toString()}
          icon={Star}
          color="#0066CC"
          trend="up"
          subtitle="New patterns"
        />
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
          <input
            type="text"
            placeholder="Search patterns..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setDebouncedSearchTerm(e.target.value);
            }}
            className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC] text-sm"
          />
          {searchLoading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="w-4 h-4 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-[#6B7280]" />
          {categories.map((category) => (
            <Button
              key={category.value}
              size="sm"
              variant={selectedCategory === category.value ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.value)}
              className={selectedCategory === category.value ? 'bg-[#0066CC] text-white' : ''}
            >
              {category.label} ({category.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Performance Toggle */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#6B7280]">
          Showing {filteredPatterns.length} of {stats.totalPatterns} patterns
          {debouncedSearchTerm && (
            <span> for "{debouncedSearchTerm}"</span>
          )}
          {selectedCategory !== 'all' && (
            <span> in {categories.find(c => c.value === selectedCategory)?.label}</span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="virtualization"
              checked={useVirtualization}
              onChange={(e) => setUseVirtualization(e.target.checked)}
              className="rounded border-gray-300"
            />
            <label htmlFor="virtualization" className="text-sm text-[#6B7280]">
              Use virtualization for large lists
            </label>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
            <span>Sort by:</span>
            <Button size="sm" variant="ghost" className="h-7">
              Frequency
            </Button>
            <Button size="sm" variant="ghost" className="h-7">
              Impact
            </Button>
            <Button size="sm" variant="ghost" className="h-7">
              Trend
            </Button>
          </div>
        </div>
      </div>

      {/* Virtualized Pattern List */}
      {filteredPatterns.length > 0 ? (
        useVirtualization && filteredPatterns.length > 10 ? (
          <VirtualizedPatternSearch
            patterns={filteredPatterns.map(p => ({ 
              id: p.id,
              name: p.name,
              description: p.description,
              category: p.category,
              usage: p.frequency,
              quality: 85, // Mock quality score
              tags: p.tags || []
            }))} 
            onPatternSelect={handlePatternSelect}
            height={600}
            searchPlaceholder="Already filtered patterns..."
          />
        ) : (
          <PatternGrid patterns={filteredPatterns} onPatternClick={handlePatternSelect} />
        )
      ) : (
        <Card className="border-[#E5E7EB] p-12 text-center">
          <Code className="h-12 w-12 text-[#6B7280] mx-auto mb-3" />
          <h3 className="text-base font-medium text-[#1A1A1A] mb-1">No Patterns Found</h3>
          <p className="text-sm text-[#6B7280]">
            {debouncedSearchTerm ? 
              `No patterns match "${debouncedSearchTerm}". Try a different search term.` :
              'No patterns available in this category.'
            }
          </p>
          {(debouncedSearchTerm || selectedCategory !== 'all') && (
            <Button 
              size="sm" 
              variant="outline" 
              className="mt-3"
              onClick={() => {
                setDebouncedSearchTerm('');
                setSelectedCategory('all');
              }}
            >
              Clear Filters
            </Button>
          )}
        </Card>
      )}

      {/* Pattern Categories Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-[#22C55E]" />
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">{stats.bestPractices}</div>
              <div className="text-sm text-[#6B7280]">Best Practices</div>
              <div className="text-xs text-[#22C55E] mt-1">
                Adopt these patterns
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <XCircle className="h-8 w-8 text-[#DC2626]" />
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">{stats.antiPatterns}</div>
              <div className="text-sm text-[#6B7280]">Anti-Patterns</div>
              <div className="text-xs text-[#DC2626] mt-1">
                Avoid these patterns
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <Star className="h-8 w-8 text-[#0066CC]" />
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">{stats.emergingPatterns}</div>
              <div className="text-sm text-[#6B7280]">Emerging</div>
              <div className="text-xs text-[#0066CC] mt-1">
                Watch these trends
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-[#71717A]/20 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-[#71717A]" />
            </div>
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">{stats.deprecatedPatterns}</div>
              <div className="text-sm text-[#6B7280]">Deprecated</div>
              <div className="text-xs text-[#71717A] mt-1">
                Legacy patterns
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default PatternDashboard;