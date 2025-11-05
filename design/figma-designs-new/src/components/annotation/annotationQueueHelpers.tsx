import { 
  AlertTriangle, 
  Star, 
  ShieldAlert, 
  Target, 
  Zap, 
  BookOpen, 
  Info 
} from 'lucide-react';
import { AnnotationTask, Priority, Category, SortOption } from './annotationQueueConstants';

export const getPriorityColor = (priority: Priority) => {
  switch (priority) {
    case 'urgent': return 'bg-red-500 text-white';
    case 'high': return 'bg-orange-500 text-white';
    case 'medium': return 'bg-blue-500 text-white';
    case 'low': return 'bg-gray-500 text-white';
    default: return 'bg-gray-500 text-white';
  }
};

export const getReasonColor = (reason: string, category: Category) => {
  switch (category) {
    case 'uncertainty': return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-200';
    case 'novel': return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-200';
    case 'quality': return 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-200';
    case 'boundary': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-200';
    case 'inconsistency': return 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950 dark:text-yellow-200';
    case 'calibration': return 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-200';
    default: return 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-950 dark:text-gray-200';
  }
};

export const getCategoryIcon = (category: Category) => {
  switch (category) {
    case 'uncertainty': return AlertTriangle;
    case 'novel': return Star;
    case 'quality': return ShieldAlert;
    case 'boundary': return Target;
    case 'inconsistency': return Zap;
    case 'calibration': return BookOpen;
    default: return Info;
  }
};

export const getComplexityColor = (complexity: string) => {
  switch (complexity) {
    case 'very-high': return 'bg-red-500';
    case 'high': return 'bg-orange-500';
    case 'medium': return 'bg-yellow-500';
    case 'low': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

export const sortTasks = (tasks: AnnotationTask[], sortBy: SortOption): AnnotationTask[] => {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case 'learning-value':
        return b.learningValue - a.learningValue;
      case 'urgency':
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        return (priorityOrder[b.priority as keyof typeof priorityOrder] || 0) - 
               (priorityOrder[a.priority as keyof typeof priorityOrder] || 0);
      case 'uncertainty':
        return a.confidence - b.confidence;
      case 'impact':
        return b.similarCases - a.similarCases;
      default:
        return b.learningValue - a.learningValue;
    }
  });
};

export const filterTasks = (tasks: AnnotationTask[], filter: string, searchTerm: string): AnnotationTask[] => {
  return tasks.filter(task => {
    const matchesFilter = filter === 'all' || task.status === filter || task.priority === filter || task.category === filter;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.aiExplanation.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });
};