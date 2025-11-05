import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export default function PerformanceObservatory() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Performance Observatory</CardTitle>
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