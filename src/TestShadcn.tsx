import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Zap, CheckCircle } from 'lucide-react';

const TestShadcn = () => {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-4xl font-bold">Shadcn MCP Test Page</h1>
        
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            ✅ Shadcn components are working correctly with proper CSS styling!
          </AlertDescription>
        </Alert>
        
        <Card>
          <CardHeader>
            <CardTitle>Test Card Component</CardTitle>
            <CardDescription>This card demonstrates proper shadcn styling</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>The CSS variables and theming are properly configured.</p>
            
            <div className="flex gap-3">
              <Button>Primary Button</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
            </div>
            
            <div className="flex gap-2">
              <Badge>Default Badge</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </CardContent>
        </Card>
        
        <div className="text-sm text-muted-foreground">
          Server running at: http://localhost:5173
        </div>
      </div>
    </div>
  );
};

export default TestShadcn;