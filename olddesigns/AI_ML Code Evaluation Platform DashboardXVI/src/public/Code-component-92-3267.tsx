/**
 * Service Worker for Performance Optimization
 * 
 * Implements intelligent caching strategies to improve load times
 * while maintaining the clean design experience.
 */

const CACHE_NAME = 'ai-dashboard-v1.0.0';
const STATIC_CACHE = `${CACHE_NAME}-static`;
const DYNAMIC_CACHE = `${CACHE_NAME}-dynamic`;
const IMAGE_CACHE = `${CACHE_NAME}-images`;

// Cache duration in milliseconds
const CACHE_DURATION = {
  STATIC: 7 * 24 * 60 * 60 * 1000,  // 7 days
  DYNAMIC: 24 * 60 * 60 * 1000,     // 1 day
  IMAGES: 30 * 24 * 60 * 60 * 1000, // 30 days
  API: 5 * 60 * 1000,               // 5 minutes
};

// Static assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/assets/index.css',
  '/assets/index.js',
];

// Dynamic content patterns
const CACHE_PATTERNS = {
  API: /^https:\/\/api\./,
  FONTS: /\.(woff|woff2|ttf|eot)$/,
  IMAGES: /\.(png|jpg|jpeg|svg|webp|avif|gif)$/,
  SCRIPTS: /\.(js|mjs)$/,
  STYLES: /\.(css)$/,
};

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('Service Worker: Installed successfully');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Service Worker: Installation failed', error);
      })
  );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && 
                cacheName !== DYNAMIC_CACHE && 
                cacheName !== IMAGE_CACHE) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker: Activated successfully');
        return self.clients.claim();
      })
  );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Skip cross-origin requests that don't benefit from caching
  if (url.origin !== location.origin && !shouldCacheCrossOrigin(url)) {
    return;
  }
  
  event.respondWith(
    handleFetchRequest(request)
  );
});

// Handle fetch requests with appropriate caching strategy
async function handleFetchRequest(request) {
  const url = new URL(request.url);
  
  try {
    // Static assets - cache first
    if (isStaticAsset(url)) {
      return await cacheFirstStrategy(request, STATIC_CACHE);
    }
    
    // Images - cache first with long expiration
    if (CACHE_PATTERNS.IMAGES.test(url.pathname)) {
      return await cacheFirstStrategy(request, IMAGE_CACHE, CACHE_DURATION.IMAGES);
    }
    
    // API requests - network first with short cache
    if (CACHE_PATTERNS.API.test(url.origin) || url.pathname.startsWith('/api/')) {
      return await networkFirstStrategy(request, DYNAMIC_CACHE, CACHE_DURATION.API);
    }
    
    // Fonts - cache first
    if (CACHE_PATTERNS.FONTS.test(url.pathname)) {
      return await cacheFirstStrategy(request, STATIC_CACHE, CACHE_DURATION.STATIC);
    }
    
    // JavaScript and CSS - stale while revalidate
    if (CACHE_PATTERNS.SCRIPTS.test(url.pathname) || CACHE_PATTERNS.STYLES.test(url.pathname)) {
      return await staleWhileRevalidateStrategy(request, DYNAMIC_CACHE);
    }
    
    // Everything else - network first
    return await networkFirstStrategy(request, DYNAMIC_CACHE);
    
  } catch (error) {
    console.error('Service Worker: Fetch failed', error);
    return await getOfflineFallback(request);
  }
}

// Cache first strategy - for static assets
async function cacheFirstStrategy(request, cacheName, maxAge = CACHE_DURATION.STATIC) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    // Check if cache is still fresh
    const cachedDate = new Date(cachedResponse.headers.get('sw-cached-date') || 0);
    const isExpired = (Date.now() - cachedDate.getTime()) > maxAge;
    
    if (!isExpired) {
      return cachedResponse;
    }
  }
  
  // Fetch from network and cache
  const networkResponse = await fetch(request);
  
  if (networkResponse.status === 200) {
    const responseToCache = networkResponse.clone();
    
    // Add cache timestamp
    const modifiedResponse = new Response(responseToCache.body, {
      status: responseToCache.status,
      statusText: responseToCache.statusText,
      headers: {
        ...Object.fromEntries(responseToCache.headers.entries()),
        'sw-cached-date': new Date().toISOString(),
      },
    });
    
    await cache.put(request, modifiedResponse);
  }
  
  return networkResponse;
}

// Network first strategy - for dynamic content
async function networkFirstStrategy(request, cacheName, maxAge = CACHE_DURATION.DYNAMIC) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.status === 200) {
      const cache = await caches.open(cacheName);
      const responseToCache = networkResponse.clone();
      
      // Add cache timestamp
      const modifiedResponse = new Response(responseToCache.body, {
        status: responseToCache.status,
        statusText: responseToCache.statusText,
        headers: {
          ...Object.fromEntries(responseToCache.headers.entries()),
          'sw-cached-date': new Date().toISOString(),
        },
      });
      
      await cache.put(request, modifiedResponse);
    }
    
    return networkResponse;
    
  } catch (error) {
    // Network failed, try cache
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      // Check if cache is not too old
      const cachedDate = new Date(cachedResponse.headers.get('sw-cached-date') || 0);
      const isExpired = (Date.now() - cachedDate.getTime()) > maxAge;
      
      if (!isExpired) {
        return cachedResponse;
      }
    }
    
    throw error;
  }
}

// Stale while revalidate - for assets that can be updated in background
async function staleWhileRevalidateStrategy(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);
  
  // Start fetch in background
  const fetchPromise = fetch(request).then((networkResponse) => {
    if (networkResponse.status === 200) {
      const responseToCache = networkResponse.clone();
      cache.put(request, responseToCache);
    }
    return networkResponse;
  }).catch(() => {
    // Network failed, but we might have cache
    return cachedResponse;
  });
  
  // Return cached version immediately if available
  if (cachedResponse) {
    return cachedResponse;
  }
  
  // Otherwise wait for network
  return await fetchPromise;
}

// Check if asset is static
function isStaticAsset(url) {
  return STATIC_ASSETS.some(asset => url.pathname === asset || url.pathname.endsWith(asset));
}

// Check if cross-origin request should be cached
function shouldCacheCrossOrigin(url) {
  // Cache fonts from Google Fonts, CDNs, etc.
  const allowedOrigins = [
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'cdn.jsdelivr.net',
    'unpkg.com',
  ];
  
  return allowedOrigins.some(origin => url.hostname.includes(origin));
}

// Get offline fallback
async function getOfflineFallback(request) {
  const url = new URL(request.url);
  
  // For HTML requests, return cached index.html
  if (request.headers.get('accept')?.includes('text/html')) {
    const cache = await caches.open(STATIC_CACHE);
    return await cache.match('/index.html') || await cache.match('/');
  }
  
  // For images, return a placeholder
  if (CACHE_PATTERNS.IMAGES.test(url.pathname)) {
    return new Response(
      '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="#f3f4f6"/><text x="100" y="75" text-anchor="middle" fill="#9ca3af" font-family="Arial, sans-serif" font-size="12">Image unavailable offline</text></svg>',
      {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'no-cache',
        },
      }
    );
  }
  
  // Return a generic offline response
  return new Response('Offline - content not available', {
    status: 503,
    statusText: 'Service Unavailable',
  });
}

// Message handling for cache management
self.addEventListener('message', (event) => {
  const { type, payload } = event.data;
  
  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;
      
    case 'CLEAR_CACHE':
      clearAllCaches().then(() => {
        event.ports[0].postMessage({ success: true });
      });
      break;
      
    case 'CACHE_STATS':
      getCacheStats().then((stats) => {
        event.ports[0].postMessage(stats);
      });
      break;
      
    case 'PREFETCH_ROUTES':
      prefetchRoutes(payload.routes).then((results) => {
        event.ports[0].postMessage(results);
      });
      break;
  }
});

// Clear all caches
async function clearAllCaches() {
  const cacheNames = await caches.keys();
  await Promise.all(cacheNames.map(name => caches.delete(name)));
}

// Get cache statistics
async function getCacheStats() {
  const cacheNames = await caches.keys();
  const stats = {};
  
  for (const name of cacheNames) {
    const cache = await caches.open(name);
    const keys = await cache.keys();
    stats[name] = keys.length;
  }
  
  return stats;
}

// Prefetch routes for better performance
async function prefetchRoutes(routes) {
  const cache = await caches.open(DYNAMIC_CACHE);
  const results = [];
  
  for (const route of routes) {
    try {
      const response = await fetch(route);
      if (response.status === 200) {
        await cache.put(route, response.clone());
        results.push({ route, success: true });
      } else {
        results.push({ route, success: false, status: response.status });
      }
    } catch (error) {
      results.push({ route, success: false, error: error.message });
    }
  }
  
  return results;
}

console.log('Service Worker: Loaded successfully');