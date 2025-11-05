import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Slider } from "../ui/slider";
import { 
  Settings,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Shield,
  AlertTriangle,
  Brain,
  Users,
  Target,
  Clock,
  FileText,
  Heart,
  DollarSign,
  ShoppingCart,
  Code,
  Building,
  Eye,
  ArrowRight,
  Save,
  RefreshCw,
  Info,
  Lock,
  Award,
  Zap
} from "lucide-react";

type Domain = 'healthcare' | 'financial' | 'retail' | 'technology' | 'custom';
type Philosophy = 'conservative' | 'balanced' | 'aggressive' | 'custom';
type RiskTolerance = 'low' | 'medium' | 'high';

interface QualityConfiguration {
  projectName: string;
  domain: Domain;
  philosophy: Philosophy;
  riskTolerance: RiskTolerance;
  thresholds: {
    autoApprove: number;
    humanReview: number;
    autoReject: number;
  };
  expertiseRequirements: {
    minimumExperience: number;
    certificationRequired: boolean;
    domainExpertiseRequired: boolean;
  };
  complianceSettings: {
    hipaa: boolean;
    gdpr: boolean;
    sox: boolean;
    fda: boolean;
    custom: string[];
  };
  alertThresholds: {
    critical: number;
    warning: number;
    channels: string[];
  };
}

interface QualityConfigurationWizardProps {
  onComplete: (config: QualityConfiguration) => void;
  onCancel?: () => void;
  className?: string;
}

export function QualityConfigurationWizard({ 
  onComplete, 
  onCancel,
  className = ""
}: QualityConfigurationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [config, setConfig] = useState<QualityConfiguration>({
    projectName: '',
    domain: 'healthcare',
    philosophy: 'balanced',
    riskTolerance: 'medium',
    thresholds: {
      autoApprove: 95,
      humanReview: 85,
      autoReject: 70
    },
    expertiseRequirements: {
      minimumExperience: 2,
      certificationRequired: false,
      domainExpertiseRequired: false
    },
    complianceSettings: {
      hipaa: false,
      gdpr: false,
      sox: false,
      fda: false,
      custom: []
    },
    alertThresholds: {
      critical: 90,
      warning: 85,
      channels: ['email']
    }
  });

  const steps = [
    { number: 1, title: 'Project Setup', description: 'Basic project information' },
    { number: 2, title: 'Domain Selection', description: 'Choose your industry domain' },
    { number: 3, title: 'Quality Philosophy', description: 'Define your approach to quality' },
    { number: 4, title: 'Thresholds', description: 'Set quality thresholds' },
    { number: 5, title: 'Expertise', description: 'Configure expertise requirements' },
    { number: 6, title: 'Compliance', description: 'Set regulatory compliance' },
    { number: 7, title: 'Review', description: 'Review and confirm settings' }
  ];

  const domains = [
    {
      id: 'healthcare' as Domain,
      name: 'Healthcare',
      icon: Heart,
      description: 'Medical imaging, patient records, clinical data',
      compliance: ['HIPAA', 'FDA'],
      defaultThresholds: { autoApprove: 98, humanReview: 95, autoReject: 85 },
      riskProfile: 'High - Patient safety critical'
    },
    {
      id: 'financial' as Domain,
      name: 'Financial Services',
      icon: DollarSign,
      description: 'Transaction processing, risk assessment, compliance',
      compliance: ['SOX', 'GDPR'],
      defaultThresholds: { autoApprove: 97, humanReview: 90, autoReject: 80 },
      riskProfile: 'High - Financial accuracy critical'
    },
    {
      id: 'retail' as Domain,
      name: 'Retail & E-commerce',
      icon: ShoppingCart,
      description: 'Product catalogs, inventory, customer data',
      compliance: ['GDPR'],
      defaultThresholds: { autoApprove: 95, humanReview: 85, autoReject: 75 },
      riskProfile: 'Medium - Customer experience focus'
    },
    {
      id: 'technology' as Domain,
      name: 'Technology',
      icon: Code,
      description: 'Software documentation, code analysis, APIs',
      compliance: ['GDPR'],
      defaultThresholds: { autoApprove: 92, humanReview: 80, autoReject: 70 },
      riskProfile: 'Medium - Accuracy and efficiency balanced'
    },
    {
      id: 'custom' as Domain,
      name: 'Custom Domain',
      icon: Building,
      description: 'Define your own domain-specific requirements',
      compliance: [],
      defaultThresholds: { autoApprove: 90, humanReview: 80, autoReject: 70 },
      riskProfile: 'Variable - Customizable risk profile'
    }
  ];

  const philosophies = [
    {
      id: 'conservative' as Philosophy,
      name: 'Conservative',
      description: 'High accuracy, extensive human review',
      characteristics: ['99%+ accuracy target', 'Double verification', 'Expert-only complex cases'],
      riskTolerance: 'low' as RiskTolerance,
      thresholdAdjustment: { autoApprove: +5, humanReview: +10, autoReject: +15 }
    },
    {
      id: 'balanced' as Philosophy,
      name: 'Balanced',
      description: 'Balance between accuracy and efficiency',
      characteristics: ['95%+ accuracy target', 'Smart routing', 'Escalation protocols'],
      riskTolerance: 'medium' as RiskTolerance,
      thresholdAdjustment: { autoApprove: 0, humanReview: 0, autoReject: 0 }
    },
    {
      id: 'aggressive' as Philosophy,
      name: 'Aggressive',
      description: 'Efficiency-focused with quality safeguards',
      characteristics: ['90%+ accuracy target', 'AI-first approach', 'Exception-based review'],
      riskTolerance: 'high' as RiskTolerance,
      thresholdAdjustment: { autoApprove: -5, humanReview: -10, autoReject: -15 }
    },
    {
      id: 'custom' as Philosophy,
      name: 'Custom',
      description: 'Define your own quality approach',
      characteristics: ['Flexible targets', 'Custom workflows', 'Tailored processes'],
      riskTolerance: 'medium' as RiskTolerance,
      thresholdAdjustment: { autoApprove: 0, humanReview: 0, autoReject: 0 }
    }
  ];

  const handleDomainSelection = (domainId: Domain) => {
    const domain = domains.find(d => d.id === domainId);
    if (domain) {
      setConfig(prev => ({
        ...prev,
        domain: domainId,
        thresholds: {
          ...prev.thresholds,
          ...domain.defaultThresholds
        },
        complianceSettings: {
          ...prev.complianceSettings,
          hipaa: domain.compliance.includes('HIPAA'),
          gdpr: domain.compliance.includes('GDPR'),
          sox: domain.compliance.includes('SOX'),
          fda: domain.compliance.includes('FDA')
        }
      }));
    }
  };

  const handlePhilosophySelection = (philosophyId: Philosophy) => {
    const philosophy = philosophies.find(p => p.id === philosophyId);
    if (philosophy) {
      const selectedDomain = domains.find(d => d.id === config.domain);
      const baseThresholds = selectedDomain?.defaultThresholds || { autoApprove: 95, humanReview: 85, autoReject: 70 };
      
      setConfig(prev => ({
        ...prev,
        philosophy: philosophyId,
        riskTolerance: philosophy.riskTolerance,
        thresholds: {
          autoApprove: Math.min(100, Math.max(50, baseThresholds.autoApprove + philosophy.thresholdAdjustment.autoApprove)),
          humanReview: Math.min(100, Math.max(50, baseThresholds.humanReview + philosophy.thresholdAdjustment.humanReview)),
          autoReject: Math.min(100, Math.max(50, baseThresholds.autoReject + philosophy.thresholdAdjustment.autoReject))
        }
      }));
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return config.projectName.trim().length > 0;
      case 2: return config.domain !== null;
      case 3: return config.philosophy !== null;
      default: return true;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Project Name</label>
              <Input
                value={config.projectName}
                onChange={(e) => setConfig(prev => ({ ...prev, projectName: e.target.value }))}
                placeholder="Enter project name..."
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">
                A descriptive name for your quality configuration
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Select your industry domain to load appropriate defaults and compliance settings.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {domains.map((domain) => {
                const IconComponent = domain.icon;
                const isSelected = config.domain === domain.id;
                
                return (
                  <Card
                    key={domain.id}
                    className={`cursor-pointer transition-all duration-200 hover-sophisticated ${
                      isSelected ? 'glass-gradient-primary' : 'glass-morphism-card'
                    }`}
                    onClick={() => handleDomainSelection(domain.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <div className={`icon-container icon-container-md ${
                          isSelected ? 'icon-confidence-high' : ''
                        }`} style={isSelected ? {
                          background: 'var(--primary-subtle)',
                          color: 'var(--primary)',
                          border: '1px solid var(--primary)'
                        } : {}}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <CardTitle className="text-base">{domain.name}</CardTitle>
                        {isSelected && <CheckCircle className="w-5 h-5 text-primary ml-auto" />}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">{domain.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {domain.compliance.map(comp => (
                          <Badge key={comp} className="text-xs" style={{
                            background: 'var(--success-subtle)',
                            color: 'var(--success)',
                            border: '1px solid var(--success)'
                          }}>
                            {comp}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">{domain.riskProfile}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Choose your quality philosophy to determine how the system balances accuracy and efficiency.
            </p>
            <div className="space-y-3">
              {philosophies.map((philosophy) => {
                const isSelected = config.philosophy === philosophy.id;
                
                return (
                  <Card
                    key={philosophy.id}
                    className={`cursor-pointer transition-all duration-200 hover-sophisticated ${
                      isSelected ? 'glass-gradient-primary' : 'glass-morphism-card'
                    }`}
                    onClick={() => handlePhilosophySelection(philosophy.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`icon-container icon-container-md ${
                            isSelected ? 'icon-confidence-high' : ''
                          }`} style={isSelected ? {
                            background: 'var(--primary-subtle)',
                            color: 'var(--primary)',
                            border: '1px solid var(--primary)'
                          } : {}}>
                            <Target className="w-5 h-5" />
                          </div>
                          <div>
                            <CardTitle className="text-base">{philosophy.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{philosophy.description}</p>
                          </div>
                        </div>
                        {isSelected && <CheckCircle className="w-5 h-5 text-primary" />}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {philosophy.characteristics.map((char, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {char}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium mb-2">Quality Thresholds</h4>
              <p className="text-sm text-muted-foreground">
                Configure confidence thresholds for automated decisions and human review triggers.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success" />
                  Auto-Approve Threshold
                </label>
                <div className="mt-2 space-y-2">
                  <Slider
                    value={[config.thresholds.autoApprove]}
                    onValueChange={(value) => setConfig(prev => ({
                      ...prev,
                      thresholds: { ...prev.thresholds, autoApprove: value[0] }
                    }))}
                    max={100}
                    min={70}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>70%</span>
                    <span className="font-medium">{config.thresholds.autoApprove}%</span>
                    <span>100%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Decisions above this confidence are automatically approved
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium flex items-center gap-2">
                  <Eye className="w-4 h-4 text-warning" />
                  Human Review Threshold
                </label>
                <div className="mt-2 space-y-2">
                  <Slider
                    value={[config.thresholds.humanReview]}
                    onValueChange={(value) => setConfig(prev => ({
                      ...prev,
                      thresholds: { ...prev.thresholds, humanReview: value[0] }
                    }))}
                    max={config.thresholds.autoApprove - 1}
                    min={50}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>50%</span>
                    <span className="font-medium">{config.thresholds.humanReview}%</span>
                    <span>{config.thresholds.autoApprove - 1}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Decisions in this range require human review
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" />
                  Auto-Reject Threshold
                </label>
                <div className="mt-2 space-y-2">
                  <Slider
                    value={[config.thresholds.autoReject]}
                    onValueChange={(value) => setConfig(prev => ({
                      ...prev,
                      thresholds: { ...prev.thresholds, autoReject: value[0] }
                    }))}
                    max={config.thresholds.humanReview - 1}
                    min={30}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>30%</span>
                    <span className="font-medium">{config.thresholds.autoReject}%</span>
                    <span>{config.thresholds.humanReview - 1}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Decisions below this confidence are automatically rejected
                  </p>
                </div>
              </div>
            </div>

            {/* Threshold Visualization */}
            <div className="p-4 bg-subtle-neutral">
              <h5 className="text-sm font-medium mb-3">Threshold Visualization</h5>
              <div className="relative h-8 bg-gradient-to-r from-destructive via-warning to-success rounded-lg">
                <div 
                  className="absolute top-0 h-full w-0.5 bg-white shadow-lg"
                  style={{ left: `${config.thresholds.autoReject}%` }}
                />
                <div 
                  className="absolute top-0 h-full w-0.5 bg-white shadow-lg"
                  style={{ left: `${config.thresholds.humanReview}%` }}
                />
                <div 
                  className="absolute top-0 h-full w-0.5 bg-white shadow-lg"
                  style={{ left: `${config.thresholds.autoApprove}%` }}
                />
              </div>
              <div className="flex justify-between text-xs mt-2">
                <span>Auto-Reject</span>
                <span>Human Review</span>
                <span>Auto-Approve</span>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-medium mb-2">Expertise Requirements</h4>
              <p className="text-sm text-muted-foreground">
                Define who can review and approve annotations in your project.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Minimum Experience (years)</label>
                <div className="mt-2 space-y-2">
                  <Slider
                    value={[config.expertiseRequirements.minimumExperience]}
                    onValueChange={(value) => setConfig(prev => ({
                      ...prev,
                      expertiseRequirements: { ...prev.expertiseRequirements, minimumExperience: value[0] }
                    }))}
                    max={20}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0 years</span>
                    <span className="font-medium">{config.expertiseRequirements.minimumExperience} years</span>
                    <span>20+ years</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card 
                  className={`cursor-pointer transition-all duration-200 hover-sophisticated ${
                    config.expertiseRequirements.certificationRequired ? 'glass-gradient-primary' : 'glass-morphism-card'
                  }`}
                  onClick={() => setConfig(prev => ({
                    ...prev,
                    expertiseRequirements: { 
                      ...prev.expertiseRequirements, 
                      certificationRequired: !prev.expertiseRequirements.certificationRequired 
                    }
                  }))}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      <CardTitle className="text-base">Certification Required</CardTitle>
                      {config.expertiseRequirements.certificationRequired && (
                        <CheckCircle className="w-5 h-5 text-primary ml-auto" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Require professional certification for reviewers
                    </p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all duration-200 hover-sophisticated ${
                    config.expertiseRequirements.domainExpertiseRequired ? 'glass-gradient-primary' : 'glass-morphism-card'
                  }`}
                  onClick={() => setConfig(prev => ({
                    ...prev,
                    expertiseRequirements: { 
                      ...prev.expertiseRequirements, 
                      domainExpertiseRequired: !prev.expertiseRequirements.domainExpertiseRequired 
                    }
                  }))}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      <CardTitle className="text-base">Domain Expertise</CardTitle>
                      {config.expertiseRequirements.domainExpertiseRequired && (
                        <CheckCircle className="w-5 h-5 text-primary ml-auto" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Require specific domain knowledge and training
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case 6:
        const complianceOptions = [
          { key: 'hipaa', name: 'HIPAA', description: 'Healthcare data protection', icon: Heart },
          { key: 'gdpr', name: 'GDPR', description: 'EU data privacy regulation', icon: Shield },
          { key: 'sox', name: 'SOX', description: 'Financial reporting compliance', icon: DollarSign },
          { key: 'fda', name: 'FDA', description: 'Medical device regulations', icon: FileText }
        ];

        return (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-medium mb-2">Compliance Settings</h4>
              <p className="text-sm text-muted-foreground">
                Enable required compliance frameworks for your project.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {complianceOptions.map((option) => {
                const IconComponent = option.icon;
                const isEnabled = config.complianceSettings[option.key as keyof typeof config.complianceSettings] as boolean;
                
                return (
                  <Card
                    key={option.key}
                    className={`cursor-pointer transition-all duration-200 hover-sophisticated ${
                      isEnabled ? 'glass-gradient-primary' : 'glass-morphism-card'
                    }`}
                    onClick={() => setConfig(prev => ({
                      ...prev,
                      complianceSettings: {
                        ...prev.complianceSettings,
                        [option.key]: !prev.complianceSettings[option.key as keyof typeof prev.complianceSettings]
                      }
                    }))}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <div className={`icon-container icon-container-md ${
                          isEnabled ? 'icon-confidence-high' : ''
                        }`} style={isEnabled ? {
                          background: 'var(--primary-subtle)',
                          color: 'var(--primary)',
                          border: '1px solid var(--primary)'
                        } : {}}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-base">{option.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{option.description}</p>
                        </div>
                        {isEnabled && <CheckCircle className="w-5 h-5 text-primary" />}
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium mb-2">Configuration Review</h4>
              <p className="text-sm text-muted-foreground">
                Review your quality configuration before applying it to the project.
              </p>
            </div>

            <div className="space-y-4">
              <Card className="glass-morphism-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Project Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Project Name:</span>
                      <div className="font-medium">{config.projectName}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Domain:</span>
                      <div className="font-medium">{domains.find(d => d.id === config.domain)?.name}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Philosophy:</span>
                      <div className="font-medium">{philosophies.find(p => p.id === config.philosophy)?.name}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Risk Tolerance:</span>
                      <div className="font-medium capitalize">{config.riskTolerance}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-morphism-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Quality Thresholds</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="metric-success text-xl">{config.thresholds.autoApprove}%</div>
                      <div className="text-xs text-muted-foreground">Auto-Approve</div>
                    </div>
                    <div>
                      <div className="metric-warning text-xl">{config.thresholds.humanReview}%</div>
                      <div className="text-xs text-muted-foreground">Human Review</div>
                    </div>
                    <div>
                      <div className="text-destructive text-xl font-bold">{config.thresholds.autoReject}%</div>
                      <div className="text-xs text-muted-foreground">Auto-Reject</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-morphism-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Compliance & Expertise</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-muted-foreground">Enabled Compliance:</span>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {Object.entries(config.complianceSettings)
                          .filter(([key, value]) => key !== 'custom' && value)
                          .map(([key]) => (
                            <Badge key={key} className="text-xs" style={{
                              background: 'var(--success-subtle)',
                              color: 'var(--success)',
                              border: '1px solid var(--success)'
                            }}>
                              {key.toUpperCase()}
                            </Badge>
                          ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Min. Experience:</span>
                        <div className="font-medium">{config.expertiseRequirements.minimumExperience} years</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Certification:</span>
                        <div className="font-medium">
                          {config.expertiseRequirements.certificationRequired ? 'Required' : 'Optional'}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className={`glass-morphism-enhanced max-w-4xl mx-auto ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="icon-container icon-container-lg" style={{
              background: 'var(--primary-subtle)',
              color: 'var(--primary)',
              border: '1px solid var(--primary)'
            }}>
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-heading-section">Quality Configuration Wizard</CardTitle>
              <p className="text-sm text-muted-foreground">
                Step {currentStep} of {steps.length}: {steps[currentStep - 1]?.title}
              </p>
            </div>
          </div>
          
          {onCancel && (
            <Button variant="outline" onClick={onCancel} className="instant-feedback">
              Cancel
            </Button>
          )}
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center gap-2 whitespace-nowrap">
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                currentStep === step.number 
                  ? 'bg-primary text-primary-foreground' 
                  : currentStep > step.number 
                    ? 'bg-success text-success-foreground'
                    : 'bg-muted text-muted-foreground'
              }`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                  currentStep > step.number ? 'bg-success-foreground text-success' : ''
                }`}>
                  {currentStep > step.number ? <CheckCircle className="w-4 h-4" /> : step.number}
                </div>
                <span>{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Step Content */}
        <div className="min-h-[400px]">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="instant-feedback"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <div className="flex gap-2">
            {currentStep === steps.length ? (
              <Button
                onClick={() => onComplete(config)}
                className="button-primary-sophisticated"
              >
                <Save className="w-4 h-4 mr-2" />
                Complete Configuration
              </Button>
            ) : (
              <Button
                onClick={nextStep}
                disabled={!canProceed()}
                className="button-primary-sophisticated"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}