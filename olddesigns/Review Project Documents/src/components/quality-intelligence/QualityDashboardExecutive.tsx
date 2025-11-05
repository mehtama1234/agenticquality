import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Shield,
  Award,
  BarChart3,
  Clock,
  Users,
  CheckCircle,
  AlertTriangle,
  Activity,
  Zap,
  ArrowRight,
  Eye,
  Download,
  Calendar,
  Building,
  Globe,
  Briefcase
} from "lucide-react";

// CQO Sarah's 4-minute executive dashboard
export function QualityDashboardExecutive() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter'>('month');
  const [comparisonPeriod, setComparisonPeriod] = useState<'previous' | 'year_ago'>('previous');

  // Executive-level business metrics
  const executiveMetrics = {
    platformAccuracy: {
      current: 98.3,
      target: 98.0,
      previousPeriod: 97.8,
      trend: 'up',
      impactValue: 2400000, // $2.4M cost savings
      description: 'Platform-wide quality standard'
    },
    businessROI: {
      current: 347,
      target: 300,
      previousPeriod: 289,
      trend: 'up',
      impactValue: 847000, // $847K additional value
      description: 'Return on AI quality investment'
    },
    riskMitigation: {
      current: 99.7,
      target: 99.5,
      previousPeriod: 99.2,
      trend: 'up',
      impactValue: 0, // Risk incidents avoided
      description: 'Critical quality incidents prevented'
    },
    customerSatisfaction: {
      current: 96.8,
      target: 95.0,
      previousPeriod: 94.2,
      trend: 'up',
      impactValue: 23, // Net Promoter Score improvement
      description: 'Client satisfaction with quality'
    }
  };

  const businessImpactMetrics = [
    {
      title: 'Cost Reduction',
      value: '$2.4M',
      change: '+$347K',
      period: 'this month',
      icon: DollarSign,
      trend: 'up',
      details: 'Automated quality processes reducing manual review costs',
      breakdown: [
        'Manual review reduction: $1.2M',
        'Error prevention: $847K', 
        'Process optimization: $353K'
      ]
    },
    {
      title: 'Time Savings',
      value: '70%',
      change: '+8%',
      period: 'vs previous month',
      icon: Clock,
      trend: 'up',
      details: 'Faster annotation and review cycles through AI assistance',
      breakdown: [
        'Review time reduction: 65%',
        'Annotation speed: +40%',
        'Decision time: +28%'
      ]
    },
    {
      title: 'Quality Improvement',
      value: '+2.3%',
      change: '+0.5%',
      period: 'monthly improvement',
      icon: TrendingUp,
      trend: 'up',
      details: 'Continuous learning driving accuracy gains',
      breakdown: [
        'AI model improvements: +1.4%',
        'Process refinements: +0.6%',
        'Expert feedback: +0.3%'
      ]
    },
    {
      title: 'Compliance Score',
      value: '99.8%',
      change: '+0.1%',
      period: 'audit readiness',
      icon: Shield,
      trend: 'up',
      details: 'Regulatory compliance across all domains',
      breakdown: [
        'HIPAA compliance: 100%',
        'GDPR compliance: 99.9%',
        'SOX compliance: 99.7%'
      ]
    }
  ];

  const criticalAlerts = [
    {
      id: 'alert-001',
      severity: 'medium',
      title: 'Quarterly Board Review Preparation',
      description: 'Quality metrics report due for Q3 board presentation',
      deadline: '3 days',
      actionRequired: 'Review and approve quality dashboard export',
      assignee: 'Quality Team',
      businessImpact: 'Medium - Board visibility'
    },
    {
      id: 'alert-002', 
      severity: 'low',
      title: 'New Compliance Requirements',
      description: 'Updated FDA guidance for medical imaging annotation',
      deadline: '2 weeks',
      actionRequired: 'Update quality thresholds for medical projects',
      assignee: 'Compliance Team',
      businessImpact: 'High - Regulatory compliance'
    }
  ];

  const competitiveMetrics = [
    {
      metric: 'Accuracy vs Industry',
      ourValue: 98.3,
      industryBenchmark: 94.7,
      advantage: '+3.6%',
      status: 'leading'
    },
    {
      metric: 'Processing Speed',
      ourValue: 247,
      industryBenchmark: 189,
      advantage: '+31%',
      status: 'leading'
    },
    {
      metric: 'Cost Efficiency',
      ourValue: 2.4,
      industryBenchmark: 3.8,
      advantage: '-37%',
      status: 'leading'
    },
    {
      metric: 'Client Satisfaction',
      ourValue: 96.8,
      industryBenchmark: 87.2,
      advantage: '+11%',
      status: 'leading'
    }
  ];

  const getSeverityClasses = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          cardClass: 'glass-accent-error pulse-critical',
          iconClass: 'icon-confidence-low icon-container icon-container-sm'
        };
      case 'medium':
        return {
          cardClass: 'glass-accent-warning',
          iconClass: 'icon-confidence-medium icon-container icon-container-sm'
        };
      case 'low':
        return {
          cardClass: 'glass-accent-active',
          iconClass: 'icon-confidence-high icon-container icon-container-sm'
        };
      default:
        return {
          cardClass: 'glass-morphism-card',
          iconClass: 'icon-container icon-container-sm'
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading-section" style={{ color: 'var(--primary)' }}>

          </h2>
          <p className="text-muted-foreground">

          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['week', 'month', 'quarter'] as const).map((range) => (
              <Button
                key={range}
                size="sm"
                variant={timeRange === range ? "default" : "ghost"}
                onClick={() => setTimeRange(range)}
                className={`text-xs instant-feedback ${timeRange === range ? 'button-primary-sophisticated' : ''}`}
              >
                {range === 'week' ? 'This Week' : range === 'month' ? 'This Month' : 'This Quarter'}
              </Button>
            ))}
          </div>
          
          <Button variant="outline" className="instant-feedback">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Platform Quality Score - Hero Metric */}
      <Card className="glass-morphism-enhanced hover-sophisticated relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: `linear-gradient(135deg, var(--primary) 0%, var(--insight) 100%)`
          }}
        />
        <CardHeader className="relative pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="icon-container icon-container-lg" style={{
                background: 'var(--primary-subtle)',
                color: 'var(--primary)',
                border: '1px solid var(--primary)'
              }}>
                <Target className="w-8 h-8" />
              </div>
              <div>
                <CardTitle className="text-2xl">Platform Quality Score</CardTitle>
                <p className="text-muted-foreground">
                  Enterprise-wide accuracy measurement • Target: {executiveMetrics.platformAccuracy.target}%
                </p>
              </div>
            </div>
            
            <Badge className="flex items-center gap-2 px-4 py-2" style={{
              background: 'var(--confidence-high-subtle)',
              color: 'var(--confidence-high)',
              border: '1px solid var(--confidence-high)',
              fontSize: '0.875rem'
            }}>
              <TrendingUp className="w-4 h-4" />
              Above Target
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="metric-large text-6xl mb-2" style={{ color: 'var(--primary)' }}>
                {executiveMetrics.platformAccuracy.current}%
              </div>
              <div className="text-sm text-muted-foreground">Current Score</div>
              <div className="flex items-center justify-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-sm text-success font-medium">
                  +{(executiveMetrics.platformAccuracy.current - executiveMetrics.platformAccuracy.previousPeriod).toFixed(1)}% 
                  vs last {timeRange}
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Target Achievement</span>
                  <span className="font-medium text-success">
                    {((executiveMetrics.platformAccuracy.current / executiveMetrics.platformAccuracy.target) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="confidence-bar-sophisticated h-3">
                  <div 
                    className="confidence-fill-sophisticated"
                    style={{ 
                      width: `${Math.min((executiveMetrics.platformAccuracy.current / executiveMetrics.platformAccuracy.target) * 100, 100)}%`,
                      background: 'var(--confidence-high)'
                    }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-subtle-success p-3">
                  <div className="metric-primary text-lg">${(executiveMetrics.platformAccuracy.impactValue / 1000000).toFixed(1)}M</div>
                  <div className="text-xs text-muted-foreground">Cost Savings</div>
                </div>
                <div className="bg-subtle-info p-3">
                  <div className="metric-primary text-lg">847</div>
                  <div className="text-xs text-muted-foreground">Processes Automated</div>
                </div>
              </div>
            </div>
            
            <div className="bg-subtle-neutral p-4 text-center">
              <h4 className="text-sm font-medium mb-3">Quality Trend</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Last Quarter</span>
                  <span>97.1%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Last Month</span>
                  <span>97.8%</span>
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span>Current</span>
                  <span style={{ color: 'var(--confidence-high)' }}>98.3%</span>
                </div>
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                Consistent upward trajectory
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Business Impact Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {businessImpactMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          
          return (
            <Card 
              key={metric.title}
              className="glass-morphism-card hover-sophisticated transition-all duration-300"
              style={{ '--index': index } as any}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="icon-container icon-container-md" style={{
                    background: 'var(--insight-subtle)',
                    color: 'var(--insight)',
                    border: '1px solid var(--insight)'
                  }}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-success" />
                    <span className="text-xs text-success font-medium">{metric.change}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="metric-insight text-3xl font-bold">{metric.value}</div>
                    <div className="text-sm font-medium">{metric.title}</div>
                    <div className="text-xs text-muted-foreground">{metric.period}</div>
                  </div>
                  
                  <div className="bg-subtle-neutral p-2">
                    <p className="text-xs">{metric.details}</p>
                  </div>
                  
                  <div className="space-y-1">
                    {metric.breakdown.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs">
                        <div className="w-1.5 h-1.5 rounded-full bg-insight" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Competitive Benchmarking */}
      <Card className="glass-morphism-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-subsection">
            <div className="icon-container icon-container-sm" style={{
              background: 'var(--success-subtle)',
              color: 'var(--success)',
              border: '1px solid var(--success)'
            }}>
              <Award className="w-5 h-5" />
            </div>
            Competitive Advantage
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            How we compare against industry benchmarks
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {competitiveMetrics.map((comp, index) => (
              <div key={comp.metric} className="bg-subtle-success p-4 text-center" style={{ '--index': index } as any}>
                <div className="metric-success text-2xl font-bold">{comp.ourValue}</div>
                <div className="text-sm font-medium">{comp.metric}</div>
                <div className="text-xs text-muted-foreground">vs {comp.industryBenchmark} industry avg</div>
                <div className="mt-2 flex items-center justify-center">
                  <Badge className="text-xs" style={{
                    background: 'var(--success-subtle)',
                    color: 'var(--success)',
                    border: '1px solid var(--success)'
                  }}>
                    {comp.advantage} advantage
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Executive Alerts & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-morphism-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-subsection">
              <div className="icon-container icon-container-sm" style={{
                background: 'var(--warning-subtle)',
                color: 'var(--warning)',
                border: '1px solid var(--warning)'
              }}>
                <AlertTriangle className="w-5 h-5" />
              </div>
              Executive Attention Required
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {criticalAlerts.map((alert, index) => {
              const severityClasses = getSeverityClasses(alert.severity);
              
              return (
                <Card key={alert.id} className={severityClasses.cardClass}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-base">{alert.title}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                      </div>
                      <Badge className="text-xs" style={{
                        background: alert.severity === 'critical' ? 'var(--destructive-subtle)' :
                                   alert.severity === 'medium' ? 'var(--warning-subtle)' : 'var(--info-subtle)',
                        color: alert.severity === 'critical' ? 'var(--destructive)' :
                               alert.severity === 'medium' ? 'var(--warning)' : 'var(--info)',
                        border: `1px solid ${alert.severity === 'critical' ? 'var(--destructive)' :
                                            alert.severity === 'medium' ? 'var(--warning)' : 'var(--info)'}`
                      }}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Deadline:</span>
                        <div className="font-medium">{alert.deadline}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Assigned:</span>
                        <div className="font-medium">{alert.assignee}</div>
                      </div>
                    </div>
                    <div className="mt-3 p-2 bg-subtle-neutral">
                      <span className="text-xs font-medium">Action Required:</span>
                      <div className="text-xs mt-1">{alert.actionRequired}</div>
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Business Impact: {alert.businessImpact}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </CardContent>
        </Card>

        <Card className="glass-morphism-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-heading-subsection">
              <div className="icon-container icon-container-sm" style={{
                background: 'var(--primary-subtle)',
                color: 'var(--primary)',
                border: '1px solid var(--primary)'
              }}>
                <BarChart3 className="w-5 h-5" />
              </div>
              Strategic Quality Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                title: 'Quality Investment ROI',
                value: '347%',
                description: 'Return on AI quality infrastructure',
                trend: 'up',
                benchmark: 'Industry avg: 187%'
              },
              {
                title: 'Risk Mitigation Score',
                value: '99.7%',
                description: 'Critical incidents prevented',
                trend: 'up',
                benchmark: 'Target: 99.5%'
              },
              {
                title: 'Innovation Velocity',
                value: '+23%',
                description: 'Quality-driven process improvements',
                trend: 'up',
                benchmark: 'Quarter over quarter'
              },
              {
                title: 'Market Positioning',
                value: 'Leader',
                description: 'Quality accuracy vs competitors',
                trend: 'stable',
                benchmark: 'Top 5% in industry'
              }
            ].map((metric, index) => (
              <div key={metric.title} className="bg-subtle-neutral p-3">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium">{metric.title}</h4>
                  <div className="flex items-center gap-1">
                    {metric.trend === 'up' && <TrendingUp className="w-4 h-4 text-success" />}
                    {metric.trend === 'down' && <TrendingDown className="w-4 h-4 text-destructive" />}
                    {metric.trend === 'stable' && <Activity className="w-4 h-4 text-muted-foreground" />}
                    <span className="metric-primary text-lg">{metric.value}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{metric.benchmark}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions for Executives */}
      <Card className="glass-gradient-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-subsection text-white">
            <Briefcase className="w-5 h-5" />
            Quick Executive Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Quality Review
            </Button>
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <Download className="w-4 h-4 mr-2" />
              Export Board Report
            </Button>
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <Eye className="w-4 h-4 mr-2" />
              View Detailed Analysis
            </Button>
            <Button className="bg-white/10 hover:bg-white/20 text-white border-white/20 instant-feedback">
              <ArrowRight className="w-4 h-4 mr-2" />
              Strategic Planning
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}