// Export all types from a central location
export * from './analyzer.types';
export * from './pattern.types';
export * from './benchmark.types';
export * from './metrics.types';

// Common interfaces used across multiple domains
export interface BaseEntity {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
  meta?: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface FilterOptions {
  category?: string;
  status?: string;
  severity?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface TimeSeriesData {
  timestamp: string;
  value: number;
  label?: string;
}

export interface TrendData {
  current: number;
  previous: number;
  change: number;
  changePercent: number;
  trend: 'up' | 'down' | 'stable';
}