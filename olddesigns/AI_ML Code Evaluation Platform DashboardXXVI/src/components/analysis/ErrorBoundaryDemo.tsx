import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export default function ErrorBoundaryDemo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Error Boundary Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This component is under development.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}