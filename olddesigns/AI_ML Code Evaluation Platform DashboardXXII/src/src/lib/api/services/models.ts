/**
 * Model Selection API Service
 * Handles model recommendations, comparisons, and task analysis
 */

import { apiClient, type ApiResponse } from '../client';

// Types
export interface ModelProfile {
  id: string;
  name: string;
  provider: string;
  version: string;
  type: 'chat' | 'completion' | 'embedding' | 'multimodal';
  capabilities: string[];
  pricing: {
    inputTokens: number;  // per 1K tokens
    outputTokens: number; // per 1K tokens
    currency: string;
  };
  limits: {
    maxTokens: number;
    maxRequestsPerMin: number;
    contextWindow: number;
  };
  performance: {
    latency: number;      // ms
    throughput: number;   // tokens/sec
    accuracy: number;     // 0-1
    reliability: number;  // 0-1
  };
  features: {
    streaming: boolean;
    functionCalling: boolean;
    codeGeneration: boolean;
    multiLanguage: boolean;
  };
  status: 'available' | 'deprecated' | 'beta' | 'limited';
  tags: string[];
}

export interface TaskAnalysisRequest {
  description: string;
  codeLanguages?: string[];
  complexity: 'simple' | 'medium' | 'complex';
  requirements: {
    performance?: 'low' | 'medium' | 'high';
    accuracy?: 'low' | 'medium' | 'high';
    cost?: 'low' | 'medium' | 'high';
    latency?: 'low' | 'medium' | 'high';
  };
  context?: {
    projectType?: string;
    teamSize?: number;
    deadline?: string;
    budget?: number;
  };
}

export interface ModelRecommendation {
  model: ModelProfile;
  score: number;           // 0-100
  confidence: number;      // 0-1
  reasoning: string[];
  pros: string[];
  cons: string[];
  estimatedCost: {
    daily: number;
    monthly: number;
    perRequest: number;
  };
  suitabilityScore: {
    performance: number;   // 0-1
    accuracy: number;      // 0-1
    cost: number;         // 0-1
    overall: number;      // 0-1
  };
}

export interface ComparisonRequest {
  modelIds: string[];
  criteria: ('performance' | 'cost' | 'accuracy' | 'features' | 'reliability')[];
  weights?: Record<string, number>; // criteria weights
  taskContext?: TaskAnalysisRequest;
}

export interface ModelComparison {
  models: ModelProfile[];
  comparison: {
    criteria: string;
    scores: {
      modelId: string;
      score: number;
      value: string | number;
      rank: number;
    }[];
  }[];
  recommendation: {
    modelId: string;
    overallScore: number;
    summary: string;
  };
  tradeoffs: {
    aspect: string;
    description: string;
    impact: 'positive' | 'negative' | 'neutral';
  }[];
}

export interface RecommendationRequest {
  task: TaskAnalysisRequest;
  preferences?: {
    preferredProviders?: string[];
    excludeProviders?: string[];
    maxCostPerRequest?: number;
    maxLatency?: number;
    requireFeatures?: string[];
  };
  limit?: number;
}

/**
 * Model Selection Service
 */
class ModelService {
  /**
   * Get all available model profiles
   */
  async getModelProfiles(): Promise<ModelProfile[]> {
    try {
      const response = await apiClient.get<ModelProfile[]>('/api/v1/models/profiles');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch model profiles:', error);
      // Return mock data for development and offline mode
      return this.getMockModelProfiles();
    }
  }

  /**
   * Get model recommendations based on task analysis
   */
  async getRecommendations(request: RecommendationRequest): Promise<ModelRecommendation[]> {
    try {
      const response = await apiClient.post<ModelRecommendation[]>('/api/v1/models/recommend', request);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch model recommendations:', error);
      // Return mock data for development and offline mode
      return this.getMockRecommendations(request);
    }
  }

  /**
   * Compare multiple models
   */
  async compareModels(request: ComparisonRequest): Promise<ModelComparison> {
    try {
      const response = await apiClient.post<ModelComparison>('/api/v1/models/compare', request);
      return response.data;
    } catch (error) {
      console.error('Failed to compare models:', error);
      // Return mock data for development and offline mode
      return this.getMockComparison(request);
    }
  }

  /**
   * Analyze task requirements and suggest optimal approach
   */
  async analyzeTask(request: TaskAnalysisRequest): Promise<{
    analysis: {
      complexity: string;
      estimatedTokens: number;
      suggestedApproach: string;
      considerations: string[];
    };
    recommendations: ModelRecommendation[];
  }> {
    try {
      const response = await apiClient.post('/api/v1/models/analyze-task', request);
      return response.data;
    } catch (error) {
      console.error('Failed to analyze task:', error);
      // Return mock data for development and offline mode
      return this.getMockTaskAnalysis(request);
    }
  }

  /**
   * Get model by ID
   */
  async getModelById(modelId: string): Promise<ModelProfile | null> {
    try {
      const response = await apiClient.get<ModelProfile>(`/api/v1/models/profiles/${modelId}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch model by ID:', error);
      // Fallback to finding in mock data
      const profiles = this.getMockModelProfiles();
      return profiles.find(p => p.id === modelId) || null;
    }
  }

  // Mock data methods for development/fallback
  private getMockModelProfiles(): ModelProfile[] {
    return [
      {
        id: 'gpt-4',
        name: 'GPT-4',
        provider: 'OpenAI',
        version: '1.0',
        type: 'chat',
        capabilities: ['code_generation', 'code_review', 'debugging', 'documentation'],
        pricing: {
          inputTokens: 0.03,
          outputTokens: 0.06,
          currency: 'USD'
        },
        limits: {
          maxTokens: 4096,
          maxRequestsPerMin: 10000,
          contextWindow: 8192
        },
        performance: {
          latency: 1200,
          throughput: 50,
          accuracy: 0.92,
          reliability: 0.98
        },
        features: {
          streaming: true,
          functionCalling: true,
          codeGeneration: true,
          multiLanguage: true
        },
        status: 'available',
        tags: ['premium', 'high-accuracy', 'general-purpose']
      },
      {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5-Turbo',
        provider: 'OpenAI',
        version: '1.0',
        type: 'chat',
        capabilities: ['code_generation', 'code_review', 'simple_debugging'],
        pricing: {
          inputTokens: 0.0015,
          outputTokens: 0.002,
          currency: 'USD'
        },
        limits: {
          maxTokens: 4096,
          maxRequestsPerMin: 10000,
          contextWindow: 4096
        },
        performance: {
          latency: 800,
          throughput: 85,
          accuracy: 0.85,
          reliability: 0.95
        },
        features: {
          streaming: true,
          functionCalling: true,
          codeGeneration: true,
          multiLanguage: true
        },
        status: 'available',
        tags: ['cost-effective', 'fast', 'general-purpose']
      },
      {
        id: 'claude-3-opus',
        name: 'Claude-3 Opus',
        provider: 'Anthropic',
        version: '3.0',
        type: 'chat',
        capabilities: ['code_generation', 'code_review', 'debugging', 'architecture_design'],
        pricing: {
          inputTokens: 0.015,
          outputTokens: 0.075,
          currency: 'USD'
        },
        limits: {
          maxTokens: 4096,
          maxRequestsPerMin: 5000,
          contextWindow: 200000
        },
        performance: {
          latency: 1500,
          throughput: 40,
          accuracy: 0.94,
          reliability: 0.97
        },
        features: {
          streaming: true,
          functionCalling: false,
          codeGeneration: true,
          multiLanguage: true
        },
        status: 'available',
        tags: ['large-context', 'high-accuracy', 'reasoning']
      }
    ];
  }

  private getMockRecommendations(request: RecommendationRequest): ModelRecommendation[] {
    const profiles = this.getMockModelProfiles();
    
    return profiles.slice(0, request.limit || 3).map((model, index) => ({
      model,
      score: 90 - (index * 5),
      confidence: 0.85 + (index * 0.05),
      reasoning: [
        `Matches task complexity: ${request.task.complexity}`,
        `Supports required capabilities`,
        `Good cost-performance balance`
      ],
      pros: [
        'High accuracy for code tasks',
        'Fast response times',
        'Reliable performance'
      ],
      cons: [
        'Higher cost per request',
        'Limited context window'
      ],
      estimatedCost: {
        daily: 45.50 + (index * 10),
        monthly: 1365 + (index * 300),
        perRequest: 0.25 + (index * 0.1)
      },
      suitabilityScore: {
        performance: 0.9 - (index * 0.1),
        accuracy: 0.92 - (index * 0.02),
        cost: 0.7 + (index * 0.1),
        overall: 0.85 - (index * 0.05)
      }
    }));
  }

  private getMockComparison(request: ComparisonRequest): ModelComparison {
    const profiles = this.getMockModelProfiles().filter(p => 
      request.modelIds.includes(p.id)
    );

    return {
      models: profiles,
      comparison: [
        {
          criteria: 'performance',
          scores: profiles.map((model, index) => ({
            modelId: model.id,
            score: 85 + (index * 5),
            value: `${model.performance.latency}ms latency`,
            rank: index + 1
          }))
        },
        {
          criteria: 'cost',
          scores: profiles.map((model, index) => ({
            modelId: model.id,
            score: 90 - (index * 10),
            value: `$${model.pricing.inputTokens}/1K tokens`,
            rank: profiles.length - index
          }))
        }
      ],
      recommendation: {
        modelId: profiles[0]?.id || 'gpt-3.5-turbo',
        overallScore: 87,
        summary: 'Best overall balance of performance, accuracy, and cost'
      },
      tradeoffs: [
        {
          aspect: 'Cost vs Performance',
          description: 'Higher-end models provide better accuracy but at increased cost',
          impact: 'neutral'
        },
        {
          aspect: 'Context Window',
          description: 'Larger context windows allow for more complex tasks',
          impact: 'positive'
        }
      ]
    };
  }

  private getMockTaskAnalysis(request: TaskAnalysisRequest): {
    analysis: {
      complexity: string;
      estimatedTokens: number;
      suggestedApproach: string;
      considerations: string[];
    };
    recommendations: ModelRecommendation[];
  } {
    return {
      analysis: {
        complexity: request.complexity,
        estimatedTokens: request.complexity === 'simple' ? 500 : 
                        request.complexity === 'medium' ? 1500 : 3000,
        suggestedApproach: 'Use a balanced model with good code generation capabilities',
        considerations: [
          'Consider cost implications for high-volume usage',
          'Verify model supports required programming languages',
          'Test accuracy on representative code samples'
        ]
      },
      recommendations: this.getMockRecommendations({ task: request })
    };
  }
}

// Export singleton instance
export const modelService = new ModelService();
export default modelService;