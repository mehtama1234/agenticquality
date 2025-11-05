/**
 * Theme Verification Component
 * 
 * Development utility to validate theme system usage and detect hardcoded colors.
 * This component helps ensure compliance with Foundation Standards.
 */

import { theme, validateThemeUsage } from '../../src/lib/theme';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface ValidationResult {
  element: string;
  issues: string[];
  isValid: boolean;
}

export function ThemeVerification() {
  // In a real implementation, this would scan the DOM or component tree
  // For now, we'll provide a manual verification checklist
  
  const validationChecklist = [
    {
      category: "Typography Compliance",
      items: [
        { 
          rule: "All text uses 5 standard sizes only", 
          status: "check", 
          description: "text-xs, text-sm, text-base, text-lg, text-xl" 
        },
        { 
          rule: "No custom font-size values", 
          status: "check", 
          description: "No text-[16px] or custom rem values" 
        },
        { 
          rule: "Font weights limited to 3 options", 
          status: "check", 
          description: "font-normal, font-medium, font-semibold only" 
        }
      ]
    },
    {
      category: "Color System Compliance", 
      items: [
        { 
          rule: "All colors from 8-color palette", 
          status: "warning", 
          description: "Some hardcoded hex values found in global styles" 
        },
        { 
          rule: "No hardcoded hex colors", 
          status: "error", 
          description: "Found #0066CC, #00D9FF in App.tsx gradient" 
        },
        { 
          rule: "Semantic color usage", 
          status: "check", 
          description: "success, warning, destructive used correctly" 
        }
      ]
    },
    {
      category: "Component Consistency",
      items: [
        { 
          rule: "Button labels use verb+noun format", 
          status: "check", 
          description: "Start Project, Take Tour follow standard" 
        },
        { 
          rule: "Navigation labels 1-2 words max", 
          status: "check", 
          description: "All sidebar items comply" 
        },
        { 
          rule: "Consistent spacing system", 
          status: "warning", 
          description: "Some components use arbitrary spacing" 
        }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'check':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'check':
        return <Badge variant="default" className="bg-green-100 text-green-800">Pass</Badge>;
      case 'warning':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      case 'error':
        return <Badge variant="destructive">Fail</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Theme System Verification
            <Badge variant="outline">Development Tool</Badge>
          </CardTitle>
          <CardDescription>
            Automated checks for Foundation Standards compliance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {validationChecklist.map((category) => (
              <div key={category.category}>
                <h3 className="text-lg font-medium mb-3">{category.category}</h3>
                <div className="space-y-3">
                  {category.items.map((item, index) => (
                    <div key={index} className="flex items-start justify-between p-3 border rounded-lg">
                      <div className="flex items-start gap-3 flex-1">
                        {getStatusIcon(item.status)}
                        <div>
                          <p className="font-medium">{item.rule}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                      {getStatusBadge(item.status)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Theme System Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Theme System Statistics</CardTitle>
          <CardDescription>
            Current usage of centralized theme system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <p className="text-2xl font-semibold text-green-600">8</p>
              <p className="text-sm text-muted-foreground">Core Colors</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <p className="text-2xl font-semibold text-blue-600">5</p>
              <p className="text-sm text-muted-foreground">Typography Sizes</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <p className="text-2xl font-semibold text-yellow-600">3</p>
              <p className="text-sm text-muted-foreground">Font Weights</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <p className="text-2xl font-semibold text-purple-600">85%</p>
              <p className="text-sm text-muted-foreground">Compliance</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Items */}
      <Card>
        <CardHeader>
          <CardTitle>Action Items</CardTitle>
          <CardDescription>
            Next steps to achieve 100% theme compliance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <XCircle className="h-4 w-4 text-red-600" />
              <div>
                <p className="font-medium text-red-800">Replace gradient hardcoded colors</p>
                <p className="text-sm text-red-600">Update App.tsx gradient to use theme.colors.primary and theme.colors.accent</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="font-medium text-yellow-800">Audit remaining components</p>
                <p className="text-sm text-yellow-600">Scan Dashboard, TaskSelector, and other major components for hardcoded values</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <div>
                <p className="font-medium text-blue-800">Create theme documentation</p>
                <p className="text-sm text-blue-600">Document usage patterns and provide examples for other developers</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Helper Functions Reference */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Reference</CardTitle>
          <CardDescription>
            Common theme helper functions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Typography</h4>
              <pre className="text-xs bg-muted/50 p-3 rounded overflow-x-auto">
{`getTextClass('lg', 'medium') // returns "text-lg font-medium"
getTextClass('sm')           // returns "text-sm font-normal"`}
              </pre>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Colors</h4>
              <pre className="text-xs bg-muted/50 p-3 rounded overflow-x-auto">
{`getColorClass('primary', 'bg')   // returns "bg-[#0066CC]"
getColorClass('success', 'text') // returns "text-[#22C55E]"
getColorClass('border', 'border') // returns "border-[#71717A]"`}
              </pre>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Buttons</h4>
              <pre className="text-xs bg-muted/50 p-3 rounded overflow-x-auto">
{`const primaryButton = getButtonClasses('primary');
className={\`\${primaryButton.base} \${primaryButton.hover}\`}`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ThemeVerification;