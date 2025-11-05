/**
 * API Client Configuration
 * Centralized HTTP client for backend communication with backend-new server
 * Enhanced with performance optimizations and caching
 */

import { ApiResponse, PaginatedResponse } from './types';

export interface ApiClientConfig {
  baseUrl: string;
  timeout: number;
  headers: Record<string, string>;
  retries: number;
}

export class ApiClient {
  private config: ApiClientConfig;
  private abortController: AbortController | null = null;

  constructor(config: Partial<ApiClientConfig> = {}) {
    this.config = {
      baseUrl: config.baseUrl || 'http://localhost:47890/api',
      timeout: config.timeout || 10000,
      headers: config.headers || {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      retries: config.retries || 3
    };
  }

  async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.config.baseUrl}${endpoint}`;
    
    // Create new abort controller for this request
    this.abortController = new AbortController();
    
    const requestConfig: RequestInit = {
      ...options,
      headers: {
        ...this.config.headers,
        ...options.headers
      },
      signal: this.abortController.signal
    };

    // Add timeout
    const timeoutId = setTimeout(() => {
      this.abortController?.abort();
    }, this.config.timeout);

    let lastError: Error;
    
    // Retry logic
    for (let attempt = 0; attempt <= this.config.retries; attempt++) {
      try {
        const response = await fetch(url, requestConfig);
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        return {
          success: true,
          data,
          timestamp: new Date().toISOString()
        };
      } catch (error) {
        lastError = error as Error;
        
        // Don't retry on abort
        if (error instanceof Error && error.name === 'AbortError') {
          break;
        }
        
        // Don't retry on client errors (4xx)
        if (error instanceof Error && error.message.includes('HTTP 4')) {
          break;
        }
        
        // Wait before retry (exponential backoff)
        if (attempt < this.config.retries) {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }
    
    clearTimeout(timeoutId);
    
    return {
      success: false,
      error: lastError.message,
      timestamp: new Date().toISOString()
    };
  }

  async get<T = any>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    const url = new URL(`${this.config.baseUrl}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    
    return this.request<T>(url.pathname + url.search);
  }

  async post<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined
    });
  }

  async put<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined
    });
  }

  async patch<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined
    });
  }

  async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE'
    });
  }

  // Paginated requests
  async getPaginated<T = any>(
    endpoint: string,
    page: number = 1,
    pageSize: number = 20,
    params?: Record<string, any>
  ): Promise<ApiResponse<PaginatedResponse<T>>> {
    return this.get<PaginatedResponse<T>>(endpoint, {
      page,
      pageSize,
      ...params
    });
  }

  // Upload files
  async upload<T = any>(
    endpoint: string,
    file: File,
    additionalData?: Record<string, any>
  ): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);
    
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, String(value));
      });
    }

    return this.request<T>(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        // Remove Content-Type header to let browser set it with boundary
        ...this.config.headers,
        'Content-Type': undefined as any
      }
    });
  }

  // Cancel current request
  abort(): void {
    this.abortController?.abort();
  }

  // Update configuration
  updateConfig(config: Partial<ApiClientConfig>): void {
    this.config = { ...this.config, ...config };
  }

  // Add authentication header
  setAuthToken(token: string): void {
    this.config.headers['Authorization'] = `Bearer ${token}`;
  }

  // Remove authentication header
  removeAuthToken(): void {
    delete this.config.headers['Authorization'];
  }
}

// Default client instance
export const apiClient = new ApiClient({
  baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:47890/api'
});

// Mock mode for development/testing
export class MockApiClient extends ApiClient {
  private mockResponses: Map<string, any> = new Map();
  private mockDelay: number = 500; // Simulate network delay

  setMockResponse(endpoint: string, response: any): void {
    this.mockResponses.set(endpoint, response);
  }

  setMockDelay(delay: number): void {
    this.mockDelay = delay;
  }

  async request<T = any>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, this.mockDelay));

    const mockResponse = this.mockResponses.get(endpoint);
    if (mockResponse) {
      if (mockResponse.error) {
        return {
          success: false,
          error: mockResponse.error,
          timestamp: new Date().toISOString()
        };
      }
      return {
        success: true,
        data: mockResponse,
        timestamp: new Date().toISOString()
      };
    }

    // Fallback to real API call
    return super.request<T>(endpoint, options);
  }
}

// Utility functions for error handling
export function isApiError(response: ApiResponse): boolean {
  return !response.success;
}

export function getApiErrorMessage(response: ApiResponse): string {
  return response.error || 'An unknown error occurred';
}

export function handleApiError(response: ApiResponse, fallback?: string): never {
  throw new Error(getApiErrorMessage(response) || fallback || 'API request failed');
}