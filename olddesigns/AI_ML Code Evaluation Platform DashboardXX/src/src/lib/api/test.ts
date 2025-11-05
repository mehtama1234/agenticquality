/**
 * API Configuration Test Utility
 * Verifies that all services are properly configured for backend-new server
 */

import { 
  apiClient, 
  costService, 
  modelService, 
  patternService, 
  benchmarkService, 
  analyzerService, 
  realityService,
  testApiConnection,
  getApiBaseUrl 
} from './index';

/**
 * Test all API services to ensure they're pointing to the correct backend
 */
export async function testAllServices(): Promise<{
  baseUrl: string;
  connectionTest: boolean;
  serviceTests: {
    [serviceName: string]: {
      success: boolean;
      error?: string;
      responseTime?: number;
    };
  };
}> {
  const baseUrl = getApiBaseUrl();
  console.log(`🔗 Testing API services with base URL: ${baseUrl}`);
  
  // Test basic connectivity
  const connectionTest = await testApiConnection();
  console.log(`📡 Connection test: ${connectionTest ? '✅ Success' : '❌ Failed'}`);
  
  const serviceTests: {
    [serviceName: string]: {
      success: boolean;
      error?: string;
      responseTime?: number;
    };
  } = {};
  
  // Test each service
  const services = [
    { name: 'costs', test: () => costService.getDashboard() },
    { name: 'models', test: () => modelService.getModelProfiles() },
    { name: 'patterns', test: () => patternService.getCategories() },
    { name: 'benchmarks', test: () => benchmarkService.getAvailableDatasets() },
    { name: 'analyzers', test: () => analyzerService.getAnalyzers() },
    { name: 'reality', test: () => realityService.getQuickScore({ 
      codebase: { languages: ['javascript'], size: 'medium', complexity: 'medium', domain: 'web' },
      currentPractices: { testingApproach: ['unit'], codeReviewProcess: 'manual', deploymentFrequency: 'weekly', monitoringLevel: 'basic' }
    })}
  ];
  
  for (const service of services) {
    const startTime = Date.now();
    try {
      await service.test();
      const responseTime = Date.now() - startTime;
      serviceTests[service.name] = { 
        success: true, 
        responseTime 
      };
      console.log(`✅ ${service.name} service: Success (${responseTime}ms)`);
    } catch (error) {
      const responseTime = Date.now() - startTime;
      serviceTests[service.name] = { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error',
        responseTime 
      };
      console.log(`❌ ${service.name} service: Failed - ${error instanceof Error ? error.message : 'Unknown error'} (${responseTime}ms)`);
    }
  }
  
  return {
    baseUrl,
    connectionTest,
    serviceTests
  };
}

/**
 * Test specific endpoints to verify backend-new integration
 */
export async function testSpecificEndpoints(): Promise<void> {
  console.log('🧪 Testing specific backend-new endpoints...');
  
  const endpoints = [
    '/api/v1/health',
    '/api/v1/costs/dashboard', 
    '/api/v1/models/profiles',
    '/api/v1/patterns/categories',
    '/api/v1/benchmarks/available',
    '/api/v1/analyzers',
    '/api/v1/reality/benchmarks?industry=software&size=medium'
  ];
  
  for (const endpoint of endpoints) {
    try {
      const startTime = Date.now();
      const response = await apiClient.get(endpoint);
      const responseTime = Date.now() - startTime;
      console.log(`✅ ${endpoint}: Success (${responseTime}ms)`);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      console.log(`❌ ${endpoint}: Failed - ${errorMsg}`);
    }
  }
}

/**
 * Test retry and error handling behavior
 */
export async function testErrorHandling(): Promise<void> {
  console.log('🔧 Testing error handling and retry logic...');
  
  try {
    // Test with non-existent endpoint to trigger 404
    await apiClient.get('/api/v1/nonexistent');
  } catch (error) {
    console.log(`✅ 404 handling: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
  
  try {
    // Test timeout behavior with very short timeout
    await apiClient.request('/api/v1/models/profiles', { timeout: 1 });
  } catch (error) {
    console.log(`✅ Timeout handling: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Export for development/debugging
export { getApiBaseUrl, testApiConnection };