import { Crown, Briefcase, Code, UserCheck, Shield } from 'lucide-react';
import { UserPersona, Persona } from '../types';

// Personas following Guidelines.md outcome-focused approach
export const personas: Record<UserPersona, Persona> = {
  'business-executive': {
    title: 'Business Executive',
    description: 'ROI-focused decision maker',
    icon: Crown,
    color: 'bg-purple-500',
    priorities: ['ROI & Cost Savings', 'Business Impact', 'Risk Mitigation', 'Competitive Advantage']
  },
  'operations-manager': {
    title: 'Operations Manager',
    description: 'Process optimization focused',
    icon: Briefcase,
    color: 'bg-blue-500',
    priorities: ['Team Productivity', 'Quality Control', 'Process Efficiency', 'Workflow Management']
  },
  'technical-implementer': {
    title: 'Technical Lead',
    description: 'Implementation and customization',
    icon: Code,
    color: 'bg-green-500',
    priorities: ['System Integration', 'Custom Agents', 'Performance Tuning', 'Technical Specs']
  },
  'quality-analyst': {
    title: 'Quality Analyst',
    description: 'Hands-on data validation',
    icon: UserCheck,
    color: 'bg-orange-500',
    priorities: ['Work Efficiency', 'AI Assistance', 'Clear Guidelines', 'Skill Development']
  },
  'data-scientist': {
    title: 'Data Scientist',
    description: 'Model and algorithm focused',
    icon: Shield,
    color: 'bg-red-500',
    priorities: ['Model Performance', 'Data Quality', 'Algorithm Optimization', 'Experimentation']
  }
};