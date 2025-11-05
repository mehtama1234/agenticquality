import React from 'react';

const TestRoute = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '48px', color: '#333' }}>🎉 New Route Working!</h1>
      <p style={{ fontSize: '24px', color: '#666' }}>This confirms the server is serving updated content</p>
      <p style={{ fontSize: '18px', color: '#999' }}>Timestamp: {new Date().toISOString()}</p>
      <div style={{ marginTop: '40px', padding: '20px', backgroundColor: 'white', borderRadius: '8px' }}>
        <h2>Next Steps:</h2>
        <ol style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
          <li>Switch role to TECHNICAL_REVIEWER or ADMIN</li>
          <li>Navigate to BUILD section in sidebar</li>
          <li>Click on "Shadcn MCP Demo"</li>
        </ol>
      </div>
    </div>
  );
};

export default TestRoute;