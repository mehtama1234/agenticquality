import { useState } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../../ui/table';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { 
  Users, 
  Search, 
  ArrowUpDown, 
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Download
} from 'lucide-react';

interface TeamData {
  id: string;
  name: string;
  totalCost: number;
  memberCount: number;
  avgCostPerMember: number;
  trend: number[];
}

interface TeamCostsTableProps {
  teams: TeamData[];
}

type SortField = 'name' | 'totalCost' | 'memberCount' | 'avgCostPerMember';
type SortDirection = 'asc' | 'desc';

export function TeamCostsTable({ teams }: TeamCostsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('totalCost');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getTrendDirection = (trend: number[]) => {
    if (trend.length < 2) return 'neutral';
    const latest = trend[trend.length - 1];
    const previous = trend[trend.length - 2];
    return latest > previous ? 'up' : latest < previous ? 'down' : 'neutral';
  };

  const getTrendPercentage = (trend: number[]) => {
    if (trend.length < 2) return 0;
    const latest = trend[trend.length - 1];
    const previous = trend[trend.length - 2];
    return ((latest - previous) / previous) * 100;
  };

  const getCostBadgeVariant = (cost: number) => {
    if (cost > 1000) return 'destructive';
    if (cost > 500) return 'default';
    return 'secondary';
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const filteredAndSortedTeams = teams
    .filter(team => 
      team.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      return sortDirection === 'asc' 
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });

  const handleExportData = () => {
    const csvContent = [
      ['Team Name', 'Total Cost', 'Members', 'Avg Cost/Member', 'Trend'].join(','),
      ...filteredAndSortedTeams.map(team => [
        team.name,
        team.totalCost.toFixed(2),
        team.memberCount,
        team.avgCostPerMember.toFixed(2),
        getTrendDirection(team.trend)
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'team-costs-report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-success/10 rounded-lg">
            <Users className="h-4 w-4 text-success" />
          </div>
          <div>
            <h3 className="text-base font-medium text-foreground">Team Costs</h3>
            <p className="text-xs text-muted-foreground">
              Breakdown by team and member efficiency
            </p>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={handleExportData}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search teams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Badge variant="outline" className="text-xs">
          {filteredAndSortedTeams.length} team{filteredAndSortedTeams.length !== 1 ? 's' : ''}
        </Badge>
      </div>

      {/* Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('name')}
                  className="h-auto p-0 font-medium text-xs"
                >
                  Team Name
                  <ArrowUpDown className="ml-2 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('totalCost')}
                  className="h-auto p-0 font-medium text-xs"
                >
                  Total Cost
                  <ArrowUpDown className="ml-2 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('memberCount')}
                  className="h-auto p-0 font-medium text-xs"
                >
                  Members
                  <ArrowUpDown className="ml-2 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('avgCostPerMember')}
                  className="h-auto p-0 font-medium text-xs"
                >
                  Avg/Member
                  <ArrowUpDown className="ml-2 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="text-xs">Trend</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedTeams.map((team) => {
              const trendDirection = getTrendDirection(team.trend);
              const trendPercentage = getTrendPercentage(team.trend);
              
              return (
                <TableRow key={team.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {team.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          ID: {team.id}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {formatCurrency(team.totalCost)}
                      </span>
                      <Badge variant={getCostBadgeVariant(team.totalCost)} className="text-xs">
                        {team.totalCost > 1000 ? 'High' : team.totalCost > 500 ? 'Medium' : 'Low'}
                      </Badge>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-foreground">{team.memberCount}</span>
                      {team.memberCount > 10 && (
                        <AlertCircle className="h-3 w-3 text-warning" />
                      )}
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <span className="text-sm text-foreground">
                      {formatCurrency(team.avgCostPerMember)}
                    </span>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-8">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={team.trend.map((value, index) => ({ value }))}>
                            <Line 
                              type="monotone" 
                              dataKey="value" 
                              stroke={trendDirection === 'up' ? 'var(--color-destructive)' : 'var(--color-success)'} 
                              strokeWidth={1.5}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex items-center gap-1">
                        {trendDirection === 'up' ? (
                          <TrendingUp className="h-3 w-3 text-destructive" />
                        ) : trendDirection === 'down' ? (
                          <TrendingDown className="h-3 w-3 text-success" />
                        ) : null}
                        <span className={`text-xs ${
                          trendDirection === 'up' ? 'text-destructive' : 
                          trendDirection === 'down' ? 'text-success' : 
                          'text-muted-foreground'
                        }`}>
                          {Math.abs(trendPercentage).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Set Budget</DropdownMenuItem>
                        <DropdownMenuItem>Export Data</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Set Alert
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {filteredAndSortedTeams.length === 0 && (
        <div className="text-center py-8">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-base font-medium text-foreground mb-2">No teams found</h3>
          <p className="text-sm text-muted-foreground">
            {searchTerm ? 'Try adjusting your search terms' : 'No team data available'}
          </p>
        </div>
      )}
    </Card>
  );
}