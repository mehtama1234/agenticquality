import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  Brain, 
  Workflow, 
  Users, 
  BarChart3, 
  Zap, 
  Shield, 
  Search, 
  Settings,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Activity,
  Database,
  Network
} from "lucide-react";

export function DesignSystemExplorer() {
  const [selectedPalette, setSelectedPalette] = useState<'current' | 'purple' | 'indigo' | 'slate'>('current');

  const colorPalettes = {
    current: {
      name: "Current System",
      primary: "#030213",
      secondary: "#717182", 
      accent: "#e9ebef",
      success: "#22c55e",
      warning: "#f59e0b",
      description: "Current dark blue system"
    },
    purple: {
      name: "Purple Intelligence",
      primary: "#670945",
      secondary: "#8b2c7a",
      accent: "#a855a7", 
      success: "#14b8a6",
      warning: "#f59e0b",
      description: "Modern purple with teal accents"
    },
    indigo: {
      name: "Indigo Professional", 
      primary: "#4f46e5",
      secondary: "#6366f1",
      accent: "#818cf8",
      success: "#10b981",
      warning: "#f59e0b", 
      description: "Figma-inspired blue-purple"
    },
    slate: {
      name: "Slate Modern",
      primary: "#1e293b",
      secondary: "#475569", 
      accent: "#8b5cf6",
      success: "#22c55e",
      warning: "#f59e0b",
      description: "Linear-inspired slate + electric purple"
    }
  };

  const currentPalette = colorPalettes[selectedPalette];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Design System Explorer</h1>
        <p className="text-lg text-muted-foreground">
          Let's explore different color palettes, icons, and UX elements together
        </p>
      </div>

      {/* Color Palette Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Choose Color Palette
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(colorPalettes).map(([key, palette]) => (
              <div
                key={key}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedPalette === key ? 'border-primary bg-accent/20' : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setSelectedPalette(key as any)}
              >
                <div className="space-y-3">
                  <h3 className="font-semibold">{palette.name}</h3>
                  <div className="flex gap-2">
                    <div 
                      className="w-8 h-8 rounded"
                      style={{ backgroundColor: palette.primary }}
                    />
                    <div 
                      className="w-8 h-8 rounded"
                      style={{ backgroundColor: palette.secondary }}
                    />
                    <div 
                      className="w-8 h-8 rounded"
                      style={{ backgroundColor: palette.accent }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">{palette.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Live Preview with Selected Palette */}
      <div 
        className="space-y-8 p-6 rounded-xl border-2"
        style={{
          background: `linear-gradient(135deg, ${currentPalette.primary}05 0%, ${currentPalette.secondary}05 100%)`,
          borderColor: `${currentPalette.primary}20`
        }}
      >
        <h2 className="text-2xl font-bold text-center">Live Preview: {currentPalette.name}</h2>

        {/* Button Variations */}
        <Card>
          <CardHeader>
            <CardTitle>Button Styles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button 
                style={{ 
                  backgroundColor: currentPalette.primary, 
                  color: 'white',
                  borderColor: currentPalette.primary
                }}
              >
                Primary Action
              </Button>
              <Button 
                variant="outline"
                style={{ 
                  borderColor: currentPalette.primary,
                  color: currentPalette.primary
                }}
              >
                Secondary Action
              </Button>
              <Button 
                variant="ghost"
                style={{ color: currentPalette.primary }}
              >
                Ghost Button
              </Button>
              <Button 
                style={{ 
                  background: `linear-gradient(135deg, ${currentPalette.primary} 0%, ${currentPalette.secondary} 100%)`,
                  color: 'white',
                  border: 'none'
                }}
              >
                Gradient Button
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Icon Usage Examples */}
        <Card>
          <CardHeader>
            <CardTitle>Line Icons + Colors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center space-y-2">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
                  style={{ backgroundColor: `${currentPalette.primary}15` }}
                >
                  <Brain className="w-6 h-6" style={{ color: currentPalette.primary }} />
                </div>
                <p className="text-sm font-medium">AI Intelligence</p>
              </div>
              
              <div className="text-center space-y-2">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
                  style={{ backgroundColor: `${currentPalette.success}15` }}
                >
                  <Shield className="w-6 h-6" style={{ color: currentPalette.success }} />
                </div>
                <p className="text-sm font-medium">Quality Assurance</p>
              </div>
              
              <div className="text-center space-y-2">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
                  style={{ backgroundColor: `${currentPalette.secondary}15` }}
                >
                  <Workflow className="w-6 h-6" style={{ color: currentPalette.secondary }} />
                </div>
                <p className="text-sm font-medium">Process Builder</p>
              </div>
              
              <div className="text-center space-y-2">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto"
                  style={{ backgroundColor: `${currentPalette.warning}15` }}
                >
                  <TrendingUp className="w-6 h-6" style={{ color: currentPalette.warning }} />
                </div>
                <p className="text-sm font-medium">Analytics</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status Indicators & Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Status Indicators & Badges</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="font-medium">AI Agent Status</h4>
                <div className="flex flex-wrap gap-3">
                  <Badge 
                    className="flex items-center gap-2"
                    style={{ 
                      backgroundColor: `${currentPalette.primary}15`,
                      color: currentPalette.primary,
                      border: `1px solid ${currentPalette.primary}30`
                    }}
                  >
                    <Activity className="w-3 h-3" />
                    Active Processing
                  </Badge>
                  <Badge 
                    className="flex items-center gap-2"
                    style={{ 
                      backgroundColor: `${currentPalette.success}15`,
                      color: currentPalette.success,
                      border: `1px solid ${currentPalette.success}30`
                    }}
                  >
                    <CheckCircle className="w-3 h-3" />
                    98.7% Accuracy
                  </Badge>
                  <Badge 
                    className="flex items-center gap-2"
                    style={{ 
                      backgroundColor: `${currentPalette.warning}15`,
                      color: currentPalette.warning,
                      border: `1px solid ${currentPalette.warning}30`
                    }}
                  >
                    <AlertTriangle className="w-3 h-3" />
                    Review Needed
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Quality Confidence</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>AI Confidence Score</span>
                    <span style={{ color: currentPalette.primary }}>94.7%</span>
                  </div>
                  <Progress 
                    value={94.7} 
                    className="h-2"
                    style={{
                      '--progress-bg': `${currentPalette.primary}20`,
                      '--progress-fg': `linear-gradient(90deg, ${currentPalette.primary} 0%, ${currentPalette.secondary} 100%)`
                    } as any}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards with Different Styles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Glass Morphism Card */}
          <Card 
            className="border-0"
            style={{
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(10px)',
              boxShadow: `0 8px 32px ${currentPalette.primary}20`,
              border: `1px solid ${currentPalette.primary}20`
            }}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database 
                  className="w-5 h-5" 
                  style={{ color: currentPalette.primary }}
                />
                Glass Morphism
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                2.4M Knowledge nodes with backdrop blur effect
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div 
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: currentPalette.success }}
                />
                <span className="text-sm">Real-time updates</span>
              </div>
            </CardContent>
          </Card>

          {/* Gradient Card */}
          <Card 
            className="text-white border-0"
            style={{
              background: `linear-gradient(135deg, ${currentPalette.primary} 0%, ${currentPalette.secondary} 100%)`,
              boxShadow: `0 8px 32px ${currentPalette.primary}40`
            }}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="w-5 h-5" />
                Premium Feature
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">
                Meta-agent orchestration with AI creating AI
              </p>
              <div className="mt-4">
                <div className="text-2xl font-bold">8</div>
                <div className="text-sm opacity-80">Active Agents</div>
              </div>
            </CardContent>
          </Card>

          {/* Simple Clean Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 
                  className="w-5 h-5" 
                  style={{ color: currentPalette.primary }}
                />
                Business Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Time Savings</span>
                  <span 
                    className="text-sm font-semibold"
                    style={{ color: currentPalette.success }}
                  >
                    70%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Cost Reduction</span>
                  <span 
                    className="text-sm font-semibold"
                    style={{ color: currentPalette.success }}
                  >
                    $420K
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Color Harmony Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Color Harmony Analysis: Primary + Green + Orange</CardTitle>
          <p className="text-sm text-muted-foreground">
            See how each primary color works with fixed green (quality) and orange (analytics)
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Enterprise Dashboard Simulation */}
            <div className="space-y-4">
              <h4 className="font-medium">Enterprise Dashboard Harmony Test</h4>
              <div 
                className="p-6 rounded-lg border-2"
                style={{
                  background: `linear-gradient(135deg, ${currentPalette.primary}08 0%, ${currentPalette.secondary}08 100%)`,
                  borderColor: `${currentPalette.primary}20`
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* Primary Color Element */}
                  <div 
                    className="p-4 rounded-lg text-white"
                    style={{ 
                      background: `linear-gradient(135deg, ${currentPalette.primary} 0%, ${currentPalette.secondary} 100%)` 
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-5 h-5" />
                      <span className="font-semibold">AI Intelligence</span>
                    </div>
                    <div className="text-2xl font-bold">94.7%</div>
                    <div className="text-sm opacity-90">Confidence Score</div>
                  </div>

                  {/* Green Quality Element */}
                  <div 
                    className="p-4 rounded-lg text-white"
                    style={{ background: `linear-gradient(135deg, ${currentPalette.success} 0%, #10b981 100%)` }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5" />
                      <span className="font-semibold">Quality Achieved</span>
                    </div>
                    <div className="text-2xl font-bold">98.2%</div>
                    <div className="text-sm opacity-90">Accuracy Rate</div>
                  </div>

                  {/* Orange Analytics Element */}
                  <div 
                    className="p-4 rounded-lg text-white"
                    style={{ background: `linear-gradient(135deg, ${currentPalette.warning} 0%, #ea580c 100%)` }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5" />
                      <span className="font-semibold">Optimization</span>
                    </div>
                    <div className="text-2xl font-bold">+2.3%</div>
                    <div className="text-sm opacity-90">Monthly Growth</div>
                  </div>
                </div>

                {/* Combined Status Bar */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Badge 
                    className="flex items-center gap-2"
                    style={{ 
                      backgroundColor: `${currentPalette.primary}15`,
                      color: currentPalette.primary,
                      border: `1px solid ${currentPalette.primary}30`
                    }}
                  >
                    <Activity className="w-3 h-3" />
                    AI Active
                  </Badge>
                  <Badge 
                    className="flex items-center gap-2"
                    style={{ 
                      backgroundColor: `${currentPalette.success}15`,
                      color: currentPalette.success,
                      border: `1px solid ${currentPalette.success}30`
                    }}
                  >
                    <CheckCircle className="w-3 h-3" />
                    Quality Met
                  </Badge>
                  <Badge 
                    className="flex items-center gap-2"
                    style={{ 
                      backgroundColor: `${currentPalette.warning}15`,
                      color: currentPalette.warning,
                      border: `1px solid ${currentPalette.warning}30`
                    }}
                  >
                    <AlertTriangle className="w-3 h-3" />
                    Review Suggested
                  </Badge>
                </div>
              </div>
            </div>

            {/* Harmony Rating */}
            <div className="space-y-4">
              <h4 className="font-medium">Visual Harmony Assessment for {currentPalette.name}</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Color Wheel Analysis */}
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium mb-2">Color Theory</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: currentPalette.primary }}
                      />
                      <span>Primary</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: currentPalette.success }}
                      />
                      <span>Success (Fixed)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: currentPalette.warning }}
                      />
                      <span>Warning (Fixed)</span>
                    </div>
                  </div>
                </div>

                {/* Enterprise Feel */}
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium mb-2">Enterprise Feel</h5>
                  <div className="text-sm space-y-1">
                    {selectedPalette === 'purple' && (
                      <>
                        <div className="text-green-600">✓ Sophisticated authority</div>
                        <div className="text-green-600">✓ Complements green well</div>
                        <div className="text-green-600">✓ Professional with orange</div>
                      </>
                    )}
                    {selectedPalette === 'indigo' && (
                      <>
                        <div className="text-green-600">✓ Tech-forward feel</div>
                        <div className="text-green-600">✓ Good with green</div>
                        <div className="text-orange-500">~ Orange creates energy</div>
                      </>
                    )}
                    {selectedPalette === 'slate' && (
                      <>
                        <div className="text-green-600">✓ Modern minimal</div>
                        <div className="text-green-600">✓ Excellent with green</div>
                        <div className="text-green-600">✓ Orange provides warmth</div>
                      </>
                    )}
                    {selectedPalette === 'current' && (
                      <>
                        <div className="text-orange-500">~ Traditional approach</div>
                        <div className="text-orange-500">~ Less distinct from green</div>
                        <div className="text-green-600">✓ Safe with orange</div>
                      </>
                    )}
                  </div>
                </div>

                {/* Accessibility */}
                <div className="p-4 border rounded-lg">
                  <h5 className="font-medium mb-2">Accessibility</h5>
                  <div className="text-sm space-y-1">
                    <div className="text-green-600">✓ High contrast ratios</div>
                    <div className="text-green-600">✓ Color-blind friendly</div>
                    <div className="text-green-600">✓ Clear differentiation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Decision Helper */}
      <Card>
        <CardHeader>
          <CardTitle>Which harmony do you prefer?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p>Switch between palettes above to see how each primary color harmonizes with the fixed green (quality) and orange (analytics) colors.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Consider the harmony:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• How well do all three colors work together?</li>
                  <li>• Does it feel professional and trustworthy?</li>
                  <li>• Can you easily distinguish the different meanings?</li>
                  <li>• Which feels most "enterprise AI intelligence"?</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Next we'll explore:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Typography and spacing refinements</li>
                  <li>• Animation and interaction patterns</li>
                  <li>• Glass morphism intensity</li>
                  <li>• Icon styling variations</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}