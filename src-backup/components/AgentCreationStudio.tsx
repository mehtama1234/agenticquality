import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Wand2,
  Brain,
  Sparkles,
  Settings,
  Plus,
  Eye,
  Play,
  Save,
  Code,
  Palette,
  Zap
} from 'lucide-react';

const AgentCreationStudio: React.FC = () => {
  const [agentName, setAgentName] = useState('');
  const [agentDescription, setAgentDescription] = useState('');
  const [activeTab, setActiveTab] = useState('design');

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">AI Agent Creation Studio</h2>
          <p className="text-muted-foreground">Design and build custom AI agents for your workflows</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button>
            <Wand2 className="h-4 w-4 mr-2" />
            Create Agent
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Configuration */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-blue-500" />
                <span>Agent Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="design">Design</TabsTrigger>
                  <TabsTrigger value="capabilities">Capabilities</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>

                <TabsContent value="design" className="space-y-6">
                  <div>
                    <Label htmlFor="agent-name">Agent Name</Label>
                    <Input
                      id="agent-name"
                      value={agentName}
                      onChange={(e) => setAgentName(e.target.value)}
                      placeholder="Enter agent name"
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="agent-description">Description</Label>
                    <Textarea
                      id="agent-description"
                      value={agentDescription}
                      onChange={(e) => setAgentDescription(e.target.value)}
                      placeholder="Describe what this agent does"
                      rows={3}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label>Agent Type</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {[
                        { id: 'processor', label: 'Data Processor', icon: Zap },
                        { id: 'analyzer', label: 'Analyzer', icon: Brain },
                        { id: 'validator', label: 'Validator', icon: Settings },
                        { id: 'router', label: 'Router', icon: Plus }
                      ].map(type => {
                        const Icon = type.icon;
                        return (
                          <div
                            key={type.id}
                            className="p-3 border rounded-lg cursor-pointer hover:border-primary"
                          >
                            <div className="flex items-center space-x-2">
                              <Icon className="h-4 w-4" />
                              <span className="text-sm font-medium">{type.label}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="capabilities" className="space-y-6">
                  <div>
                    <Label>Core Capabilities</Label>
                    <div className="space-y-2 mt-2">
                      {[
                        'Data Processing',
                        'Quality Validation',
                        'Pattern Recognition',
                        'Anomaly Detection'
                      ].map(capability => (
                        <div key={capability} className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">{capability}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Performance Settings</Label>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div>
                        <Label className="text-xs">Accuracy Target (%)</Label>
                        <Input type="number" defaultValue="95" min="90" max="99" />
                      </div>
                      <div>
                        <Label className="text-xs">Processing Speed</Label>
                        <select className="w-full px-3 py-2 border rounded-md">
                          <option>Fast</option>
                          <option>Balanced</option>
                          <option>Thorough</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-6">
                  <div>
                    <Label>Custom Configuration</Label>
                    <Textarea
                      placeholder="Enter advanced configuration in YAML or JSON format"
                      rows={8}
                      className="mt-1 font-mono text-sm"
                    />
                  </div>

                  <div>
                    <Label>Resource Requirements</Label>
                    <div className="grid grid-cols-3 gap-4 mt-2">
                      <div>
                        <Label className="text-xs">CPU</Label>
                        <select className="w-full px-3 py-2 border rounded-md">
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                        </select>
                      </div>
                      <div>
                        <Label className="text-xs">Memory</Label>
                        <select className="w-full px-3 py-2 border rounded-md">
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                        </select>
                      </div>
                      <div>
                        <Label className="text-xs">Storage</Label>
                        <select className="w-full px-3 py-2 border rounded-md">
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-green-500" />
                <span>Preview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg bg-gradient-to-br from-blue-50 to-purple-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <Brain className="h-5 w-5 text-blue-500" />
                    <h4 className="font-medium">{agentName || 'New Agent'}</h4>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Custom
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {agentDescription || 'Agent description will appear here'}
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="font-medium text-sm">Agent Capabilities</h5>
                  <div className="text-xs text-muted-foreground">
                    Capabilities will be listed here based on your configuration
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="font-medium text-sm">Performance</h5>
                  <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Expected Accuracy:</span>
                      <span>95%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Processing Speed:</span>
                      <span>Fast</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-4">
                  <Play className="h-4 w-4 mr-2" />
                  Test Agent
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AgentCreationStudio;