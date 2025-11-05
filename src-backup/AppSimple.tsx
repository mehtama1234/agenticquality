export default function AppSimple() {
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>Agentic Quality Platform</h1>
      <p style={{ color: '#666' }}>Testing: React is working!</p>
      <button 
        style={{ 
          marginTop: '10px',
          padding: '8px 16px',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
        onClick={() => alert('Button clicked!')}
      >
        Test Button
      </button>
    </div>
  );
}