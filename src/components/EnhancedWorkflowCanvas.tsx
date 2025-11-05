import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Brain,
  Sparkles,
  Play,
  Settings,
  Plus,
  Zap,
  Eye,
  BarChart3
} from 'lucide-react';

const EnhancedWorkflowCanvas: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Enhanced Workflow Canvas</h2>
          <p className="text-muted-foreground">Advanced workflow design with AI recommendations</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
          <Button>
            <Sparkles className="h-4 w-4 mr-2" />
            AI Optimize
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-purple-500" />
            <span>Enhanced Workflow Builder</span>
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
              AI-Powered
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-96 border-2 border-dashed border-purple-300 rounded-lg bg-gradient-to-br from-purple-50 to-blue-50">
            <div className="text-center">
              <Brain className="h-12 w-12 mx-auto mb-4 text-purple-500" />
              <h3 className="text-lg font-medium mb-2">AI-Enhanced Workflow Design</h3>
              <p className="text-muted-foreground mb-4">
                Let AI help you design optimal workflows with smart recommendations
              </p>
              <div className="flex space-x-2 justify-center">
                <Button>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Start with AI
                </Button>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Manual Design
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EnhancedWorkflowCanvas;