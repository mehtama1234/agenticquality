import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Label } from '../../../components/ui/label';
import { Slider } from '../../../components/ui/slider';
import { Button } from '../../../components/ui/button';
import { Badge } from '../../../components/ui/badge';
import { Switch } from '../../../components/ui/switch';
import { 
  Settings,
  Shield,
  Zap,
  Target,
  FileText,
  Brain,
  Award,
  Save,
  RotateCcw,
  TrendingUp
} from 'lucide-react';

interface QualityThreshold {
  name: string;
  value: number;
  min: number;
  max: number;
  description: string;
  icon: React.ElementType;
  category: 'security' | 'performance' | 'quality' | 'documentation';
  enabled: boolean;
}

interface QualityThresholds {
  [key: string]: QualityThreshold;
}

export function QualityThresholdConfigurator({ 
  thresholds: initialThresholds 
}: { 
  thresholds?: QualityThresholds 
}) {
  const [thresholds, setThresholds] = useState<QualityThresholds>(
    initialThresholds || {
      security: {
        name: 'Security Score',
        value: 85,
        min: 0,
        max: 100,
        description: 'Minimum security assessment score for inclusion',
        icon: Shield,
        category: 'security',
        enabled: true
      },
      performance: {
        name: 'Performance Score',
        value: 80,
        min: 0,
        max: 100,
        description: 'Code efficiency and optimization standards',
        icon: Zap,
        category: 'performance',
        enabled: true
      },
      codeQuality: {
        name: 'Code Quality',
        value: 75,
        min: 0,
        max: 100,
        description: 'Overall code maintainability and readability',
        icon: Target,
        category: 'quality',
        enabled: true
      },
      documentation: {
        name: 'Documentation',
        value: 70,
        min: 0,
        max: 100,
        description: 'Comment quality and code documentation',
        icon: FileText,
        category: 'documentation',
        enabled: true
      },
      complexity: {
        name: 'Complexity Limit',
        value: 15,
        min: 1,
        max: 30,
        description: 'Maximum cyclomatic complexity allowed',
        icon: Brain,
        category: 'quality',
        enabled: true
      },
      overallQuality: {
        name: 'Overall Quality',
        value: 85,
        min: 0,
        max: 100,
        description: 'Minimum composite quality score',
        icon: Award,
        category: 'quality',
        enabled: true
      }
    }
  );

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const updateThreshold = (key: string, field: 'value' | 'enabled', newValue: number | boolean) => {
    setThresholds(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: newValue
      }
    }));
    setHasUnsavedChanges(true);
  };

  const resetToDefaults = () => {
    setThresholds({
      security: { ...thresholds.security, value: 85, enabled: true },
      performance: { ...thresholds.performance, value: 80, enabled: true },
      codeQuality: { ...thresholds.codeQuality, value: 75, enabled: true },
      documentation: { ...thresholds.documentation, value: 70, enabled: true },
      complexity: { ...thresholds.complexity, value: 15, enabled: true },
      overallQuality: { ...thresholds.overallQuality, value: 85, enabled: true }
    });
    setHasUnsavedChanges(true);
  };

  const saveChanges = () => {
    console.log('Saving quality thresholds:', thresholds);
    setHasUnsavedChanges(false);
    // Here you would typically call an API to save the thresholds
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'security':
        return 'text-[#DC2626] bg-red-50';
      case 'performance':
        return 'text-[#F59E0B] bg-yellow-50';
      case 'quality':
        return 'text-[#0066CC] bg-blue-50';
      case 'documentation':
        return 'text-[#22C55E] bg-green-50';
      default:
        return 'text-[#71717A] bg-gray-50';
    }
  };

  const getImpactPreview = () => {
    const enabledThresholds = Object.values(thresholds).filter(t => t.enabled);
    const avgThreshold = enabledThresholds.reduce((sum, t) => sum + t.value, 0) / enabledThresholds.length;
    
    // Simulate impact based on threshold strictness
    const estimatedSelection = Math.max(10, 100 - (avgThreshold - 50) * 1.5);
    const qualityImprovement = Math.min(95, 60 + (avgThreshold - 50) * 0.8);
    
    return {
      estimatedSelection: Math.round(estimatedSelection),
      qualityImprovement: Math.round(qualityImprovement),
      strictness: avgThreshold > 80 ? 'High' : avgThreshold > 60 ? 'Medium' : 'Low'
    };
  };

  const impact = getImpactPreview();

  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Quality Threshold Configuration
            </CardTitle>
            <CardDescription>
              Set minimum quality standards for training data curation
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {hasUnsavedChanges && (
              <Badge variant="outline" className="text-[#F59E0B]">
                Unsaved Changes
              </Badge>
            )}
            <Button variant="outline" size="sm" onClick={resetToDefaults} className="gap-1">
              <RotateCcw className="h-3 w-3" />
              Reset
            </Button>
            <Button 
              size="sm" 
              onClick={saveChanges}
              disabled={!hasUnsavedChanges}
              className="gap-1 bg-[#0066CC] text-white"
            >
              <Save className="h-3 w-3" />
              Save Changes
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Impact Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-[#F9FAFB] rounded-lg">
            <div className="text-center">
              <div className="text-lg font-medium text-[#1A1A1A]">{impact.estimatedSelection}%</div>
              <div className="text-xs text-[#71717A]">Estimated Selection Rate</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-[#22C55E]">{impact.qualityImprovement}%</div>
              <div className="text-xs text-[#71717A]">Quality Improvement</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-[#0066CC]">{impact.strictness}</div>
              <div className="text-xs text-[#71717A]">Strictness Level</div>
            </div>
          </div>

          {/* Threshold Controls */}
          <div className="grid gap-6">
            {Object.entries(thresholds).map(([key, threshold]) => {
              const Icon = threshold.icon;
              
              return (
                <div key={key} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getCategoryColor(threshold.category)}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-[#1A1A1A]">
                          {threshold.name}
                        </Label>
                        <p className="text-xs text-[#71717A] mt-1">
                          {threshold.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-[#1A1A1A] w-12 text-right">
                        {threshold.value}{threshold.name.includes('Complexity') ? '' : '%'}
                      </span>
                      <Switch
                        checked={threshold.enabled}
                        onCheckedChange={(checked) => updateThreshold(key, 'enabled', checked)}
                      />
                    </div>
                  </div>
                  
                  <div className="ml-11">
                    <Slider
                      value={[threshold.value]}
                      onValueChange={([value]) => updateThreshold(key, 'value', value)}
                      min={threshold.min}
                      max={threshold.max}
                      step={1}
                      disabled={!threshold.enabled}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-[#71717A] mt-1">
                      <span>{threshold.min}{threshold.name.includes('Complexity') ? '' : '%'}</span>
                      <span>{threshold.max}{threshold.name.includes('Complexity') ? '' : '%'}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Advanced Settings */}
          <div className="pt-6 border-t border-[#E5E7EB]">
            <h4 className="text-base font-medium text-[#1A1A1A] mb-4">Advanced Filtering Options</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Strict Type Safety</div>
                  <div className="text-xs text-[#71717A]">Require TypeScript with strict mode</div>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Test Coverage</div>
                  <div className="text-xs text-[#71717A]">Require accompanying tests</div>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">License Compliance</div>
                  <div className="text-xs text-[#71717A]">Filter by compatible licenses</div>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="text-sm font-medium text-[#1A1A1A]">Diversity Weighting</div>
                  <div className="text-xs text-[#71717A]">Balance patterns and use cases</div>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          {/* Threshold Effects */}
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-[#0066CC] mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-[#1A1A1A] mb-1">
                  Quality vs Quantity Trade-off
                </h4>
                <p className="text-xs text-[#71717A]">
                  Current settings will select approximately <strong>{impact.estimatedSelection}%</strong> of 
                  available code samples with an estimated <strong>{impact.qualityImprovement}%</strong> quality 
                  improvement over unfiltered data. Higher thresholds improve quality but reduce dataset size.
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}