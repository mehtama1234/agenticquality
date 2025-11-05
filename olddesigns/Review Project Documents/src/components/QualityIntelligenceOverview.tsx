import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

// Quality Intelligence Components
import { QualityDashboardExecutive } from "./quality-intelligence/QualityDashboardExecutive";
import { QualityDashboardOperational } from "./quality-intelligence/QualityDashboardOperational";
import { QualityDashboardPractitioner } from "./quality-intelligence/QualityDashboardPractitioner";
import { ChainOfThoughtReasoningCard, generateMockChainOfThoughtData } from "./quality-intelligence/ChainOfThoughtReasoningCard";
import { RLHFFeedbackInterface } from "./quality-intelligence/RLHFFeedbackInterface";
import { QualityConfigurationWizard } from "./quality-intelligence/QualityConfigurationWizard";
import { QualityThemeSelector } from "./quality-intelligence/QualityThemeSelector";

import { 
  Briefcase, 
  Users, 
  User, 
  Brain, 
  MessageSquare, 
  Settings, 
  Target,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff
} from "lucide-react";

interface QualitySection {
  id: string;
  title: string;
  description: string;
  icon: typeof Briefcase;
  component: React.ReactNode;
  isExpanded: boolean;
}

export function QualityIntelligenceOverview() {
  // Quality Themes Demo Component (embedded)
  const [selectedThemes, setSelectedThemes] = useState<string[]>(['measurement-accuracy', 'consistency-agreement']);
  
  const QualityThemesDemo = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <h3 className="text-heading-subsection text-primary">10 Quality Themes Framework</h3>
        <p className="text-caption mt-2">
          Comprehensive quality metrics across 4 tiers with business impact assessment.
        </p>
      </div>
      <QualityThemeSelector 
        selectedThemes={selectedThemes}
        onThemeToggle={(themeId) => {
          setSelectedThemes(prev => 
            prev.includes(themeId) 
              ? prev.filter(id => id !== themeId)
              : [...prev, themeId]
          );
        }}
        onBulkSelection={(themeIds) => setSelectedThemes(themeIds)}
        showBusinessMetrics={true}
      />
    </div>
  );

  // Mock data for components that need it
  const mockChainOfThoughtData = generateMockChainOfThoughtData();
  const mockRLHFTarget = {
    id: 'decision-001',
    type: 'decision' as const,
    content: 'Pneumonia detected in right lower lobe with 87.3% confidence',
    currentValue: 'Pneumonia - Moderate severity',
    confidence: 87.3
  };

  const [sections, setSections] = useState<QualitySection[]>([
    {
      id: 'executive',
      title: 'Executive Dashboard',
      description: "CQO Sarah's 4-minute business overview with strategic KPIs",
      icon: Briefcase,
      component: <QualityDashboardExecutive />,
      isExpanded: true
    },
    {
      id: 'operational', 
      title: 'Operational Dashboard',
      description: "Manager Marcus's team performance and operational metrics",
      icon: Users,
      component: <QualityDashboardOperational />,
      isExpanded: true
    },
    {
      id: 'practitioner',
      title: 'Practitioner Dashboard', 
      description: "Dr. Chen's personal quality metrics and individual insights",
      icon: User,
      component: <QualityDashboardPractitioner />,
      isExpanded: true
    },
    {
      id: 'chain-of-thought',
      title: 'Chain-of-Thought Reasoning',
      description: 'Progressive disclosure AI reasoning with interactive corrections',
      icon: Brain,
      component: (
        <ChainOfThoughtReasoningCard 
          data={mockChainOfThoughtData}
          onCorrection={(stepId, correction) => console.log('Correction:', stepId, correction)}
          onFlagForReview={(stepId, reason) => console.log('Flagged:', stepId, reason)}
        />
      ),
      isExpanded: true
    },
    {
      id: 'rlhf-feedback',
      title: 'RLHF Feedback Interface',
      description: 'Multi-modal feedback collection for reinforcement learning',
      icon: MessageSquare,
      component: (
        <RLHFFeedbackInterface 
          target={mockRLHFTarget}
          onSubmitFeedback={(feedback) => console.log('Feedback submitted:', feedback)}
          onImpactPreview={async (feedback) => ({ affectedCases: 47, accuracyImprovement: 1.2, timeToImpact: '24h' })}
        />
      ),
      isExpanded: false
    },
    {
      id: 'quality-config',
      title: 'Configuration Wizard',
      description: 'Domain-specific quality setup with philosophy-based configuration',
      icon: Settings,
      component: (
        <QualityConfigurationWizard 
          onComplete={(config) => console.log('Configuration completed:', config)}
          onCancel={() => console.log('Configuration cancelled')}
        />
      ),
      isExpanded: false
    },
    {
      id: 'quality-themes',
      title: '10 Quality Themes Framework',
      description: 'Business impact metrics framework across 4 quality tiers',
      icon: Target,
      component: <QualityThemesDemo />,
      isExpanded: false
    }
  ]);

  const toggleSection = (sectionId: string) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId 
        ? { ...section, isExpanded: !section.isExpanded }
        : section
    ));
  };

  const toggleAllSections = (expand: boolean) => {
    setSections(prev => prev.map(section => ({ ...section, isExpanded: expand })));
  };

  return (
    <div className="space-y-6 quality-overview-container enhanced-scroll smooth-scroll">
      {/* Header with Controls */}
      <div className="glass-morphism-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-heading-section text-primary">
              Quality Intelligence Platform Overview
            </h1>
            <p className="text-caption mt-2">
              Comprehensive view of all 7 quality intelligence components with enterprise-grade analytics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="status-completed">
              7 Components Active
            </Badge>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => toggleAllSections(true)}
                className="flex items-center gap-2"
              >
                <Eye className="h-4 w-4" />
                Expand All
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => toggleAllSections(false)}
                className="flex items-center gap-2"
              >
                <EyeOff className="h-4 w-4" />
                Collapse All
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-subtle-success rounded-lg">
            <div className="metric-success">98.7%</div>
            <div className="text-caption">Quality Score</div>
          </div>
          <div className="text-center p-4 bg-subtle-info rounded-lg">
            <div className="metric-primary">2.4M</div>
            <div className="text-caption">Decisions Analyzed</div>
          </div>
          <div className="text-center p-4 bg-subtle-warning rounded-lg">
            <div className="metric-warning">47</div>
            <div className="text-caption">Active Patterns</div>
          </div>
          <div className="text-center p-4 bg-subtle-neutral rounded-lg">
            <div className="metric-insight">8</div>
            <div className="text-caption">AI Agents</div>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-wrap gap-2">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Button
                key={section.id}
                variant="outline"
                size="sm"
                onClick={() => {
                  const element = document.getElementById(`section-${section.id}`);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="flex items-center gap-2 text-xs"
              >
                <Icon className="h-3 w-3" />
                {index + 1}. {section.title}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Quality Intelligence Sections */}
      <div className="space-y-8">
        {sections.map((section, index) => {
          const Icon = section.icon;
          
          return (
            <Card key={section.id} id={`section-${section.id}`} className="glass-morphism-card overflow-hidden scroll-mt-6">
              {/* Section Header */}
              <CardHeader className="cursor-pointer hover:bg-accent/50 transition-colors" 
                         onClick={() => toggleSection(section.id)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="icon-container icon-container-md icon-confidence-high">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-heading-subsection flex items-center gap-3">
                        {section.title}
                        <Badge variant="outline" className="text-2xs">
                          Component {index + 1}
                        </Badge>
                      </CardTitle>
                      <p className="text-caption text-muted-foreground mt-1">
                        {section.description}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="flex-shrink-0">
                    {section.isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardHeader>

              {/* Section Content */}
              {section.isExpanded && (
                <CardContent className="pt-0">
                  <Separator className="mb-6" />
                  <div className="min-h-[400px]">
                    {section.component}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Footer Summary */}
      <div className="glass-morphism-card p-6 mt-8">
        <div className="text-center">
          <h3 className="text-heading-subsection text-primary mb-2">
            Quality Intelligence Platform Complete
          </h3>
          <p className="text-caption text-muted-foreground">
            All 7 components successfully integrated with OKLCH color system, glass morphism design, 
            and enterprise-grade analytics. Ready for production deployment.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Badge className="status-automated">Fully Operational</Badge>
            <Badge variant="outline">Enterprise Ready</Badge>
            <Badge variant="outline">OKLCH Optimized</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}