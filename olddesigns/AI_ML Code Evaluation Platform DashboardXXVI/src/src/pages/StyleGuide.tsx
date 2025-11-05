/**
 * Comprehensive Style Guide Component
 * 
 * Living documentation for the AI/ML Code Evaluation Platform design system.
 * Demonstrates proper usage of all design tokens, components, and patterns.
 */

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Switch } from '../../components/ui/switch';
import { Slider } from '../../components/ui/slider';
import { Progress } from '../../components/ui/progress';
import { Separator } from '../../components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  theme, 
  getTextClass, 
  getColorClass, 
  getButtonClasses, 
  getSpacingClass 
} from '../lib/theme';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Info, 
  Sparkles, 
  Zap, 
  TrendingUp,
  Code,
  Palette,
  Type,
  Layout,
  Settings,
  Eye
} from 'lucide-react';

export default function StyleGuide() {
  const [progressValue, setProgressValue] = React.useState(33);

  const colorPairs = [
    { name: 'Primary', color: 'primary', description: 'Main brand blue for CTAs and primary actions' },
    { name: 'Accent', color: 'accent', description: 'Secondary brand blue for highlights and accents' },
    { name: 'Success', color: 'success', description: 'Green for positive states and confirmations' },
    { name: 'Warning', color: 'warning', description: 'Yellow for cautions and intermediate states' },
    { name: 'Destructive', color: 'destructive', description: 'Red for errors and destructive actions' },
    { name: 'Foreground', color: 'foreground', description: 'Primary text color (inverts in dark mode)' },
    { name: 'Muted', color: 'muted', description: 'Secondary text and subtle borders' },
    { name: 'Background', color: 'background', description: 'Primary background (inverts in dark mode)' }
  ];

  const typographyExamples = [
    { size: 'xl', weight: 'semibold', usage: 'Page Headers', example: 'AI Model Performance Dashboard' },
    { size: 'lg', weight: 'medium', usage: 'Section Headers', example: 'Cost Analysis Overview' },
    { size: 'base', weight: 'medium', usage: 'Card Titles', example: 'Model Comparison Results' },
    { size: 'base', weight: 'normal', usage: 'Body Text', example: 'This evaluation compares response quality across different AI models using standardized benchmarks.' },
    { size: 'sm', weight: 'medium', usage: 'Labels & Buttons', example: 'Start Evaluation' },
    { size: 'sm', weight: 'normal', usage: 'Secondary Text', example: 'Last updated 2 hours ago' },
    { size: 'xs', weight: 'normal', usage: 'Captions & Metadata', example: 'GPT-4 • $0.03/1K tokens' }
  ];

  const buttonExamples = [
    { label: 'Start Project', variant: 'primary', icon: Sparkles },
    { label: 'View Results', variant: 'secondary', icon: Eye },
    { label: 'Export Data', variant: 'outline', icon: TrendingUp },
    { label: 'Configure', variant: 'ghost', icon: Settings },
    { label: 'Delete Model', variant: 'destructive', icon: XCircle }
  ];

  const badgeExamples = [
    { label: 'Running', color: 'success', description: 'Active processes' },
    { label: 'Pending', color: 'warning', description: 'Waiting states' },
    { label: 'Failed', color: 'destructive', description: 'Error states' },
    { label: 'GPT-4', color: 'primary', description: 'Model indicators' },
    { label: 'Premium', color: 'accent', description: 'Feature flags' }
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <h1 className={`${getTextClass('xl', 'semibold')} ${getColorClass('foreground', 'text')}`}>
          Design System Style Guide
        </h1>
        <p className={`${getTextClass('base')} ${getColorClass('muted', 'text')}`}>
          Living documentation for maintaining clean, consistent design across all platform components
        </p>
      </div>

      <Tabs defaultValue="colors" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="colors" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Colors
          </TabsTrigger>
          <TabsTrigger value="typography" className="flex items-center gap-2">
            <Type className="h-4 w-4" />
            Typography
          </TabsTrigger>
          <TabsTrigger value="components" className="flex items-center gap-2">
            <Layout className="h-4 w-4" />
            Components
          </TabsTrigger>
          <TabsTrigger value="patterns" className="flex items-center gap-2">
            <Code className="h-4 w-4" />
            Patterns
          </TabsTrigger>
          <TabsTrigger value="principles" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Principles
          </TabsTrigger>
          <TabsTrigger value="usage" className="flex items-center gap-2">
            <Info className="h-4 w-4" />
            Usage
          </TabsTrigger>
        </TabsList>

        {/* Colors Tab */}
        <TabsContent value="colors" className="space-y-6">
          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                8-Color Foundation System
              </CardTitle>
              <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                All colors must derive from these 8 approved hex values for consistency and maintainability.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {colorPairs.map((color) => (
                  <div key={color.name} className="space-y-3">
                    <div 
                      className={`w-full h-20 rounded-lg border border-[${theme.colors.border}]/20`}
                      style={{ backgroundColor: theme.colors[color.color as keyof typeof theme.colors] }}
                    />
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <p className={`${getTextClass('sm', 'medium')} ${getColorClass('foreground', 'text')}`}>
                          {color.name}
                        </p>
                        <code className={`${getTextClass('xs')} ${getColorClass('muted', 'text')} bg-[${theme.colors.background}] px-2 py-1 rounded`}>
                          {theme.colors[color.color as keyof typeof theme.colors]}
                        </code>
                      </div>
                      <p className={`${getTextClass('xs')} ${getColorClass('muted', 'text')}`}>
                        {color.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Implementation Examples
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className={`${getTextClass('sm', 'medium')} ${getColorClass('foreground', 'text')}`}>
                    Theme Helper Usage
                  </Label>
                  <pre className={`${getTextClass('xs')} ${getColorClass('muted', 'text')} bg-[${theme.colors.background}] p-3 rounded mt-2 overflow-x-auto border border-[${theme.colors.border}]/20`}>
{`import { getColorClass } from '../lib/theme';

// Correct usage
<div className={getColorClass('primary', 'bg')}>
  <p className={getColorClass('background', 'text')}>
    Primary button
  </p>
</div>`}
                  </pre>
                </div>
                <div>
                  <Label className={`${getTextClass('sm', 'medium')} ${getColorClass('destructive', 'text')}`}>
                    ❌ Avoid Hardcoded Colors
                  </Label>
                  <pre className={`${getTextClass('xs')} ${getColorClass('muted', 'text')} bg-[${theme.colors.background}] p-3 rounded mt-2 overflow-x-auto border border-[${theme.colors.destructive}]/20`}>
{`// DON'T do this
<div className="bg-blue-500 text-white">
<div className="bg-[#0066CC] text-[#FFFFFF]">
<div style={{backgroundColor: '#0066CC'}}>

// DO use theme helpers
<div className={getColorClass('primary', 'bg')}>
  <p className={getColorClass('background', 'text')}>
`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Typography Tab */}
        <TabsContent value="typography" className="space-y-6">
          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                5-Size Typography System
              </CardTitle>
              <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                Standardized font sizes for consistent information hierarchy.
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {typographyExamples.map((example, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-baseline gap-4">
                      <div className={`${getTextClass(example.size as any, example.weight as any)} ${getColorClass('foreground', 'text')}`}>
                        {example.example}
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={`${getTextClass('xs')} border-[${theme.colors.border}]/20`}>
                          {example.size}
                        </Badge>
                        <Badge variant="outline" className={`${getTextClass('xs')} border-[${theme.colors.border}]/20`}>
                          {example.weight}
                        </Badge>
                      </div>
                    </div>
                    <p className={`${getTextClass('xs')} ${getColorClass('muted', 'text')}`}>
                      {example.usage}
                    </p>
                    <Separator className={`bg-[${theme.colors.border}]/10`} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Typography Implementation
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className={`${getTextClass('sm', 'medium')} ${getColorClass('success', 'text')}`}>
                  ✅ Correct Usage
                </Label>
                <pre className={`${getTextClass('xs')} ${getColorClass('muted', 'text')} bg-[${theme.colors.background}] p-3 rounded mt-2 overflow-x-auto border border-[${theme.colors.success}]/20`}>
{`import { getTextClass } from '../lib/theme';

// Use standardized helpers
<h1 className={getTextClass('xl', 'semibold')}>
  Page Title
</h1>

<p className={getTextClass('base')}>
  Body content
</p>

<span className={getTextClass('xs')}>
  Caption text
</span>`}
                </pre>
              </div>
              <div>
                <Label className={`${getTextClass('sm', 'medium')} ${getColorClass('destructive', 'text')}`}>
                  ❌ Avoid These
                </Label>
                <pre className={`${getTextClass('xs')} ${getColorClass('muted', 'text')} bg-[${theme.colors.background}] p-3 rounded mt-2 overflow-x-auto border border-[${theme.colors.destructive}]/20`}>
{`// DON'T use arbitrary sizes
<h1 className="text-3xl font-bold">
<p className="text-[18px] leading-6">
<span style={{fontSize: '14px'}}>

// DON'T use unauthorized weights
<h1 className="font-black">
<p className="font-light font-thin">

// STICK to: xs, sm, base, lg, xl
// WEIGHTS: normal, medium, semibold`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Components Tab */}
        <TabsContent value="components" className="space-y-6">
          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Button Variations
              </CardTitle>
              <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                All buttons use verb + noun format and standardized color variants.
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {buttonExamples.map((button, index) => {
                  const Icon = button.icon;
                  return (
                    <Button 
                      key={index}
                      variant={button.variant as any}
                      className="gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {button.label}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Status Badges
              </CardTitle>
              <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                Semantic color mapping for clear status communication.
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {badgeExamples.map((badge, index) => (
                  <div key={index} className="space-y-1">
                    <Badge 
                      className={`${getColorClass(badge.color as any, 'bg')} ${getColorClass('background', 'text')}`}
                    >
                      {badge.label}
                    </Badge>
                    <p className={`${getTextClass('xs')} ${getColorClass('muted', 'text')}`}>
                      {badge.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Form Components
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div className="space-y-2">
                <Label className={`${getTextClass('sm', 'medium')} ${getColorClass('foreground', 'text')}`}>
                  Model Name
                </Label>
                <Input 
                  placeholder="Enter model identifier"
                  className={`${getTextClass('sm')} border-[${theme.colors.border}]/20`}
                />
              </div>
              <div className="space-y-2">
                <Label className={`${getTextClass('sm', 'medium')} ${getColorClass('foreground', 'text')}`}>
                  Evaluation Prompt
                </Label>
                <Textarea 
                  placeholder="Describe the evaluation criteria..."
                  className={`${getTextClass('sm')} border-[${theme.colors.border}]/20`}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="enable-cache" />
                <Label 
                  htmlFor="enable-cache"
                  className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')}`}
                >
                  Enable response caching
                </Label>
              </div>
              <div className="space-y-2">
                <Label className={`${getTextClass('sm', 'medium')} ${getColorClass('foreground', 'text')}`}>
                  Temperature: {progressValue}%
                </Label>
                <Slider
                  value={[progressValue]}
                  onValueChange={(value) => setProgressValue(value[0])}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>

          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Alert States
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className={`border-[${theme.colors.success}]/20 bg-[${theme.colors.success}]/5`}>
                <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}]`} />
                <AlertTitle className={`${getTextClass('sm', 'medium')} ${getColorClass('success', 'text')}`}>
                  Evaluation Complete
                </AlertTitle>
                <AlertDescription className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')}`}>
                  Model comparison results are ready for review.
                </AlertDescription>
              </Alert>

              <Alert className={`border-[${theme.colors.warning}]/20 bg-[${theme.colors.warning}]/5`}>
                <AlertTriangle className={`h-4 w-4 text-[${theme.colors.warning}]`} />
                <AlertTitle className={`${getTextClass('sm', 'medium')} ${getColorClass('warning', 'text')}`}>
                  Performance Warning
                </AlertTitle>
                <AlertDescription className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')}`}>
                  Response latency is higher than expected for this model.
                </AlertDescription>
              </Alert>

              <Alert className={`border-[${theme.colors.destructive}]/20 bg-[${theme.colors.destructive}]/5`}>
                <XCircle className={`h-4 w-4 text-[${theme.colors.destructive}]`} />
                <AlertTitle className={`${getTextClass('sm', 'medium')} ${getColorClass('destructive', 'text')}`}>
                  Evaluation Failed
                </AlertTitle>
                <AlertDescription className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')}`}>
                  Unable to connect to the model endpoint. Please check configuration.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Patterns Tab */}
        <TabsContent value="patterns" className="space-y-6">
          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Layout Patterns
              </CardTitle>
              <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                Consistent spacing and layout principles for all components.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')} mb-3`}>
                  Card Structure
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className={`border-[${theme.colors.border}]/20`}>
                    <CardHeader className={getSpacingClass('lg', 'p')}>
                      <CardTitle className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')}`}>
                        Standard Card
                      </CardTitle>
                      <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                        p-6 header, consistent spacing
                      </p>
                    </CardHeader>
                    <CardContent className={getSpacingClass('lg', 'p')}>
                      <p className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')}`}>
                        Content area with matching padding for visual balance.
                      </p>
                    </CardContent>
                  </Card>
                  <div className={`border border-[${theme.colors.border}]/20 rounded-lg ${getSpacingClass('md', 'p')} space-y-3`}>
                    <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('foreground', 'text')}`}>
                      Spacing Scale
                    </h4>
                    <div className="space-y-2">
                      <div className={`bg-[${theme.colors.primary}]/10 ${getSpacingClass('xs', 'p')} rounded`}>
                        <code className={`${getTextClass('xs')} ${getColorClass('muted', 'text')}`}>p-1 (4px)</code>
                      </div>
                      <div className={`bg-[${theme.colors.primary}]/10 ${getSpacingClass('sm', 'p')} rounded`}>
                        <code className={`${getTextClass('xs')} ${getColorClass('muted', 'text')}`}>p-2 (8px)</code>
                      </div>
                      <div className={`bg-[${theme.colors.primary}]/10 ${getSpacingClass('md', 'p')} rounded`}>
                        <code className={`${getTextClass('xs')} ${getColorClass('muted', 'text')}`}>p-4 (16px)</code>
                      </div>
                      <div className={`bg-[${theme.colors.primary}]/10 ${getSpacingClass('lg', 'p')} rounded`}>
                        <code className={`${getTextClass('xs')} ${getColorClass('muted', 'text')}`}>p-6 (24px)</code>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Navigation Naming
              </CardTitle>
              <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                1-2 word maximum for menu items, verb + noun for actions.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('success', 'text')} mb-3`}>
                    ✅ Correct Navigation Labels
                  </h4>
                  <ul className="space-y-2">
                    {['Overview', 'Models', 'Costs', 'Results', 'Settings', 'Help'].map((item) => (
                      <li key={item} className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-center gap-2`}>
                        <div className={`w-2 h-2 bg-[${theme.colors.success}] rounded-full`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('destructive', 'text')} mb-3`}>
                    ❌ Avoid These Labels
                  </h4>
                  <ul className="space-y-2">
                    {[
                      'Model Selection Hub',
                      'Advanced Visualizations', 
                      'Performance Observatory',
                      'Cost Optimization Center',
                      'Task Selector Interface'
                    ].map((item) => (
                      <li key={item} className={`${getTextClass('sm')} ${getColorClass('muted', 'text')} flex items-center gap-2 line-through`}>
                        <div className={`w-2 h-2 bg-[${theme.colors.destructive}] rounded-full`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Principles Tab */}
        <TabsContent value="principles" className="space-y-6">
          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Clean Design Principles
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')}`}>
                    Typography Rules
                  </h3>
                  <ul className="space-y-2">
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Maximum 5 font sizes: xs, sm, base, lg, xl
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Maximum 3 font weights: normal, medium, semibold
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      No custom pixel sizes - use Tailwind classes only
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')}`}>
                    Color Rules
                  </h3>
                  <ul className="space-y-2">
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Only 8 approved colors from theme.ts
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Use semantic colors: red for errors, green for success
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      No gradients, shadows, or complex effects
                    </li>
                  </ul>
                </div>
              </div>

              <Separator className={`bg-[${theme.colors.border}]/10`} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')}`}>
                    Animation Rules
                  </h3>
                  <ul className="space-y-2">
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <XCircle className={`h-4 w-4 text-[${theme.colors.destructive}] mt-0.5 flex-shrink-0`} />
                      No entrance animations (motion.div)
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Simple CSS transitions only: hover, focus states
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Maximum 0.2s transition duration
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')}`}>
                    Component Rules
                  </h3>
                  <ul className="space-y-2">
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Consistent spacing: 4, 6, 8 units (p-4, p-6, p-8)
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Standard border radius: rounded (4px) or rounded-lg (8px)
                    </li>
                    <li className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')} flex items-start gap-2`}>
                      <CheckCircle className={`h-4 w-4 text-[${theme.colors.success}] mt-0.5 flex-shrink-0`} />
                      Consistent icon sizing: h-4 w-4, h-5 w-5, h-6 w-6
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Usage Tab */}
        <TabsContent value="usage" className="space-y-6">
          <Card className={`border-[${theme.colors.border}]/20`}>
            <CardHeader>
              <CardTitle className={`${getTextClass('lg', 'medium')} ${getColorClass('foreground', 'text')}`}>
                Implementation Guidelines
              </CardTitle>
              <p className={`${getTextClass('sm')} ${getColorClass('muted', 'text')}`}>
                Step-by-step guide for applying design system standards.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')} mb-4`}>
                  Theme Import & Usage
                </h3>
                <pre className={`${getTextClass('xs')} ${getColorClass('muted', 'text')} bg-[${theme.colors.background}] p-4 rounded border border-[${theme.colors.border}]/20 overflow-x-auto`}>
{`// Step 1: Import theme helpers
import { 
  getTextClass, 
  getColorClass, 
  getButtonClasses,
  theme 
} from '../lib/theme';

// Step 2: Use helper functions instead of hardcoded values
<div className={getColorClass('primary', 'bg')}>
  <h1 className={getTextClass('xl', 'semibold')}>
    <span className={getColorClass('background', 'text')}>
      AI Model Dashboard
    </span>
  </h1>
</div>

// Step 3: Button implementation
const buttonClasses = getButtonClasses('primary');
<button className={\`\${buttonClasses.base} \${buttonClasses.hover}\`}>
  Start Evaluation
</button>`}
                </pre>
              </div>

              <div>
                <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')} mb-4`}>
                  Validation Checklist
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className={`border-[${theme.colors.success}]/20 bg-[${theme.colors.success}]/5`}>
                    <CardContent className={getSpacingClass('md', 'p')}>
                      <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('success', 'text')} mb-3`}>
                        ✅ Before Committing
                      </h4>
                      <ul className="space-y-2">
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ☐ All colors use getColorClass() helper
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ☐ Typography uses getTextClass() helper
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ☐ No hardcoded hex values in className
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ☐ Button labels use verb + noun format
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ☐ Navigation labels are 1-2 words max
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className={`border-[${theme.colors.warning}]/20 bg-[${theme.colors.warning}]/5`}>
                    <CardContent className={getSpacingClass('md', 'p')}>
                      <h4 className={`${getTextClass('sm', 'medium')} ${getColorClass('warning', 'text')} mb-3`}>
                        ⚠️ Common Mistakes
                      </h4>
                      <ul className="space-y-2">
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ✗ Using arbitrary font sizes (text-3xl, text-[18px])
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ✗ Hardcoded colors (bg-blue-500, #0066CC)
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ✗ Complex animations or entrance effects
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ✗ Verbose navigation labels ("Advanced Settings")
                        </li>
                        <li className={`${getTextClass('xs')} ${getColorClass('foreground', 'text')}`}>
                          ✗ Inconsistent spacing (random padding values)
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('foreground', 'text')} mb-4`}>
                  Testing Theme Compliance
                </h3>
                <pre className={`${getTextClass('xs')} ${getColorClass('muted', 'text')} bg-[${theme.colors.background}] p-4 rounded border border-[${theme.colors.border}]/20 overflow-x-auto`}>
{`// Use validateThemeUsage helper during development
import { validateThemeUsage } from '../lib/theme';

// Check if className follows theme standards
const isValid = validateThemeUsage('bg-[#0066CC] text-white'); // false
const isValidThemed = validateThemeUsage(getColorClass('primary', 'bg')); // true

// Development validation (add to component)
if (process.env.NODE_ENV === 'development') {
  const hasInvalidClasses = !validateThemeUsage(className);
  if (hasInvalidClasses) {
    console.warn('Component uses hardcoded colors:', className);
  }
}`}
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card className={`border-[${theme.colors.primary}]/20 bg-[${theme.colors.primary}]/5`}>
            <CardContent className={getSpacingClass('lg', 'p')}>
              <div className="text-center space-y-2">
                <Sparkles className={`h-6 w-6 text-[${theme.colors.primary}] mx-auto`} />
                <h3 className={`${getTextClass('base', 'medium')} ${getColorClass('primary', 'text')}`}>
                  Design System Complete
                </h3>
                <p className={`${getTextClass('sm')} ${getColorClass('foreground', 'text')}`}>
                  This style guide ensures consistent, maintainable design across all platform components.
                  Reference this documentation when creating new features or updating existing ones.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}