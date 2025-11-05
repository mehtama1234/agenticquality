import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Region } from './constants';

interface ImageViewerProps {
  regions: Region[];
  onRegionClick: (region: Region) => void;
  aiConfidence: number;
}

export default function ImageViewer({ regions, onRegionClick, aiConfidence }: ImageViewerProps) {
  return (
    <Card className="h-[700px]">
      <CardHeader>
        <CardTitle>Medical Image - Chest X-Ray</CardTitle>
        <div className="flex items-center space-x-4">
          <Badge variant="outline">Patient Age: 45</Badge>
          <Badge variant="outline">AP View</Badge>
          <Badge className={aiConfidence > 0.7 ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'}>
            AI Confidence: {(aiConfidence * 100).toFixed(0)}%
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="h-full">
        <div className="relative w-full h-full bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <div className="w-64 h-80 bg-gradient-to-b from-gray-200 to-gray-400 dark:from-gray-700 dark:to-gray-900 rounded-lg mb-4 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-200 to-gray-400 dark:from-gray-600 dark:via-gray-700 dark:to-gray-900 opacity-80"></div>
                
                {/* AI-detected regions */}
                {regions.map((region, index) => (
                  <div
                    key={index}
                    className="absolute border-2 border-red-500 bg-red-500/20 cursor-pointer hover:bg-red-500/30 transition-colors"
                    style={{
                      left: `${region.x}%`,
                      top: `${region.y}%`,
                      width: `${region.width}%`,
                      height: `${region.height}%`
                    }}
                    onClick={() => onRegionClick(region)}
                    title={region.label}
                  >
                    <div className="absolute -top-6 left-0 bg-red-500 text-white text-xs px-1 py-0.5 rounded whitespace-nowrap">
                      {region.label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm">Chest X-Ray Image</p>
              <p className="text-xs text-muted-foreground">Click on highlighted regions for details</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}