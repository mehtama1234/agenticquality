import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, User, Briefcase, GraduationCap, Award, Clock,
  CheckCircle, AlertCircle, ChevronRight, Target, Activity,
  Sparkles, TrendingUp, Zap, Shield, Database, Brain,
  Star, BarChart3, DollarSign, Calendar, MapPin, Plus,
  Minus, MoreVertical, Copy, UserPlus, Mail, Phone, GitBranch
} from 'lucide-react';

interface Skill {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
  icon: React.ElementType;
  importance: 'Critical' | 'Important' | 'Nice to Have';
}

interface RoleCard {
  id: string;
  icon: React.ElementType;
  title: string;
  level: string;
  count: number;
  experience: string;
  skills: Skill[];
  color: string;
  availability?: 'Immediate' | '1-2 weeks' | '2-4 weeks';
  costRange?: string;
  location?: string;
  certifications?: string[];
  performance?: {
    accuracy: number;
    speed: number;
    reliability: number;
  };
}

// Enhanced Team Member Card Component
const EnhancedTeamCard: React.FC<{ 
  role: RoleCard; 
  isSelected: boolean; 
  onSelect: () => void; 
  onViewDetails: () => void;
  isExpanded: boolean;
}> = ({ role, isSelected, onSelect, onViewDetails, isExpanded }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [count, setCount] = useState(role.count);

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'Expert': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'Advanced': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Intermediate': return 'bg-gray-100 text-gray-700 border-gray-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'Critical': return 'text-red-600';
      case 'Important': return 'text-yellow-600';
      case 'Nice to Have': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Immediate': return 'bg-green-50 text-green-700';
      case '1-2 weeks': return 'bg-yellow-50 text-yellow-700';
      case '2-4 weeks': return 'bg-orange-50 text-orange-700';
      default: return 'bg-gray-50 text-gray-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden border ${
        isSelected ? 'border-purple-500 bg-purple-50/30' : 'border-gray-200'
      }`}
    >
      {/* Level Badge */}
      <div className="absolute top-4 right-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getSkillLevelColor(role.level)}`}>
          {role.level}
        </span>
      </div>

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-16 h-16 rounded-xl flex items-center justify-center bg-${role.color}-100`}>
            <role.icon className={`w-8 h-8 text-${role.color}-600`} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{role.title}</h3>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {role.experience}
              </span>
              {role.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {role.location}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Count Control */}
        <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-700">Team Size</span>
          <div className="flex items-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCount(Math.max(0, count - 1));
              }}
              className="p-1 hover:bg-white rounded transition-colors"
              disabled={count === 0}
            >
              <Minus className="w-4 h-4 text-gray-600" />
            </button>
            <span className="text-lg font-semibold w-8 text-center">{count}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCount(count + 1);
              }}
              className="p-1 hover:bg-white rounded transition-colors"
            >
              <Plus className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Skills Display */}
        <div className="mb-4">
          <h4 className="text-xs font-medium text-gray-700 mb-2">Required Skills</h4>
          <div className="space-y-2">
            {role.skills.slice(0, isExpanded ? undefined : 3).map((skill, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <skill.icon className={`w-4 h-4 ${getImportanceColor(skill.importance)}`} />
                  <span className="text-sm font-medium">{skill.name}</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  skill.level === 'Expert' ? 'bg-purple-100 text-purple-700' :
                  skill.level === 'Advanced' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {skill.level}
                </span>
              </div>
            ))}
            {!isExpanded && role.skills.length > 3 && (
              <button
                onClick={onViewDetails}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1"
              >
                +{role.skills.length - 3} more skills
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Performance Metrics (if available) */}
        {role.performance && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <h4 className="text-xs font-medium text-gray-700 mb-2">Expected Performance</h4>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div className="font-semibold text-green-600">{role.performance.accuracy}%</div>
                <div className="text-gray-600">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-blue-600">{role.performance.speed}/hr</div>
                <div className="text-gray-600">Speed</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-purple-600">{role.performance.reliability}%</div>
                <div className="text-gray-600">Reliability</div>
              </div>
            </div>
          </div>
        )}

        {/* Availability and Cost */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {role.availability && (
            <div className={`px-3 py-2 rounded-lg text-center ${getAvailabilityColor(role.availability)}`}>
              <Calendar className="w-4 h-4 mx-auto mb-1" />
              <span className="text-xs font-medium">{role.availability}</span>
            </div>
          )}
          {role.costRange && (
            <div className="px-3 py-2 rounded-lg bg-green-50 text-green-700 text-center">
              <DollarSign className="w-4 h-4 mx-auto mb-1" />
              <span className="text-xs font-medium">{role.costRange}</span>
            </div>
          )}
        </div>

        {/* Certifications */}
        {role.certifications && role.certifications.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-medium text-gray-700 mb-2">Certifications</h4>
            <div className="flex flex-wrap gap-1">
              {role.certifications.map((cert, idx) => (
                <span key={idx} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                  <Award className="w-3 h-3 mr-1" />
                  {cert}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={onViewDetails}
            className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Add to Team
          </button>
          <button className="px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg font-medium text-sm transition-colors">
            Details
          </button>
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="p-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {showDropdown && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Contact
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                  <Copy className="w-4 h-4" />
                  Copy Requirements
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  View Analytics
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Selection Checkbox */}
        <button
          onClick={onSelect}
          className={`absolute top-4 left-4 w-6 h-6 rounded-full border-2 transition-all ${
            isSelected 
              ? 'bg-purple-600 border-purple-600' 
              : 'bg-white border-gray-300 hover:border-purple-400'
          }`}
        >
          {isSelected && <CheckCircle className="w-3 h-3 text-white mx-auto" />}
        </button>
      </div>
    </motion.div>
  );
};

// Enhanced mock data
const enhancedRoles: RoleCard[] = [
  {
    id: 'lead-annotator',
    icon: Brain,
    title: 'Lead Medical Annotator',
    level: 'Expert',
    count: 1,
    experience: '7+ years',
    color: 'purple',
    availability: 'Immediate',
    costRange: '$85-120/hr',
    location: 'Remote',
    certifications: ['AHIMA CCS', 'Medical Terminology'],
    performance: {
      accuracy: 98,
      speed: 45,
      reliability: 99
    },
    skills: [
      { name: 'Medical Terminology', icon: Activity, level: 'Expert', importance: 'Critical' },
      { name: 'Team Leadership', icon: Users, level: 'Expert', importance: 'Critical' },
      { name: 'Quality Standards', icon: Shield, level: 'Expert', importance: 'Critical' },
      { name: 'ICD-10 Coding', icon: Database, level: 'Advanced', importance: 'Important' },
      { name: 'Project Management', icon: Target, level: 'Advanced', importance: 'Important' }
    ]
  },
  {
    id: 'medical-annotator',
    icon: User,
    title: 'Medical Annotator',
    level: 'Advanced',
    count: 5,
    experience: '3+ years',
    color: 'blue',
    availability: '1-2 weeks',
    costRange: '$45-65/hr',
    location: 'Hybrid',
    certifications: ['CPC', 'Medical Coding'],
    performance: {
      accuracy: 95,
      speed: 60,
      reliability: 97
    },
    skills: [
      { name: 'Annotation Tools', icon: Target, level: 'Advanced', importance: 'Critical' },
      { name: 'Medical Terms', icon: Activity, level: 'Advanced', importance: 'Critical' },
      { name: '95% Accuracy', icon: TrendingUp, level: 'Advanced', importance: 'Critical' },
      { name: 'Data Entry', icon: Database, level: 'Intermediate', importance: 'Important' }
    ]
  },
  {
    id: 'quality-reviewer',
    icon: Shield,
    title: 'Quality Reviewer',
    level: 'Expert',
    count: 2,
    experience: '5+ years',
    color: 'green',
    availability: '2-4 weeks',
    costRange: '$65-85/hr',
    location: 'On-site',
    certifications: ['Six Sigma Black Belt', 'ISO 9001'],
    performance: {
      accuracy: 99,
      speed: 30,
      reliability: 100
    },
    skills: [
      { name: 'Statistical Analysis', icon: TrendingUp, level: 'Expert', importance: 'Critical' },
      { name: 'Six Sigma', icon: Award, level: 'Expert', importance: 'Critical' },
      { name: 'Audit Process', icon: CheckCircle, level: 'Expert', importance: 'Critical' },
      { name: 'Risk Assessment', icon: AlertCircle, level: 'Advanced', importance: 'Important' },
      { name: 'Report Writing', icon: Database, level: 'Advanced', importance: 'Important' }
    ]
  },
  {
    id: 'data-engineer',
    icon: Database,
    title: 'Data Engineer',
    level: 'Advanced',
    count: 1,
    experience: '3+ years',
    color: 'indigo',
    availability: 'Immediate',
    costRange: '$75-100/hr',
    location: 'Remote',
    certifications: ['AWS Certified', 'Python Professional'],
    performance: {
      accuracy: 100,
      speed: 200,
      reliability: 98
    },
    skills: [
      { name: 'DICOM Processing', icon: Database, level: 'Expert', importance: 'Critical' },
      { name: 'Python', icon: Zap, level: 'Expert', importance: 'Critical' },
      { name: 'Data Validation', icon: CheckCircle, level: 'Advanced', importance: 'Critical' },
      { name: 'ETL Pipelines', icon: GitBranch, level: 'Advanced', importance: 'Important' }
    ]
  }
];

const SkillsExtractionShowcaseEnhanced: React.FC = () => {
  const [selectedRoles, setSelectedRoles] = useState<Set<string>>(new Set());
  const [expandedRole, setExpandedRole] = useState<string | null>(null);
  const [filterLevel, setFilterLevel] = useState<'all' | 'Expert' | 'Advanced' | 'Intermediate'>('all');
  const [sortBy, setSortBy] = useState<'title' | 'level' | 'cost'>('title');

  const filteredRoles = enhancedRoles
    .filter(role => filterLevel === 'all' || role.level === filterLevel)
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'level') return a.level.localeCompare(b.level);
      if (sortBy === 'cost') return (a.costRange || '').localeCompare(b.costRange || '');
      return 0;
    });

  const totalCount = filteredRoles.reduce((sum, role) => sum + role.count, 0);
  const totalCost = filteredRoles.reduce((sum, role) => {
    const cost = parseInt(role.costRange?.split('-')[1] || '0');
    return sum + (cost * role.count);
  }, 0);

  const toggleRoleSelection = (roleId: string) => {
    const newSet = new Set(selectedRoles);
    if (newSet.has(roleId)) {
      newSet.delete(roleId);
    } else {
      newSet.add(roleId);
    }
    setSelectedRoles(newSet);
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Team Composition & Skills</h2>
        <p className="text-gray-600">Build your perfect annotation team with the right mix of skills and experience</p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{totalCount}</div>
          <div className="text-sm text-gray-600">Total Team Size</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{enhancedRoles.length}</div>
          <div className="text-sm text-gray-600">Unique Roles</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">${totalCost}/hr</div>
          <div className="text-sm text-gray-600">Estimated Cost</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <Sparkles className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">96%</div>
          <div className="text-sm text-gray-600">Team Match Score</div>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <span className="text-sm text-gray-600 mr-2">Filter by level:</span>
          {(['all', 'Expert', 'Advanced', 'Intermediate'] as const).map(level => (
            <button
              key={level}
              onClick={() => setFilterLevel(level)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filterLevel === level 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="title">Role Title</option>
            <option value="level">Experience Level</option>
            <option value="cost">Cost Range</option>
          </select>
        </div>
      </div>

      {/* Selected Roles Summary */}
      {selectedRoles.size > 0 && (
        <div className="mb-4 p-3 bg-purple-50 rounded-lg flex items-center justify-between">
          <span className="text-sm font-medium text-purple-700">
            {selectedRoles.size} role{selectedRoles.size !== 1 ? 's' : ''} selected for team composition
          </span>
          <button
            onClick={() => setSelectedRoles(new Set())}
            className="text-sm text-purple-600 hover:text-purple-700 font-medium"
          >
            Clear selection
          </button>
        </div>
      )}

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRoles.map(role => (
          <EnhancedTeamCard
            key={role.id}
            role={role}
            isSelected={selectedRoles.has(role.id)}
            isExpanded={expandedRole === role.id}
            onSelect={() => toggleRoleSelection(role.id)}
            onViewDetails={() => setExpandedRole(expandedRole === role.id ? null : role.id)}
          />
        ))}
      </div>

      {/* Workflow Integration Preview */}
      <div className="mt-8 p-6 bg-gray-50 rounded-xl">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Team Workflow Integration
        </h3>
        
        <div className="relative">
          <div className="absolute left-0 right-0 top-6 h-0.5 bg-gray-300" />
          
          <div className="relative grid grid-cols-4 gap-4">
            {[
              { name: 'Data Prep', icon: Database, roles: ['Data Engineer'] },
              { name: 'Annotation', icon: Target, roles: ['Lead Annotator', '5 Annotators'] },
              { name: 'Quality Check', icon: Shield, roles: ['2 QA Reviewers'] },
              { name: 'Delivery', icon: CheckCircle, roles: ['Lead Annotator'] }
            ].map((stage, idx) => (
              <div key={stage.name} className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="w-12 h-12 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center mx-auto mb-2"
                >
                  <stage.icon className="w-6 h-6 text-gray-600" />
                </motion.div>
                <div className="font-medium text-sm">{stage.name}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {stage.roles.map(r => (
                    <div key={r}>{r}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium text-sm transition-colors">
            Build This Team
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillsExtractionShowcaseEnhanced;