import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, Award, Brain, TrendingUp, Target, Users, Clock,
  BarChart3, PieChart, ArrowRight, CheckCircle, AlertTriangle,
  Lightbulb, Zap, Star, Shield, FileText, Eye, BookOpen,
  GitBranch, MapPin, Route, Compass, Navigation, Sparkles
} from 'lucide-react';

// Import interface intelligence API
import {
  interfaceIntelligenceApi,
  UserPerformance
} from '../../services/interfaceIntelligenceApi';

interface CompetencyMapping {
  skill_name: string;
  quiz_performance: number;
  annotation_readiness: number;
  gap_analysis: string;
  recommended_training: string[];
  confidence_level: number;
}

interface TaskRecommendation {
  task_type: string;
  difficulty: string;
  estimated_success_rate: number;
  reasoning: string;
  prerequisites: string[];
  learning_objectives: string[];
}

interface LearningPathway {
  pathway_id: string;
  title: string;
  description: string;
  total_steps: number;
  completed_steps: number;
  estimated_time: number;
  difficulty_progression: string[];
  success_rate: number;
}

interface PerformanceCorrelation {
  quiz_accuracy: number;
  annotation_quality: number;
  skill_transfer_rate: number;
  correlation_strength: number;
  insights: string[];
}

export const UnifiedLearningAnnotationBridge: React.FC = () => {
  // Core state
  const [bridgeData, setBridgeData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bridgeStatus, setBridgeStatus] = useState<'connected' | 'disconnected' | 'loading'>('loading');

  // User data
  const [userProfile, setUserProfile] = useState<any>(null);
  const [competencyMappings, setCompetencyMappings] = useState<CompetencyMapping[]>([]);
  const [taskRecommendations, setTaskRecommendations] = useState<TaskRecommendation[]>([]);
  const [learningPathways, setLearningPathways] = useState<LearningPathway[]>([]);
  const [performanceCorrelations, setPerformanceCorrelations] = useState<PerformanceCorrelation[]>([]);

  // UI state
  const [activeTab, setActiveTab] = useState<'overview' | 'competency' | 'recommendations' | 'pathways' | 'analytics'>('overview');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [showDetailedInsights, setShowDetailedInsights] = useState(false);

  // Load bridge data on startup
  useEffect(() => {
    loadLearningAnnotationBridge();
  }, []);

  const loadLearningAnnotationBridge = async () => {
    setLoading(true);
    setBridgeStatus('loading');

    try {
      console.log('Loading learning-annotation bridge data...');

      // Try to connect to interface intelligence API
      const bridgeResponse = await interfaceIntelligenceApi.bridgeLearningAndAnnotation(
        {
          quiz_history: [
            { accuracy: 0.92, topic: 'medical_terminology', completion_time: 180 },
            { accuracy: 0.88, topic: 'clinical_context', completion_time: 240 },
            { accuracy: 0.95, topic: 'annotation_quality', completion_time: 200 }
          ],
          annotation_history: [
            { quality_score: 0.89, task_type: 'medical_entity', completion_time: 300 },
            { quality_score: 0.91, task_type: 'patient_identification', completion_time: 250 }
          ]
        },
        {
          user_id: 'current_user',
          experience_level: 'intermediate',
          learning_preferences: ['visual', 'hands-on'],
          goals: ['improve_accuracy', 'increase_speed']
        }
      );

      setBridgeData(bridgeResponse);
      setBridgeStatus('connected');

      // Process the bridge data
      if (bridgeResponse.bridge_analysis) {
        setCompetencyMappings(bridgeResponse.bridge_analysis.competency_mapping || []);
        setTaskRecommendations(bridgeResponse.bridge_analysis.task_recommendations || []);
        setLearningPathways(bridgeResponse.bridge_analysis.learning_pathways || []);
        setPerformanceCorrelations(bridgeResponse.bridge_analysis.performance_correlations || []);
      }

      console.log('Learning-annotation bridge loaded successfully:', bridgeResponse);

    } catch (error) {
      console.warn('Failed to load learning-annotation bridge, using demo data:', error);
      setBridgeStatus('disconnected');
      loadDemoData();
    } finally {
      setLoading(false);
    }
  };

  const loadDemoData = () => {
    // Demo competency mappings
    setCompetencyMappings([
      {
        skill_name: 'Medical Terminology Recognition',
        quiz_performance: 0.92,
        annotation_readiness: 0.88,
        gap_analysis: 'Strong theoretical knowledge, minor practical application gaps',
        recommended_training: ['Clinical Context Practice', 'Terminology Edge Cases'],
        confidence_level: 0.91
      },
      {
        skill_name: 'Patient Information Extraction',
        quiz_performance: 0.85,
        annotation_readiness: 0.79,
        gap_analysis: 'Needs practice with complex patient records and edge cases',
        recommended_training: ['Complex Patient Records', 'Data Quality Assessment'],
        confidence_level: 0.82
      },
      {
        skill_name: 'Clinical Context Understanding',
        quiz_performance: 0.95,
        annotation_readiness: 0.93,
        gap_analysis: 'Excellent understanding, ready for advanced tasks',
        recommended_training: ['Leadership Training', 'Quality Review'],
        confidence_level: 0.94
      }
    ]);

    // Demo task recommendations
    setTaskRecommendations([
      {
        task_type: 'Advanced Medical Entity Annotation',
        difficulty: 'Intermediate',
        estimated_success_rate: 0.87,
        reasoning: 'Strong quiz performance in medical terminology suggests readiness',
        prerequisites: ['Basic Entity Recognition', 'Medical Terminology Mastery'],
        learning_objectives: ['Complex Entity Boundaries', 'Contextual Disambiguation']
      },
      {
        task_type: 'Patient Record Quality Review',
        difficulty: 'Advanced',
        estimated_success_rate: 0.73,
        reasoning: 'Excellent clinical context understanding, ready for review tasks',
        prerequisites: ['Clinical Context Mastery', 'Quality Framework Understanding'],
        learning_objectives: ['Error Pattern Recognition', 'Quality Improvement Strategies']
      }
    ]);

    // Demo learning pathways
    setLearningPathways([
      {
        pathway_id: 'medical-annotation-mastery',
        title: 'Medical Annotation Mastery',
        description: 'Complete pathway from basic terminology to expert-level annotation',
        total_steps: 8,
        completed_steps: 5,
        estimated_time: 120,
        difficulty_progression: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
        success_rate: 0.89
      },
      {
        pathway_id: 'quality-specialist-track',
        title: 'Quality Specialist Track',
        description: 'Advanced pathway for quality review and team leadership',
        total_steps: 6,
        completed_steps: 2,
        estimated_time: 80,
        difficulty_progression: ['Intermediate', 'Advanced', 'Expert'],
        success_rate: 0.92
      }
    ]);

    // Demo performance correlations
    setPerformanceCorrelations([
      {
        quiz_accuracy: 0.91,
        annotation_quality: 0.87,
        skill_transfer_rate: 0.84,
        correlation_strength: 0.89,
        insights: [
          'Strong positive correlation between quiz and annotation performance',
          'Medical terminology quiz scores predict annotation accuracy',
          'Clinical context understanding transfers well to practical tasks'
        ]
      }
    ]);
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Bridge Status */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <GitBranch className="w-5 h-5 text-purple-600 mr-2" />
            Learning-Annotation Bridge Status
          </h3>
          <div className="flex items-center space-x-2">
            {bridgeStatus === 'connected' && (
              <>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600 font-medium">Active</span>
              </>
            )}
            {bridgeStatus === 'disconnected' && (
              <>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span className="text-sm text-gray-500 font-medium">Demo Mode</span>
              </>
            )}
            {bridgeStatus === 'loading' && (
              <>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-purple-600 font-medium">Connecting</span>
              </>
            )}
          </div>
        </div>

        {/* Performance Correlation Summary */}
        {performanceCorrelations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(performanceCorrelations[0].quiz_accuracy * 100)}%
              </div>
              <div className="text-sm text-purple-700 font-medium">Quiz Accuracy</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round(performanceCorrelations[0].annotation_quality * 100)}%
              </div>
              <div className="text-sm text-blue-700 font-medium">Annotation Quality</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {Math.round(performanceCorrelations[0].skill_transfer_rate * 100)}%
              </div>
              <div className="text-sm text-green-700 font-medium">Skill Transfer</div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Insights */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Lightbulb className="w-5 h-5 text-purple-600 mr-2" />
          Key Insights
        </h3>
        <div className="space-y-3">
          {performanceCorrelations[0]?.insights.map((insight, index) => (
            <div key={index} className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <p className="text-gray-700">{insight}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Recommended Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Target className="w-5 h-5 text-purple-600 mr-2" />
          Recommended Next Steps
        </h3>
        <div className="space-y-4">
          {taskRecommendations.slice(0, 2).map((recommendation, index) => (
            <motion.div
              key={index}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors cursor-pointer"
              whileHover={{ scale: 1.01 }}
              onClick={() => setActiveTab('recommendations')}
            >
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{recommendation.task_type}</h4>
                <p className="text-sm text-gray-600 mt-1">{recommendation.reasoning}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                    {recommendation.difficulty}
                  </span>
                  <span className="text-xs text-gray-500">
                    {Math.round(recommendation.estimated_success_rate * 100)}% success rate
                  </span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCompetencyTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
          <Brain className="w-5 h-5 text-purple-600 mr-2" />
          Competency Mapping
        </h3>

        <div className="space-y-4">
          {competencyMappings.map((mapping, index) => (
            <motion.div
              key={index}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                selectedSkill === mapping.skill_name
                  ? 'border-purple-300 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedSkill(selectedSkill === mapping.skill_name ? null : mapping.skill_name)}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{mapping.skill_name}</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    Confidence: {Math.round(mapping.confidence_level * 100)}%
                  </span>
                  <div className={`w-3 h-3 rounded-full ${
                    mapping.confidence_level >= 0.9 ? 'bg-green-500' :
                    mapping.confidence_level >= 0.8 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Quiz Performance</span>
                    <span className="text-sm font-medium">{Math.round(mapping.quiz_performance * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: `${mapping.quiz_performance * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Annotation Readiness</span>
                    <span className="text-sm font-medium">{Math.round(mapping.annotation_readiness * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${mapping.annotation_readiness * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-2">{mapping.gap_analysis}</p>

              {selectedSkill === mapping.skill_name && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  <h5 className="font-medium text-gray-900 mb-2">Recommended Training:</h5>
                  <div className="flex flex-wrap gap-2">
                    {mapping.recommended_training.map((training, trainingIndex) => (
                      <span
                        key={trainingIndex}
                        className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full"
                      >
                        {training}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center space-x-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          <span className="text-gray-600">Loading Learning-Annotation Bridge...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
          <Sparkles className="w-6 h-6 text-purple-600 mr-3" />
          Unified Learning-Annotation Bridge
        </h1>
        <p className="text-gray-600">
          Connect quiz performance with annotation readiness for personalized learning pathways
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: Eye },
            { id: 'competency', label: 'Competency Mapping', icon: Target },
            { id: 'recommendations', label: 'Task Recommendations', icon: Lightbulb },
            { id: 'pathways', label: 'Learning Pathways', icon: Route },
            { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-3 py-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'overview' && renderOverviewTab()}
          {activeTab === 'competency' && renderCompetencyTab()}
          {activeTab === 'recommendations' && (
            <div className="text-center py-12 text-gray-500">
              <Target className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium mb-2">Task Recommendations</h3>
              <p>Detailed task recommendations coming soon...</p>
            </div>
          )}
          {activeTab === 'pathways' && (
            <div className="text-center py-12 text-gray-500">
              <Route className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium mb-2">Learning Pathways</h3>
              <p>Personalized learning pathways coming soon...</p>
            </div>
          )}
          {activeTab === 'analytics' && (
            <div className="text-center py-12 text-gray-500">
              <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium mb-2">Performance Analytics</h3>
              <p>Advanced analytics dashboard coming soon...</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default UnifiedLearningAnnotationBridge;