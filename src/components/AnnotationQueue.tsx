import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  User,
  FileText,
  Image,
  Video,
  AudioWaveform,
  Filter,
  Search,
  Play,
  Pause,
  SkipForward
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  type: 'image' | 'video' | 'audio' | 'text';
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'review' | 'completed';
  assignee?: string;
  dueDate: string;
  description: string;
  progress: number;
}

const AnnotationQueue: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const tasks: Task[] = [
    {
      id: '1',
      title: 'Medical Scan Analysis - Emergency Cases',
      type: 'image',
      priority: 'high',
      status: 'pending',
      assignee: 'Dr. Sarah Chen',
      dueDate: '2024-01-15',
      description: 'Review and annotate emergency radiology scans for trauma detection',
      progress: 0
    },
    {
      id: '2',
      title: 'Clinical Report Quality Review',
      type: 'text',
      priority: 'medium',
      status: 'in-progress',
      assignee: 'Mike Rodriguez',
      dueDate: '2024-01-16',
      description: 'Validate AI-generated clinical reports for accuracy',
      progress: 65
    },
    {
      id: '3',
      title: 'Dashcam Footage Labeling',
      type: 'video',
      priority: 'medium',
      status: 'review',
      assignee: 'Emily Johnson',
      dueDate: '2024-01-17',
      description: 'Label objects and scenarios in autonomous vehicle footage',
      progress: 90
    },
    {
      id: '4',
      title: 'Transaction Fraud Validation',
      type: 'text',
      priority: 'high',
      status: 'pending',
      dueDate: '2024-01-15',
      description: 'Verify AI fraud detection results for financial transactions',
      progress: 0
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'image': return Image;
      case 'video': return Video;
      case 'audio': return AudioWaveform;
      case 'text': return FileText;
      default: return FileText;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'in-progress': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'review': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'completed': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-50 text-red-700 border-red-200';
      case 'medium': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'low': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Annotation Queue</h2>
          <p className="text-muted-foreground">Manage and track data annotation tasks across all projects</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      {/* Queue Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {tasks.filter(t => t.status === 'pending').length}
            </div>
            <div className="text-sm text-muted-foreground">Pending Tasks</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {tasks.filter(t => t.status === 'in-progress').length}
            </div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {tasks.filter(t => t.status === 'review').length}
            </div>
            <div className="text-sm text-muted-foreground">In Review</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {tasks.filter(t => t.status === 'completed').length}
            </div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Task Queue</CardTitle>
                <Tabs value={filter} onValueChange={setFilter}>
                  <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="pending">Pending</TabsTrigger>
                    <TabsTrigger value="in-progress">Active</TabsTrigger>
                    <TabsTrigger value="review">Review</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredTasks.map((task) => {
                  const TypeIcon = getTypeIcon(task.type);
                  
                  return (
                    <div 
                      key={task.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                        selectedTask?.id === task.id ? 'ring-2 ring-primary border-primary' : ''
                      }`}
                      onClick={() => setSelectedTask(task)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <TypeIcon className="h-5 w-5 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-sm mb-1">{task.title}</h4>
                            <p className="text-xs text-muted-foreground mb-2">{task.description}</p>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className={getStatusColor(task.status)}>
                                {task.status}
                              </Badge>
                              <Badge variant="outline" className={getPriorityColor(task.priority)}>
                                {task.priority}
                              </Badge>
                              {task.assignee && (
                                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                  <User className="h-3 w-3" />
                                  <span>{task.assignee}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                          <div>Due: {new Date(task.dueDate).toLocaleDateString()}</div>
                          {task.progress > 0 && (
                            <div className="mt-1">{task.progress}% complete</div>
                          )}
                        </div>
                      </div>
                      
                      {task.progress > 0 && (
                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full transition-all"
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Task Details */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Task Details</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedTask ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">{selectedTask.title}</h4>
                    <p className="text-xs text-muted-foreground">{selectedTask.description}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="capitalize">{selectedTask.type}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Priority:</span>
                      <Badge variant="outline" className={getPriorityColor(selectedTask.priority)}>
                        {selectedTask.priority}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant="outline" className={getStatusColor(selectedTask.status)}>
                        {selectedTask.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Assignee:</span>
                      <span>{selectedTask.assignee || 'Unassigned'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Due Date:</span>
                      <span>{new Date(selectedTask.dueDate).toLocaleDateString()}</span>
                    </div>
                    {selectedTask.progress > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress:</span>
                        <span>{selectedTask.progress}%</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pt-4 border-t">
                    {selectedTask.status === 'pending' && (
                      <Button className="w-full">
                        <Play className="h-4 w-4 mr-2" />
                        Start Task
                      </Button>
                    )}
                    {selectedTask.status === 'in-progress' && (
                      <>
                        <Button className="w-full">
                          <Pause className="h-4 w-4 mr-2" />
                          Pause Task  
                        </Button>
                        <Button variant="outline" className="w-full">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark Complete
                        </Button>
                      </>
                    )}
                    {selectedTask.status === 'review' && (
                      <Button className="w-full">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                    )}
                    <Button variant="outline" className="w-full">
                      <SkipForward className="h-4 w-4 mr-2" />
                      Reassign
                    </Button>
                  </div>
                </div>  
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a task to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AnnotationQueue;