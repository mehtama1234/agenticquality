/**
 * API Client Configuration
 * Centralized HTTP client for backend communication with backend-new server
 * Enhanced with performance optimizations and caching
 */

import { apiCache } from '../../src/lib/performance';

// Base configuration with environment variable support
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:47890';
const API_TIMEOUT = 30000; // 30 seconds
const MAX_RETRIES = 3;
const RETRY_DELAY_BASE = 1000; // 1 second base delay

// Cache configuration
const CACHE_CONFIG = {
  DEFAULT_TTL: 5 * 60 * 1000, // 5 minutes
  SHORT_TTL: 30 * 1000, // 30 seconds
  LONG_TTL: 30 * 60 * 1000, // 30 minutes
  NO_CACHE: 0
} as const;

interface ApiResponse<T = any> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

interface RequestConfig {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  timeout?: number;
  retries?: number;
  skipRetry?: boolean;
  cache?: boolean;
  cacheTTL?: number;
  cacheKey?: string;
}

interface ConnectionError extends Error {
  code?: string;
  status?: number;
  isConnectionError?: boolean;
}

class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    
    // Log the API base URL in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔗 API Client initialized with base URL: ${this.baseUrl}`);
    }
  }

  /**
   * Sleep utility for retry delays
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Check if error is retryable
   */
  private isRetryableError(error: ConnectionError): boolean {
    // Network errors, timeouts, and 5xx status codes are retryable
    return (
      error.name === 'AbortError' ||
      error.name === 'TypeError' ||
      error.isConnectionError ||
      (error.status && error.status >= 500) ||
      error.code === 'NETWORK_ERROR' ||
      error.code === 'TIMEOUT'
    );
  }

  /**
   * Create user-friendly error messages
   */
  private createUserFriendlyError(error: ConnectionError, attempt: number): Error {
    if (error.name === 'AbortError') {
      return new Error('Request timed out. Please check your connection and try again.');
    }
    
    if (error.name === 'TypeError' || error.isConnectionError) {
      return new Error('Unable to connect to server. Please check your internet connection.');
    }
    
    if (error.status) {
      switch (error.status) {
        case 401:
          return new Error('Authentication required. Please log in again.');
        case 403:
          return new Error('You do not have permission to perform this action.');
        case 404:
          return new Error('The requested resource was not found.');
        case 429:
          return new Error('Too many requests. Please wait a moment and try again.');
        case 500:
          return new Error('Server error. Please try again later.');
        case 502:
        case 503:
        case 504:
          return new Error('Service temporarily unavailable. Please try again in a few moments.');
        default:
          return new Error(`Server error (${error.status}). Please try again later.`);
      }
    }
    
    return new Error('An unexpected error occurred. Please try again.');
  }

  private async request<T>(
    endpoint: string, 
    config: RequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const {
      method = 'GET',
      headers = {},
      body,
      timeout = API_TIMEOUT,
      retries = MAX_RETRIES,
      skipRetry = false,
      cache = false,
      cacheTTL = CACHE_CONFIG.DEFAULT_TTL,
      cacheKey = endpoint
    } = config;

    // Check cache first for GET requests
    if (method === 'GET' && cache) {
      const cached = apiCache.get<T>(cacheKey);
      if (cached) {
        return {
          data: cached,
          success: true,
          message: 'From cache'
        };
      }
    }

    const url = `${this.baseUrl}${endpoint}`;
    let lastError: ConnectionError | null = null;
    
    // Attempt the request with retries
    for (let attempt = 1; attempt <= (skipRetry ? 1 : retries + 1); attempt++) {
      // Create abort controller for timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      try {
        if (process.env.NODE_ENV === 'development' && attempt > 1) {
          console.log(`🔄 API retry attempt ${attempt} for ${method} ${endpoint}`);
        }

        const response = await fetch(url, {
          method,
          headers: {
            ...this.defaultHeaders,
            ...headers
          },
          body: body ? JSON.stringify(body) : undefined,
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const error = new Error(`HTTP ${response.status}: ${response.statusText}`) as ConnectionError;
          error.status = response.status;
          error.isConnectionError = response.status >= 500;
          throw error;
        }

        let data;
        try {
          data = await response.json();
        } catch (parseError) {
          // If response isn't JSON, try to get text
          const text = await response.text();
          data = { message: text || 'Success' };
        }
        
        if (cache) {
          apiCache.set(cacheKey, data, cacheTTL);
        }
        
        return {
          data,
          success: true,
          message: data.message
        };

      } catch (error) {
        clearTimeout(timeoutId);
        
        const connectionError = error as ConnectionError;
        
        // Set error type for network/connection issues
        if (error instanceof TypeError && error.message.includes('fetch')) {
          connectionError.isConnectionError = true;
          connectionError.code = 'NETWORK_ERROR';
        }
        
        if (connectionError.name === 'AbortError') {
          connectionError.code = 'TIMEOUT';
        }
        
        lastError = connectionError;
        
        // Don't retry if this is the last attempt or error is not retryable
        if (attempt === retries + 1 || skipRetry || !this.isRetryableError(connectionError)) {
          break;
        }
        
        // Calculate exponential backoff delay
        const delay = RETRY_DELAY_BASE * Math.pow(2, attempt - 1) + Math.random() * 1000;
        await this.sleep(delay);
      }
    }
    
    // If we get here, all retries failed
    const userFriendlyError = this.createUserFriendlyError(lastError!, retries);
    
    if (process.env.NODE_ENV === 'development') {
      console.error(`❌ API request failed after ${retries + 1} attempts:`, {
        url,
        method,
        error: lastError?.message,
        status: lastError?.status
      });
    }
    
    throw userFriendlyError;
  }

  // HTTP method helpers with enhanced error handling and caching
  async get<T>(endpoint: string, headers?: Record<string, string>, useCache: boolean = true, cacheTTL?: number): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { 
      method: 'GET', 
      headers,
      cache: useCache,
      cacheTTL: cacheTTL || CACHE_CONFIG.DEFAULT_TTL
    });
  }

  async post<T>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'POST', body, headers, cache: false });
  }

  async put<T>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PUT', body, headers, cache: false });
  }

  async delete<T>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE', headers, cache: false });
  }

  async patch<T>(endpoint: string, body?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PATCH', body, headers, cache: false });
  }

  /**
   * Get with custom cache configuration
   */
  async getCached<T>(endpoint: string, cacheTTL: number = CACHE_CONFIG.DEFAULT_TTL, cacheKey?: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'GET',
      cache: true,
      cacheTTL,
      cacheKey: cacheKey || endpoint
    });
  }

  /**
   * Invalidate cache for specific endpoint or pattern
   */
  invalidateCache(keyPattern: string): void {
    // For now, clear entire cache - could be enhanced to match patterns
    apiCache.clear();
    if (process.env.NODE_ENV === 'development') {
      console.log(`🗑️ Cache invalidated for pattern: ${keyPattern}`);
    }
  }

  /**
   * Get cache statistics
   */
  getCacheStats() {
    return apiCache.getStats();
  }

  /**
   * Test connection to the API server
   */
  async testConnection(): Promise<boolean> {
    try {
      await this.request('/api/v1/health', { 
        timeout: 5000, 
        retries: 1,
        skipRetry: true 
      });
      return true;
    } catch (error) {
      console.warn('API connection test failed:', error);
      return false;
    }
  }

  /**
   * Get the current base URL
   */
  getBaseUrl(): string {
    return this.baseUrl;
  }

  /**
   * Update base URL (useful for switching environments)
   */
  setBaseUrl(newBaseUrl: string): void {
    this.baseUrl = newBaseUrl;
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔗 API base URL updated to: ${this.baseUrl}`);
    }
  }
}

// Create default client instance
export const apiClient = new ApiClient();

// Export types for use in services
export type { ApiResponse, RequestConfig };
export { ApiClient };