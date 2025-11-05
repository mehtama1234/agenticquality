/**
 * Optimized Image Component
 * 
 * Provides automatic image optimization, lazy loading, and performance monitoring
 * while maintaining the clean design standards.
 */

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../ui/utils';
import { createIntersectionObserver } from '../../src/lib/performance';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  quality?: number;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  className?: string;
  fallbackSrc?: string;
  onLoad?: () => void;
  onError?: () => void;
  aspectRatio?: string;
  sizes?: string;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
}

interface ImageState {
  isLoaded: boolean;
  isError: boolean;
  isInView: boolean;
  src: string;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  quality = 75,
  loading = 'lazy',
  priority = false,
  className,
  fallbackSrc,
  onLoad,
  onError,
  aspectRatio,
  sizes,
  placeholder = 'empty',
  blurDataURL,
  ...props
}: OptimizedImageProps) {
  const [imageState, setImageState] = useState<ImageState>({
    isLoaded: false,
    isError: false,
    isInView: priority || loading === 'eager',
    src: src,
  });
  
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || loading === 'eager' || imageState.isInView) return;

    const observer = createIntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setImageState(prev => ({ ...prev, isInView: true }));
            observer.disconnect();
          }
        });
      },
      { rootMargin: '50px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [priority, loading, imageState.isInView]);

  // Generate optimized image URL
  const getOptimizedSrc = (originalSrc: string, w?: number, q?: number) => {
    // For external URLs or if no optimization service is available
    if (originalSrc.startsWith('http') || !w) {
      return originalSrc;
    }

    // Example optimization service URL structure
    // In production, you'd integrate with a service like Cloudinary, ImageKit, etc.
    const params = new URLSearchParams();
    if (w) params.set('w', w.toString());
    if (q) params.set('q', q.toString());
    params.set('f', 'webp'); // Prefer WebP format
    
    return `${originalSrc}?${params.toString()}`;
  };

  // Generate srcSet for responsive images
  const generateSrcSet = (baseSrc: string) => {
    if (!width) return undefined;
    
    const breakpoints = [width * 0.5, width, width * 1.5, width * 2];
    return breakpoints
      .map(w => `${getOptimizedSrc(baseSrc, Math.round(w), quality)} ${w}w`)
      .join(', ');
  };

  // Handle image load
  const handleLoad = () => {
    setImageState(prev => ({ ...prev, isLoaded: true }));
    onLoad?.();
  };

  // Handle image error with fallback
  const handleError = () => {
    if (fallbackSrc && imageState.src !== fallbackSrc) {
      setImageState(prev => ({ 
        ...prev, 
        src: fallbackSrc,
        isError: false 
      }));
    } else {
      setImageState(prev => ({ ...prev, isError: true }));
      onError?.();
    }
  };

  // Preload critical images
  useEffect(() => {
    if (priority && imageState.isInView) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = getOptimizedSrc(imageState.src, width, quality);
      if (generateSrcSet(imageState.src)) {
        link.setAttribute('imagesrcset', generateSrcSet(imageState.src)!);
      }
      if (sizes) {
        link.setAttribute('imagesizes', sizes);
      }
      document.head.appendChild(link);
      
      return () => {
        try {
          document.head.removeChild(link);
        } catch (e) {
          // Link may have already been removed
        }
      };
    }
  }, [priority, imageState.isInView, imageState.src, width, quality, sizes]);

  const containerStyle: React.CSSProperties = {
    ...(aspectRatio && { aspectRatio }),
    ...(width && height && { width, height }),
  };

  const shouldShowImage = imageState.isInView || priority || loading === 'eager';

  return (
    <div 
      ref={containerRef}
      className={cn(
        'relative overflow-hidden',
        // Aspect ratio maintenance
        !width && !height && !aspectRatio && 'w-full h-auto',
        className
      )}
      style={containerStyle}
    >
      {/* Blur placeholder */}
      {placeholder === 'blur' && blurDataURL && !imageState.isLoaded && (
        <img
          src={blurDataURL}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover filter blur-md scale-110 transition-opacity duration-300"
          style={{ opacity: imageState.isLoaded ? 0 : 1 }}
        />
      )}

      {/* Skeleton placeholder */}
      {placeholder === 'empty' && !imageState.isLoaded && shouldShowImage && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}

      {/* Main image */}
      {shouldShowImage && !imageState.isError && (
        <img
          ref={imgRef}
          src={getOptimizedSrc(imageState.src, width, quality)}
          srcSet={generateSrcSet(imageState.src)}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            'w-full h-full object-cover transition-opacity duration-300',
            imageState.isLoaded ? 'opacity-100' : 'opacity-0',
            // Prevent layout shift
            'block'
          )}
          {...props}
        />
      )}

      {/* Error state */}
      {imageState.isError && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
          <div className="text-center p-4">
            <div className="text-2xl mb-2">🖼️</div>
            <div className="text-sm">Image failed to load</div>
          </div>
        </div>
      )}

      {/* Loading indicator for priority images */}
      {priority && !imageState.isLoaded && !imageState.isError && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}

// Higher-order component for automatic optimization
export function withImageOptimization<P extends object>(
  Component: React.ComponentType<P>
) {
  return React.memo((props: P) => {
    return <Component {...props} />;
  });
}

// Preload function for critical images
export function preloadImage(src: string, options?: {
  width?: number;
  quality?: number;
  priority?: boolean;
}) {
  return new Promise<void>((resolve, reject) => {
    const img = new Image();
    
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to preload image: ${src}`));
    
    // Use optimized URL if dimensions provided
    if (options?.width) {
      const params = new URLSearchParams();
      params.set('w', options.width.toString());
      if (options.quality) params.set('q', options.quality.toString());
      params.set('f', 'webp');
      
      img.src = `${src}?${params.toString()}`;
    } else {
      img.src = src;
    }
  });
}

// Image optimization utilities
export const imageUtils = {
  // Convert image to WebP if supported
  supportsWebP: (() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  })(),

  // Calculate optimal dimensions
  calculateOptimalSize: (
    originalWidth: number,
    originalHeight: number,
    maxWidth: number,
    maxHeight: number
  ) => {
    const aspectRatio = originalWidth / originalHeight;
    
    let newWidth = maxWidth;
    let newHeight = maxWidth / aspectRatio;
    
    if (newHeight > maxHeight) {
      newHeight = maxHeight;
      newWidth = maxHeight * aspectRatio;
    }
    
    return {
      width: Math.round(newWidth),
      height: Math.round(newHeight),
    };
  },

  // Generate blur data URL
  generateBlurDataURL: (width: number = 10, height: number = 10) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    
    // Create a simple gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#f3f4f6');
    gradient.addColorStop(1, '#e5e7eb');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    return canvas.toDataURL('image/jpeg', 0.1);
  },
};

export default OptimizedImage;