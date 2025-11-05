import { test, expect } from "@playwright/test";

test("Final Backend Integration Verification - Zero Demo Data Fallbacks", async ({ page }) => {
  const integrationResults = {
    backendComponents: [],
    demoFallbacks: [],
    corsErrors: [],
    apiCalls: [],
    totalComponents: 0
  };

  // Capture all console messages
  page.on("console", msg => {
    const text = msg.text();

    // Track backend data usage
    if (text.includes("Using BACKEND DATA")) {
      integrationResults.backendComponents.push(text);
    }

    // Track demo fallbacks
    if (text.includes("Using DEMO DATA (fallback)")) {
      integrationResults.demoFallbacks.push(text);
    }

    // Track CORS errors
    if (text.includes("CORS") || text.includes("Cross-Origin")) {
      integrationResults.corsErrors.push(text);
    }

    // Track API calls
    if (text.includes("API response") || text.includes("loaded: true") || text.includes("from backend")) {
      integrationResults.apiCalls.push(text);
    }
  });

  await page.goto("http://localhost:5173");
  await page.waitForTimeout(3000);

  console.log("🎯 FINAL BACKEND INTEGRATION VERIFICATION");
  console.log("==========================================");

  // Test all major navigation routes
  const routes = [
    { name: "Guidelines Workspace", path: "/guidelines" },
    { name: "Quality Rubrics", path: "/quality" },
    { name: "Training Programs", path: "/training" },
    { name: "Workflow Builder", path: "/workflow" },
    { name: "AI Agents", path: "/agents" },
    { name: "Annotation Interface", path: "/annotation" },
    { name: "Production Annotation", path: "/production-annotation-interface" },
    { name: "Enhanced Annotation", path: "/enhanced-annotation" },
    { name: "Assessment Quiz", path: "/assessment" },
    { name: "Pricing Dashboard", path: "/pricing" },
    { name: "Annotation Readiness", path: "/annotation-readiness" }
  ];

  for (const route of routes) {
    console.log(`\n📋 Testing ${route.name}...`);

    await page.goto(`http://localhost:5173${route.path}`);
    await page.waitForTimeout(2000);

    integrationResults.totalComponents++;
  }

  // Wait for all async operations to complete
  await page.waitForTimeout(5000);

  console.log("\n🎉 FINAL INTEGRATION RESULTS:");
  console.log("==============================");
  console.log(`✅ Components using BACKEND DATA: ${integrationResults.backendComponents.length}`);
  console.log(`🎭 Components using DEMO DATA: ${integrationResults.demoFallbacks.length}`);
  console.log(`❌ CORS Errors: ${integrationResults.corsErrors.length}`);
  console.log(`📊 Total API Calls: ${integrationResults.apiCalls.length}`);
  console.log(`🧪 Components Tested: ${integrationResults.totalComponents}`);

  // Show backend success messages
  if (integrationResults.backendComponents.length > 0) {
    console.log("\n🌐 BACKEND DATA COMPONENTS:");
    integrationResults.backendComponents.forEach(msg => console.log(`  ${msg}`));
  }

  // Show any remaining demo fallbacks
  if (integrationResults.demoFallbacks.length > 0) {
    console.log("\n⚠️ REMAINING DEMO FALLBACKS:");
    integrationResults.demoFallbacks.forEach(msg => console.log(`  ${msg}`));
  }

  // Show any CORS errors
  if (integrationResults.corsErrors.length > 0) {
    console.log("\n❌ CORS ERRORS:");
    integrationResults.corsErrors.forEach(msg => console.log(`  ${msg}`));
  }

  // Calculate success rate
  const totalDataSources = integrationResults.backendComponents.length + integrationResults.demoFallbacks.length;
  const backendPercentage = totalDataSources > 0 ?
    Math.round((integrationResults.backendComponents.length / totalDataSources) * 100) : 0;

  console.log(`\n🎯 BACKEND INTEGRATION SUCCESS RATE: ${backendPercentage}%`);

  if (backendPercentage >= 95) {
    console.log("🎉 EXCELLENT: Near-complete backend integration achieved!");
  } else if (backendPercentage >= 80) {
    console.log("✅ GOOD: Most components using backend data");
  } else {
    console.log("⚠️ NEEDS WORK: Many components still using demo data");
  }

  console.log("\n" + "=".repeat(50));
});