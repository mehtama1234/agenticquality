import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Rocket,
  Building,
  FileText,
  Image,
  Video,
  AudioWaveform,
  MessageSquareText,
  Target,
  Users,
  Calendar,
  Settings,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const NewProjectSetup: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [projectData, setProjectData] = useState({
    name: '',
    description: '',
    industry: '',
    dataTypes: [] as string[],
    expectedVolume: '',
    timeline: '',
    teamSize: ''
  });

  const steps = [
    { title: 'Project Basics', description: 'Name and description' },
    { title: 'Data Configuration', description: 'Data types and volume' },
    { title: 'Team Setup', description: 'Resources and timeline' },
    { title: 'Review & Launch', description: 'Final review' }
  ];

  const industries = [
    'Healthcare', 'Finance', 'Automotive', 'Legal', 'Manufacturing', 'Retail', 'Other'
  ];

  const dataTypeOptions = [
    { id: 'text', label: 'Text Documents', icon: MessageSquareText },
    { id: 'image', label: 'Images', icon: Image },
    { id: 'video', label: 'Video Files', icon: Video },
    { id: 'audio', label: 'Audio Files', icon: AudioWaveform }
  ];

  const handleDataTypeToggle = (dataType: string) => {
    setProjectData(prev => ({
      ...prev,
      dataTypes: prev.dataTypes.includes(dataType)
        ? prev.dataTypes.filter(dt => dt !== dataType)
        : [...prev.dataTypes, dataType]
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="project-name">Project Name</Label>
              <Input
                id="project-name"
                value={projectData.name}
                onChange={(e) => setProjectData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your project name"
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="project-description">Project Description</Label>
              <Textarea
                id="project-description"
                value={projectData.description}
                onChange={(e) => setProjectData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe what you want to accomplish with this project"
                rows={3}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="industry">Industry</Label>
              <select
                id="industry"
                value={projectData.industry}
                onChange={(e) => setProjectData(prev => ({ ...prev, industry: e.target.value }))}
                className="mt-1 w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select your industry</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label>Data Types</Label>
              <p className="text-sm text-muted-foreground mb-4">
                Select the types of data you'll be working with
              </p>
              <div className="grid grid-cols-2 gap-3">
                {dataTypeOptions.map(option => {
                  const Icon = option.icon;
                  const isSelected = projectData.dataTypes.includes(option.id);
                  
                  return (
                    <div
                      key={option.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        isSelected ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleDataTypeToggle(option.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{option.label}</span>
                        {isSelected && <CheckCircle className="h-4 w-4 text-primary ml-auto" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div>
              <Label htmlFor="expected-volume">Expected Data Volume</Label>
              <select
                id="expected-volume"
                value={projectData.expectedVolume}
                onChange={(e) => setProjectData(prev => ({ ...prev, expectedVolume: e.target.value }))}
                className="mt-1 w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select expected volume</option>
                <option value="small">Small (< 1,000 items/day)</option>
                <option value="medium">Medium (1,000 - 10,000 items/day)</option>
                <option value="large">Large (10,000 - 100,000 items/day)</option>
                <option value="enterprise">Enterprise (> 100,000 items/day)</option>
              </select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="team-size">Team Size</Label>
              <select
                id="team-size"
                value={projectData.teamSize}
                onChange={(e) => setProjectData(prev => ({ ...prev, teamSize: e.target.value }))}
                className="mt-1 w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select team size</option>
                <option value="1-5">1-5 people</option>
                <option value="6-15">6-15 people</option>
                <option value="16-50">16-50 people</option>
                <option value="50+">50+ people</option>
              </select>
            </div>
            
            <div>
              <Label htmlFor="timeline">Project Timeline</Label>
              <select
                id="timeline"
                value={projectData.timeline}
                onChange={(e) => setProjectData(prev => ({ ...prev, timeline: e.target.value }))}
                className="mt-1 w-full px-3 py-2 border rounded-md"
              >
                <option value="">Select timeline</option>
                <option value="1-month">1 month</option>
                <option value="3-months">3 months</option>
                <option value="6-months">6 months</option>
                <option value="12-months">12+ months</option>
                <option value="ongoing">Ongoing</option>
              </select>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-medium mb-4">Project Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{projectData.name || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Industry:</span>
                  <span className="font-medium">{projectData.industry || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Data Types:</span>
                  <div className="flex space-x-1">
                    {projectData.dataTypes.length > 0 ? (
                      projectData.dataTypes.map(type => (
                        <Badge key={type} variant="outline">{type}</Badge>
                      ))
                    ) : (
                      <span className="font-medium">Not specified</span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Volume:</span>
                  <span className="font-medium">{projectData.expectedVolume || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Team Size:</span>
                  <span className="font-medium">{projectData.teamSize || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Timeline:</span>
                  <span className="font-medium">{projectData.timeline || 'Not specified'}</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Ready to create your data quality project?
              </p>
              <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600">
                <Rocket className="h-4 w-4 mr-2" />
                Launch Project
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Create New Project</h2>
        <p className="text-muted-foreground">Set up a new data quality project in just a few steps</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              index < currentStep ? 'bg-green-500' :
              index === currentStep ? 'bg-blue-500' : 'bg-gray-200'
            }`}>
              {index < currentStep ? (
                <CheckCircle className="h-4 w-4 text-white" />
              ) : (
                <span className={`text-sm font-medium ${
                  index === currentStep ? 'text-white' : 'text-gray-600'
                }`}>
                  {index + 1}
                </span>
              )}
            </div>
            <div className="text-left">
              <div className={`text-sm font-medium ${
                index === currentStep ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {step.title}
              </div>
              <div className="text-xs text-muted-foreground">
                {step.description}
              </div>
            </div>
            {index < steps.length - 1 && (
              <ArrowRight className="h-4 w-4 text-muted-foreground mx-2" />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep].title}</CardTitle>
        </CardHeader>
        <CardContent>
          {renderStep()}
          
          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            {currentStep < steps.length - 1 ? (
              <Button onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button 
                className="bg-gradient-to-r from-green-500 to-blue-600"
                onClick={() => {
                  // Handle project creation
                  console.log('Creating project:', projectData);
                }}
              >
                Create Project
                <Rocket className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewProjectSetup;