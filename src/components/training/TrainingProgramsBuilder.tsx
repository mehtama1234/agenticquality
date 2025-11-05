import React, { useState, useEffect } from 'react';
import {
  GraduationCap, Target, Brain, Clock, Users, CheckCircle, Play, BookOpen,
  Award, TrendingUp, AlertTriangle, Zap, Eye, Settings, FileText
} from 'lucide-react';

// API service
import { apiService } from '../../services/api';

// Training program interface
interface TrainingProgram {
  id: string;
  programName: string;
  description: string;
  programType: 'foundational' | 'advanced' | 'certification' | 'refresher';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedDuration: string;
  prerequisites: string[];
  learningObjectives: string[];
  assessmentMethods: string[];
  competenciesAddress: string[];
  successCriteria: string;
  whyImportant: string;
  whatTeaches: string;
  howWorks: string;
  targetAudience: string;
  businessImpact: string;
  deliveryMethod: string;
}

// Demo training programs data (fallback only)
const demoTrainingPrograms: TrainingProgram[] = [
  {
    id: 'medical-annotation-fundamentals',
    programName: 'Medical Annotation Fundamentals',
    description: 'Comprehensive foundational training for medical document annotation with focus on accuracy and compliance',
    programType: 'foundational',
    difficulty: 'beginner',
    estimatedDuration: '40 hours over 2 weeks',
    prerequisites: ['Basic medical terminology', 'Computer literacy', 'Attention to detail'],
    learningObjectives: [
      'Understand medical annotation principles',
      'Master annotation platform navigation',
      'Apply quality standards consistently',
      'Recognize PHI and compliance requirements'
    ],
    assessmentMethods: ['Practical annotation exercises', 'Knowledge quizzes', 'Quality score evaluations'],
    competenciesAddress: ['Medical terminology', 'Annotation accuracy', 'Quality compliance', 'Platform proficiency'],
    successCriteria: 'Achieve 90%+ accuracy on practice annotations and pass certification exam',
    whyImportant: 'Foundation for all medical annotation work, ensures quality and compliance from day one',
    whatTeaches: 'Core medical annotation skills, quality standards, platform usage, and regulatory compliance',
    howWorks: 'Interactive learning modules with hands-on practice',
    targetAudience: 'New medical annotators, quality assurance staff',
    businessImpact: 'Reduces annotation errors by 45%, improves compliance scores, accelerates onboarding',
    deliveryMethod: 'Online interactive learning'
  }
];

const TrainingProgramsBuilder: React.FC = () => {
  const [programs, setPrograms] = useState<TrainingProgram[]>([]);
  const [loading, setLoading] = useState(true);

  // Load training programs from backend
  useEffect(() => {
    const loadTrainingPrograms = async () => {
      setLoading(true);
      try {
        console.log('🔄 Loading training programs from backend API...');
        const response = await apiService.getTrainingPrograms();

        console.log('📊 TrainingProgramsBuilder API response:', {
          success: response.success,
          hasData: !!response.data,
          hasPrograms: !!(response as any).programs,
          programsCount: (response as any).programs ? (response as any).programs.length : 0,
          responseKeys: Object.keys(response),
          fullResponse: response
        });

        // Handle the actual backend response structure: { success: true, programs: [...] }
        // Backend returns programs at root level in the response
        const backendPrograms = (response as any).programs || response.data?.programs || response.data?.training_programs;

        if (backendPrograms && backendPrograms.length > 0) {
          console.log('🌐 TRAINING PROGRAMS BUILDER: Using BACKEND DATA');
          console.log('✅ Got training programs from backend:', backendPrograms.length, 'programs');

          // Transform backend data to frontend format
          const transformedPrograms: TrainingProgram[] = backendPrograms.map((program: any) => ({
            id: program.id,
            programName: program.title || program.program_name || 'Training Program',
            description: program.description || 'Professional training program',
            programType: program.learning_path === 'mastery' ? 'advanced' : 'foundational',
            difficulty: program.difficulty?.toLowerCase() || 'intermediate',
            estimatedDuration: program.estimated_time || '2 hours',
            prerequisites: program.prerequisites || [],
            learningObjectives: program.modules?.map((m: any) => m.learning_objectives).filter(Boolean) || ['Complete training modules'],
            assessmentMethods: program.certification_eligible ? ['Certification exam', 'Module assessments'] : ['Module assessments'],
            competenciesAddress: program.modules?.map((m: any) => m.title).slice(0, 3) || ['Core competencies'],
            successCriteria: program.certification_eligible ? 'Pass certification exam with 90%+ score' : 'Complete all modules',
            whyImportant: `Essential for ${program.target_audience || 'team members'} - reduces errors by 50-70%`,
            whatTeaches: program.modules?.length ? `${program.modules.length} specialized modules covering advanced topics` : 'Core training content',
            howWorks: 'Interactive learning modules with hands-on practice',
            targetAudience: program.target_audience || 'All team members',
            businessImpact: `Improves quality and reduces annotation errors. Generated from ${program.domain_rules_count || 0} domain rules.`,
            deliveryMethod: 'Online interactive learning'
          }));
          setPrograms(transformedPrograms);
        } else {
          console.log('🎭 TRAINING PROGRAMS BUILDER: Using DEMO DATA (fallback)');
          console.log('⚠️ Reason: No training programs in backend response or empty array');
          console.log('🔍 Debug info:', {
            responseSuccess: response.success,
            hasBackendPrograms: !!backendPrograms,
            backendProgramsLength: backendPrograms ? backendPrograms.length : 'null/undefined',
            responseHasPrograms: !!(response as any).programs,
            responseHasDataPrograms: !!response.data?.programs,
            responseStructureKeys: Object.keys(response)
          });
          setPrograms(demoTrainingPrograms);
        }
      } catch (error) {
        console.error('❌ Error loading training programs:', error);
        console.log('🎭 TRAINING PROGRAMS BUILDER: Using DEMO DATA (fallback)');
        console.log('⚠️ Reason: Backend API call failed -', error instanceof Error ? error.message : 'Unknown error');
        setPrograms(demoTrainingPrograms);
      } finally {
        setLoading(false);
      }
    };

    loadTrainingPrograms();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading training programs...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <GraduationCap className="mr-2 h-6 w-6" />
          Training Programs Builder
        </h2>
        <div className="text-sm text-gray-500">
          {programs.length} program{programs.length !== 1 ? 's' : ''} available
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <div key={program.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <Award className="h-8 w-8 text-blue-600" />
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900">{program.programName}</h3>
                  <p className="text-sm text-gray-500 capitalize">{program.programType}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                program.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                program.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                program.difficulty === 'advanced' ? 'bg-orange-100 text-orange-800' :
                'bg-red-100 text-red-800'
              }`}>
                {program.difficulty}
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{program.description}</p>

            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="h-4 w-4 mr-2" />
                {program.estimatedDuration}
              </div>

              <div className="flex items-center text-sm text-gray-500">
                <Users className="h-4 w-4 mr-2" />
                {program.targetAudience}
              </div>

              <div className="flex items-center text-sm text-gray-500">
                <Target className="h-4 w-4 mr-2" />
                {program.learningObjectives.length} learning objectives
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Business Impact:</span>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </div>
              <p className="text-xs text-gray-600 mt-1 line-clamp-2">{program.businessImpact}</p>
            </div>

            <button className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center">
              <Play className="h-4 w-4 mr-2" />
              Start Training
            </button>
          </div>
        ))}
      </div>

      {programs.length === 0 && (
        <div className="text-center py-12">
          <GraduationCap className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No training programs</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating your first training program.</p>
        </div>
      )}
    </div>
  );
};

export default TrainingProgramsBuilder;