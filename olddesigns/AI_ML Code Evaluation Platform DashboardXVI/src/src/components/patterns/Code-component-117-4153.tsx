import React, { useState } from 'react';
import { Layers, CheckCircle, XCircle, Sparkles, TrendingUp, Code, Search, Filter } from 'lucide-react';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';

interface Pattern {
  id: string;
  name: string;
  description: string;
  category: 'best-practice' | 'anti-pattern' | 'emerging' | 'deprecated';
  frequency: number;
  impact: 'high' | 'medium' | 'low';
  examples: number;
  trend: 'increasing' | 'decreasing' | 'stable';
}

interface PatternStatCardProps {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color?: string;
  trend?: 'up' | 'down' | 'stable';
  subtitle?: string;
}

interface PatternDashboardProps {
  patterns?: Pattern[];
  onPatternClick?: (pattern: Pattern) => void;
  onViewAll?: () => void;
}

const PatternStatCard = ({ 
  label, 
  value, 
  icon: Icon, 
  color = '#0066CC', 
  trend,
  subtitle 
}: PatternStatCardProps) => (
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
          <div className="text-xl font-medium text-[#1A1A1A]">{value}</div>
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
  patterns: Pattern[]; 
  onPatternClick?: (pattern: Pattern) => void;
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'best-practice': return '#22C55E';
      case 'anti-pattern': return '#DC2626';
      case 'emerging': return '#0066CC';
      case 'deprecated': return '#71717A';
      default: return '#71717A';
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
      case 'medium': return '#F59E0B';
      case 'low': return '#22C55E';
      default: return '#71717A';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {patterns.map((pattern) => (
        <Card 
          key={pattern.id}
          className="border-[#E5E7EB] p-4 hover:shadow-md transition-shadow cursor-pointer"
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
                <div className="font-medium text-[#1A1A1A]">{pattern.examples}</div>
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
                  pattern.trend === 'increasing' ? 'text-[#22C55E]' : 
                  'text-[#71717A]'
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
  patterns,
  onPatternClick,
  onViewAll
}: PatternDashboardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample pattern data if none provided
  const defaultPatterns: Pattern[] = [
    // Best Practices
    {
      id: '1',
      name: 'Error Boundary Implementation',
      description: 'Proper React error boundary usage for component isolation',
      category: 'best-practice',
      frequency: 847,
      impact: 'high',
      examples: 23,
      trend: 'increasing'
    },
    {
      id: '2',
      name: 'Async/Await Pattern',
      description: 'Modern async handling with proper error management',
      category: 'best-practice',
      frequency: 1234,
      impact: 'high',
      examples: 45,
      trend: 'stable'
    },
    {
      id: '3',
      name: 'Custom Hook Composition',
      description: 'Reusable logic extraction using React hooks',
      category: 'best-practice',
      frequency: 567,
      impact: 'medium',
      examples: 18,
      trend: 'increasing'
    },
    {
      id: '4',
      name: 'Type Guard Functions',
      description: 'TypeScript type narrowing for safer code',
      category: 'best-practice',
      frequency: 389,
      impact: 'medium',
      examples: 12,
      trend: 'increasing'
    },

    // Anti-Patterns
    {
      id: '5',
      name: 'Direct DOM Manipulation',
      description: 'Bypassing React for DOM updates causing state issues',
      category: 'anti-pattern',
      frequency: 234,
      impact: 'high',
      examples: 15,
      trend: 'decreasing'
    },
    {
      id: '6',
      name: 'Inline Object Creation',
      description: 'Creating objects in render causing unnecessary re-renders',
      category: 'anti-pattern',
      frequency: 456,
      impact: 'medium',
      examples: 28,
      trend: 'decreasing'
    },
    {
      id: '7',
      name: 'Nested Ternary Operators',
      description: 'Complex conditional rendering reducing readability',
      category: 'anti-pattern',
      frequency: 178,
      impact: 'low',
      examples: 8,
      trend: 'stable'
    },

    // Emerging Patterns
    {
      id: '8',
      name: 'Server Components Usage',
      description: 'Next.js 13+ server components for better performance',
      category: 'emerging',
      frequency: 123,
      impact: 'high',
      examples: 6,
      trend: 'increasing'
    },
    {
      id: '9',
      name: 'Suspense Boundaries',
      description: 'React 18 concurrent features for loading states',
      category: 'emerging',
      frequency: 89,
      impact: 'medium',
      examples: 4,
      trend: 'increasing'
    },
    {
      id: '10',
      name: 'Micro-Frontends',
      description: 'Module federation for large-scale applications',
      category: 'emerging',
      frequency: 45,
      impact: 'high',
      examples: 2,
      trend: 'increasing'
    },

    // Deprecated
    {
      id: '11',
      name: 'Class Components',
      description: 'Legacy React class components being replaced by hooks',
      category: 'deprecated',
      frequency: 567,
      impact: 'medium',
      examples: 34,
      trend: 'decreasing'
    },
    {
      id: '12',
      name: 'PropTypes Usage',
      description: 'Runtime type checking replaced by TypeScript',
      category: 'deprecated',
      frequency: 234,
      impact: 'low',
      examples: 12,
      trend: 'decreasing'
    }
  ];

  const displayPatterns = patterns || defaultPatterns;

  // Filter patterns
  const filteredPatterns = displayPatterns.filter(pattern => {
    const matchesCategory = selectedCategory === 'all' || pattern.category === selectedCategory;
    const matchesSearch = pattern.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pattern.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate stats
  const totalPatterns = displayPatterns.length;
  const bestPractices = displayPatterns.filter(p => p.category === 'best-practice').length;
  const antiPatterns = displayPatterns.filter(p => p.category === 'anti-pattern').length;
  const newThisWeek = displayPatterns.filter(p => p.trend === 'increasing').length;

  const categories = [
    { value: 'all', label: 'All Patterns', count: totalPatterns },
    { value: 'best-practice', label: 'Best Practices', count: bestPractices },
    { value: 'anti-pattern', label: 'Anti-Patterns', count: antiPatterns },
    { value: 'emerging', label: 'Emerging', count: displayPatterns.filter(p => p.category === 'emerging').length },
    { value: 'deprecated', label: 'Deprecated', count: displayPatterns.filter(p => p.category === 'deprecated').length }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-medium text-[#1A1A1A]">
          Code Pattern Analysis
        </h1>
        <div className="flex items-center gap-3">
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
            <Sparkles className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <PatternStatCard
          label="Total Patterns"
          value={totalPatterns.toString()}
          icon={Layers}
          color="#0066CC"
          subtitle="Across all categories"
        />
        <PatternStatCard
          label="Best Practices"
          value={bestPractices.toString()}
          icon={CheckCircle}
          color="#22C55E"
          trend="up"
          subtitle="High impact patterns"
        />
        <PatternStatCard
          label="Anti-Patterns"
          value={antiPatterns.toString()}
          icon={XCircle}
          color="#DC2626"
          trend="down"
          subtitle="Issues to avoid"
        />
        <PatternStatCard
          label="New This Week"
          value={newThisWeek.toString()}
          icon={Sparkles}
          color="#0066CC"
          trend="up"
          subtitle="Emerging trends"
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
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC] text-sm"
          />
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

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#6B7280]">
          Showing {filteredPatterns.length} of {totalPatterns} patterns
          {searchTerm && (
            <span> for "{searchTerm}"</span>
          )}
          {selectedCategory !== 'all' && (
            <span> in {categories.find(c => c.value === selectedCategory)?.label}</span>
          )}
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

      {/* Pattern Grid */}
      {filteredPatterns.length > 0 ? (
        <PatternGrid patterns={filteredPatterns} onPatternClick={onPatternClick} />
      ) : (
        <Card className="border-[#E5E7EB] p-12 text-center">
          <Code className="h-12 w-12 text-[#6B7280] mx-auto mb-3" />
          <h3 className="text-base font-medium text-[#1A1A1A] mb-1">No Patterns Found</h3>
          <p className="text-sm text-[#6B7280]">
            {searchTerm ? 
              `No patterns match "${searchTerm}". Try a different search term.` :
              'No patterns available in this category.'
            }
          </p>
          {(searchTerm || selectedCategory !== 'all') && (
            <Button 
              size="sm" 
              variant="outline" 
              className="mt-3"
              onClick={() => {
                setSearchTerm('');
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
              <div className="text-lg font-medium text-[#1A1A1A]">{bestPractices}</div>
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
              <div className="text-lg font-medium text-[#1A1A1A]">{antiPatterns}</div>
              <div className="text-sm text-[#6B7280]">Anti-Patterns</div>
              <div className="text-xs text-[#DC2626] mt-1">
                Avoid these patterns
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-[#E5E7EB] p-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-[#0066CC]" />
            <div>
              <div className="text-lg font-medium text-[#1A1A1A]">
                {displayPatterns.filter(p => p.category === 'emerging').length}
              </div>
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
              <div className="text-lg font-medium text-[#1A1A1A]">
                {displayPatterns.filter(p => p.category === 'deprecated').length}
              </div>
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