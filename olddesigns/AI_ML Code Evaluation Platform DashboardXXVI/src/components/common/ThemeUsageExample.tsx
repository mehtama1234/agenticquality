/**
 * Theme Usage Example Component
 * 
 * This component demonstrates how to properly use the centralized theme system
 * to replace hardcoded colors and typography throughout the application.
 */

import { theme, getTextClass, getColorClass, getButtonClasses, ThemeColor, TypographySize } from '../../src/lib/theme';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';

export function ThemeUsageExample() {
  return (
    <div className="space-y-6 p-6">
      {/* Typography Examples */}
      <Card>
        <CardHeader>
          <CardTitle className={getTextClass('lg', 'semibold')}>
            Typography System
          </CardTitle>
          <CardDescription className={getTextClass('sm')}>
            5 standardized font sizes with theme system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h1 className={getTextClass('xl', 'semibold')}>
              Heading XL (20px) - Page titles
            </h1>
            <h2 className={getTextClass('lg', 'medium')}>
              Heading LG (18px) - Section headers
            </h2>
            <p className={getTextClass('base')}>
              Base text (16px) - Body content and default text
            </p>
            <p className={getTextClass('sm')}>
              Small text (14px) - Secondary descriptions and labels
            </p>
            <p className={getTextClass('xs')}>
              Extra small text (12px) - Captions and metadata
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Color System Examples */}
      <Card>
        <CardHeader>
          <CardTitle className={getTextClass('lg', 'semibold')}>
            Color System
          </CardTitle>
          <CardDescription className={getTextClass('sm')}>
            8 core colors with consistent application
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Primary Colors */}
            <div className="space-y-2">
              <div className={`h-16 rounded-lg ${getColorClass('primary', 'bg')}`} />
              <p className={getTextClass('xs')}>Primary Blue</p>
              <code className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                {theme.colors.primary}
              </code>
            </div>
            
            <div className="space-y-2">
              <div className={`h-16 rounded-lg ${getColorClass('accent', 'bg')}`} />
              <p className={getTextClass('xs')}>Accent Blue</p>
              <code className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                {theme.colors.accent}
              </code>
            </div>
            
            <div className="space-y-2">
              <div className={`h-16 rounded-lg ${getColorClass('success', 'bg')}`} />
              <p className={getTextClass('xs')}>Success Green</p>
              <code className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                {theme.colors.success}
              </code>
            </div>
            
            <div className="space-y-2">
              <div className={`h-16 rounded-lg ${getColorClass('destructive', 'bg')}`} />
              <p className={getTextClass('xs')}>Error Red</p>
              <code className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')}`}>
                {theme.colors.destructive}
              </code>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Button Examples */}
      <Card>
        <CardHeader>
          <CardTitle className={getTextClass('lg', 'semibold')}>
            Button System
          </CardTitle>
          <CardDescription className={getTextClass('sm')}>
            Standardized button variants with theme colors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button 
              className={`${getButtonClasses('primary').base} ${getButtonClasses('primary').hover}`}
            >
              Primary Button
            </Button>
            <Button 
              variant="outline"
              className={`${getButtonClasses('outline').base} ${getButtonClasses('outline').hover}`}
            >
              Outline Button
            </Button>
            <Button 
              variant="ghost"
              className={`${getButtonClasses('ghost').base} ${getButtonClasses('ghost').hover}`}
            >
              Ghost Button
            </Button>
            <Button 
              variant="destructive"
              className={`${getButtonClasses('destructive').base} ${getButtonClasses('destructive').hover}`}
            >
              Destructive Button
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Semantic Color Usage */}
      <Card>
        <CardHeader>
          <CardTitle className={getTextClass('lg', 'semibold')}>
            Semantic Color Usage
          </CardTitle>
          <CardDescription className={getTextClass('sm')}>
            Contextual colors for different states
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className={`flex items-center gap-2 p-3 rounded-lg ${getColorClass('success', 'bg')}/10 border border-[${theme.colors.success}]/20`}>
              <CheckCircle className={`h-4 w-4 ${getColorClass('success', 'text')}`} />
              <span className={`${getTextClass('sm')} ${getColorClass('success', 'text')}`}>
                Success state using theme.colors.success
              </span>
            </div>
            
            <div className={`flex items-center gap-2 p-3 rounded-lg ${getColorClass('warning', 'bg')}/10 border border-[${theme.colors.warning}]/20`}>
              <AlertTriangle className={`h-4 w-4 ${getColorClass('warning', 'text')}`} />
              <span className={`${getTextClass('sm')} ${getColorClass('warning', 'text')}`}>
                Warning state using theme.colors.warning
              </span>
            </div>
            
            <div className={`flex items-center gap-2 p-3 rounded-lg ${getColorClass('destructive', 'bg')}/10 border border-[${theme.colors.destructive}]/20`}>
              <XCircle className={`h-4 w-4 ${getColorClass('destructive', 'text')}`} />
              <span className={`${getTextClass('sm')} ${getColorClass('destructive', 'text')}`}>
                Error state using theme.colors.destructive
              </span>
            </div>
            
            <div className={`flex items-center gap-2 p-3 rounded-lg ${getColorClass('primary', 'bg')}/10 border border-[${theme.colors.primary}]/20`}>
              <Info className={`h-4 w-4 ${getColorClass('primary', 'text')}`} />
              <span className={`${getTextClass('sm')} ${getColorClass('primary', 'text')}`}>
                Info state using theme.colors.primary
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Code Examples */}
      <Card>
        <CardHeader>
          <CardTitle className={getTextClass('lg', 'semibold')}>
            Usage Examples
          </CardTitle>
          <CardDescription className={getTextClass('sm')}>
            How to replace hardcoded values with theme system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div>
              <h4 className={`${getTextClass('sm', 'medium')} mb-2`}>❌ Old way (hardcoded):</h4>
              <pre className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')} bg-muted/50 p-3 rounded overflow-x-auto`}>
{`<h1 className="text-3xl font-semibold text-gray-900">
<div className="bg-red-600 text-white">
<button className="bg-blue-500 hover:bg-blue-600">`}
              </pre>
            </div>
            
            <div>
              <h4 className={`${getTextClass('sm', 'medium')} mb-2`}>✅ New way (theme system):</h4>
              <pre className={`${getTextClass('xs')} ${getColorClass('textSecondary', 'text')} bg-muted/50 p-3 rounded overflow-x-auto`}>
{`<h1 className={\`\${getTextClass('xl', 'semibold')} \${getColorClass('textPrimary')}\`}>
<div className={\`\${getColorClass('destructive', 'bg')} \${getColorClass('background', 'text')}\`}>
<button className={\`\${getButtonClasses('primary').base} \${getButtonClasses('primary').hover}\`}>`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ThemeUsageExample;