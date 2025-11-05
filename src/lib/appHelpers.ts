import {
  Upload,
  Settings,
  Brain,
  UserCheck,
  FileText,
  Camera,
  Eye,
  Route,
  Zap as ZapIcon,
  Shield,
  CheckCircle,
  Scale,
  Download,
  BarChart3,
  Users,
  Search,
  Tag,
  Circle
} from 'lucide-react';

// Helper function to get icon component
export const getIconComponent = (iconName: string) => {
  const iconMap: { [key: string]: any } = {
    'Upload': Upload,
    'Settings': Settings,
    'Brain': Brain,
    'UserCheck': UserCheck,
    'FileText': FileText,
    'Camera': Camera,
    'Eye': Eye,
    'Route': Route,
    'Zap': ZapIcon,
    'Shield': Shield,
    'CheckCircle': CheckCircle,
    'Scale': Scale,
    'Download': Download,
    'BarChart': BarChart3,
    'Users': Users,
    'Search': Search,
    'Tag': Tag,
  };
  return iconMap[iconName] || Circle;
};

// Helper function to get stage status color
export const getStageStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-500';
    case 'active':
      return 'bg-blue-500';
    case 'blocked':
      return 'bg-red-500';
    case 'pending':
      return 'bg-gray-300';
    default:
      return 'bg-gray-300';
  }
};

// Helper function to get agent status color
export const getAgentStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'degraded':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'error':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};