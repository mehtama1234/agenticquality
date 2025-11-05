import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { 
  CheckCircle2, 
  XCircle, 
  DollarSign, 
  AlertTriangle,
  Clock,
  Plus,
  Wrench,
  BarChart3,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { useNotifications } from '../notifications/NotificationContext';
import ProblemCard from '../common/ProblemCard';
import { SimpleLoading } from '../common/SimpleLoading';

// Sample data for the week's success rate trend
const weeklyTrendData = [
  { day: 'Mon', successRate: 87, icon: 'down' },
  { day: 'Tue', successRate: 92, icon: 'up' },
  { day: 'Wed', successRate: 89, icon: 'down' },
  { day: 'Thu', successRate: 94, icon: 'up' },
  { day: 'Fri', successRate: 90, icon: 'down' },
  { day: 'Sat', successRate: 88, icon: 'down' },
  { day: 'Sun', successRate: 90, icon: 'up' }
];

// Sample problems data
const problemsData = [
  {
    id: 1,
    type: 'security' as const,
    title: 'Password visible in error messages',
    risk: 'Hackers can see user passwords',
    file: 'login.js line 45',
    ai: 'Claude-3'
  },
  {
    id: 2,
    type: 'error' as const,
    title: 'Undefined variable in checkout process',
    risk: 'Payment processing will fail',
    file: 'payment.js line 123',
    ai: 'GPT-4'
  },
  {
    id: 3,
    type: 'performance' as const,
    title: 'Slow database query in user dashboard',
    risk: 'Page takes 8+ seconds to load',
    file: 'dashboard.js line 67',
    ai: 'Claude-3'
  },
  {
    id: 4,
    type: 'security' as const,
    title: 'API key exposed in client-side code',
    risk: 'Unauthorized access to services',
    file: 'config.js line 12',
    ai: 'GPT-3.5'
  },
  {
    id: 5,
    type: 'error' as const,
    title: 'Memory leak in background worker',
    risk: 'Server crashes after extended use',
    file: 'worker.js line 89',
    ai: 'GPT-4'
  }
];

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const { showSuccess, showWarning, showError } = useNotifications();

  // Simulate loading state and demo notifications
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      
      // Demo notifications after dashboard loads
      setTimeout(() => {
        showSuccess('Dashboard loaded successfully', 'All metrics are up to date and ready for analysis.');
      }, 500);
      
      setTimeout(() => {
        showWarning('Daily budget 75% used', 'You\'ve spent $22.50 of your $30 daily budget. Consider optimizing API usage.');
      }, 2000);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [showSuccess, showWarning]);

  // Enhanced button handlers
  const handleCheckCode = () => {
    console.log('Navigating to task selector');
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'task-selector' }));
  };

  const handleFixProblems = () => {
    console.log('Opening problem fixing interface');
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'deep-code-showcase' }));
  };

  const handleViewTrends = () => {
    console.log('Opening performance trends view');
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'performance-monitor' }));
  };

  const handleViewAnalytics = () => {
    console.log('Opening analytics dashboard');
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'analyzer-dashboard' }));
  };

  const handleOptimizeCosts = () => {
    console.log('Opening cost optimization hub');
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'cost-optimization' }));
  };

  if (isLoading) {
    return <SimpleLoading size="lg" message="Loading dashboard..." fullPage />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* HEADER SECTION */}
      <ErrorBoundary 
        fallbackTitle="Dashboard header error" 
        fallbackMessage="The dashboard header couldn't load. Try refreshing the page."
      >
        <div className="space-y-4">
          <h1 className="text-xl font-medium text-foreground">Check if AI-written code works and is safe to use</h1>
          
          <div className="space-y-3 text-base">
            <p>
              <span className="font-medium">Today you checked 47 pieces of code:</span>
            </p>
            
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-success" aria-label="Success indicator" />
              <span><span className="font-medium">42 worked great</span> (90% success - that's good!)</span>
            </div>
            
            <div className="flex items-center gap-3">
              <XCircle className="h-6 w-6 text-destructive" aria-label="Error indicator" />
              <span><span className="font-medium">5 had problems</span> - 3 security issues, 2 won't run</span>
            </div>
            
            <div className="flex items-center gap-3">
              <DollarSign className="h-6 w-6 text-primary" aria-label="Cost indicator" />
              <span><span className="font-medium">You spent $23.50</span> (saved $7.70 from yesterday)</span>
            </div>
          </div>
        </div>
      </ErrorBoundary>

      {/* SECTION 1: Problems That Need Attention */}
      <ErrorBoundary 
        fallbackTitle="Problems section error" 
        fallbackMessage="Couldn't load the problems list. Try refreshing or check other dashboard sections."
      >
        <div className="space-y-4">
          {/* Alert header bar */}
          <div className="bg-destructive text-destructive-foreground p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6" aria-label="Warning indicator" />
              <span className="text-lg font-medium">5 problems found today - fix these first</span>
            </div>
          </div>
          
          {/* Problem cards */}
          <div className="space-y-3">
            {problemsData.map((problem) => (
              <ErrorBoundary 
                key={problem.id}
                fallbackTitle="Problem card error"
                fallbackMessage="This problem card couldn't load. Try refreshing."
              >
                <ProblemCard
                  id={problem.id}
                  title={problem.title}
                  risk={problem.risk}
                  file={problem.file}
                  ai={problem.ai}
                  type={problem.type}
                  onFix={() => console.log('Fix', problem.id)}
                  onViewDetails={() => console.log('Details', problem.id)}
                />
              </ErrorBoundary>
            ))}
          </div>
        </div>
      </ErrorBoundary>

      {/* SECTION 2: Your AI Usage Today */}
      <ErrorBoundary 
        fallbackTitle="AI usage metrics error" 
        fallbackMessage="Couldn't load your AI usage statistics. Try refreshing or continue with other sections."
      >
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Your AI Usage Today</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: How many worked? */}
            <Card className="micro-card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-6 w-6 text-success" aria-label="Success rate" />
                      <p className="font-medium text-muted-foreground">How many worked?</p>
                    </div>
                    <p className="text-lg font-medium">42 out of 47</p>
                    <p className="text-sm text-muted-foreground">90% success rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Card 2: What did it cost? */}
            <Card className="micro-card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-6 w-6 text-primary" aria-label="Cost indicator" />
                      <p className="font-medium text-muted-foreground">What did it cost?</p>
                    </div>
                    <p className="text-lg font-medium">$23.50 today</p>
                    <div className="flex items-center gap-1">
                      <TrendingDown className="h-4 w-4 text-success" aria-label="Cost decreased" />
                      <p className="text-sm text-success">$7.70 from yesterday</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleOptimizeCosts}
                    className="text-xs"
                  >
                    Optimize
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Card 3: Which AI worked best? */}
            <Card className="micro-card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-6 w-6 text-primary" aria-label="AI performance" />
                      <p className="font-medium text-muted-foreground">Which AI worked best?</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-base font-medium">GPT-4: 98% success</p>
                      <p className="text-base">Claude: 85% success</p>
                      <p className="text-base">GPT-3.5: 72% success</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleViewAnalytics}
                    className="text-xs"
                  >
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Card 4: What took longest? */}
            <Card className="micro-card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Clock className="h-6 w-6 text-warning" aria-label="Performance timing" />
                      <p className="font-medium text-muted-foreground">What took longest?</p>
                    </div>
                    <p className="text-base font-medium">Database queries: 5.2 sec average</p>
                    <p className="text-sm text-muted-foreground">Normal is 2-3 seconds</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </ErrorBoundary>

      {/* SECTION 3: Quick Actions */}
      <ErrorBoundary 
        fallbackTitle="Quick actions error" 
        fallbackMessage="Couldn't load the quick action buttons. You can navigate using the main menu."
      >
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Quick Actions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Check new code */}
            <Button 
              size="lg" 
              className="h-16 gap-3 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-sm micro-button-press"
              onClick={handleCheckCode}
              aria-label="Check new code"
            >
              <Plus className="h-6 w-6" aria-hidden="true" />
              Check Code
            </Button>

            {/* Fix problems */}
            <Button 
              size="lg" 
              variant="secondary"
              className="h-16 gap-3 font-medium text-sm micro-button-press relative"
              onClick={handleFixProblems}
              aria-label="Fix 5 problems"
            >
              <Wrench className="h-6 w-6" aria-hidden="true" />
              Fix Problems
              <Badge variant="destructive" className="absolute -top-2 -right-2">
                5
              </Badge>
            </Button>

            {/* See trends */}
            <Button 
              size="lg" 
              variant="outline"
              className="h-16 gap-3 font-medium text-sm micro-button-press"
              onClick={handleViewTrends}
              aria-label="View performance trends"
            >
              <BarChart3 className="h-6 w-6" aria-hidden="true" />
              View Trends
            </Button>
          </div>
        </div>
      </ErrorBoundary>

      {/* SECTION 4: This Week at a Glance */}
      <ErrorBoundary 
        fallbackTitle="Chart display error" 
        fallbackMessage="The weekly trends chart couldn't load. Chart data may be temporarily unavailable."
      >
        <div className="space-y-4">
          <h2 className="text-lg font-medium">This Week at a Glance</h2>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
                Daily Success Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyTrendData}>
                    <XAxis 
                      dataKey="day" 
                      className="text-muted-foreground text-sm"
                    />
                    <YAxis 
                      domain={[70, 100]}
                      className="text-muted-foreground text-sm"
                    />
                    <Line
                      type="monotone"
                      dataKey="successRate"
                      stroke="#0066CC"
                      strokeWidth={3}
                      dot={{ fill: '#0066CC', r: 6 }}
                      activeDot={{ r: 8, fill: '#00D9FF' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              {/* Daily trend indicators */}
              <div className="flex justify-between mt-4 px-4">
                {weeklyTrendData.map((day) => (
                  <div key={day.day} className="flex flex-col items-center gap-1">
                    <span className="text-sm font-medium">{day.day}</span>
                    {day.icon === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-success" aria-label="Trend up" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" aria-label="Trend down" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </ErrorBoundary>
    </div>
  );
}