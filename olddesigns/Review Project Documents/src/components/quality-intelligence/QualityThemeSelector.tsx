import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  Target,
  CheckCircle,
  Users,
  FileCheck,
  Zap,
  Workflow,
  Shield,
  Lock,
  Brain,
  TestTube,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  Award,
  DollarSign,
  Activity,
  BarChart3,
  Eye,
  Settings,
  Filter,
  ArrowRight,
  Lightbulb,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface QualityTheme {
  id: string;
  tier: 1 | 2 | 3 | 4;
  name: string;
  description: string;
  icon: any;
  businessMetrics: {
    primary: string;
    secondary: string[];
  };
  kpis: {
    name: string;
    value: number;
    unit: string;
    trend: 'up' | 'down' | 'stable';
    target: number;
    importance: 'critical' | 'high' | 'medium';
  }[];
  implementationCost: 'low' | 'medium' | 'high';
  businessImpact: 'low' | 'medium' | 'high';
  timeToValue: string;
  dependencies: string[];
}

interface QualityThemeSelectorProps {
  selectedThemes: string[];
  onThemeToggle: (themeId: string) => void;
  onBulkSelection?: (themeIds: string[]) => void;
  showBusinessMetrics?: boolean;
  className?: string;
}

export function QualityThemeSelector({ 
  selectedThemes, 
  onThemeToggle,
  onBulkSelection,
  showBusinessMetrics = true,
  className = ""
}: QualityThemeSelectorProps) {
  const [expandedTheme, setExpandedTheme] = useState<string | null>(null);
  const [filterTier, setFilterTier] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'impact' | 'cost' | 'tier'>('tier');

  // 10 Quality Themes Framework
  const qualityThemes: QualityTheme[] = [
    // Tier 1: Core Quality Metrics
    {
      id: 'measurement-accuracy',
      tier: 1,
      name: 'Measurement, Accuracy & Metrics',
      description: 'Core accuracy measurements and precision tracking across all annotation activities',
      icon: Target,
      businessMetrics: {
        primary: 'Overall Accuracy Rate',
        secondary: ['Precision Score', 'Recall Rate', 'F1 Score', 'Confidence Distribution']
      },
      kpis: [
        { name: 'Platform Accuracy', value: 98.7, unit: '%', trend: 'up', target: 98.0, importance: 'critical' },
        { name: 'Precision Rate', value: 96.4, unit: '%', trend: 'up', target: 95.0, importance: 'high' },
        { name: 'Recall Rate', value: 94.8, unit: '%', trend: 'stable', target: 94.0, importance: 'high' },
        { name: 'F1 Score', value: 95.6, unit: 'score', trend: 'up', target: 94.5, importance: 'high' }
      ],
      implementationCost: 'low',
      businessImpact: 'high',
      timeToValue: '1-2 weeks',
      dependencies: []
    },
    {
      id: 'consistency-agreement',
      tier: 1,
      name: 'Consistency & Agreement',
      description: 'Inter-annotator agreement and cross-project consistency measurements',
      icon: Users,
      businessMetrics: {
        primary: 'Inter-Annotator Agreement',
        secondary: ['AI-Human Agreement', 'Cross-Project Consistency', 'Temporal Consistency']
      },
      kpis: [
        { name: "Cohen's Kappa", value: 0.89, unit: 'κ', trend: 'up', target: 0.85, importance: 'critical' },
        { name: 'AI-Human Agreement', value: 92.3, unit: '%', trend: 'up', target: 90.0, importance: 'high' },
        { name: 'Cross-Project Consistency', value: 87.6, unit: '%', trend: 'stable', target: 85.0, importance: 'medium' },
        { name: 'Temporal Consistency', value: 94.1, unit: '%', trend: 'up', target: 92.0, importance: 'medium' }
      ],
      implementationCost: 'medium',
      businessImpact: 'high',
      timeToValue: '2-4 weeks',
      dependencies: ['measurement-accuracy']
    },
    {
      id: 'completeness-coverage',
      tier: 1,
      name: 'Completeness & Coverage',
      description: 'Data coverage analysis and annotation completeness tracking',
      icon: FileCheck,
      businessMetrics: {
        primary: 'Completion Rate',
        secondary: ['Coverage Gaps', 'Missing Patterns', 'Field Completion Rates']
      },
      kpis: [
        { name: 'Required Field Completion', value: 97.8, unit: '%', trend: 'up', target: 97.0, importance: 'critical' },
        { name: 'Data Coverage', value: 94.2, unit: '%', trend: 'stable', target: 93.0, importance: 'high' },
        { name: 'Annotation Density', value: 89.7, unit: '%', trend: 'up', target: 88.0, importance: 'medium' },
        { name: 'Pattern Completeness', value: 91.4, unit: '%', trend: 'up', target: 90.0, importance: 'medium' }
      ],
      implementationCost: 'low',
      businessImpact: 'medium',
      timeToValue: '1-3 weeks',
      dependencies: []
    },

    // Tier 2: Operational Quality
    {
      id: 'performance-efficiency',
      tier: 2,
      name: 'Performance & Efficiency',
      description: 'Throughput, processing speed, and resource utilization metrics',
      icon: Zap,
      businessMetrics: {
        primary: 'Throughput Rate',
        secondary: ['Time per Annotation', 'SLA Compliance', 'Resource Utilization']
      },
      kpis: [
        { name: 'Annotations per Hour', value: 247, unit: 'count', trend: 'up', target: 200, importance: 'high' },
        { name: 'Average Processing Time', value: 3.2, unit: 'min', trend: 'down', target: 3.5, importance: 'medium' },
        { name: 'SLA Compliance', value: 98.1, unit: '%', trend: 'up', target: 95.0, importance: 'critical' },
        { name: 'Resource Utilization', value: 87.4, unit: '%', trend: 'stable', target: 85.0, importance: 'medium' }
      ],
      implementationCost: 'medium',
      businessImpact: 'high',
      timeToValue: '2-6 weeks',
      dependencies: ['measurement-accuracy']
    },
    {
      id: 'process-workflow',
      tier: 2,
      name: 'Process & Workflow',
      description: 'Workflow adherence and process optimization tracking',
      icon: Workflow,
      businessMetrics: {
        primary: 'Workflow Adherence',
        secondary: ['Step Completion Times', 'Deviation Tracking', 'Bottleneck Analysis']
      },
      kpis: [
        { name: 'Workflow Adherence', value: 94.6, unit: '%', trend: 'up', target: 92.0, importance: 'high' },
        { name: 'Step Completion Rate', value: 97.3, unit: '%', trend: 'stable', target: 95.0, importance: 'medium' },
        { name: 'Deviation Rate', value: 3.8, unit: '%', trend: 'down', target: 5.0, importance: 'medium' },
        { name: 'Bottleneck Resolution', value: 89.2, unit: '%', trend: 'up', target: 85.0, importance: 'medium' }
      ],
      implementationCost: 'high',
      businessImpact: 'medium',
      timeToValue: '4-8 weeks',
      dependencies: ['performance-efficiency']
    },

    // Tier 3: Compliance & Safety
    {
      id: 'compliance-standards',
      tier: 3,
      name: 'Compliance & Standards',
      description: 'Regulatory compliance monitoring and audit readiness',
      icon: Shield,
      businessMetrics: {
        primary: 'Compliance Score',
        secondary: ['Audit Readiness', 'Violation Tracking', 'Certification Status']
      },
      kpis: [
        { name: 'Regulatory Compliance', value: 99.2, unit: '%', trend: 'stable', target: 99.0, importance: 'critical' },
        { name: 'Audit Readiness', value: 96.8, unit: '%', trend: 'up', target: 95.0, importance: 'critical' },
        { name: 'Violation Rate', value: 0.3, unit: '%', trend: 'down', target: 0.5, importance: 'critical' },
        { name: 'Certification Currency', value: 98.7, unit: '%', trend: 'stable', target: 98.0, importance: 'high' }
      ],
      implementationCost: 'high',
      businessImpact: 'high',
      timeToValue: '6-12 weeks',
      dependencies: ['consistency-agreement', 'process-workflow']
    },
    {
      id: 'safety-security',
      tier: 3,
      name: 'Safety & Security',
      description: 'Data protection, security protocols, and risk management',
      icon: Lock,
      businessMetrics: {
        primary: 'Security Score',
        secondary: ['PII Handling', 'Risk Incidents', 'Protocol Adherence']
      },
      kpis: [
        { name: 'Security Protocol Adherence', value: 99.8, unit: '%', trend: 'stable', target: 99.5, importance: 'critical' },
        { name: 'PII Handling Compliance', value: 100.0, unit: '%', trend: 'stable', target: 100.0, importance: 'critical' },
        { name: 'Risk Incident Rate', value: 0.1, unit: '%', trend: 'down', target: 0.2, importance: 'critical' },
        { name: 'Data Protection Score', value: 98.9, unit: '%', trend: 'up', target: 98.0, importance: 'high' }
      ],
      implementationCost: 'high',
      businessImpact: 'high',
      timeToValue: '8-16 weeks',
      dependencies: ['compliance-standards']
    },

    // Tier 4: Knowledge & Improvement
    {
      id: 'domain-expertise',
      tier: 4,
      name: 'Domain Expertise',
      description: 'Expert involvement and knowledge application tracking',
      icon: Brain,
      businessMetrics: {
        primary: 'Expertise Utilization',
        secondary: ['Expert Involvement', 'Knowledge Application', 'Skill Gap Analysis']
      },
      kpis: [
        { name: 'Expert Involvement Rate', value: 23.4, unit: '%', trend: 'up', target: 20.0, importance: 'high' },
        { name: 'Knowledge Application Score', value: 91.7, unit: '%', trend: 'up', target: 90.0, importance: 'medium' },
        { name: 'Skill Gap Coverage', value: 87.2, unit: '%', trend: 'stable', target: 85.0, importance: 'medium' },
        { name: 'Training Effectiveness', value: 94.6, unit: '%', trend: 'up', target: 92.0, importance: 'medium' }
      ],
      implementationCost: 'medium',
      businessImpact: 'medium',
      timeToValue: '4-8 weeks',
      dependencies: ['consistency-agreement']
    },
    {
      id: 'quality-assurance',
      tier: 4,
      name: 'Quality Assurance & Testing',
      description: 'QA processes, test coverage, and verification systems',
      icon: TestTube,
      businessMetrics: {
        primary: 'QA Coverage',
        secondary: ['Test Coverage', 'Verification Rates', 'Issue Detection']
      },
      kpis: [
        { name: 'Test Coverage', value: 89.3, unit: '%', trend: 'up', target: 85.0, importance: 'high' },
        { name: 'Verification Rate', value: 96.7, unit: '%', trend: 'stable', target: 95.0, importance: 'high' },
        { name: 'Issue Detection Rate', value: 93.8, unit: '%', trend: 'up', target: 90.0, importance: 'medium' },
        { name: 'Resolution Time', value: 2.4, unit: 'hours', trend: 'down', target: 3.0, importance: 'medium' }
      ],
      implementationCost: 'medium',
      businessImpact: 'medium',
      timeToValue: '3-6 weeks',
      dependencies: ['performance-efficiency', 'process-workflow']
    },
    {
      id: 'feedback-iteration',
      tier: 4,
      name: 'Feedback & Iteration',
      description: 'RLHF systems, learning rates, and continuous improvement',
      icon: MessageSquare,
      businessMetrics: {
        primary: 'Learning Velocity',
        secondary: ['Feedback Quality', 'Improvement Rate', 'Innovation Tracking']
      },
      kpis: [
        { name: 'Feedback Quality Score', value: 87.9, unit: '%', trend: 'up', target: 85.0, importance: 'high' },
        { name: 'Learning Rate', value: 2.3, unit: '%/month', trend: 'up', target: 2.0, importance: 'high' },
        { name: 'Improvement Velocity', value: 1.7, unit: 'pts/week', trend: 'up', target: 1.5, importance: 'medium' },
        { name: 'Innovation Index', value: 76.4, unit: 'score', trend: 'stable', target: 75.0, importance: 'medium' }
      ],
      implementationCost: 'high',
      businessImpact: 'high',
      timeToValue: '6-12 weeks',
      dependencies: ['domain-expertise', 'quality-assurance']
    }
  ];

  const getTierBadgeStyle = (tier: number) => {
    switch (tier) {
      case 1:
        return {
          background: 'var(--confidence-high-subtle)',
          color: 'var(--confidence-high)',
          border: '1px solid var(--confidence-high)'
        };
      case 2:
        return {
          background: 'var(--info-subtle)',
          color: 'var(--info)',
          border: '1px solid var(--info)'
        };
      case 3:
        return {
          background: 'var(--warning-subtle)',
          color: 'var(--warning)',
          border: '1px solid var(--warning)'
        };
      case 4:
        return {
          background: 'var(--insight-subtle)',
          color: 'var(--insight)',
          border: '1px solid var(--insight)'
        };
      default:
        return {};
    }
  };

  const getImplementationStyle = (level: string) => {
    switch (level) {
      case 'low':
        return { color: 'var(--confidence-high)', background: 'var(--confidence-high-subtle)' };
      case 'medium':
        return { color: 'var(--warning)', background: 'var(--warning-subtle)' };
      case 'high':
        return { color: 'var(--destructive)', background: 'var(--destructive-subtle)' };
      default:
        return {};
    }
  };

  const getImpactStyle = (level: string) => {
    switch (level) {
      case 'low':
        return { color: 'var(--muted-foreground)', background: 'var(--muted)' };
      case 'medium':
        return { color: 'var(--info)', background: 'var(--info-subtle)' };
      case 'high':
        return { color: 'var(--success)', background: 'var(--success-subtle)' };
      default:
        return {};
    }
  };

  const filteredThemes = qualityThemes.filter(theme => 
    filterTier === 'all' || theme.tier === filterTier
  );

  const sortedThemes = [...filteredThemes].sort((a, b) => {
    switch (sortBy) {
      case 'impact':
        const impactOrder = { high: 3, medium: 2, low: 1 };
        return impactOrder[b.businessImpact] - impactOrder[a.businessImpact];
      case 'cost':
        const costOrder = { low: 1, medium: 2, high: 3 };
        return costOrder[a.implementationCost] - costOrder[b.implementationCost];
      case 'tier':
      default:
        return a.tier - b.tier;
    }
  });

  const handleBulkSelect = (tierNumber: number) => {
    const tierThemes = qualityThemes.filter(theme => theme.tier === tierNumber);
    const tierThemeIds = tierThemes.map(theme => theme.id);
    onBulkSelection?.(tierThemeIds);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header and Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-heading-section" style={{ color: 'var(--primary)' }}>
            Quality Themes Framework
          </h3>
          <p className="text-muted-foreground">
            10 comprehensive quality themes across 4 tiers • {selectedThemes.length} selected
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            <Button
              size="sm"
              variant={filterTier === 'all' ? "default" : "ghost"}
              onClick={() => setFilterTier('all')}
              className={`text-xs instant-feedback ${filterTier === 'all' ? 'button-primary-sophisticated' : ''}`}
            >
              All Tiers
            </Button>
            {[1, 2, 3, 4].map(tier => (
              <Button
                key={tier}
                size="sm"
                variant={filterTier === tier ? "default" : "ghost"}
                onClick={() => setFilterTier(tier)}
                className={`text-xs instant-feedback ${filterTier === tier ? 'button-primary-sophisticated' : ''}`}
              >
                Tier {tier}
              </Button>
            ))}
          </div>
          
          <div className="flex glass-morphism-subtle rounded-lg p-1">
            {(['tier', 'impact', 'cost'] as const).map((sort) => (
              <Button
                key={sort}
                size="sm"
                variant={sortBy === sort ? "default" : "ghost"}
                onClick={() => setSortBy(sort)}
                className={`text-xs instant-feedback ${sortBy === sort ? 'button-primary-sophisticated' : ''}`}
              >
                <Filter className="w-3 h-3 mr-1" />
                {sort.charAt(0).toUpperCase() + sort.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Tier Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { tier: 1, name: 'Core Quality', description: 'Accuracy & Consistency', themes: 3, color: 'var(--confidence-high)' },
          { tier: 2, name: 'Operational', description: 'Performance & Process', themes: 2, color: 'var(--info)' },
          { tier: 3, name: 'Compliance', description: 'Safety & Standards', themes: 2, color: 'var(--warning)' },
          { tier: 4, name: 'Knowledge', description: 'Learning & Innovation', themes: 3, color: 'var(--insight)' }
        ].map(tier => {
          const tierThemes = qualityThemes.filter(theme => theme.tier === tier.tier);
          const selectedInTier = tierThemes.filter(theme => selectedThemes.includes(theme.id)).length;
          
          return (
            <Card key={tier.tier} className="glass-morphism-card hover-sophisticated">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge style={getTierBadgeStyle(tier.tier)} className="text-xs">
                    Tier {tier.tier}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {selectedInTier}/{tier.themes}
                  </span>
                </div>
                <CardTitle className="text-base">{tier.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Progress 
                    value={(selectedInTier / tier.themes) * 100} 
                    className="h-2"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleBulkSelect(tier.tier)}
                    className="w-full text-xs instant-feedback"
                  >
                    Select All Tier {tier.tier}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quality Themes List */}
      <div className="space-y-3 stagger-children">
        {sortedThemes.map((theme, index) => {
          const isSelected = selectedThemes.includes(theme.id);
          const isExpanded = expandedTheme === theme.id;
          const IconComponent = theme.icon;
          
          return (
            <Card 
              key={theme.id}
              className={`transition-all duration-300 hover-sophisticated ${
                isSelected ? 'glass-gradient-primary' : 'glass-morphism-card'
              }`}
              style={{ '--index': index } as any}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div 
                    className="flex items-start gap-3 flex-1 cursor-pointer"
                    onClick={() => onThemeToggle(theme.id)}
                  >
                    <div className={`icon-container icon-container-lg ${
                      isSelected ? 'icon-confidence-high' : ''
                    }`} style={isSelected ? {
                      background: 'var(--primary-subtle)',
                      color: 'var(--primary)',
                      border: '1px solid var(--primary)'
                    } : {}}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-medium">{theme.name}</h4>
                        <Badge style={getTierBadgeStyle(theme.tier)} className="text-xs">
                          Tier {theme.tier}
                        </Badge>
                        {isSelected && <CheckCircle className="w-5 h-5 text-primary" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{theme.description}</p>
                      
                      {showBusinessMetrics && (
                        <div className="mt-2 flex items-center gap-4 text-xs">
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            <span style={getImpactStyle(theme.businessImpact)}>
                              {theme.businessImpact.toUpperCase()} Impact
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Settings className="w-3 h-3" />
                            <span style={getImplementationStyle(theme.implementationCost)}>
                              {theme.implementationCost.toUpperCase()} Cost
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{theme.timeToValue}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setExpandedTheme(isExpanded ? null : theme.id)}
                    className="instant-feedback"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </div>
              </CardHeader>

              {isExpanded && (
                <CardContent className="pt-0 animate-in slide-in-from-top-1">
                  <div className="space-y-4">
                    {/* Business Metrics */}
                    <div>
                      <h5 className="text-sm font-medium mb-2 flex items-center gap-1">
                        <BarChart3 className="w-4 h-4" />
                        Business Metrics
                      </h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {theme.kpis.map((kpi, idx) => (
                          <div key={idx} className="bg-subtle-neutral p-3 text-center">
                            <div className={`${
                              kpi.importance === 'critical' ? 'metric-insight text-xl' :
                              kpi.importance === 'high' ? 'metric-primary text-lg' :
                              'text-base font-semibold'
                            }`}>
                              {kpi.value}{kpi.unit}
                            </div>
                            <div className="text-xs text-muted-foreground">{kpi.name}</div>
                            <div className="flex items-center justify-center gap-1 mt-1">
                              {kpi.trend === 'up' && <TrendingUp className="w-3 h-3 text-success" />}
                              {kpi.trend === 'down' && <TrendingDown className="w-3 h-3 text-destructive" />}
                              {kpi.trend === 'stable' && <Activity className="w-3 h-3 text-muted-foreground" />}
                              <span className="text-xs" style={{
                                color: kpi.value >= kpi.target ? 'var(--success)' : 'var(--warning)'
                              }}>
                                Target: {kpi.target}{kpi.unit}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Primary Metric Focus */}
                    <div className="p-3 bg-subtle-info">
                      <h5 className="text-sm font-medium mb-1">Primary Business Metric</h5>
                      <div className="metric-primary text-lg">{theme.businessMetrics.primary}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Secondary: {theme.businessMetrics.secondary.join(', ')}
                      </div>
                    </div>

                    {/* Dependencies */}
                    {theme.dependencies.length > 0 && (
                      <div>
                        <h5 className="text-sm font-medium mb-2 flex items-center gap-1">
                          <ArrowRight className="w-4 h-4" />
                          Dependencies
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {theme.dependencies.map(dep => {
                            const depTheme = qualityThemes.find(t => t.id === dep);
                            return (
                              <Badge key={dep} className="text-xs" style={{
                                background: selectedThemes.includes(dep) ? 'var(--success-subtle)' : 'var(--warning-subtle)',
                                color: selectedThemes.includes(dep) ? 'var(--success)' : 'var(--warning)',
                                border: `1px solid ${selectedThemes.includes(dep) ? 'var(--success)' : 'var(--warning)'}`
                              }}>
                                {depTheme?.name || dep}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Implementation Summary */}
                    <div className="grid grid-cols-3 gap-3 p-3 bg-subtle-neutral">
                      <div className="text-center">
                        <div className="text-sm font-medium" style={getImplementationStyle(theme.implementationCost)}>
                          {theme.implementationCost.toUpperCase()}
                        </div>
                        <div className="text-xs text-muted-foreground">Implementation Cost</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium" style={getImpactStyle(theme.businessImpact)}>
                          {theme.businessImpact.toUpperCase()}
                        </div>
                        <div className="text-xs text-muted-foreground">Business Impact</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium">{theme.timeToValue}</div>
                        <div className="text-xs text-muted-foreground">Time to Value</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Selection Summary */}
      {selectedThemes.length > 0 && (
        <Card className="glass-gradient-insight">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Award className="w-5 h-5" />
              Selected Quality Themes ({selectedThemes.length}/10)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="metric-primary text-xl">
                  {selectedThemes.filter(id => qualityThemes.find(t => t.id === id)?.tier === 1).length}/3
                </div>
                <div className="text-xs text-muted-foreground">Core Quality Themes</div>
              </div>
              <div>
                <div className="metric-primary text-xl">
                  {qualityThemes.filter(t => selectedThemes.includes(t.id) && t.businessImpact === 'high').length}
                </div>
                <div className="text-xs text-muted-foreground">High Impact Themes</div>
              </div>
              <div>
                <div className="metric-primary text-xl">
                  {qualityThemes.filter(t => selectedThemes.includes(t.id) && t.implementationCost === 'low').length}
                </div>
                <div className="text-xs text-muted-foreground">Low Cost Themes</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}