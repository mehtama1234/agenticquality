import React from 'react';

export default function DiagnosticApp() {
  return (
    <div>
      {/* Test 1: Plain HTML with inline styles - should always work */}
      <div style={{ 
        backgroundColor: 'red', 
        color: 'white', 
        padding: '20px', 
        marginBottom: '20px' 
      }}>
        <h1>Test 1: If you see this RED box, React is working!</h1>
      </div>

      {/* Test 2: Tailwind classes */}
      <div className="bg-blue-500 text-white p-5 mb-5">
        <h1>Test 2: If this box is BLUE, Tailwind CSS is working!</h1>
      </div>

      {/* Test 3: CSS variables from index.css */}
      <div style={{ 
        backgroundColor: 'var(--primary, green)', 
        color: 'white', 
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h1>Test 3: If this box is DARK, CSS variables are loading!</h1>
      </div>

      {/* Test 4: Component with data */}
      <div style={{ 
        border: '2px solid black', 
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h2>Test 4: Demo Data</h2>
        <ul>
          <li>✓ Medical Image Analysis</li>
          <li>✓ Document Processing</li>
          <li>✓ Customer Support</li>
        </ul>
      </div>

      {/* Test 5: What's in the DOM */}
      <div style={{ 
        backgroundColor: '#f0f0f0', 
        padding: '20px',
        fontFamily: 'monospace'
      }}>
        <h3>Test 5: Browser Info</h3>
        <p>Window width: {window.innerWidth}px</p>
        <p>Window height: {window.innerHeight}px</p>
        <p>User Agent: {navigator.userAgent.substring(0, 50)}...</p>
      </div>
    </div>
  );
}