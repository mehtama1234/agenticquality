/**
 * Safe environment utilities for browser environments
 * These utilities avoid using process.env which is not available in browser
 */

/**
 * Check if we're in development mode
 * Based on hostname and other browser-available indicators
 */
export const isDevelopment = (): boolean => {
  if (typeof window === 'undefined') {
    return false; // Server-side, assume production
  }
  
  const hostname = window.location.hostname;
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.includes('dev') ||
    hostname.includes('staging') ||
    hostname.includes('test')
  );
};

/**
 * Check if we're in production mode
 */
export const isProduction = (): boolean => {
  return !isDevelopment();
};

/**
 * Get a safe environment indicator for debugging
 */
export const getEnvironment = (): 'development' | 'production' => {
  return isDevelopment() ? 'development' : 'production';
};

/**
 * Safe logging that only works in development
 */
export const devLog = (...args: any[]): void => {
  if (isDevelopment()) {
    console.log('[DEV]', ...args);
  }
};

/**
 * Safe error logging that works in all environments
 */
export const safeError = (...args: any[]): void => {
  console.error('[ERROR]', ...args);
};

/**
 * Safe warning logging 
 */
export const safeWarn = (...args: any[]): void => {
  console.warn('[WARN]', ...args);
};