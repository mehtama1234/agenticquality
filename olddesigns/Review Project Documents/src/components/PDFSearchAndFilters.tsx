import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { 
  Search, 
  Filter, 
  X, 
  ChevronDown,
  Target,
  Calendar,
  Hash,
  TrendingUp,
  SlidersHorizontal
} from 'lucide-react';

interface SearchResult {
  id: string;
  text: string;
  page: number;
  confidence: number;
  category?: string;
  context: string;
  matchType: 'exact' | 'partial' | 'semantic';
}

interface FilterState {
  confidence: [number, number];
  categories: string[];
  dateRange: string;
  importance: string[];
  sourceType: string[];
}

interface PDFSearchAndFiltersProps {
  onSearch: (query: string, filters: FilterState) => void;
  onResultSelect: (result: SearchResult) => void;
  availableCategories: string[];
}

const mockSearchResults: SearchResult[] = [
  {
    id: 'result-1',
    text: '95% accuracy threshold required for medical image classification',
    page: 3,
    confidence: 94,
    category: "What's the Goal?",
    context: 'All medical image classifications must achieve minimum 95% accuracy to ensure diagnostic reliability',
    matchType: 'exact'
  },
  {
    id: 'result-2',
    text: 'HIPAA compliance required for all patient data handling',
    page: 2,
    confidence: 98,
    category: "What's the Goal?",
    context: 'All patient data must be processed in accordance with HIPAA regulations',
    matchType: 'partial'
  },
  {
    id: 'result-3',
    text: 'Double-blind validation required for critical cases',
    page: 5,
    confidence: 91,
    category: "How Do We Do It?",
    context: 'Critical diagnoses require independent validation by two board-certified radiologists',
    matchType: 'semantic'
  }
];

export function PDFSearchAndFilters({ 
  onSearch, 
  onResultSelect, 
  availableCategories 
}: PDFSearchAndFiltersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    confidence: [70, 100],
    categories: [],
    dateRange: 'all',
    importance: [],
    sourceType: []
  });

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    // Simulate search delay
    setTimeout(() => {
      const filteredResults = mockSearchResults.filter(result => 
        result.text.toLowerCase().includes(query.toLowerCase()) ||
        result.context.toLowerCase().includes(query.toLowerCase())
      );
      
      setSearchResults(filteredResults);
      setIsSearching(false);
      onSearch(query, filters);
    }, 800);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const toggleFilter = (type: keyof FilterState, value: any) => {
    setFilters(prev => {
      const updated = { ...prev };
      
      if (type === 'categories' || type === 'importance' || type === 'sourceType') {
        const array = updated[type] as string[];
        if (array.includes(value)) {
          updated[type] = array.filter(item => item !== value) as any;
        } else {
          updated[type] = [...array, value] as any;
        }
      } else {
        updated[type] = value;
      }
      
      return updated;
    });
  };

  const getMatchTypeColor = (type: string) => {
    switch (type) {
      case 'exact': return 'text-confidence-high';
      case 'partial': return 'text-confidence-medium';
      case 'semantic': return 'text-insight';
      default: return 'text-muted-foreground';
    }
  };

  const activeFiltersCount = 
    filters.categories.length + 
    filters.importance.length + 
    filters.sourceType.length + 
    (filters.dateRange !== 'all' ? 1 : 0);

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <Card className="card-sophisticated p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search through document content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch(searchQuery);
                  }
                }}
                className="pl-10 pr-10"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                  onClick={clearSearch}
                >
                  <X className="w-3 h-3" />
                </Button>
              )}
            </div>
            
            <Button 
              variant="outline"
              onClick={() => handleSearch(searchQuery)}
              disabled={!searchQuery.trim() || isSearching}
              className="hover-sophisticated"
            >
              {isSearching ? (
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className={`hover-sophisticated ${showFilters ? 'bg-primary-subtle' : ''}`}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-2 text-2xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t border-border-subtle pt-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Categories Filter */}
                <div className="space-y-2">
                  <label className="text-label">Categories</label>
                  <div className="flex flex-wrap gap-2">
                    {availableCategories.slice(0, 4).map((category) => (
                      <Badge
                        key={category}
                        variant="outline"
                        className={`cursor-pointer text-2xs ${
                          filters.categories.includes(category) 
                            ? 'bg-primary-subtle border-primary text-primary' 
                            : ''
                        }`}
                        onClick={() => toggleFilter('categories', category)}
                      >
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Confidence Range */}
                <div className="space-y-2">
                  <label className="text-label">Confidence Level</label>
                  <div className="flex gap-2">
                    <Badge
                      variant="outline"
                      className={`cursor-pointer text-2xs ${
                        filters.confidence[0] >= 90 ? 'bg-confidence-high-subtle border-confidence-high text-confidence-high' : ''
                      }`}
                      onClick={() => setFilters(prev => ({ ...prev, confidence: [90, 100] }))}
                    >
                      High (90%+)
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`cursor-pointer text-2xs ${
                        filters.confidence[0] >= 70 && filters.confidence[1] < 90 ? 'bg-confidence-medium-subtle border-confidence-medium text-confidence-medium' : ''
                      }`}
                      onClick={() => setFilters(prev => ({ ...prev, confidence: [70, 89] }))}
                    >
                      Medium (70-89%)
                    </Badge>
                  </div>
                </div>

                {/* Source Type */}
                <div className="space-y-2">
                  <label className="text-label">Source Type</label>
                  <div className="flex gap-2">
                    <Badge
                      variant="outline"
                      className={`cursor-pointer text-2xs ${
                        filters.sourceType.includes('direct_quote') 
                          ? 'bg-confidence-high-subtle border-confidence-high text-confidence-high' 
                          : ''
                      }`}
                      onClick={() => toggleFilter('sourceType', 'direct_quote')}
                    >
                      Direct Quote
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`cursor-pointer text-2xs ${
                        filters.sourceType.includes('inferred') 
                          ? 'bg-confidence-medium-subtle border-confidence-medium text-confidence-medium' 
                          : ''
                      }`}
                      onClick={() => toggleFilter('sourceType', 'inferred')}
                    >
                      AI Inferred
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <div className="flex justify-end">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setFilters({
                      confidence: [70, 100],
                      categories: [],
                      dateRange: 'all',
                      importance: [],
                      sourceType: []
                    })}
                  >
                    Clear all filters
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <Card className="card-sophisticated p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-label">
                Search Results ({searchResults.length})
              </h4>
              <Badge variant="outline" className="text-2xs">
                {searchQuery}
              </Badge>
            </div>

            <div className="space-y-3">
              {searchResults.map((result) => (
                <div
                  key={result.id}
                  className="glass-morphism-card p-4 cursor-pointer hover-sophisticated"
                  onClick={() => onResultSelect(result)}
                >
                  <div className="space-y-3">
                    {/* Match Text */}
                    <div className="flex items-start justify-between">
                      <p className="text-body-small font-medium flex-1">
                        {result.text}
                      </p>
                      <div className="flex items-center gap-2 ml-4">
                        <Badge 
                          variant="outline" 
                          className={`text-2xs ${getMatchTypeColor(result.matchType)}`}
                        >
                          {result.matchType}
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={`text-2xs ${
                            result.confidence >= 90 ? 'bg-confidence-high-subtle text-confidence-high' :
                            result.confidence >= 80 ? 'bg-confidence-medium-subtle text-confidence-medium' :
                            'bg-confidence-low-subtle text-confidence-low'
                          }`}
                        >
                          {result.confidence}%
                        </Badge>
                      </div>
                    </div>

                    {/* Context */}
                    <div className="bg-muted/30 p-3 rounded border-l-4 border-primary/20">
                      <p className="text-caption italic text-muted-foreground">
                        "{result.context}..."
                      </p>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-caption text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>Page {result.page}</span>
                        {result.category && (
                          <>
                            <span>•</span>
                            <span className="text-primary">{result.category}</span>
                          </>
                        )}
                      </div>
                      <Button variant="ghost" size="sm" className="text-2xs">
                        Jump to page
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* No Results */}
      {searchQuery && searchResults.length === 0 && !isSearching && (
        <Card className="card-sophisticated p-8 text-center">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h4 className="text-label mb-2">No results found</h4>
          <p className="text-caption text-muted-foreground">
            Try different keywords or adjust your filters
          </p>
        </Card>
      )}
    </div>
  );
}