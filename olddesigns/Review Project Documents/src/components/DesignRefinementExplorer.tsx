import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Slider } from "./ui/slider";
import { 
  Brain, 
  Workflow, 
  Shield, 
  TrendingUp,
  Activity,
  CheckCircle,
  AlertTriangle,
  Database,
  Network,
  Settings,
  Palette,
  Type,
  Layers,
  Zap
} from "lucide-react";

export function DesignRefinementExplorer() {
  const [activeSection, setActiveSection] = useState<'fonts' | 'hierarchy' | 'typography' | 'animations' | 'glass' | 'shadows' | 'spacing'>('hierarchy');
  
  // Font family settings
  const [selectedFont, setSelectedFont] = useState<'inter' | 'system' | 'roboto' | 'geist'>('inter');
  
  // Typography hierarchy settings - ENTERPRISE OPTIMIZED
  const [h1Size, setH1Size] = useState(28);     // Keep: Perfect for dashboard headers
  const [h1Weight, setH1Weight] = useState(600); // Keep: Good authority
  const [h2Size, setH2Size] = useState(22);      // UPGRADED: Better for dense interfaces
  const [h2Weight, setH2Weight] = useState(500); // Keep: Good contrast
  const [bodySize, setBodySize] = useState(16);  // Keep: Ideal reading size
  const [bodyWeight, setBodyWeight] = useState(400); // Keep: Good readability
  const [supportSize, setSupportSize] = useState(14); // Keep: Good for metadata
  const [supportWeight, setSupportWeight] = useState(400); // Keep: Subtle
  
  // Typography settings
  const [fontWeight, setFontWeight] = useState(500);
  const [headingScale, setHeadingScale] = useState(1.2);
  const [lineHeight, setLineHeight] = useState(1.5);
  
  // Animation settings - ENTERPRISE OPTIMIZED
  const [transitionSpeed, setTransitionSpeed] = useState(250); // FASTER: More responsive
  const [hoverLift, setHoverLift] = useState(1);               // SUBTLER: More professional
  const [pulseIntensity, setPulseIntensity] = useState(35);    // REDUCED: Less distracting
  
  // Glass morphism settings - ENTERPRISE OPTIMIZED
  const [blurAmount, setBlurAmount] = useState(7);           // REDUCED: More professional
  const [backgroundOpacity, setBackgroundOpacity] = useState(92); // INCREASED: More solid
  const [borderOpacity, setBorderOpacity] = useState(18);    // REDUCED: More subtle
  
  // Shadow settings
  const [shadowIntensity, setShadowIntensity] = useState(25);
  const [shadowSpread, setShadowSpread] = useState(8);
  const [gradientShadow, setGradientShadow] = useState(true);
  
  // Spacing settings - ENTERPRISE OPTIMIZED
  const [componentSpacing, setComponentSpacing] = useState(22); // TIGHTER: More efficient
  const [cardPadding, setCardPadding] = useState(22);          // TIGHTER: Less wasteful
  const [iconSize, setIconSize] = useState(19);               // OPTIMAL: Clear but not overwhelming

  const purplePalette = {
    primary: "#670945",
    secondary: "#8b2c7a", 
    accent: "#a855a7",
    success: "#14b8a6",
    warning: "#f59e0b"
  };

  const fontFamilies = {
    inter: {
      name: "Inter",
      stack: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      description: "Modern, highly legible, enterprise standard"
    },
    system: {
      name: "System",
      stack: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      description: "Native system fonts, familiar & fast"
    },
    roboto: {
      name: "Roboto",
      stack: "Roboto, -apple-system, BlinkMacSystemFont, sans-serif",
      description: "Google's design language, clean & geometric"
    },
    geist: {
      name: "Geist",
      stack: "'Geist Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      description: "Vercel's modern typeface, tech-forward"
    }
  };

  const sections = [
    { id: 'fonts', name: 'Font Family', icon: Type },
    { id: 'hierarchy', name: 'Typography Hierarchy', icon: Type },
    { id: 'typography', name: 'Typography & Sizing', icon: Type },
    { id: 'animations', name: 'Animations & Interactions', icon: Zap },
    { id: 'glass', name: 'Glass Morphism', icon: Layers },
    { id: 'shadows', name: 'Shadows & Depth', icon: Database },
    { id: 'spacing', name: 'Spacing & Layout', icon: Settings }
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 
          className="text-2xl font-medium" 
          style={{ 
            color: purplePalette.primary,
            fontFamily: fontFamilies[selectedFont].stack
          }}
        >
          Purple Intelligence - Design Refinement
        </h1>
        <p 
          className="text-base text-muted-foreground"
          style={{ fontFamily: fontFamilies[selectedFont].stack }}
        >
          Let's choose fonts first, then fine-tune typography, animations, effects, and spacing
        </p>
      </div>

      {/* Section Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" style={{ color: purplePalette.primary }} />
            Choose What to Refine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    activeSection === section.id 
                      ? 'border-primary bg-accent/20' 
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setActiveSection(section.id as any)}
                >
                  <div className="text-center space-y-2">
                    <Icon 
                      className="w-8 h-8 mx-auto" 
                      style={{ 
                        color: activeSection === section.id ? purplePalette.primary : '#6b7280'
                      }} 
                    />
                    <h3 className="font-medium text-sm">{section.name}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Controls Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Controls */}
        <Card>
          <CardHeader>
            <CardTitle>
              {sections.find(s => s.id === activeSection)?.name} Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {activeSection === 'fonts' && (
              <>
                <div className="space-y-4">
                  <label className="text-sm font-medium">Choose Font Family</label>
                  <div className="space-y-3">
                    {Object.entries(fontFamilies).map(([key, font]) => (
                      <div
                        key={key}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedFont === key 
                            ? 'border-primary bg-accent/20' 
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedFont(key as any)}
                      >
                        <div className="space-y-2">
                          <div 
                            className="font-semibold text-lg"
                            style={{ fontFamily: font.stack }}
                          >
                            {font.name}
                          </div>
                          <div 
                            className="text-sm text-muted-foreground"
                            style={{ fontFamily: font.stack }}
                          >
                            {font.description}
                          </div>
                          <div 
                            className="text-xs text-muted-foreground font-mono"
                          >
                            Sample: AI Intelligence Platform Enterprise Quality
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Enterprise Considerations</label>
                  <div className="text-sm space-y-2 text-muted-foreground">
                    <div><strong>Inter:</strong> Most legible, used by GitHub, Figma, Stripe</div>
                    <div><strong>System:</strong> Familiar, loads instantly, OS-optimized</div>
                    <div><strong>Roboto:</strong> Google's standard, very readable</div>
                    <div><strong>Geist:</strong> Modern tech aesthetic, premium feel</div>
                  </div>
                </div>
              </>
            )}

            {activeSection === 'hierarchy' && (
              <>
                <div className="space-y-4">
                  <h4 className="font-medium text-base mb-3">Visual Hierarchy Settings</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Create clear visual organization so users can quickly scan and understand content importance.
                  </p>
                  
                  {/* H1 Primary Heading */}
                  <div className="space-y-3 p-3 border rounded-lg">
                    <label className="text-sm font-medium">H1 - Primary Heading</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Size:</label>
                        <Slider
                          value={[h1Size]}
                          onValueChange={(value) => setH1Size(value[0])}
                          min={20}
                          max={36}
                          step={2}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{h1Size}px</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Weight:</label>
                        <Slider
                          value={[h1Weight]}
                          onValueChange={(value) => setH1Weight(value[0])}
                          min={400}
                          max={700}
                          step={100}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{h1Weight}</span>
                      </div>
                    </div>
                  </div>

                  {/* H2 Secondary Heading */}
                  <div className="space-y-3 p-3 border rounded-lg">
                    <label className="text-sm font-medium">H2 - Secondary Heading</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Size:</label>
                        <Slider
                          value={[h2Size]}
                          onValueChange={(value) => setH2Size(value[0])}
                          min={16}
                          max={28}
                          step={2}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{h2Size}px</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Weight:</label>
                        <Slider
                          value={[h2Weight]}
                          onValueChange={(value) => setH2Weight(value[0])}
                          min={400}
                          max={600}
                          step={100}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{h2Weight}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="space-y-3 p-3 border rounded-lg">
                    <label className="text-sm font-medium">Body - Main Content</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Size:</label>
                        <Slider
                          value={[bodySize]}
                          onValueChange={(value) => setBodySize(value[0])}
                          min={14}
                          max={18}
                          step={1}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{bodySize}px</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Weight:</label>
                        <Slider
                          value={[bodyWeight]}
                          onValueChange={(value) => setBodyWeight(value[0])}
                          min={300}
                          max={500}
                          step={100}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{bodyWeight}</span>
                      </div>
                    </div>
                  </div>

                  {/* Supporting Text */}
                  <div className="space-y-3 p-3 border rounded-lg">
                    <label className="text-sm font-medium">Support - Labels & Meta</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Size:</label>
                        <Slider
                          value={[supportSize]}
                          onValueChange={(value) => setSupportSize(value[0])}
                          min={12}
                          max={16}
                          step={1}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{supportSize}px</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="text-xs w-12">Weight:</label>
                        <Slider
                          value={[supportWeight]}
                          onValueChange={(value) => setSupportWeight(value[0])}
                          min={300}
                          max={500}
                          step={100}
                          className="flex-1"
                        />
                        <span className="text-xs w-8">{supportWeight}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                  <h5 className="text-sm font-medium mb-2">Enterprise AI Platform Best Practices</h5>
                  <ul className="text-xs space-y-1 text-muted-foreground">
                    <li>• H1 (28px): Dashboard section headers, primary UI areas</li>
                    <li>• H2 (22px): Component titles, data table headers</li>
                    <li>• Body (16px): Annotation content, descriptions, metrics</li>
                    <li>• Support (14px): Labels, timestamps, metadata</li>
                    <li>• Weight contrast creates scannable interfaces for data work</li>
                    <li>• These sizes work well for long annotation sessions</li>
                  </ul>
                </div>
              </>
            )}

            {activeSection === 'typography' && (
              <>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Heading Font Weight</label>
                  <Slider
                    value={[fontWeight]}
                    onValueChange={(value) => setFontWeight(value[0])}
                    min={400}
                    max={800}
                    step={100}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {fontWeight} (Normal=400, Medium=500, Bold=700)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Heading Size Scale</label>
                  <Slider
                    value={[headingScale]}
                    onValueChange={(value) => setHeadingScale(value[0])}
                    min={1.2}
                    max={2.0}
                    step={0.1}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {headingScale}x (Conservative=1.2, Bold=1.8)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Line Height</label>
                  <Slider
                    value={[lineHeight]}
                    onValueChange={(value) => setLineHeight(value[0])}
                    min={1.2}
                    max={1.8}
                    step={0.1}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {lineHeight} (Tight=1.2, Relaxed=1.6)
                  </div>
                </div>
              </>
            )}

            {activeSection === 'animations' && (
              <>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Transition Speed (ms)</label>
                  <Slider
                    value={[transitionSpeed]}
                    onValueChange={(value) => setTransitionSpeed(value[0])}
                    min={150}
                    max={600}
                    step={50}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {transitionSpeed}ms (Enterprise=250, Smooth=400)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Hover Lift (px)</label>
                  <Slider
                    value={[hoverLift]}
                    onValueChange={(value) => setHoverLift(value[0])}
                    min={0}
                    max={8}
                    step={1}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {hoverLift}px (Professional=1, Playful=4)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">AI Pulse Intensity (%)</label>
                  <Slider
                    value={[pulseIntensity]}
                    onValueChange={(value) => setPulseIntensity(value[0])}
                    min={10}
                    max={100}
                    step={10}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {pulseIntensity}% (Enterprise=35, Gaming=80)
                  </div>
                </div>
              </>
            )}

            {activeSection === 'glass' && (
              <>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Backdrop Blur (px)</label>
                  <Slider
                    value={[blurAmount]}
                    onValueChange={(value) => setBlurAmount(value[0])}
                    min={4}
                    max={20}
                    step={2}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {blurAmount}px (Professional=7, Artistic=16)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Background Opacity (%)</label>
                  <Slider
                    value={[backgroundOpacity]}
                    onValueChange={(value) => setBackgroundOpacity(value[0])}
                    min={60}
                    max={95}
                    step={5}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {backgroundOpacity}% (Enterprise=92, Artistic=70)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Border Opacity (%)</label>
                  <Slider
                    value={[borderOpacity]}
                    onValueChange={(value) => setBorderOpacity(value[0])}
                    min={10}
                    max={40}
                    step={5}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {borderOpacity}% (Subtle=15, Visible=30)
                  </div>
                </div>
              </>
            )}

            {activeSection === 'shadows' && (
              <>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Shadow Intensity (%)</label>
                  <Slider
                    value={[shadowIntensity]}
                    onValueChange={(value) => setShadowIntensity(value[0])}
                    min={10}
                    max={50}
                    step={5}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {shadowIntensity}% (Light=15, Deep=40)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Shadow Spread (px)</label>
                  <Slider
                    value={[shadowSpread]}
                    onValueChange={(value) => setShadowSpread(value[0])}
                    min={4}
                    max={16}
                    step={2}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {shadowSpread}px (Tight=6, Wide=12)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Purple Gradient Shadows</label>
                  <Button
                    variant={gradientShadow ? "default" : "outline"}
                    onClick={() => setGradientShadow(!gradientShadow)}
                    className="w-full"
                  >
                    {gradientShadow ? "Enabled" : "Disabled"}
                  </Button>
                  <div className="text-xs text-muted-foreground">
                    Purple-tinted shadows for intelligence branding
                  </div>
                </div>
              </>
            )}

            {activeSection === 'spacing' && (
              <>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Component Spacing (px)</label>
                  <Slider
                    value={[componentSpacing]}
                    onValueChange={(value) => setComponentSpacing(value[0])}
                    min={16}
                    max={48}
                    step={4}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {componentSpacing}px (Efficient=22, Spacious=40)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Card Padding (px)</label>
                  <Slider
                    value={[cardPadding]}
                    onValueChange={(value) => setCardPadding(value[0])}
                    min={16}
                    max={40}
                    step={4}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {cardPadding}px (Enterprise=22, Generous=32)
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Icon Size (px)</label>
                  <Slider
                    value={[iconSize]}
                    onValueChange={(value) => setIconSize(value[0])}
                    min={16}
                    max={32}
                    step={2}
                  />
                  <div className="text-xs text-muted-foreground">
                    Current: {iconSize}px (Enterprise=19, Large=28)
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Right: Live Preview */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div 
                className="space-y-6"
                style={{ gap: `${componentSpacing}px` }}
              >
                {/* Typography Preview */}
                <div style={{ fontFamily: fontFamilies[selectedFont].stack }}>
                  {/* Hierarchy Preview */}
                  {activeSection === 'hierarchy' && (
                    <div className="space-y-6">
                      <div className="p-4 border rounded-lg bg-muted/30">
                        <h4 className="font-medium mb-4">Typography Hierarchy Preview</h4>
                        <div className="space-y-4">
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">H1 - Primary Heading</div>
                            <h1 
                              style={{ 
                                fontSize: `${h1Size}px`,
                                fontWeight: h1Weight,
                                lineHeight: 1.3,
                                color: purplePalette.primary,
                                margin: 0
                              }}
                            >
                              Intelligence Infrastructure for AI Development
                            </h1>
                          </div>
                          
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">H2 - Secondary Heading</div>
                            <h2 
                              style={{ 
                                fontSize: `${h2Size}px`,
                                fontWeight: h2Weight,
                                lineHeight: 1.4,
                                margin: 0
                              }}
                            >
                              Meta-Agentic Orchestration with 8 AI Agents
                            </h2>
                          </div>
                          
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Body - Main Content</div>
                            <p 
                              style={{ 
                                fontSize: `${bodySize}px`,
                                fontWeight: bodyWeight,
                                lineHeight: 1.6,
                                margin: 0
                              }}
                            >
                              Transform data annotation from manual labor into strategic AI development advantage with 98% accuracy at enterprise scale. Our platform delivers 70% time reduction and $420K savings.
                            </p>
                          </div>
                          
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Support - Labels & Meta</div>
                            <div 
                              style={{ 
                                fontSize: `${supportSize}px`,
                                fontWeight: supportWeight,
                                lineHeight: 1.5,
                                color: '#6b7280',
                                margin: 0
                              }}
                            >
                              Business Goals: Knowledge Graph • Workflow Intelligence • Quality Assurance
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Hierarchy Assessment */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 border rounded-lg">
                          <h5 className="text-sm font-medium mb-2">Visual Contrast</h5>
                          <div className="space-y-1 text-xs">
                            <div>H1 vs Body: {((h1Size / bodySize) * 100 - 100).toFixed(0)}% larger</div>
                            <div>H2 vs Body: {((h2Size / bodySize) * 100 - 100).toFixed(0)}% larger</div>
                            <div>Weight Range: {h1Weight - Math.min(bodyWeight, supportWeight)}</div>
                          </div>
                        </div>
                        <div className="p-3 border rounded-lg">
                          <h5 className="text-sm font-medium mb-2">Hierarchy Quality</h5>
                          <div className="space-y-1 text-xs">
                            <div className={h1Size / bodySize >= 1.5 ? "text-green-600" : "text-orange-500"}>
                              ✓ {h1Size / bodySize >= 1.5 ? "Good" : "Weak"} H1 contrast
                            </div>
                            <div className={h2Size / bodySize >= 1.25 ? "text-green-600" : "text-orange-500"}>
                              ✓ {h2Size / bodySize >= 1.25 ? "Good" : "Weak"} H2 contrast
                            </div>
                            <div className={h1Weight > bodyWeight ? "text-green-600" : "text-orange-500"}>
                              ✓ {h1Weight > bodyWeight ? "Good" : "Weak"} weight hierarchy
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Regular Typography Preview */}
                  {activeSection !== 'hierarchy' && (
                    <>
                      <h1 
                        style={{ 
                          fontSize: `${h1Size}px`,
                          fontWeight: h1Weight,
                          lineHeight: 1.3,
                          color: purplePalette.primary
                        }}
                      >
                        AI Intelligence Platform
                      </h1>
                      <h2 
                        style={{ 
                          fontSize: `${h2Size}px`,
                          fontWeight: h2Weight,
                          lineHeight: 1.4
                        }}
                      >
                        Enterprise Quality Assurance
                      </h2>
                      <p style={{ 
                        fontSize: `${bodySize}px`,
                        fontWeight: bodyWeight,
                        lineHeight: 1.6
                      }}>
                        Transform your annotation workflows with 98% accuracy and real-time AI intelligence.
                      </p>
                    </>
                  )}
                  
                  {/* Font Family Preview */}
                  {activeSection === 'fonts' && (
                    <div className="mt-6 p-4 border rounded-lg bg-muted/30">
                      <h4 className="font-medium mb-3">Font Specimen: {fontFamilies[selectedFont].name}</h4>
                      <div className="space-y-3">
                        <div style={{ fontSize: '24px', fontWeight: 600 }}>
                          Intelligence Infrastructure for AI Development
                        </div>
                        <div style={{ fontSize: '18px', fontWeight: 500 }}>
                          Meta-Agentic Orchestration with 8 AI Agents
                        </div>
                        <div style={{ fontSize: '16px', fontWeight: 400 }}>
                          Transform data annotation from manual labor into strategic AI development advantage with 98% accuracy at enterprise scale.
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: 400 }}>
                          Business Goals: 70% time reduction • $420K savings • 3x throughput improvements
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          Knowledge Graph • Workflow Intelligence • Quality Assurance
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Interactive Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Glass Morphism Card */}
                  <div
                    className="border rounded-lg transition-all cursor-pointer"
                    style={{
                      background: `rgba(255, 255, 255, ${backgroundOpacity / 100})`,
                      backdropFilter: `blur(${blurAmount}px)`,
                      border: `1px solid rgba(103, 9, 69, ${borderOpacity / 100})`,
                      boxShadow: gradientShadow 
                        ? `0 ${shadowSpread}px 32px rgba(103, 9, 69, ${shadowIntensity / 100})`
                        : `0 ${shadowSpread}px 32px rgba(0, 0, 0, ${shadowIntensity / 100})`,
                      padding: `${cardPadding}px`,
                      transitionDuration: `${transitionSpeed}ms`,
                      transform: 'translateY(0px)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = `translateY(-${hoverLift}px)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0px)';
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Database 
                        style={{ 
                          color: purplePalette.primary,
                          width: `${iconSize}px`,
                          height: `${iconSize}px`
                        }} 
                      />
                      <h3 
                        style={{ 
                          fontSize: `${h2Size}px`,
                          fontWeight: h2Weight,
                          lineHeight: 1.4,
                          fontFamily: fontFamilies[selectedFont].stack
                        }}
                      >
                        Knowledge Graph
                      </h3>
                    </div>
                    <p style={{ 
                      fontSize: `${bodySize}px`,
                      fontWeight: bodyWeight,
                      lineHeight: 1.6,
                      fontFamily: fontFamilies[selectedFont].stack
                    }}>
                      2.4M capacity system with intelligent connections
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <div 
                        className="rounded-full animate-pulse"
                        style={{ 
                          backgroundColor: purplePalette.success,
                          width: '8px',
                          height: '8px',
                          opacity: pulseIntensity / 100
                        }}
                      />
                      <span className="text-sm">Real-time learning</span>
                    </div>
                  </div>

                  {/* Gradient Card */}
                  <div
                    className="text-white rounded-lg transition-all cursor-pointer"
                    style={{
                      background: `linear-gradient(135deg, ${purplePalette.primary} 0%, ${purplePalette.secondary} 100%)`,
                      boxShadow: gradientShadow 
                        ? `0 ${shadowSpread}px 32px rgba(103, 9, 69, ${shadowIntensity / 100 + 0.2})`
                        : `0 ${shadowSpread}px 32px rgba(0, 0, 0, ${shadowIntensity / 100})`,
                      padding: `${cardPadding}px`,
                      transitionDuration: `${transitionSpeed}ms`,
                      transform: 'translateY(0px)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = `translateY(-${hoverLift}px)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0px)';
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Brain 
                        style={{ 
                          width: `${iconSize}px`,
                          height: `${iconSize}px`
                        }} 
                      />
                      <h3 
                        style={{ 
                          fontSize: `${h2Size}px`,
                          fontWeight: h2Weight,
                          lineHeight: 1.4,
                          fontFamily: fontFamilies[selectedFont].stack
                        }}
                      >
                        AI Orchestration
                      </h3>
                    </div>
                    <div style={{ fontSize: `${headingScale * 1.8}rem`, fontWeight: 700 }}>
                      8
                    </div>
                    <p style={{ 
                      fontSize: `${bodySize}px`,
                      fontWeight: bodyWeight,
                      lineHeight: 1.6,
                      opacity: 0.9,
                      fontFamily: fontFamilies[selectedFont].stack
                    }}>
                      Meta-agents creating intelligent workflows
                    </p>
                  </div>
                </div>

                {/* Status Badges */}
                <div className="flex flex-wrap gap-3">
                  <Badge 
                    className="flex items-center gap-2 transition-all"
                    style={{ 
                      backgroundColor: `${purplePalette.primary}15`,
                      color: purplePalette.primary,
                      border: `1px solid ${purplePalette.primary}30`,
                      padding: `${cardPadding / 3}px ${cardPadding / 2}px`,
                      transitionDuration: `${transitionSpeed}ms`
                    }}
                  >
                    <Activity style={{ width: `${iconSize * 0.75}px`, height: `${iconSize * 0.75}px` }} />
                    AI Processing
                  </Badge>
                  
                  <Badge 
                    className="flex items-center gap-2 transition-all"
                    style={{ 
                      backgroundColor: `${purplePalette.success}15`,
                      color: purplePalette.success,
                      border: `1px solid ${purplePalette.success}30`,
                      padding: `${cardPadding / 3}px ${cardPadding / 2}px`,
                      transitionDuration: `${transitionSpeed}ms`
                    }}
                  >
                    <CheckCircle style={{ width: `${iconSize * 0.75}px`, height: `${iconSize * 0.75}px` }} />
                    98.7% Accuracy
                  </Badge>
                  
                  <Badge 
                    className="flex items-center gap-2 transition-all"
                    style={{ 
                      backgroundColor: `${purplePalette.warning}15`,
                      color: purplePalette.warning,
                      border: `1px solid ${purplePalette.warning}30`,
                      padding: `${cardPadding / 3}px ${cardPadding / 2}px`,
                      transitionDuration: `${transitionSpeed}ms`
                    }}
                  >
                    <AlertTriangle style={{ width: `${iconSize * 0.75}px`, height: `${iconSize * 0.75}px` }} />
                    Optimization Available
                  </Badge>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Quality Confidence</span>
                    <span style={{ color: purplePalette.primary }}>94.7%</span>
                  </div>
                  <div 
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: `${purplePalette.primary}20` }}
                  >
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{
                        width: '94.7%',
                        background: `linear-gradient(90deg, ${purplePalette.primary} 0%, ${purplePalette.secondary} 100%)`,
                        transitionDuration: `${transitionSpeed}ms`
                      }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Current Settings Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="font-medium">Typography</div>
                  <div className="text-muted-foreground">Font: {fontFamilies[selectedFont].name}</div>
                  <div className="text-muted-foreground">H1: {h1Size}px/{h1Weight}</div>
                  <div className="text-muted-foreground">H2: {h2Size}px/{h2Weight}</div>
                  <div className="text-muted-foreground">Body: {bodySize}px/{bodyWeight}</div>
                  <div className="text-muted-foreground">Support: {supportSize}px/{supportWeight}</div>
                </div>
                <div>
                  <div className="font-medium">Animations</div>
                  <div className="text-muted-foreground">Speed: {transitionSpeed}ms</div>
                  <div className="text-muted-foreground">Hover: {hoverLift}px</div>
                  <div className="text-muted-foreground">Pulse: {pulseIntensity}%</div>
                </div>
                <div>
                  <div className="font-medium">Glass Effect</div>
                  <div className="text-muted-foreground">Blur: {blurAmount}px</div>
                  <div className="text-muted-foreground">Opacity: {backgroundOpacity}%</div>
                  <div className="text-muted-foreground">Border: {borderOpacity}%</div>
                </div>
                <div>
                  <div className="font-medium">Shadows</div>
                  <div className="text-muted-foreground">Intensity: {shadowIntensity}%</div>
                  <div className="text-muted-foreground">Spread: {shadowSpread}px</div>
                  <div className="text-muted-foreground">Purple: {gradientShadow ? 'Yes' : 'No'}</div>
                </div>
                <div>
                  <div className="font-medium">Spacing</div>
                  <div className="text-muted-foreground">Components: {componentSpacing}px</div>
                  <div className="text-muted-foreground">Cards: {cardPadding}px</div>
                  <div className="text-muted-foreground">Icons: {iconSize}px</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enterprise Optimization Rationale */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" style={{ color: purplePalette.success }} />
            Enterprise Optimization Applied
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <p className="text-muted-foreground">
              The current settings have been optimized for your <strong>enterprise AI intelligence platform</strong> based on best practices for data annotation interfaces and long-session professional tools.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Typography */}
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Type className="w-4 h-4" style={{ color: purplePalette.primary }} />
                  Typography
                </h4>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <div><strong>H2 → 22px:</strong> Better for dense data tables</div>
                  <div><strong>Inter font:</strong> Maximum legibility for annotation</div>
                  <div><strong>Weight contrast:</strong> Quick visual scanning</div>
                </div>
              </div>

              {/* Animations */}
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4" style={{ color: purplePalette.primary }} />
                  Animations
                </h4>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <div><strong>250ms speed:</strong> Responsive feel</div>
                  <div><strong>1px lift:</strong> Subtle professionalism</div>
                  <div><strong>35% pulse:</strong> Noticeable but not distracting</div>
                </div>
              </div>

              {/* Glass Effect */}
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4" style={{ color: purplePalette.primary }} />
                  Glass Effect
                </h4>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <div><strong>7px blur:</strong> Sophisticated not gimmicky</div>
                  <div><strong>92% opacity:</strong> Solid and trustworthy</div>
                  <div><strong>18% border:</strong> Subtle definition</div>
                </div>
              </div>

              {/* Spacing */}
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Settings className="w-4 h-4" style={{ color: purplePalette.primary }} />
                  Spacing
                </h4>
                <div className="text-sm space-y-1 text-muted-foreground">
                  <div><strong>22px spacing:</strong> Efficient screen usage</div>
                  <div><strong>22px padding:</strong> Comfortable not wasteful</div>
                  <div><strong>19px icons:</strong> Clear but not overwhelming</div>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-muted/30">
              <h4 className="font-medium mb-2">Why These Settings Work for AI Intelligence Platforms:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong>Long Session Comfort:</strong>
                  <ul className="mt-1 space-y-1">
                    <li>• Reduced eye strain with optimized contrast</li>
                    <li>• Efficient use of screen real estate</li>
                    <li>• Professional animations that don't distract</li>
                  </ul>
                </div>
                <div>
                  <strong>Enterprise Trust:</strong>
                  <ul className="mt-1 space-y-1">
                    <li>• Subtle effects that build credibility</li>
                    <li>• Clear hierarchy for rapid scanning</li>
                    <li>• Responsive feel that suggests quality</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Perfect! What feels right to you?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p>You can still fine-tune any of these settings using the controls above. The current values are optimized for enterprise AI interfaces, but personal preference is important too!</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Test the current settings:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Does the typography feel scannable for data work?</li>
                  <li>• Are the animations professional and responsive?</li>
                  <li>• Does the glass effect add sophistication?</li>
                  <li>• Is the spacing efficient for dense interfaces?</li>
                  <li>• Does it feel trustworthy for enterprise use?</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Ready for real implementation:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Enterprise dashboard with these settings</li>
                  <li>• Data annotation interface design</li>
                  <li>• AI agent orchestration panels</li>
                  <li>• Knowledge graph visualization</li>
                  <li>• Quality metrics and business KPIs</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}