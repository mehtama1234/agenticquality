import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle, 
  GraduationCap, 
  Code, 
  Sparkles, 
  Rocket,
  Play
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
interface AgentCreationHubProps {
  onShowLiveDevelopment?: () => void;
}

export function AgentCreationHub({ onShowLiveDevelopment }: AgentCreationHubProps = {}) {
  const [selectedLibraryAgents, setSelectedLibraryAgents] = useState<string[]>([]);
  const [customRequirements, setCustomRequirements] = useState('');

  // Library agents data
  const libraryAgents = [
    {
      id: 'sales-prospector',
      name: 'Sales Prospector',
      description: 'Identifies and qualifies leads from multiple sources',
      deploymentTime: '~2 min deployment',
    },
    {
      id: 'content-generator',
      name: 'Content Generator', 
      description: 'Creates SEO-optimized marketing content',
      deploymentTime: '~3 min deployment',
    },
    {
      id: 'data-analyst',
      name: 'Data Analyst',
      description: 'Analyzes patterns and generates insights',
      deploymentTime: '~4 min deployment',
    },
    {
      id: 'customer-support',
      name: 'Customer Support',
      description: 'Handles inquiries and resolves issues', 
      deploymentTime: '~2 min deployment',
    }
  ];

  const toggleLibraryAgent = (agentId: string) => {
    setSelectedLibraryAgents(prev => 
      prev.includes(agentId) 
        ? prev.filter(id => id !== agentId)
        : [...prev, agentId]
    );
  };


  return (
    <div className="h-full bg-background">
      {/* Header */}
      <div className="p-6 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Agent Factory</h1>
              <p className="text-muted-foreground mt-1">Deploy pre-built agents or create custom AI solutions</p>
            </div>
            <Button variant="outline" size="sm">
              <Rocket className="h-4 w-4 mr-2" />
              GitHub Integration
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Library Agents Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Library Agents
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Deploy pre-built, production-ready agents in minutes
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {libraryAgents.map((agent) => (
                <div
                  key={agent.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all hover:bg-accent/50 ${
                    selectedLibraryAgents.includes(agent.id)
                      ? 'border-primary bg-primary/5'
                      : 'border-border'
                  }`}
                  onClick={() => toggleLibraryAgent(agent.id)}
                >
                  <div className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground mb-1">{agent.name}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{agent.description}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{agent.deploymentTime}</span>
                      </div>
                    </div>
                    <CheckCircle 
                      className={`h-5 w-5 flex-shrink-0 transition-opacity ${
                        selectedLibraryAgents.includes(agent.id) 
                          ? 'opacity-100 text-green-500' 
                          : 'opacity-0'
                      }`} 
                    />
                  </div>
                </div>
              ))}
              
              <Button 
                disabled={selectedLibraryAgents.length === 0}
                className="w-full"
                variant={selectedLibraryAgents.length === 0 ? "secondary" : "default"}
              >
                <Play className="h-4 w-4 mr-2" />
                Deploy Selected Agents ({selectedLibraryAgents.length})
              </Button>
            </CardContent>
          </Card>

          {/* Custom Agent Creation Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Custom Agent Creation
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                AI agents creating AI agents - from requirements to deployment
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Describe Your Requirements
                </label>
                <Textarea
                  value={customRequirements}
                  onChange={(e) => setCustomRequirements(e.target.value)}
                  placeholder="Example: I need an agent that monitors competitor pricing and adjusts our prices dynamically based on market conditions..."
                  className="h-24 resize-none"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4 text-blue-500" />
                  <span>AI researches state-of-the-art solutions</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Code className="h-4 w-4 text-blue-500" />
                  <span>Generates production-ready code</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Sparkles className="h-4 w-4 text-blue-500" />
                  <span>Automated testing & deployment</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span>~12 minutes from idea to production</span>
                </div>
              </div>

              <Button 
                disabled={!customRequirements.trim()}
                className="w-full"
                variant={!customRequirements.trim() ? "secondary" : "default"}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Create Custom Agent
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Live Development Showcase */}
        <Card className="mt-6">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Watch AI Agents Create AI Agents
                </h3>
                <p className="text-muted-foreground mb-4 max-w-2xl mx-auto">
                  Experience the complete development story: Requirements → Research → Architecture → Code → Testing → Deployment
                </p>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Badge variant="secondary">13 Stages</Badge>
                  <Badge variant="secondary">Live Typing</Badge>
                  <Badge variant="secondary">Real Code Gen</Badge>
                </div>
              </div>
              
              <Button
                onClick={onShowLiveDevelopment}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Play className="h-5 w-5 mr-2" />
                Watch Live Development Story
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}