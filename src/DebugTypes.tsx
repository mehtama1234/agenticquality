import React from 'react';

// Try to import and show what's available
let exports: any = {};
let error: any = null;

try {
  // @ts-ignore
  exports = import.meta.glob('/src/types/index.ts', { eager: true });
} catch (e) {
  error = e;
}

export default function DebugTypes() {
  console.log('Module exports:', exports);
  console.log('Error:', error);
  
  // Try dynamic import
  React.useEffect(() => {
    import('/src/types/index.ts').then(module => {
      console.log('Dynamic import success:', module);
      console.log('Keys:', Object.keys(module));
    }).catch(err => {
      console.error('Dynamic import failed:', err);
    });
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Debug Types Module</h1>
      <pre>{JSON.stringify(exports, null, 2)}</pre>
      {error && <p style={{ color: 'red' }}>Error: {error.toString()}</p>}
    </div>
  );
}