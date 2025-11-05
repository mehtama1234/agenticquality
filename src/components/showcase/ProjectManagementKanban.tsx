import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DndContext, closestCorners, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import {
  Users,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  Circle,
  ChevronRight,
  Plus,
  BarChart,
  Briefcase,
  Target,
  TrendingUp,
  AlertTriangle,
  ListTodo,
  RefreshCw,
  Activity,
  GitBranch
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  status: 'backlog' | 'planning' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTeam: string[];
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  completedAt?: Date;
  progress?: number;
}

interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done' | 'blocked';
  assignee?: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  completedAt?: Date;
  blockedReason?: string;
  tags: string[];
}

interface Metrics {
  totalProjects: number;
  projectsByStatus: Record<Project['status'], number>;
  totalTasks: number;
  tasksByStatus: Record<Task['status'], number>;
  blockedTasks: Task[];
  overdueTasks: Task[];
  highPriorityTasks: Task[];
}

// Mock data generator - Updated for Guideline Extraction Project Sprints
const generateMockData = (): { projects: Project[], tasks: Task[], metrics: Metrics } => {
  const projects: Project[] = [
    // Sprint 1: Foundation & UI/UX
    {
      id: 'proj-1',
      title: 'UX Design & User Research',
      description: 'Complete UI/UX design for guideline upload and extraction flow',
      status: 'in-progress',
      priority: 'high',
      assignedTeam: ['UX MoE', 'Sarah Chen', 'Alex Rivera', 'Isabella Romano'],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      progress: 45
    },
    {
      id: 'proj-2',
      title: 'Frontend Foundation',
      description: 'Set up React/TypeScript project with shadcn/ui components',
      status: 'in-progress',
      priority: 'high',
      assignedTeam: ['Frontend Team', 'UX MoE'],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      progress: 30
    },
    {
      id: 'proj-3',
      title: 'Backend Architecture Design',
      description: 'Design microservices architecture and API specifications',
      status: 'planning',
      priority: 'high',
      assignedTeam: ['Backend Team', 'Architecture MoE'],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      progress: 15
    },
    // Sprint 2: Core Extraction Engine
    {
      id: 'proj-4',
      title: 'Guideline Upload & Processing',
      description: 'Implement file upload, PDF/Word parsing, and text extraction',
      status: 'planning',
      priority: 'critical',
      assignedTeam: ['Backend Team', 'AI Team'],
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
      progress: 0
    },
    {
      id: 'proj-5',
      title: 'Requirements Extraction AI',
      description: 'Build AI models for requirement identification and categorization',
      status: 'backlog',
      priority: 'critical',
      assignedTeam: ['AI Team', 'ML Engineers'],
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
      progress: 0
    },
    // Sprint 3: Workflow Generation
    {
      id: 'proj-6',
      title: 'Workflow Builder Backend',
      description: 'Create workflow generation engine with task dependencies',
      status: 'backlog',
      priority: 'high',
      assignedTeam: ['Backend Team', 'Workflow Specialists'],
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000),
      progress: 0
    }
  ];

  const tasks: Task[] = [
    // UX Design & User Research tasks
    {
      id: 'task-1',
      projectId: 'proj-1',
      title: 'User research interviews',
      description: 'Interview 10+ annotation teams about their workflow',
      status: 'in-progress',
      assignee: 'Dr. Marcus Webb',
      priority: 'high',
      tags: ['research', 'user-interviews'],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    },
    {
      id: 'task-2',
      projectId: 'proj-1',
      title: 'Create user personas',
      description: 'Define 3-5 key user personas for the platform',
      status: 'todo',
      assignee: 'Dr. Marcus Webb',
      priority: 'high',
      tags: ['research', 'personas'],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    },
    {
      id: 'task-3',
      projectId: 'proj-1',
      title: 'Design information architecture',
      description: 'Create sitemap and navigation structure',
      status: 'done',
      assignee: 'Sarah Chen',
      priority: 'high',
      tags: ['ia', 'navigation'],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      completedAt: new Date()
    },
    {
      id: 'task-4',
      projectId: 'proj-1',
      title: 'Create wireframes',
      description: 'Low-fidelity wireframes for all key screens',
      status: 'in-progress',
      assignee: 'Alex Rivera',
      priority: 'high',
      tags: ['design', 'wireframes'],
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    },
    // Frontend Foundation tasks
    {
      id: 'task-5',
      projectId: 'proj-2',
      title: 'Initialize React/TypeScript project',
      description: 'Set up Vite, React 18, TypeScript with best practices',
      status: 'done',
      assignee: 'Frontend Lead',
      priority: 'high',
      tags: ['setup', 'react', 'typescript'],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      completedAt: new Date()
    },
    {
      id: 'task-6',
      projectId: 'proj-2',
      title: 'Install and configure shadcn/ui',
      description: 'Set up component library with custom theme',
      status: 'in-progress',
      assignee: 'Frontend Team',
      priority: 'high',
      tags: ['shadcn', 'components'],
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      updatedAt: new Date()
    },
    // Backend Architecture tasks
    {
      id: 'task-7',
      projectId: 'proj-3',
      title: 'Design microservices architecture',
      description: 'Define service boundaries and communication patterns',
      status: 'todo',
      assignee: 'Architecture Team',
      priority: 'critical',
      tags: ['architecture', 'microservices'],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 'task-8',
      projectId: 'proj-3',
      title: 'Security architecture',
      description: 'Design auth, encryption, and security layers',
      status: 'blocked',
      assignee: 'Security Architect',
      priority: 'critical',
      tags: ['security', 'auth'],
      blockedReason: 'Waiting for compliance requirements from legal team',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  const metrics: Metrics = {
    totalProjects: projects.length,
    projectsByStatus: {
      backlog: projects.filter(p => p.status === 'backlog').length,
      planning: projects.filter(p => p.status === 'planning').length,
      'in-progress': projects.filter(p => p.status === 'in-progress').length,
      review: projects.filter(p => p.status === 'review').length,
      completed: projects.filter(p => p.status === 'completed').length
    },
    totalTasks: tasks.length,
    tasksByStatus: {
      todo: tasks.filter(t => t.status === 'todo').length,
      'in-progress': tasks.filter(t => t.status === 'in-progress').length,
      review: tasks.filter(t => t.status === 'review').length,
      done: tasks.filter(t => t.status === 'done').length,
      blocked: tasks.filter(t => t.status === 'blocked').length
    },
    blockedTasks: tasks.filter(t => t.status === 'blocked'),
    overdueTasks: tasks.filter(t => 
      t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done'
    ),
    highPriorityTasks: tasks.filter(t => t.priority === 'high' && t.status !== 'done')
  };

  return { projects, tasks, metrics };
};

export function ProjectManagementKanban() {
  const { toast } = useToast();
  const [data, setData] = useState(() => generateMockData());
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showNewProjectDialog, setShowNewProjectDialog] = useState(false);
  const [activeTab, setActiveTab] = useState<'kanban' | 'metrics' | 'standup'>('kanban');

  const kanbanColumns = [
    { id: 'backlog', title: 'Backlog', color: 'bg-gray-100', icon: Circle },
    { id: 'planning', title: 'Planning', color: 'bg-blue-50', icon: GitBranch },
    { id: 'in-progress', title: 'In Progress', color: 'bg-yellow-50', icon: Clock },
    { id: 'review', title: 'Review', color: 'bg-purple-50', icon: AlertCircle },
    { id: 'completed', title: 'Completed', color: 'bg-green-50', icon: CheckCircle }
  ];

  const getProjectsByStatus = (status: Project['status']) => {
    return data.projects.filter(p => p.status === status);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over || active.id === over.id) return;

    const projectId = active.id as string;
    const newStatus = over.id as Project['status'];
    
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(p => 
        p.id === projectId ? { ...p, status: newStatus, updatedAt: new Date() } : p
      )
    }));

    toast({
      title: "Project moved",
      description: `Project moved to ${newStatus}`,
    });
  };

  const createNewProject = (projectData: Partial<Project>) => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title: projectData.title || '',
      description: projectData.description || '',
      status: 'planning',
      priority: projectData.priority || 'medium',
      assignedTeam: projectData.assignedTeam || [],
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: projectData.dueDate,
      progress: 0
    };

    setData(prev => ({
      ...prev,
      projects: [...prev.projects, newProject],
      metrics: {
        ...prev.metrics,
        totalProjects: prev.totalProjects + 1,
        projectsByStatus: {
          ...prev.projectsByStatus,
          planning: prev.projectsByStatus.planning + 1
        }
      }
    }));

    setShowNewProjectDialog(false);
    
    toast({
      title: "Project created",
      description: "New project added to planning",
    });
  };

  const getDaysUntilDue = (dueDate?: Date) => {
    if (!dueDate) return null;
    const days = Math.ceil((new Date(dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Project Management
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            PM MoE Kanban Board
          </p>
        </div>
        
        <div className="flex-1 p-4">
          <div className="space-y-4">
            {/* Quick Stats */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Projects</span>
                  <span className="font-bold">{data.metrics.totalProjects}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">In Progress</span>
                  <span className="font-bold text-yellow-600">
                    {data.metrics.projectsByStatus['in-progress']}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Blocked Tasks</span>
                  <span className="font-bold text-red-600">
                    {data.metrics.blockedTasks.length}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="space-y-1">
              <Button
                variant={activeTab === 'kanban' ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => setActiveTab('kanban')}
              >
                <Target className="h-4 w-4 mr-2" />
                Kanban Board
              </Button>
              <Button
                variant={activeTab === 'metrics' ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => setActiveTab('metrics')}
              >
                <BarChart className="h-4 w-4 mr-2" />
                Metrics
              </Button>
              <Button
                variant={activeTab === 'standup' ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => setActiveTab('standup')}
              >
                <Activity className="h-4 w-4 mr-2" />
                Daily Standup
              </Button>
            </div>
            
            <Separator />
            
            {/* Actions */}
            <Dialog open={showNewProjectDialog} onOpenChange={setShowNewProjectDialog}>
              <DialogTrigger asChild>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Project</DialogTitle>
                  <DialogDescription>
                    Add a new project to the backlog
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <Input 
                      placeholder="Project title" 
                      id="project-title"
                    />
                  </div>
                  <div>
                    <Textarea 
                      placeholder="Project description" 
                      id="project-description"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Select defaultValue="medium">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="high">High Priority</SelectItem>
                        <SelectItem value="critical">Critical Priority</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" onClick={() => setShowNewProjectDialog(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => {
                      const title = (document.getElementById('project-title') as HTMLInputElement)?.value;
                      const description = (document.getElementById('project-description') as HTMLTextAreaElement)?.value;
                      if (title) {
                        createNewProject({ title, description });
                      }
                    }}>
                      Create Project
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">
              {activeTab === 'kanban' && 'Project Kanban Board'}
              {activeTab === 'metrics' && 'Project Metrics'}
              {activeTab === 'standup' && 'Daily Standup'}
            </h1>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                PM MoE Active
              </Badge>
              <Badge variant="outline" className="text-xs">
                {new Date().toLocaleDateString()}
              </Badge>
            </div>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'kanban' && (
          <div className="flex-1 overflow-x-auto p-4">
            <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
              <div className="flex gap-4 min-w-fit h-full">
                {kanbanColumns.map(column => (
                  <div key={column.id} className="w-80">
                    <div className={`rounded-t-lg p-3 ${column.color}`}>
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium flex items-center gap-2">
                          <column.icon className="h-4 w-4" />
                          {column.title}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          {getProjectsByStatus(column.id as Project['status']).length}
                        </Badge>
                      </div>
                    </div>
                    <ScrollArea className="h-[calc(100%-3rem)] bg-gray-50 rounded-b-lg">
                      <SortableContext 
                        items={getProjectsByStatus(column.id as Project['status']).map(p => p.id)}
                        strategy={verticalListSortingStrategy}
                      >
                        <div className="p-2 space-y-2 min-h-[200px]">
                          {getProjectsByStatus(column.id as Project['status']).map(project => (
                            <Card 
                              key={project.id} 
                              className="cursor-pointer hover:shadow-md transition-shadow"
                              onClick={() => setSelectedProject(project)}
                            >
                              <CardHeader className="p-3">
                                <div className="flex items-start justify-between">
                                  <CardTitle className="text-sm line-clamp-2">
                                    {project.title}
                                  </CardTitle>
                                  <Badge variant={getPriorityColor(project.priority)} className="text-xs">
                                    {project.priority}
                                  </Badge>
                                </div>
                                <CardDescription className="text-xs line-clamp-2 mt-1">
                                  {project.description}
                                </CardDescription>
                              </CardHeader>
                              <CardContent className="p-3 pt-0">
                                {/* Progress */}
                                {project.progress !== undefined && (
                                  <div className="mb-2">
                                    <Progress value={project.progress} className="h-2" />
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {project.progress}% complete
                                    </p>
                                  </div>
                                )}
                                
                                {/* Team */}
                                {project.assignedTeam.length > 0 && (
                                  <div className="flex items-center gap-1 mb-2">
                                    <Users className="h-3 w-3 text-muted-foreground" />
                                    <span className="text-xs text-muted-foreground">
                                      {project.assignedTeam.slice(0, 2).join(', ')}
                                      {project.assignedTeam.length > 2 && ` +${project.assignedTeam.length - 2}`}
                                    </span>
                                  </div>
                                )}
                                
                                {/* Due date */}
                                {project.dueDate && (
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3 text-muted-foreground" />
                                    <span className="text-xs text-muted-foreground">
                                      {(() => {
                                        const days = getDaysUntilDue(project.dueDate);
                                        if (days === null) return '';
                                        if (days < 0) return `${Math.abs(days)} days overdue`;
                                        if (days === 0) return 'Due today';
                                        if (days === 1) return 'Due tomorrow';
                                        return `Due in ${days} days`;
                                      })()}
                                    </span>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </SortableContext>
                    </ScrollArea>
                  </div>
                ))}
              </div>
            </DndContext>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="flex-1 p-6 overflow-auto">
            {/* Sprint Overview */}
            <div className="mb-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Sprint 1: Foundation & UI/UX (Week 1-2)
                  </CardTitle>
                  <CardDescription>
                    Current sprint focusing on UX research, design system, and technical foundations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Sprint Progress</p>
                      <p className="text-xs text-muted-foreground">3 of 14 days completed</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">35%</p>
                      <p className="text-xs text-muted-foreground">overall progress</p>
                    </div>
                  </div>
                  <Progress value={35} className="h-3" />
                  
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="text-center">
                      <p className="text-sm font-medium">Story Points</p>
                      <p className="text-lg font-bold">15 / 42</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">Team Velocity</p>
                      <p className="text-lg font-bold">5 pts/day</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">Sprint Health</p>
                      <Badge variant="default" className="mt-1">On Track</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {/* Metric Cards */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    Total Projects
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{data.metrics.totalProjects}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Across all sprints
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <ListTodo className="h-4 w-4" />
                    Total Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{data.metrics.totalTasks}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {data.metrics.tasksByStatus.done} completed
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    Blocked
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-red-600">
                    {data.metrics.blockedTasks.length}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Require attention
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    High Priority
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{data.metrics.highPriorityTasks.length}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Active tasks
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Projects by Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(data.metrics.projectsByStatus).map(([status, count]) => (
                      <div key={status}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm capitalize">{status}</span>
                          <span className="text-sm font-bold">{count}</span>
                        </div>
                        <Progress 
                          value={(count / data.metrics.totalProjects) * 100} 
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Tasks by Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(data.metrics.tasksByStatus).map(([status, count]) => (
                      <div key={status}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm capitalize">{status}</span>
                          <span className="text-sm font-bold">{count}</span>
                        </div>
                        <Progress 
                          value={(count / data.metrics.totalTasks) * 100} 
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Blocked Tasks */}
            {data.metrics.blockedTasks.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Blocked Tasks Requiring Attention</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {data.metrics.blockedTasks.map(task => (
                      <div key={task.id} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{task.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {task.blockedReason}
                          </p>
                          <div className="flex gap-2 mt-2">
                            {task.assignee && (
                              <Badge variant="outline" className="text-xs">
                                {task.assignee}
                              </Badge>
                            )}
                            <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                              {task.priority}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {activeTab === 'standup' && (
          <div className="flex-1 p-6 overflow-auto">
            <Card>
              <CardHeader>
                <CardTitle>Daily Standup Summary</CardTitle>
                <CardDescription>
                  Generated by PM MoE on {new Date().toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Sprint 1 Status */}
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-blue-600" />
                    Current Sprint: Foundation & UI/UX
                  </h3>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Day:</span>
                      <span className="ml-2 font-medium">3 of 14</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Velocity:</span>
                      <span className="ml-2 font-medium">5 pts/day</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Burndown:</span>
                      <span className="ml-2 font-medium text-green-600">On Track</span>
                    </div>
                  </div>
                </div>
                
                {/* Today's Focus */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Today's Focus (Day 3)
                  </h3>
                  <div className="space-y-2">
                    {data.metrics.blockedTasks.length > 2 && (
                      <div className="p-3 bg-red-50 rounded-lg flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                        <span className="text-sm">Unblock critical tasks</span>
                      </div>
                    )}
                    {data.metrics.highPriorityTasks.length > 0 && (
                      <div className="p-3 bg-yellow-50 rounded-lg flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm">Complete high priority tasks</span>
                      </div>
                    )}
                    {data.metrics.overdueTasks.length > 0 && (
                      <div className="p-3 bg-orange-50 rounded-lg flex items-center gap-2">
                        <Clock className="h-4 w-4 text-orange-500" />
                        <span className="text-sm">Address overdue items</span>
                      </div>
                    )}
                    {data.metrics.blockedTasks.length === 0 && 
                     data.metrics.highPriorityTasks.length === 0 && 
                     data.metrics.overdueTasks.length === 0 && (
                      <div className="p-3 bg-green-50 rounded-lg flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Maintain project momentum</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Projects in Progress */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Projects in Progress
                  </h3>
                  <div className="space-y-2">
                    {getProjectsByStatus('in-progress').map(project => (
                      <Card key={project.id}>
                        <CardContent className="p-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium text-sm">{project.title}</p>
                              <div className="flex items-center gap-2 mt-1">
                                {project.progress !== undefined && (
                                  <Badge variant="outline" className="text-xs">
                                    {project.progress}% complete
                                  </Badge>
                                )}
                                <Badge variant={getPriorityColor(project.priority)} className="text-xs">
                                  {project.priority}
                                </Badge>
                              </div>
                            </div>
                            {project.dueDate && (
                              <div className="text-xs text-muted-foreground">
                                {(() => {
                                  const days = getDaysUntilDue(project.dueDate);
                                  if (days === null) return '';
                                  if (days < 0) return `${Math.abs(days)} days overdue`;
                                  return `${days} days left`;
                                })()}
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Action Items */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <ListTodo className="h-4 w-4" />
                    Action Items
                  </h3>
                  <div className="space-y-2">
                    {data.metrics.blockedTasks.map(task => (
                      <div key={task.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Unblock: {task.title}</span>
                        {task.assignee && (
                          <Badge variant="outline" className="text-xs ml-auto">
                            {task.assignee}
                          </Badge>
                        )}
                      </div>
                    ))}
                    {data.metrics.overdueTasks.map(task => (
                      <div key={task.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Complete overdue: {task.title}</span>
                        {task.assignee && (
                          <Badge variant="outline" className="text-xs ml-auto">
                            {task.assignee}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* PM Team */}
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Standup coordinated by Lisa Chen (PM Orchestrator) with insights from:
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline">Sophia Martinez - Progress Tracking</Badge>
                    <Badge variant="outline">Alex Johnson - Risk Analysis</Badge>
                    <Badge variant="outline">Elena Rodriguez - Team Communication</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Project Detail Dialog */}
      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedProject.title}</DialogTitle>
              <DialogDescription>{selectedProject.description}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="flex gap-2">
                <Badge variant={getPriorityColor(selectedProject.priority)}>
                  {selectedProject.priority} priority
                </Badge>
                <Badge variant="outline">{selectedProject.status}</Badge>
                {selectedProject.progress !== undefined && (
                  <Badge variant="secondary">{selectedProject.progress}% complete</Badge>
                )}
              </div>
              
              {selectedProject.assignedTeam.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Assigned Teams</p>
                  <div className="flex gap-2 flex-wrap">
                    {selectedProject.assignedTeam.map(team => (
                      <Badge key={team} variant="outline">{team}</Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Tasks */}
              <div>
                <p className="text-sm font-medium mb-2">Related Tasks</p>
                <div className="space-y-2">
                  {data.tasks
                    .filter(t => t.projectId === selectedProject.id)
                    .map(task => (
                      <Card key={task.id}>
                        <CardContent className="p-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-medium">{task.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {task.description}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge 
                                  variant={
                                    task.status === 'done' ? 'default' :
                                    task.status === 'blocked' ? 'destructive' :
                                    'outline'
                                  } 
                                  className="text-xs"
                                >
                                  {task.status}
                                </Badge>
                                {task.assignee && (
                                  <span className="text-xs text-muted-foreground">
                                    {task.assignee}
                                  </span>
                                )}
                              </div>
                              {task.blockedReason && (
                                <p className="text-xs text-red-600 mt-2">
                                  Blocked: {task.blockedReason}
                                </p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  }
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}