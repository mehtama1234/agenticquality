import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

export default function StyleGuide() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-medium mb-2">Foundation Design Standards</h1>
        <p className="text-sm text-muted-foreground">
          Typography, colors, and component standards for the AI/ML platform
        </p>
      </div>

      {/* Typography System */}
      <Card>
        <CardHeader>
          <CardTitle>Typography System - 5 Standard Sizes</CardTitle>
          <CardDescription>
            Standardized font sizes for consistent typography across the platform
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <span className="text-xs w-20">text-xs</span>
              <span className="text-xs">Captions, helpers, metadata (12px)</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm w-20">text-sm</span>
              <span className="text-sm">Secondary text, descriptions (14px)</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-base w-20">text-base</span>
              <span className="text-base">Body text, default (16px)</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg w-20">text-lg</span>
              <span className="text-lg">Large text, subheadings (18px)</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xl w-20">text-xl</span>
              <span className="text-xl">Headings, titles (20px)</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Color System */}
      <Card>
        <CardHeader>
          <CardTitle>Color System - 8 Core Colors</CardTitle>
          <CardDescription>
            Standardized color palette for consistent branding and UI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="w-full h-12 bg-primary rounded border"></div>
              <div className="text-xs">
                <div className="font-medium">Primary</div>
                <div className="text-muted-foreground">#0066CC</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-accent rounded border"></div>
              <div className="text-xs">
                <div className="font-medium">Accent</div>
                <div className="text-muted-foreground">#00D9FF</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-success rounded border"></div>
              <div className="text-xs">
                <div className="font-medium">Success</div>
                <div className="text-muted-foreground">#22C55E</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-warning rounded border"></div>
              <div className="text-xs">
                <div className="font-medium">Warning</div>
                <div className="text-muted-foreground">#F59E0B</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-destructive rounded border"></div>
              <div className="text-xs">
                <div className="font-medium">Destructive</div>
                <div className="text-muted-foreground">#DC2626</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-background border rounded"></div>
              <div className="text-xs">
                <div className="font-medium">Background</div>
                <div className="text-muted-foreground">#FFFFFF</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-foreground rounded border"></div>
              <div className="text-xs">
                <div className="font-medium">Foreground</div>
                <div className="text-muted-foreground">#030213</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-12 bg-muted rounded border"></div>
              <div className="text-xs">
                <div className="font-medium">Muted</div>
                <div className="text-muted-foreground">#71717A</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Button Standards */}
      <Card>
        <CardHeader>
          <CardTitle>Button Standards</CardTitle>
          <CardDescription>
            Verb + noun format with standardized styling
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button>Fix Issue</Button>
            <Button variant="secondary">View Details</Button>
            <Button variant="outline">Start Project</Button>
            <Button variant="destructive">Delete File</Button>
          </div>
          <Separator />
          <div className="text-sm text-muted-foreground">
            <p><strong>Good:</strong> "Fix Issue", "View Details", "Start Project"</p>
            <p><strong>Avoid:</strong> "Fix now", "See details", "Building"</p>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Labels */}
      <Card>
        <CardHeader>
          <CardTitle>Navigation Labels</CardTitle>
          <CardDescription>
            1-2 words maximum for clear navigation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">Overview</Badge>
            <Badge variant="outline">Tasks</Badge>
            <Badge variant="outline">Models</Badge>
            <Badge variant="outline">Costs</Badge>
            <Badge variant="outline">Settings</Badge>
          </div>
          <Separator />
          <div className="text-sm text-muted-foreground">
            <p><strong>Good:</strong> "Overview", "Tasks", "Models"</p>
            <p><strong>Avoid:</strong> "Task Selector", "Model Selection Hub"</p>
          </div>
        </CardContent>
      </Card>

      {/* Component Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Component Standards</CardTitle>
          <CardDescription>
            Examples of properly styled components
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Cards</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Example Card</CardTitle>
                  <CardDescription>
                    This is a properly styled card component
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">
                    Cards use consistent padding and follow the standardized color system.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}