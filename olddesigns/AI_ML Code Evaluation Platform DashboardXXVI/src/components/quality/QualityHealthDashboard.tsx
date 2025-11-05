import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

export default function QualityHealthDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-medium mb-2">Quality Health Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Monitor code quality metrics and system health across your AI/ML projects
        </p>
      </div>

      {/* Quality Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Overall Quality</p>
                <p className="text-lg font-medium">87%</p>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4 text-success" />
                <Badge variant="secondary" className="text-xs">+5%</Badge>
              </div>
            </div>
            <Progress value={87} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Code Coverage</p>
                <p className="text-lg font-medium">92%</p>
              </div>
              <CheckCircle className="h-4 w-4 text-success" />
            </div>
            <Progress value={92} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Critical Issues</p>
                <p className="text-lg font-medium">3</p>
              </div>
              <AlertTriangle className="h-4 w-4 text-warning" />
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Down from 7 last week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Response Time</p>
                <p className="text-lg font-medium">145ms</p>
              </div>
              <Clock className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Avg. across all services
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quality Tabs */}
      <Tabs defaultValue="metrics" className="space-y-4">
        <TabsList>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
          <TabsTrigger value="issues">Issues</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="metrics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Code Quality Metrics</CardTitle>
                <CardDescription>
                  Key indicators of code health and maintainability
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Maintainability Index</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">85</span>
                      <Badge variant="secondary">Good</Badge>
                    </div>
                  </div>
                  <Progress value={85} />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Cyclomatic Complexity</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">2.3</span>
                      <Badge variant="secondary">Low</Badge>
                    </div>
                  </div>
                  <Progress value={23} />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Test Coverage</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">92%</span>
                      <Badge variant="secondary">Excellent</Badge>
                    </div>
                  </div>
                  <Progress value={92} />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Documentation Coverage</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">76%</span>
                      <Badge variant="outline">Needs Work</Badge>
                    </div>
                  </div>
                  <Progress value={76} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>
                  System performance and reliability indicators
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Response Time</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">145ms</span>
                      <Badge variant="secondary">Fast</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Error Rate</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">0.02%</span>
                      <Badge variant="secondary">Low</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Uptime</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">99.9%</span>
                      <Badge variant="secondary">Excellent</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Memory Usage</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">68%</span>
                      <Badge variant="outline">Normal</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="issues" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Issues</CardTitle>
              <CardDescription>
                Current issues requiring attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 border rounded">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">High memory usage in data processor</p>
                    <p className="text-xs text-muted-foreground">
                      Memory consumption exceeds 80% threshold
                    </p>
                  </div>
                  <Badge variant="outline">High</Badge>
                  <Button size="sm" variant="outline">View</Button>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">API rate limit exceeded</p>
                    <p className="text-xs text-muted-foreground">
                      External API calls hitting rate limits
                    </p>
                  </div>
                  <Badge variant="destructive">Critical</Badge>
                  <Button size="sm" variant="outline">Fix</Button>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded">
                  <Clock className="h-4 w-4 text-warning" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Slow database queries</p>
                    <p className="text-xs text-muted-foreground">
                      Query response times above 500ms
                    </p>
                  </div>
                  <Badge variant="outline">Medium</Badge>
                  <Button size="sm" variant="outline">Optimize</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quality Trends</CardTitle>
              <CardDescription>
                Historical view of quality metrics over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-success" />
                    <span className="text-sm font-medium">Quality Score</span>
                  </div>
                  <p className="text-lg">87%</p>
                  <p className="text-xs text-success">+5% from last month</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="h-4 w-4 text-destructive" />
                    <span className="text-sm font-medium">Issues Count</span>
                  </div>
                  <p className="text-lg">12</p>
                  <p className="text-xs text-success">-8 from last month</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Performance</span>
                  </div>
                  <p className="text-lg">145ms</p>
                  <p className="text-xs text-success">-20ms from last month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Recommendations</CardTitle>
              <CardDescription>
                Intelligent suggestions for improving code quality
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded bg-primary/5">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium">Optimize Database Queries</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Add indexing to user_actions table to improve query performance by 40%
                      </p>
                      <Button size="sm" className="mt-2">Apply Fix</Button>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border rounded bg-accent/5">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-accent mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium">Increase Test Coverage</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Add unit tests for payment processing module (current coverage: 45%)
                      </p>
                      <Button size="sm" variant="outline" className="mt-2">Generate Tests</Button>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border rounded bg-warning/5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium">Refactor Complex Functions</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Break down processLargeDataset() function (complexity score: 15)
                      </p>
                      <Button size="sm" variant="outline" className="mt-2">View Suggestions</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}