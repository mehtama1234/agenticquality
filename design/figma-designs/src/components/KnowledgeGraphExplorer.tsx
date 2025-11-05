import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Network, Plus, Search, CheckCircle, XCircle, Brain, Link, Eye, Zap } from 'lucide-react';

const knowledgeNodes = [
  {
    id: 1,
    concept: 'Medical Imaging',
    type: 'Domain',
    confidence: 0.98,
    connections: 8,
    status: 'approved',
    description: 'Primary domain for radiology and diagnostic imaging tasks',
    examples: ['X-Ray Analysis', 'CT Scan Interpretation', 'MRI Assessment'],
    suggestedBy: 'AI Learning'
  },
  {
    id: 2,
    concept: 'Pneumonia Detection',
    type: 'Task',
    confidence: 0.95,
    connections: 5,
    status: 'approved',
    description: 'Binary classification task for detecting pneumonia in chest X-rays',
    examples: ['Infiltrate patterns', 'Opacity regions', 'Normal vs abnormal'],
    suggestedBy: 'Human Expert'
  },
  {
    id: 3,
    concept: 'Lung Opacity',
    type: 'Feature',
    confidence: 0.92,
    connections: 12,
    status: 'pending',
    description: 'Visual pattern indicating potential lung pathology',
    examples: ['Ground glass', 'Consolidation', 'Reticular patterns'],
    suggestedBy: 'RLHF Feedback'
  },
  {
    id: 4,
    concept: 'Image Quality Assessment',
    type: 'Process',
    confidence: 0.89,
    connections: 3,
    status: 'approved',
    description: 'Systematic evaluation of image clarity and diagnostic value',
    examples: ['Motion artifacts', 'Contrast quality', 'Anatomical visibility'],
    suggestedBy: 'AI Learning'
  },
  {
    id: 5,
    concept: 'Annotation Guidelines',
    type: 'Rule',
    confidence: 0.97,
    connections: 15,
    status: 'pending',
    description: 'Standardized procedures for consistent data labeling',
    examples: ['Bounding box rules', 'Classification criteria', 'Edge cases'],
    suggestedBy: 'Human Expert'
  }
];

const connections = [
  { from: 1, to: 2, strength: 'strong', type: 'contains' },
  { from: 2, to: 3, strength: 'strong', type: 'involves' },
  { from: 1, to: 4, strength: 'medium', type: 'requires' },
  { from: 5, to: 2, strength: 'strong', type: 'governs' },
  { from: 5, to: 3, strength: 'medium', type: 'defines' }
];

const getTypeColor = (type: string) => {
  const colors = {
    Domain: 'bg-blue-500 text-white',
    Task: 'bg-green-500 text-white',
    Feature: 'bg-purple-500 text-white',
    Process: 'bg-orange-500 text-white',
    Rule: 'bg-red-500 text-white'
  };
  return colors[type as keyof typeof colors] || 'bg-gray-500 text-white';
};

const getStatusIcon = (status: string) => {
  return status === 'approved' ? (
    <CheckCircle className="h-4 w-4 text-green-500" />
  ) : (
    <XCircle className="h-4 w-4 text-orange-500" />
  );
};

export default function KnowledgeGraphExplorer() {
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [isAddNodeOpen, setIsAddNodeOpen] = useState(false);
  const [newNode, setNewNode] = useState({
    concept: '',
    type: 'Feature',
    description: '',
    examples: ''
  });

  const handleApproveNode = (nodeId: number) => {
    console.log('Approving node:', nodeId);
    // In a real app, this would update the node status
  };

  const handleRejectNode = (nodeId: number) => {
    console.log('Rejecting node:', nodeId);
    // In a real app, this would update the node status
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Knowledge Graph Explorer</h2>
          <p className="text-muted-foreground">Visualize and manage the project's central brain - the knowledge network</p>
        </div>
        <div className="flex space-x-3">
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search concepts..." className="w-64" />
          </div>
          <Dialog open={isAddNodeOpen} onOpenChange={setIsAddNodeOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Concept
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Concept</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="concept">Concept Name</Label>
                  <Input
                    id="concept"
                    value={newNode.concept}
                    onChange={(e) => setNewNode({ ...newNode, concept: e.target.value })}
                    placeholder="Enter concept name"
                  />
                </div>
                <div>
                  <Label htmlFor="type">Type</Label>
                  <select
                    id="type"
                    value={newNode.type}
                    onChange={(e) => setNewNode({ ...newNode, type: e.target.value })}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Domain">Domain</option>
                    <option value="Task">Task</option>
                    <option value="Feature">Feature</option>
                    <option value="Process">Process</option>
                    <option value="Rule">Rule</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newNode.description}
                    onChange={(e) => setNewNode({ ...newNode, description: e.target.value })}
                    placeholder="Describe this concept"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddNodeOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsAddNodeOpen(false)}>
                    Add Concept
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Graph Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Concepts</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">
              12 pending approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connections</CardTitle>
            <Link className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">
              85% strong relationships
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Suggestions</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">
              Based on human feedback
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confidence</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">
              Average across all nodes
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Visual Graph Representation */}
        <div className="col-span-2">
          <Card className="h-[600px]">
            <CardHeader>
              <CardTitle>Interactive Knowledge Graph</CardTitle>
              <p className="text-sm text-muted-foreground">
                Click nodes to explore relationships and manage approvals
              </p>
            </CardHeader>
            <CardContent className="h-full">
              {/* This would be a real interactive graph visualization in production */}
              <div className="relative w-full h-full bg-muted/20 rounded-lg p-6 overflow-hidden">
                {/* Central Domain Node */}
                <div 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  onClick={() => setSelectedNode(knowledgeNodes[0])}
                >
                  <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow">
                    <div className="text-center">
                      <Network className="h-6 w-6 mx-auto mb-1" />
                      <div className="text-xs font-medium">Medical Imaging</div>
                    </div>
                  </div>
                </div>

                {/* Connected Nodes */}
                <div 
                  className="absolute top-20 left-20 cursor-pointer"
                  onClick={() => setSelectedNode(knowledgeNodes[1])}
                >
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-md hover:shadow-lg transition-shadow">
                    <div className="text-center">
                      <div className="text-xs font-medium">Pneumonia Detection</div>
                    </div>
                  </div>
                  {/* Connection line */}
                  <svg className="absolute top-8 left-16 w-32 h-32 -z-10">
                    <line x1="0" y1="0" x2="120" y2="120" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
                  </svg>
                </div>

                <div 
                  className="absolute top-20 right-20 cursor-pointer"
                  onClick={() => setSelectedNode(knowledgeNodes[2])}
                >
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white shadow-md hover:shadow-lg transition-shadow">
                    <div className="text-center">
                      <div className="text-xs font-medium">Lung Opacity</div>
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  {/* Connection line */}
                  <svg className="absolute top-8 right-16 w-32 h-32 -z-10">
                    <line x1="32" y1="0" x2="-88" y2="120" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
                  </svg>
                </div>

                <div 
                  className="absolute bottom-20 left-32 cursor-pointer"
                  onClick={() => setSelectedNode(knowledgeNodes[3])}
                >
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-md hover:shadow-lg transition-shadow">
                    <div className="text-center">
                      <div className="text-xs font-medium">Quality Assessment</div>
                    </div>
                  </div>
                  {/* Connection line */}
                  <svg className="absolute top-8 left-16 w-24 h-24 -z-10">
                    <line x1="0" y1="0" x2="80" y2="-100" stroke="#94a3b8" strokeWidth="2" />
                  </svg>
                </div>

                <div 
                  className="absolute bottom-20 right-32 cursor-pointer"
                  onClick={() => setSelectedNode(knowledgeNodes[4])}
                >
                  <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white shadow-md hover:shadow-lg transition-shadow">
                    <div className="text-center">
                      <div className="text-xs font-medium">Guidelines</div>
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  {/* Connection line */}
                  <svg className="absolute top-8 right-16 w-24 h-24 -z-10">
                    <line x1="32" y1="0" x2="-48" y2="-100" stroke="#94a3b8" strokeWidth="2" />
                  </svg>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-background/90 p-3 rounded-lg border">
                  <div className="text-xs font-medium mb-2">Legend</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span>Pending Approval</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-1 bg-muted"></div>
                      <span>Strong Connection</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-1 bg-muted border-dashed"></div>
                      <span>Weak Connection</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Node Details Panel */}
        <div className="space-y-4">
          {selectedNode ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Eye className="h-5 w-5" />
                    <span>Node Details</span>
                  </CardTitle>
                  {getStatusIcon(selectedNode.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium">{selectedNode.concept}</h4>
                  <Badge className={getTypeColor(selectedNode.type)}>
                    {selectedNode.type}
                  </Badge>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Description</div>
                  <p className="text-sm">{selectedNode.description}</p>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-1">Examples</div>
                  <div className="space-y-1">
                    {selectedNode.examples.map((example: string, index: number) => (
                      <div key={index} className="text-sm bg-muted px-2 py-1 rounded">
                        {example}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Confidence</span>
                  <Badge variant="outline">{(selectedNode.confidence * 100).toFixed(1)}%</Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Connections</span>
                  <Badge variant="outline">{selectedNode.connections}</Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Suggested by</span>
                  <Badge variant="outline">{selectedNode.suggestedBy}</Badge>
                </div>

                {selectedNode.status === 'pending' && (
                  <div className="flex space-x-2 pt-4">
                    <Button 
                      size="sm" 
                      onClick={() => handleApproveNode(selectedNode.id)}
                      className="flex-1"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleRejectNode(selectedNode.id)}
                      className="flex-1"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64 text-muted-foreground">
                <div className="text-center">
                  <Network className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Click on a node to view details</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Pending Approvals */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Approvals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {knowledgeNodes.filter(node => node.status === 'pending').map(node => (
                  <div key={node.id} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{node.concept}</div>
                      <div className="text-xs text-muted-foreground">{node.suggestedBy}</div>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline" onClick={() => handleApproveNode(node.id)}>
                        <CheckCircle className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleRejectNode(node.id)}>
                        <XCircle className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}