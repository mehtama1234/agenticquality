/**
 * Bundle Analysis Script
 * 
 * Analyzes bundle sizes and provides optimization recommendations
 * while ensuring performance budgets are met.
 */

const fs = require('fs');
const path = require('path');

// Performance budgets (in bytes)
const PERFORMANCE_BUDGETS = {
  MAIN_CHUNK: 250 * 1024, // 250KB
  ASYNC_CHUNK: 100 * 1024, // 100KB
  VENDOR_CHUNK: 500 * 1024, // 500KB
  TOTAL_JS: 1024 * 1024, // 1MB
  CRITICAL_CSS: 50 * 1024, // 50KB
};

// Common large dependencies that should be analyzed
const LARGE_DEPENDENCIES = [
  'react',
  'react-dom',
  'recharts',
  'lucide-react',
  '@radix-ui',
  'tailwindcss',
  'date-fns',
  'lodash',
  'moment',
];

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function analyzeStaticAssets() {
  const staticDir = path.join(process.cwd(), 'dist');
  
  if (!fs.existsSync(staticDir)) {
    console.log('❌ No dist directory found. Run build first with: npm run build');
    return;
  }

  console.log('📦 Bundle Analysis Report');
  console.log('========================\n');

  // Analyze JavaScript files
  const jsFiles = [];
  const cssFiles = [];
  
  function scanDirectory(dir, prefix = '') {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        scanDirectory(filePath, `${prefix}${file}/`);
      } else if (file.endsWith('.js')) {
        jsFiles.push({
          name: `${prefix}${file}`,
          size: stat.size,
          path: filePath
        });
      } else if (file.endsWith('.css')) {
        cssFiles.push({
          name: `${prefix}${file}`,
          size: stat.size,
          path: filePath
        });
      }
    });
  }

  scanDirectory(staticDir);

  // Sort by size
  jsFiles.sort((a, b) => b.size - a.size);
  cssFiles.sort((a, b) => b.size - a.size);

  // Analyze JavaScript bundles
  console.log('📄 JavaScript Bundles:');
  console.log('----------------------');
  
  let totalJSSize = 0;
  const violations = [];

  jsFiles.forEach(file => {
    totalJSSize += file.size;
    const isMainChunk = file.name.includes('index') || file.name.includes('main');
    const isVendorChunk = file.name.includes('vendor') || file.name.includes('chunk');
    
    let budget;
    let type;
    
    if (isMainChunk) {
      budget = PERFORMANCE_BUDGETS.MAIN_CHUNK;
      type = 'Main';
    } else if (isVendorChunk) {
      budget = PERFORMANCE_BUDGETS.VENDOR_CHUNK;
      type = 'Vendor';
    } else {
      budget = PERFORMANCE_BUDGETS.ASYNC_CHUNK;
      type = 'Async';
    }

    const status = file.size > budget ? '❌' : '✅';
    console.log(`${status} ${file.name} (${type}): ${formatBytes(file.size)}`);
    
    if (file.size > budget) {
      violations.push(`${file.name} exceeds ${type.toLowerCase()} budget by ${formatBytes(file.size - budget)}`);
    }
  });

  console.log(`\nTotal JS: ${formatBytes(totalJSSize)}`);
  console.log(`Budget: ${formatBytes(PERFORMANCE_BUDGETS.TOTAL_JS)}`);
  console.log(`Status: ${totalJSSize <= PERFORMANCE_BUDGETS.TOTAL_JS ? '✅ Within budget' : '❌ Exceeds budget'}\n`);

  // Analyze CSS bundles
  console.log('🎨 CSS Bundles:');
  console.log('---------------');
  
  let totalCSSSize = 0;
  
  cssFiles.forEach(file => {
    totalCSSSize += file.size;
    const isCritical = file.name.includes('critical') || file.name.includes('main');
    const budget = isCritical ? PERFORMANCE_BUDGETS.CRITICAL_CSS : PERFORMANCE_BUDGETS.ASYNC_CHUNK;
    const status = file.size > budget ? '❌' : '✅';
    
    console.log(`${status} ${file.name}: ${formatBytes(file.size)}`);
    
    if (file.size > budget) {
      violations.push(`${file.name} CSS exceeds budget by ${formatBytes(file.size - budget)}`);
    }
  });

  console.log(`\nTotal CSS: ${formatBytes(totalCSSSize)}\n`);

  // Performance budget summary
  console.log('🎯 Performance Budget Summary:');
  console.log('-------------------------------');
  
  if (violations.length === 0) {
    console.log('✅ All files are within performance budgets!');
  } else {
    console.log('❌ Budget violations:');
    violations.forEach(violation => {
      console.log(`   • ${violation}`);
    });
  }

  // Optimization recommendations
  console.log('\n💡 Optimization Recommendations:');
  console.log('----------------------------------');
  
  const recommendations = [
    '• Enable gzip/brotli compression on server',
    '• Use tree shaking to remove unused code',
    '• Consider code splitting for large routes',
    '• Optimize images and use modern formats (WebP, AVIF)',
    '• Implement proper caching strategies',
    '• Use CDN for static assets',
    '• Consider lazy loading for non-critical components',
  ];

  if (totalJSSize > PERFORMANCE_BUDGETS.TOTAL_JS) {
    recommendations.unshift('• Split large bundles into smaller chunks');
    recommendations.unshift('• Remove unused dependencies');
  }

  if (jsFiles.some(f => f.size > PERFORMANCE_BUDGETS.MAIN_CHUNK)) {
    recommendations.unshift('• Move vendor dependencies to separate chunk');
  }

  recommendations.forEach(rec => console.log(rec));

  // Dependency analysis
  console.log('\n📊 Large Dependencies Analysis:');
  console.log('--------------------------------');
  
  const packageJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
  const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };
  
  LARGE_DEPENDENCIES.forEach(dep => {
    if (dependencies[dep]) {
      console.log(`• ${dep}: ${dependencies[dep]}`);
    }
  });

  console.log('\n💡 Tips for reducing bundle size:');
  console.log('   • Use import() for dynamic imports');
  console.log('   • Import only what you need from libraries');
  console.log('   • Use lighter alternatives when possible');
  console.log('   • Remove unused CSS with PurgeCSS');
  
  // Return summary for programmatic use
  return {
    totalJSSize,
    totalCSSSize,
    violations,
    passedBudget: violations.length === 0,
    jsFiles: jsFiles.length,
    cssFiles: cssFiles.length,
  };
}

// Network performance simulation
function simulateNetworkPerformance(bundleSize) {
  console.log('\n🌐 Network Performance Simulation:');
  console.log('-----------------------------------');
  
  const networkSpeeds = {
    'Fast 3G': 1.6 * 1024 * 1024 / 8, // 1.6 Mbps in bytes/second
    '4G': 10 * 1024 * 1024 / 8,       // 10 Mbps in bytes/second
    'WiFi': 50 * 1024 * 1024 / 8,     // 50 Mbps in bytes/second
  };

  Object.entries(networkSpeeds).forEach(([network, speed]) => {
    const loadTime = (bundleSize / speed) * 1000; // in milliseconds
    const status = loadTime <= 2000 ? '✅' : '❌'; // 2 second budget
    console.log(`${status} ${network}: ${loadTime.toFixed(0)}ms`);
  });
}

// Main execution
function main() {
  const analysis = analyzeStaticAssets();
  
  if (analysis) {
    simulateNetworkPerformance(analysis.totalJSSize + analysis.totalCSSSize);
    
    // Exit with error code if budget is exceeded
    if (!analysis.passedBudget) {
      console.log('\n❌ Performance budget exceeded. Consider optimizing before deployment.');
      process.exit(1);
    } else {
      console.log('\n✅ All performance budgets met!');
    }
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = {
  analyzeStaticAssets,
  simulateNetworkPerformance,
  PERFORMANCE_BUDGETS,
  formatBytes,
};