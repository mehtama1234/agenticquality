/**
 * BenchmarkLeaderboard - Display rankings and competitive results
 * Shows top-performing models across different benchmark datasets
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Input } from '../../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Separator } from '../../../components/ui/separator';
import { Progress } from '../../../components/ui/progress';
import { toast } from 'sonner@2.0.3';
import { 
  Trophy,
  Medal,
  Award,
  Crown,
  Star,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Zap,
  Building2,
  Calendar,
  Search,
  Filter,
  RefreshCw,
  ExternalLink,
  Eye,
  BarChart3,
  Activity,
  Users,
  Globe
} from 'lucide-react';

import { 
  benchmarkService, 
  BenchmarkLeaderboard as BenchmarkLeaderboardType,
  LeaderboardEntry,
  BenchmarkDataset 
} from '../../lib/api/services/benchmarks';

interface BenchmarkLeaderboardProps {
  datasetId?: string;
  showFilters?: boolean;
  limit?: number;
  onModelSelect?: (modelId: string) => void;
}

const BenchmarkLeaderboard: React.FC<BenchmarkLeaderboardProps> = ({
  datasetId,
  showFilters = true,
  limit = 50,
  onModelSelect
}) => {
  const [leaderboard, setLeaderboard] = useState<BenchmarkLeaderboardType | null>(null);
  const [datasets, setDatasets] = useState<BenchmarkDataset[]>([]);
  const [selectedDataset, setSelectedDataset] = useState<string>(datasetId || 'humaneval');
  const [searchQuery, setSearchQuery] = useState('');
  const [organizationFilter, setOrganizationFilter] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<'score' | 'accuracy' | 'speed'>('score');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  useEffect(() => {
    loadDatasets();
  }, []);

  useEffect(() => {
    if (selectedDataset) {
      loadLeaderboard();
    }
  }, [selectedDataset, limit]);

  const loadDatasets = async () => {
    try {
      const response = await benchmarkService.getAvailableDatasets();
      setDatasets(response.datasets);
    } catch (error) {
      console.error('Failed to load datasets:', error);
      toast.error('Failed to load datasets');
    }
  };

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await benchmarkService.getLeaderboard(selectedDataset, limit);
      setLeaderboard(data);
      toast.success(`Loaded leaderboard for ${data.dataset_name}`);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
      toast.error('Failed to load leaderboard data');
    } finally {
      setLoading(false);
    }
  };

  const filteredEntries = React.useMemo(() => {
    if (!leaderboard) return [];

    let filtered = leaderboard.entries;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(entry =>
        entry.model_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.organization.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Organization filter
    if (organizationFilter) {
      filtered = filtered.filter(entry => entry.organization === organizationFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'score': return b.score - a.score;
        case 'accuracy': return b.accuracy - a.accuracy;
        case 'speed': return a.avg_time_ms - b.avg_time_ms;
        default: return a.rank - b.rank;
      }
    });

    return filtered;
  }, [leaderboard, searchQuery, organizationFilter, sortBy]);

  const getUniqueOrganizations = () => {
    if (!leaderboard) return [];
    return Array.from(new Set(leaderboard.entries.map(entry => entry.organization)));
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2: return <Medal className="h-5 w-5 text-gray-400" />;
      case 3: return <Award className="h-5 w-5 text-amber-600" />;
      default: return <div className="w-5 h-5 flex items-center justify-center text-sm text-muted-foreground">#{rank}</div>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950';
      case 2: return 'border-gray-400 bg-gray-50 dark:bg-gray-950';
      case 3: return 'border-amber-600 bg-amber-50 dark:bg-amber-950';
      default: return 'border-border';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const formatTime = (ms: number) => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-sm text-muted-foreground">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-lg text-foreground">Benchmark Leaderboard</h1>
        <p className="text-sm text-muted-foreground">
          Compare model performance across industry-standard benchmarks
        </p>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              Filters & Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-sm text-foreground mb-2 block">Dataset</label>
                <Select value={selectedDataset} onValueChange={setSelectedDataset}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    {datasets.map((dataset) => (
                      <SelectItem key={dataset.id} value={dataset.id}>
                        {dataset.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-foreground mb-2 block">Search</label>
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search models..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-foreground mb-2 block">Organization</label>
                <Select value={organizationFilter} onValueChange={setOrganizationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All organizations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All organizations</SelectItem>
                    {getUniqueOrganizations().map((org) => (
                      <SelectItem key={org} value={org}>
                        {org}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-foreground mb-2 block">Sort By</label>
                <Select value={sortBy} onValueChange={(value: 'score' | 'accuracy' | 'speed') => setSortBy(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="score">Overall Score</SelectItem>
                    <SelectItem value="accuracy">Accuracy</SelectItem>
                    <SelectItem value="speed">Speed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'table' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('table')}
                  className="gap-2"
                >
                  <BarChart3 className="h-4 w-4" />
                  Table
                </Button>
                <Button
                  variant={viewMode === 'cards' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('cards')}
                  className="gap-2"
                >
                  <Activity className="h-4 w-4" />
                  Cards
                </Button>
              </div>
              <Button variant="outline" size="sm" onClick={loadLeaderboard} className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Overview */}
      {leaderboard && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-lg text-foreground">{leaderboard.entries[0]?.model_name || 'N/A'}</div>
              <div className="text-sm text-muted-foreground">Top Model</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-success mx-auto mb-2" />
              <div className="text-lg text-foreground">{leaderboard.entries[0]?.score.toFixed(1) || '0'}%</div>
              <div className="text-sm text-muted-foreground">Best Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-lg text-foreground">{leaderboard.total_entries}</div>
              <div className="text-sm text-muted-foreground">Total Models</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="h-8 w-8 text-warning mx-auto mb-2" />
              <div className="text-lg text-foreground">{formatDate(leaderboard.last_updated)}</div>
              <div className="text-sm text-muted-foreground">Last Updated</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Leaderboard Content */}
      {leaderboard && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg text-foreground">{leaderboard.dataset_name} Leaderboard</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Showing {filteredEntries.length} of {leaderboard.total_entries} models
                </CardDescription>
              </div>
              <Badge variant="outline">
                Updated {formatDate(leaderboard.last_updated)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {viewMode === 'table' ? (
              /* Table View */
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 text-sm text-muted-foreground">Rank</th>
                      <th className="text-left p-4 text-sm text-muted-foreground">Model</th>
                      <th className="text-left p-4 text-sm text-muted-foreground">Organization</th>
                      <th className="text-right p-4 text-sm text-muted-foreground">Score</th>
                      <th className="text-right p-4 text-sm text-muted-foreground">Accuracy</th>
                      <th className="text-right p-4 text-sm text-muted-foreground">Avg Time</th>
                      <th className="text-right p-4 text-sm text-muted-foreground">Solved</th>
                      <th className="text-right p-4 text-sm text-muted-foreground">Date</th>
                      <th className="text-right p-4 text-sm text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEntries.map((entry, index) => (
                      <tr 
                        key={entry.model_id} 
                        className={`border-b hover:bg-muted/5 transition-colors ${getRankColor(entry.rank)}`}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            {getRankIcon(entry.rank)}
                            <span className="text-sm text-foreground">#{entry.rank}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div>
                            <div className="text-sm text-foreground font-medium">{entry.model_name}</div>
                            {entry.version && (
                              <div className="text-xs text-muted-foreground">{entry.version}</div>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-foreground">{entry.organization}</span>
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <span className={`text-sm font-medium ${getScoreColor(entry.score)}`}>
                            {entry.score.toFixed(1)}%
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-sm text-foreground">{entry.accuracy.toFixed(1)}%</span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-sm text-foreground">{formatTime(entry.avg_time_ms)}</span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-sm text-foreground">
                            {entry.problems_solved}/{entry.total_problems}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-sm text-muted-foreground">{formatDate(entry.run_date)}</span>
                        </td>
                        <td className="p-4 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onModelSelect?.(entry.model_id)}
                            className="gap-2"
                          >
                            <Eye className="h-4 w-4" />
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              /* Card View */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredEntries.map((entry) => (
                  <Card 
                    key={entry.model_id} 
                    className={`cursor-pointer transition-all hover:shadow-md ${getRankColor(entry.rank)}`}
                    onClick={() => onModelSelect?.(entry.model_id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {getRankIcon(entry.rank)}
                          <span className="text-sm text-muted-foreground">#{entry.rank}</span>
                        </div>
                        <Badge className={getScoreColor(entry.score)}>
                          {entry.score.toFixed(1)}%
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-base text-foreground font-medium">{entry.model_name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Building2 className="h-4 w-4" />
                          {entry.organization}
                        </div>
                        
                        <div className="space-y-2 mt-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Accuracy:</span>
                            <span className="text-foreground">{entry.accuracy.toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Avg Time:</span>
                            <span className="text-foreground">{formatTime(entry.avg_time_ms)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Solved:</span>
                            <span className="text-foreground">{entry.problems_solved}/{entry.total_problems}</span>
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Progress</span>
                            <span>{((entry.problems_solved / entry.total_problems) * 100).toFixed(1)}%</span>
                          </div>
                          <Progress 
                            value={(entry.problems_solved / entry.total_problems) * 100} 
                            className="h-2"
                          />
                        </div>

                        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(entry.run_date)}
                          </div>
                          {entry.version && (
                            <span>{entry.version}</span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {filteredEntries.length === 0 && (
              <div className="text-center py-8">
                <Search className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  No models found matching your criteria
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Category Leaders */}
      {leaderboard && leaderboard.categories.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              Category Leaders
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Top performing models by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {leaderboard.categories.map((category, index) => (
                <div key={category.category} className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Trophy className="h-5 w-5 text-primary" />
                    <h3 className="text-base text-foreground font-medium">{category.category}</h3>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {getRankIcon(category.top_entry.rank)}
                      <span className="text-sm text-foreground font-medium">
                        {category.top_entry.model_name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building2 className="h-4 w-4" />
                      {category.top_entry.organization}
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Score:</span>
                      <span className={`font-medium ${getScoreColor(category.top_entry.score)}`}>
                        {category.top_entry.score.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BenchmarkLeaderboard;