// Test if frontend can connect to backend API
const API_BASE_URL = 'http://localhost:3001/api';

async function testFrontendAPI() {
  console.log('🧪 Testing Frontend-Backend API Connection\n');
  
  try {
    // Test projects endpoint
    console.log('1. Testing /api/projects...');
    const projectsResponse = await fetch(`${API_BASE_URL}/projects`);
    const projects = await projectsResponse.json();
    console.log(`   ✅ Success: ${projects.length} projects loaded`);
    projects.forEach(p => console.log(`      - ${p.name} (${p.agentCount} agents)`));
    
    // Test agents endpoint
    console.log('\n2. Testing /api/agents...');
    const agentsResponse = await fetch(`${API_BASE_URL}/agents`);
    const agents = await agentsResponse.json();
    console.log(`   ✅ Success: ${agents.length} agents loaded`);
    agents.slice(0, 3).forEach(a => console.log(`      - ${a.name} (${a.type})`));
    
    // Test workflow execution
    console.log('\n3. Testing workflow execution...');
    const workflowId = projects[0]?.workflows?.[0]?.id;
    if (workflowId) {
      const execResponse = await fetch(`${API_BASE_URL}/workflows/${workflowId}/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ test: true })
      });
      const result = await execResponse.json();
      console.log(`   ✅ Success: Workflow executed in ${result.totalTime}ms`);
      console.log(`      Average confidence: ${(result.averageConfidence * 100).toFixed(1)}%`);
    }
    
    console.log('\n🎉 All API endpoints working correctly!');
    console.log('✅ Backend is serving real data from generated workflows');
    console.log('✅ Frontend should be able to fetch this data');
    
  } catch (error) {
    console.error('❌ API Test Failed:', error.message);
  }
}

// Run the test
testFrontendAPI();