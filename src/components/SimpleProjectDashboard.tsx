import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Monitor, BarChart3, Loader2 } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';

interface SimpleProjectDashboardProps {
  currentPersona: string;
}

export const SimpleProjectDashboard: React.FC<SimpleProjectDashboardProps> = ({ currentPersona }) => {
  const { projects, loading, error } = useProjects();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2 text-lg">Loading projects from backend...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-medium mb-3 text-red-600">Connection Error</h2>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-medium mb-3">Active Projects</h2>
        <p className="text-muted-foreground text-lg">
          Real implementations delivering measurable business results ({projects.length} from backend API)
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border border-gray-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-medium text-green-600 mb-2">{projects.length}</div>
            <div className="text-sm text-muted-foreground">Active Projects</div>
            <div className="text-xs text-green-600 mt-1">From backend API</div>
          </CardContent>
        </Card>
        <Card className="border border-gray-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-medium text-blue-600 mb-2">95.4%</div>
            <div className="text-sm text-muted-foreground">Avg Quality Score</div>
            <div className="text-xs text-blue-600 mt-1">+3.2% this month</div>
          </CardContent>
        </Card>
        <Card className="border border-gray-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-medium text-purple-600 mb-2">$169M</div>
            <div className="text-sm text-muted-foreground">Annual Savings</div>
            <div className="text-xs text-purple-600 mt-1">+$47M this year</div>
          </CardContent>
        </Card>
        <Card className="border border-gray-200">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-medium text-orange-600 mb-2">89</div>
            <div className="text-sm text-muted-foreground">AI Helpers Active</div>
            <div className="text-xs text-orange-600 mt-1">12 custom built</div>
          </CardContent>
        </Card>
      </div>

      {/* Projects Grid */}
      <div className="space-y-6">
        {projects.map((project) => (
          <Card key={project.id} className="cursor-pointer hover:shadow-lg transition-all border border-gray-200">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2 font-medium">{project.name}</CardTitle>
                  <p className="text-muted-foreground font-medium mb-2">{project.industry}</p>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  {project.status}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg border">
                  <div className="text-lg font-medium text-green-600">{project.qualityScore}</div>
                  <div className="text-xs text-muted-foreground">Quality Score</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg border">
                  <div className="text-lg font-medium text-blue-600">{project.processingSpeed}</div>
                  <div className="text-xs text-muted-foreground">Processing Speed</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg border">
                  <div className="text-lg font-medium text-purple-600">{project.roi}</div>
                  <div className="text-xs text-muted-foreground">ROI</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 font-medium">
                  <Monitor className="h-4 w-4 mr-2" />
                  View Workflow
                </Button>
                <Button size="sm" variant="outline" className="font-medium">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};