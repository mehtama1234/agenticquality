import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  Shield, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Target,
  Clock,
  DollarSign,
  BarChart3,
  Activity,
  Zap
} from "lucide-react";

export function QualityMetricsDashboard() {
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('7d');
  
  const businessMetrics = {
    timeSavings: 70, // percentage
    costReduction: 420000, // dollars
    throughputIncrease: 3.2, // multiplier
    accuracyRate: 98.7 // percentage
  };

  const qualityIndicators = [
    {
      label: "Data Annotation Accuracy",
      value: 98.7,
      target: 98.0,
      trend: "+0.3%",
      status: "excellent",
      icon: Target,
      confidence: "high"
    },
    {
      label: "AI Confidence Score", 
      value: 94.3,
      target: 90.0,
      trend: "+2.1%",
      status: "excellent",
      icon: Shield,
      confidence: "high"
    },
    {
      label: "Quality Review Time",
      value: 85.2,
      target: 80.0,
      trend: "-5.2%",
      status: "good",
      icon: Clock,
      confidence: "medium"
    },
    {
      label: "Error Detection Rate",
      value: 96.8,
      target: 95.0,
      trend: "+1.4%", 
      status: "excellent",
      icon: CheckCircle,
      confidence: "high"
    }
  ];

  const getConfidenceClasses = (confidence: string) => {
    switch (confidence) {
      case 'high': return {
        iconContainer: 'icon-confidence-high icon-container icon-container-lg',
        cardClasses: 'pattern-alert-improving hover-sophisticated'
      };
      case 'medium': return {
        iconContainer: 'icon-confidence-medium icon-container icon-container-lg',
        cardClasses: 'pattern-alert-warning hover-sophisticated'
      };
      case 'low': return {
        iconContainer: 'icon-confidence-low icon-container icon-container-lg',
        cardClasses: 'pattern-alert-critical hover-sophisticated'
      };
      default: return {
        iconContainer: 'icon-container icon-container-lg',
        cardClasses: 'hover-sophisticated'
      };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 
            className="text-heading-section"
            style={{ 
              color: 'var(--primary)',
              fontWeight: 'var(--font-weight-semibold)',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
            }}
          >
            Quality Assurance Dashboard
          </h2>
          <p 
            className="text-muted-foreground"
            style={{
              background: 'linear-gradient(90deg, var(--muted-foreground) 0%, var(--insight) 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Enterprise-grade quality metrics with 98% accuracy validation • OKLCH Color Science
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['24h', '7d', '30d'] as const).map((range) => (
              <Button
                key={range}
                size="sm"
                variant={timeRange === range ? "default" : "ghost"}
                onClick={() => setTimeRange(range)}
                className={`text-xs instant-feedback ${timeRange === range ? 'button-primary-sophisticated' : ''}`}
              >
                {range}
              </Button>
            ))}
          </div>
          
          <Badge 
            className="flex items-center gap-2"
            style={{
              background: 'var(--confidence-high-subtle)',
              color: 'var(--confidence-high)',
              border: '1px solid var(--confidence-high)',
              backdropFilter: 'blur(16px)',
              padding: '8px 16px',
              borderRadius: 'var(--radius-xl)',
              fontWeight: '500'
            }}
          >
            <div 
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--confidence-high)',
                animation: 'pulse 1.5s ease-in-out infinite'
              }}
            />
            Live Monitoring
          </Badge>
        </div>
      </div>

      {/* Business Impact Metrics - Enhanced Glass Morphism Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card 
          className="text-white relative overflow-hidden transition-all duration-300 hover:scale-[1.02]"
          style={{
            background: `linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%)`,
            boxShadow: '0 25px 50px -12px rgba(31, 38, 135, 0.25), 0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            border: '1px solid var(--primary-subtle)',
            backdropFilter: 'blur(40px)',
            transform: 'translateZ(0)'
          }}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="icon-container icon-container-md bg-white/20">
                <Clock className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 opacity-80 glow-realtime" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="metric-large text-white">{businessMetrics.timeSavings}%</div>
            <div className="text-sm opacity-90 font-medium">Time Reduction</div>
            <div className="text-xs opacity-75 mt-2">vs Manual Annotation • <span className="metric-primary text-white font-bold">2.4x</span> faster</div>
          </CardContent>
        </Card>

        <Card 
          className="text-white relative overflow-hidden transition-all duration-300 hover:scale-[1.02]"
          style={{
            background: `linear-gradient(135deg, var(--success) 0%, var(--confidence-high) 100%)`,
            boxShadow: '0 25px 50px -12px rgba(16, 185, 129, 0.25), 0 8px 32px 0 rgba(16, 185, 129, 0.37)',
            border: '1px solid var(--success-subtle)',
            backdropFilter: 'blur(40px)',
            transform: 'translateZ(0)'
          }}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="icon-container icon-container-md bg-white/20">
                <DollarSign className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 opacity-80 glow-realtime" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="metric-large text-white">${(businessMetrics.costReduction / 1000).toFixed(0)}K</div>
            <div className="text-sm opacity-90 font-medium">Cost Savings</div>
            <div className="text-xs opacity-75 mt-2">Annual Projection • <span className="decisions-highlight text-white">847</span> processes automated</div>
          </CardContent>
        </Card>

        <Card className="glass-morphism-enhanced hover-sophisticated text-white relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, var(--warning) 0%, var(--confidence-medium) 100%)`,
                boxShadow: 'var(--shadow-glass)',
                border: '1px solid var(--warning-subtle)'
              }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="icon-container icon-container-md bg-white/20">
                <Zap className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 opacity-80 glow-realtime" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="metric-large text-white">{businessMetrics.throughputIncrease}x</div>
            <div className="text-sm opacity-90 font-medium">Throughput Gain</div>
            <div className="text-xs opacity-75 mt-2">Processing Speed • <span className="metric-primary text-white font-bold">1,247</span> batches/hour</div>
          </CardContent>
        </Card>

        <Card className="glass-morphism hover-sophisticated relative overflow-hidden"
              style={{
                background: 'var(--surface-glass-strong)',
                backdropFilter: 'blur(24px)',
                border: '1px solid var(--confidence-high-subtle)',
                boxShadow: 'var(--shadow-xl)'
              }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between">
              <div className="icon-confidence-high icon-container icon-container-md">
                <Shield className="w-5 h-5" />
              </div>
              <div className="icon-confidence-high icon-container icon-container-sm">
                <CheckCircle className="w-4 h-4" />
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="metric-large" style={{ color: 'var(--confidence-high)' }}>
              {businessMetrics.accuracyRate}%
            </div>
            <div className="text-sm text-muted-foreground font-medium">Quality Standard</div>
            <div className="text-xs text-muted-foreground mt-2">Enterprise Target: 98% • <span className="status-automated">Exceeding</span></div>
          </CardContent>
        </Card>
      </div>

      {/* Quality Indicators Grid - Enhanced with Semantic Classes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 stagger-children">
        {qualityIndicators.map((indicator, index) => {
          const IconComponent = indicator.icon;
          const confidenceClasses = getConfidenceClasses(indicator.confidence);
          const isAboveTarget = indicator.value >= indicator.target;
          const trendDirection = indicator.trend.startsWith('+') ? 'up' : 'down';
          
          return (
            <Card 
              key={index}
              className={`relative overflow-hidden transition-all duration-500 hover:scale-[1.01] ${confidenceClasses.cardClasses}`}
              style={{ 
                '--index': index,
                background: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(24px)',
                border: `1px solid ${indicator.confidence === 'high' ? 'var(--confidence-high)' : 
                                     indicator.confidence === 'medium' ? 'var(--confidence-medium)' : 
                                     'var(--confidence-low)'}`,
                boxShadow: `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px ${
                  indicator.confidence === 'high' ? 'var(--confidence-high-subtle)' : 
                  indicator.confidence === 'medium' ? 'var(--confidence-medium-subtle)' : 
                  'var(--confidence-low-subtle)'
                }`
              } as any}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={confidenceClasses.iconContainer}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-heading-subsection">{indicator.label}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <span 
                          className={`text-label ${trendDirection === 'up' ? 'text-trend-up' : 'text-trend-down'}`}
                          style={{ 
                            color: trendDirection === 'up' ? 'var(--trend-up)' : 'var(--trend-down)'
                          }}
                        >
                          {indicator.trend}
                        </span>
                        <span className="text-caption">
                          vs last period
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {indicator.status === 'excellent' && (
                    <div className="status-completed">
                      <CheckCircle className="h-4 w-4" />
                      <span>Excellent</span>
                    </div>
                  )}
                  {indicator.status === 'good' && (
                    <div className="status-automated">
                      <Activity className="h-4 w-4" />
                      <span>Good</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Main Value */}
                <div className="bg-subtle-neutral p-4 text-center">
                  <div 
                    className={`${indicator.confidence === 'high' ? 'metric-success' : 
                                  indicator.confidence === 'medium' ? 'metric-warning' : 
                                  'metric-insight'}`}
                  >
                    {indicator.value}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Target: <span className="decisions-highlight">{indicator.target}%</span>
                  </div>
                </div>

                {/* Enhanced Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-label">
                    <span>Performance</span>
                    <span 
                      className={isAboveTarget ? "text-confidence-high" : "text-confidence-medium"}
                      style={{ 
                        color: isAboveTarget ? 'var(--confidence-high)' : 'var(--confidence-medium)'
                      }}
                    >
                      {isAboveTarget ? "Above Target" : "Below Target"}
                    </span>
                  </div>
                  
                  <div className="confidence-bar-sophisticated h-3">
                    <div 
                      className="confidence-fill-sophisticated"
                      style={{ 
                        width: `${Math.min((indicator.value / indicator.target) * 100, 100)}%`,
                        background: indicator.confidence === 'high' ? 'var(--confidence-high)' : 
                                   indicator.confidence === 'medium' ? 'var(--confidence-medium)' : 
                                   'var(--confidence-low)'
                      }}
                    />
                  </div>
                </div>

                {/* Target Achievement - Enhanced Container */}
                <div className="bg-subtle-info p-3 text-center">
                  <div className="metric-primary">
                    {((indicator.value / indicator.target) * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Target Achievement</div>
                  <div className="text-xs text-insight font-medium mt-1">
                    {isAboveTarget ? '🎯 Exceeding goals' : '⚡ Approaching target'}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Quality Events - Enhanced with Pattern Classes */}
      <Card className="glass-morphism">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-heading-subsection">
            <div className="icon-container icon-container-sm" style={{ color: 'var(--primary)', background: 'var(--primary-subtle)' }}>
              <BarChart3 className="w-5 h-5" />
            </div>
            Quality Assurance Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 stagger-children">
            {[
              {
                time: "2 min ago",
                event: "Quality threshold exceeded",
                details: "Annotation batch #2847 achieved 99.2% accuracy • 234 decisions validated",
                status: "success",
                agent: "Quality Assurance Beta",
                pattern: "optimization"
              },
              {
                time: "8 min ago", 
                event: "Optimization opportunity detected",
                details: "Process efficiency can be improved by 2.3% • Affecting 187 daily workflows",
                status: "warning",
                agent: "Process Optimizer Gamma",
                pattern: "edge-case"
              },
              {
                time: "15 min ago",
                event: "Meta-learning milestone",
                details: "AI confidence improved across all 8 agents • +2.4% accuracy boost",
                status: "success",
                agent: "Meta-Orchestrator Prime",
                pattern: "rlhf"
              },
              {
                time: "23 min ago",
                event: "Quality review completed",
                details: "Knowledge graph validation finished successfully • 2.4M nodes verified",
                status: "success",
                agent: "Quality Assurance Beta",
                pattern: "optimization"
              }
            ].map((event, index) => (
              <div 
                key={index} 
                className="pattern-frequency-container hover-sophisticated instant-feedback"
                style={{ '--index': index } as any}
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="realtime-activity-dot mt-2"
                    style={{ 
                      background: event.status === 'success' ? 'var(--confidence-high)' : 'var(--confidence-medium)'
                    }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-label">{event.event}</h4>
                      <span className="text-caption">{event.time}</span>
                    </div>
                    <p className="text-body-small text-muted-foreground mt-1">{event.details}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="status-automated">
                        <Activity className="h-4 w-4" />
                        <span>{event.agent}</span>
                      </div>
                      {event.pattern === 'optimization' && (
                        <Badge className="text-xs" style={{ 
                          background: 'var(--pattern-optimization-subtle)',
                          color: 'var(--pattern-optimization)',
                          border: '1px solid var(--pattern-optimization)'
                        }}>
                          OPTIMIZATION
                        </Badge>
                      )}
                      {event.pattern === 'edge-case' && (
                        <Badge className="text-xs" style={{ 
                          background: 'var(--pattern-edge-case-subtle)',
                          color: 'var(--pattern-edge-case)',
                          border: '1px solid var(--pattern-edge-case)'
                        }}>
                          EDGE CASE
                        </Badge>
                      )}
                      {event.pattern === 'rlhf' && (
                        <Badge className="text-xs" style={{ 
                          background: 'var(--pattern-rlhf-subtle)',
                          color: 'var(--pattern-rlhf)',
                          border: '1px solid var(--pattern-rlhf)'
                        }}>
                          RLHF
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}