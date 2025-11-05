import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Search, Filter, X } from 'lucide-react';

interface FilterState {
  searchTerm: string;
  selectedProvider: string;
  selectedStatus: string;
  priceRange: [number, number];
  accuracyRange: [number, number];
}

interface ModelFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  providers: string[];
  onClearFilters: () => void;
}

export function ModelFilters({ 
  filters, 
  onFiltersChange, 
  providers, 
  onClearFilters 
}: ModelFiltersProps) {
  const hasActiveFilters = 
    filters.searchTerm !== '' ||
    filters.selectedProvider !== 'all' ||
    filters.selectedStatus !== 'all' ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 1 ||
    filters.accuracyRange[0] > 0 ||
    filters.accuracyRange[1] < 100;

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6B7280] h-4 w-4" />
        <Input
          placeholder="Search models or providers..."
          value={filters.searchTerm}
          onChange={(e) => updateFilter('searchTerm', e.target.value)}
          className="pl-10 border-[#E5E7EB] text-sm"
        />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-3">
        {/* Provider Filter */}
        <Select 
          value={filters.selectedProvider} 
          onValueChange={(value) => updateFilter('selectedProvider', value)}
        >
          <SelectTrigger className="w-40 border-[#E5E7EB] text-sm">
            <SelectValue placeholder="All Providers" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Providers</SelectItem>
            {providers.map((provider) => (
              <SelectItem key={provider} value={provider.toLowerCase()}>
                {provider}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select 
          value={filters.selectedStatus} 
          onValueChange={(value) => updateFilter('selectedStatus', value)}
        >
          <SelectTrigger className="w-32 border-[#E5E7EB] text-sm">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>

        {/* Quick Filters */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateFilter('accuracyRange', [80, 100])}
            className={`text-xs ${
              filters.accuracyRange[0] >= 80 ? 'bg-[#059669]/10 border-[#059669] text-[#059669]' : ''
            }`}
          >
            High Accuracy
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateFilter('priceRange', [0, 0.01])}
            className={`text-xs ${
              filters.priceRange[1] <= 0.01 ? 'bg-[#059669]/10 border-[#059669] text-[#059669]' : ''
            }`}
          >
            Low Cost
          </Button>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-[#6B7280] hover:text-[#1A1A1A] text-xs"
          >
            <X className="h-3 w-3 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-[#6B7280] font-medium">Active filters:</span>
          
          {filters.searchTerm && (
            <Badge variant="outline" className="text-xs">
              Search: "{filters.searchTerm}"
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => updateFilter('searchTerm', '')}
              />
            </Badge>
          )}
          
          {filters.selectedProvider !== 'all' && (
            <Badge variant="outline" className="text-xs">
              Provider: {filters.selectedProvider}
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => updateFilter('selectedProvider', 'all')}
              />
            </Badge>
          )}
          
          {filters.selectedStatus !== 'all' && (
            <Badge variant="outline" className="text-xs">
              Status: {filters.selectedStatus}
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => updateFilter('selectedStatus', 'all')}
              />
            </Badge>
          )}
          
          {filters.accuracyRange[0] >= 80 && (
            <Badge variant="outline" className="text-xs">
              High Accuracy (80%+)
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => updateFilter('accuracyRange', [0, 100])}
              />
            </Badge>
          )}
          
          {filters.priceRange[1] <= 0.01 && (
            <Badge variant="outline" className="text-xs">
              Low Cost (≤$0.01)
              <X 
                className="h-3 w-3 ml-1 cursor-pointer" 
                onClick={() => updateFilter('priceRange', [0, 1])}
              />
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}