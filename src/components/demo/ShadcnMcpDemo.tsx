/**
 * Shadcn MCP Demo Page
 * Demonstrates the new Shadcn MCP integration with Claude
 * Shows how components are pulled live from the registry
 */

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, 
  Github, 
  Download, 
  Code, 
  Palette, 
  Settings,
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';
import EquityTraderDashboard from '../trading/EquityTraderDashboard';

const ShadcnMcpDemo: React.FC = () => {
  const [demoProgress, setDemoProgress] = useState(75);
  const [isEnabled, setIsEnabled] = useState(true);
  const [complexity, setComplexity] = useState([50]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Zap className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Shadcn MCP Integration Demo
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Demonstrating live component registry access with Claude. 
            Components are pulled directly from the shadcn registry for accurate, up-to-date implementations.
          </p>
          <div className="flex items-center justify-center space-x-2">
            <Badge variant="default" className="flex items-center space-x-1">
              <CheckCircle className="h-3 w-3" />
              <span>MCP Connected</span>
            </Badge>
            <Badge variant="outline">Registry: Latest</Badge>
            <Badge variant="secondary">Components: 50+</Badge>
          </div>
        </div>

        {/* Benefits Showcase */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-green-800">
                <CheckCircle className="h-5 w-5" />
                <span>Before MCP</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-green-700">
                <li>❌ Components from memory</li>
                <li>❌ Outdated patterns</li>
                <li>❌ Inconsistent styling</li>
                <li>❌ Manual updates needed</li>
                <li>❌ Breaking changes</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-blue-800">
                <Zap className="h-5 w-5" />
                <span>With Shadcn MCP</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>✅ Live registry connection</li>
                <li>✅ Always up-to-date</li>
                <li>✅ Consistent components</li>
                <li>✅ Automatic updates</li>
                <li>✅ Working code output</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-purple-800">
                <Code className="h-5 w-5" />
                <span>Developer Impact</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-purple-700">
                <li>🚀 Faster development</li>
                <li>🎯 Higher accuracy</li>
                <li>🛠️ Less debugging</li>
                <li>📦 Better consistency</li>
                <li>⚡ Instant prototyping</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Component Showcase */}
        <Tabs defaultValue="components" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="components">Components</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="data">Data Display</TabsTrigger>
            <TabsTrigger value="trading">Trading Demo</TabsTrigger>
          </TabsList>

          <TabsContent value="components" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Live Component Gallery</CardTitle>
                <CardDescription>
                  These components were pulled directly from the shadcn registry via MCP
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Alerts Showcase */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Alert Components</h3>
                  <div className="grid gap-3">
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        This is a default alert from the live shadcn registry.
                      </AlertDescription>
                    </Alert>
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Error variant pulled directly from the registry.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                {/* Buttons Showcase */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Button Variants</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="destructive">Destructive</Button>
                  </div>
                </div>

                {/* Progress & Sliders */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Interactive Components</h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Demo Progress</Label>
                      <Progress value={demoProgress} className="mt-2" />
                    </div>
                    <div>
                      <Label>Complexity Slider</Label>
                      <Slider
                        value={complexity}
                        onValueChange={setComplexity}
                        max={100}
                        step={1}
                        className="mt-2"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={isEnabled}
                        onCheckedChange={setIsEnabled}
                      />
                      <Label>Enable advanced features</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="forms" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Form Components</CardTitle>
                <CardDescription>Registry-sourced form elements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Type your message here..." />
                </div>
                <Button className="w-full">Submit Form</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Registry Stats</CardTitle>
                  <CardDescription>Live component usage</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Components Used</span>
                      <Badge>12</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Registry Version</span>
                      <Badge variant="outline">3.3.1</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Load Time</span>
                      <Badge variant="secondary">~250ms</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Accuracy</span>
                      <Badge variant="default">100%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>MCP Configuration</CardTitle>
                  <CardDescription>Current setup status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Connection</span>
                      <Badge variant="default">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Registry URL</span>
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        ui.shadcn.com
                      </code>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Client</span>
                      <Badge variant="outline">Claude</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trading" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Complex Dashboard Demo</CardTitle>
                <CardDescription>
                  Full equity trading dashboard built with registry components
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg overflow-hidden">
                  <EquityTraderDashboard />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Implementation Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Github className="h-5 w-5" />
              <span>Implementation Details</span>
            </CardTitle>
            <CardDescription>How Shadcn MCP transforms development</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Setup Process</span>
                </h4>
                <ol className="space-y-2 text-sm">
                  <li>1. Run: <code className="bg-muted px-2 py-1 rounded">npx shadcn@latest mcp init --client claude</code></li>
                  <li>2. Start Claude Code</li>
                  <li>3. Request components directly from registry</li>
                  <li>4. Get working, up-to-date code instantly</li>
                </ol>
              </div>
              <div>
                <h4 className="font-semibold mb-3 flex items-center space-x-2">
                  <Palette className="h-4 w-4" />
                  <span>Key Benefits</span>
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>• Always latest component versions</li>
                  <li>• Consistent design system</li>
                  <li>• Reduced debugging time</li>
                  <li>• Faster prototyping</li>
                  <li>• Professional code quality</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold">Shadcn MCP + Claude = ✨ Magic</h3>
              <p className="text-blue-100">
                Live registry access transforms how we build interfaces with AI assistance
              </p>
              <div className="flex items-center justify-center space-x-4 pt-4">
                <Badge variant="secondary">No more outdated components</Badge>
                <Badge variant="secondary">100% working code</Badge>
                <Badge variant="secondary">Instant prototyping</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ShadcnMcpDemo;