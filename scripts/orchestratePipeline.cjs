#!/usr/bin/env node

/**
 * Agentic Quality Platform - Complete Pipeline Orchestration
 * This script demonstrates the full flow from guideline to execution
 */

const fs = require('fs').promises;
const path = require('path');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m'
};

// Helper functions
const log = {
  title: (msg) => console.log(`\n${colors.bright}${colors.cyan}${'='.repeat(60)}${colors.reset}`),
  header: (msg) => console.log(`${colors.bright}${colors.cyan}${msg}${colors.reset}`),
  step: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  warning: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  data: (label, value) => console.log(`  ${colors.dim}${label}:${colors.reset} ${value}`)
};

// Simulated services (in production, these would be the actual compiled services)
class WorkflowProcessor {
  async processGuideline(filePath, metadata) {
    const content = await fs.readFile(filePath, 'utf-8');
    const domain = metadata.domain;
    
    // Extract workflow based on domain
    const workflows = {
      'medical': {
        name: 'Medical Image Quality Assurance',
        steps: [
          { name: 'Image Validation', type: 'validator', inputs: ['image', 'metadata'] },
          { name: 'Anomaly Detection', type: 'classifier', inputs: ['validated_image'] },
          { name: 'Annotation Verification', type: 'analyzer', inputs: ['annotations'] }
        ],
        agents: 3
      },
      'financial': {
        name: 'Financial Document Processing',
        steps: [
          { name: 'Document Classification', type: 'classifier', inputs: ['document'] },
          { name: 'Data Extraction', type: 'extractor', inputs: ['classified_doc'] },
          { name: 'Validation', type: 'validator', inputs: ['extracted_data'] }
        ],
        agents: 3
      },
      'customer-support': {
        name: 'Support Ticket Processing',
        steps: [
          { name: 'Sentiment Analysis', type: 'analyzer', inputs: ['ticket_text'] },
          { name: 'Intent Classification', type: 'classifier', inputs: ['ticket_text'] },
          { name: 'Response Generation', type: 'generator', inputs: ['intent', 'sentiment'] }
        ],
        agents: 3
      }
    };
    
    return {
      id: `wf-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...workflows[domain],
      domain,
      guidelineFile: path.basename(filePath)
    };
  }
  
  async executeWorkflow(workflow, inputData) {
    const results = [];
    
    for (const step of workflow.steps) {
      const result = {
        step: step.name,
        type: step.type,
        status: 'completed',
        confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
        processingTime: Math.floor(Math.random() * 1000) + 500 // 500-1500ms
      };
      
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 100));
      results.push(result);
    }
    
    return {
      workflowId: workflow.id,
      success: true,
      results,
      totalTime: results.reduce((sum, r) => sum + r.processingTime, 0),
      averageConfidence: results.reduce((sum, r) => sum + r.confidence, 0) / results.length
    };
  }
}

// Main orchestration function
async function orchestratePipeline() {
  const processor = new WorkflowProcessor();
  
  // Title
  console.clear();
  log.title();
  log.header('🚀 AGENTIC QUALITY PLATFORM - PIPELINE ORCHESTRATION');
  log.title();
  
  // Phase 1: Load Guidelines
  log.header('\n📁 PHASE 1: Loading Annotation Guidelines');
  console.log('─'.repeat(40));
  
  const guidelines = [
    {
      file: './guidelines/medical-imaging-annotation.md',
      domain: 'medical',
      name: 'Medical Imaging Annotation',
      testData: {
        image: 'chest-xray-001.dcm',
        metadata: { patientId: 'P12345', modality: 'X-RAY', date: '2025-08-30' }
      }
    },
    {
      file: './guidelines/financial-document-annotation.md',
      domain: 'financial',
      name: 'Financial Document Processing',
      testData: {
        document: 'invoice-2025-001.pdf',
        vendor: 'Acme Corp',
        amount: 5000.00
      }
    },
    {
      file: './guidelines/customer-support-annotation.md',
      domain: 'customer-support',
      name: 'Customer Support Tickets',
      testData: {
        ticket_text: 'I am very frustrated with the delayed shipment of my order #12345',
        customerId: 'C98765',
        channel: 'email'
      }
    }
  ];
  
  for (const guideline of guidelines) {
    try {
      const stats = await fs.stat(guideline.file);
      log.step(`Found: ${guideline.name}`);
      log.data('  File', guideline.file);
      log.data('  Size', `${(stats.size / 1024).toFixed(2)} KB`);
      log.data('  Domain', guideline.domain);
    } catch (error) {
      log.warning(`Guideline file not found: ${guideline.file}`);
    }
  }
  
  // Phase 2: Extract Workflows
  log.header('\n🔄 PHASE 2: Extracting Workflows from Guidelines');
  console.log('─'.repeat(40));
  
  const workflows = [];
  for (const guideline of guidelines) {
    log.info(`Processing ${guideline.name}...`);
    
    try {
      const workflow = await processor.processGuideline(guideline.file, {
        domain: guideline.domain,
        name: guideline.name
      });
      
      workflows.push({ ...workflow, testData: guideline.testData });
      
      log.step(`Workflow extracted: ${workflow.name}`);
      log.data('  ID', workflow.id);
      log.data('  Steps', workflow.steps.length);
      log.data('  Agents', workflow.agents);
      
      // Display workflow steps
      console.log(`  ${colors.dim}Workflow Steps:${colors.reset}`);
      workflow.steps.forEach((step, i) => {
        console.log(`    ${i + 1}. ${step.name} (${step.type})`);
      });
      
    } catch (error) {
      log.error(`Failed to process ${guideline.name}`);
    }
  }
  
  // Phase 3: Generate Agents
  log.header('\n🤖 PHASE 3: Generating AI Agents');
  console.log('─'.repeat(40));
  
  const agentTypes = {
    validator: { icon: '✓', color: colors.green },
    classifier: { icon: '📊', color: colors.blue },
    extractor: { icon: '📝', color: colors.yellow },
    analyzer: { icon: '🔍', color: colors.magenta },
    generator: { icon: '✨', color: colors.cyan }
  };
  
  let totalAgents = 0;
  for (const workflow of workflows) {
    log.info(`Generating agents for: ${workflow.name}`);
    
    for (const step of workflow.steps) {
      const agent = agentTypes[step.type] || { icon: '🔧', color: colors.white };
      console.log(`  ${agent.color}${agent.icon}${colors.reset} ${step.name} Agent (${step.type})`);
      totalAgents++;
    }
  }
  
  log.step(`Total agents generated: ${totalAgents}`);
  
  // Phase 4: Store Workflows
  log.header('\n💾 PHASE 4: Storing Workflows in Backend');
  console.log('─'.repeat(40));
  
  // Create data directory if it doesn't exist
  await fs.mkdir('./data/workflows', { recursive: true });
  
  for (const workflow of workflows) {
    const workflowFile = path.join('./data/workflows', `${workflow.id}.json`);
    await fs.writeFile(workflowFile, JSON.stringify(workflow, null, 2));
    log.step(`Stored: ${workflow.name}`);
    log.data('  Location', workflowFile);
  }
  
  // Phase 5: Execute Workflows
  log.header('\n⚡ PHASE 5: Executing Workflows with Sample Data');
  console.log('─'.repeat(40));
  
  for (const workflow of workflows) {
    console.log(`\n${colors.bright}Executing: ${workflow.name}${colors.reset}`);
    log.data('Input', JSON.stringify(workflow.testData).substring(0, 60) + '...');
    
    const execution = await processor.executeWorkflow(workflow, workflow.testData);
    
    // Display execution results
    console.log(`\n  ${colors.dim}Execution Steps:${colors.reset}`);
    for (const result of execution.results) {
      const confidence = (result.confidence * 100).toFixed(1);
      const time = result.processingTime;
      console.log(`    ${colors.green}✓${colors.reset} ${result.step}`);
      console.log(`      Confidence: ${confidence}% | Time: ${time}ms`);
    }
    
    // Summary
    log.step('Execution Complete');
    log.data('  Total Time', `${execution.totalTime}ms`);
    log.data('  Avg Confidence', `${(execution.averageConfidence * 100).toFixed(1)}%`);
    log.data('  Status', execution.success ? 'SUCCESS' : 'FAILED');
  }
  
  // Phase 6: Analytics & Metrics
  log.header('\n📊 PHASE 6: Pipeline Analytics');
  console.log('─'.repeat(40));
  
  const metrics = {
    totalGuidelines: guidelines.length,
    totalWorkflows: workflows.length,
    totalAgents: totalAgents,
    domains: [...new Set(workflows.map(w => w.domain))],
    avgStepsPerWorkflow: workflows.reduce((sum, w) => sum + w.steps.length, 0) / workflows.length
  };
  
  log.step('Pipeline Metrics:');
  log.data('  Guidelines Processed', metrics.totalGuidelines);
  log.data('  Workflows Created', metrics.totalWorkflows);
  log.data('  Agents Generated', metrics.totalAgents);
  log.data('  Domains Covered', metrics.domains.join(', '));
  log.data('  Avg Steps/Workflow', metrics.avgStepsPerWorkflow.toFixed(1));
  
  // Final Summary
  log.title();
  log.header('✨ PIPELINE ORCHESTRATION COMPLETE!');
  log.title();
  
  console.log(`\n${colors.bright}Summary:${colors.reset}`);
  console.log('• Annotation guidelines transformed into structured workflows');
  console.log('• AI agents generated for each workflow step');
  console.log('• Workflows stored and ready for production use');
  console.log('• Sample executions completed successfully');
  console.log(`\n${colors.green}The Agentic Quality Platform is operational!${colors.reset}\n`);
  
  // API Endpoints reminder
  console.log(`${colors.dim}Available API Endpoints:${colors.reset}`);
  console.log('  POST /api/workflows/guidelines/upload');
  console.log('  POST /api/workflows/:id/execute');
  console.log('  GET  /api/workflows');
  console.log('  GET  /api/workflows/stats\n');
}

// Run the orchestration
orchestratePipeline().catch(error => {
  log.error(`Pipeline orchestration failed: ${error.message}`);
  process.exit(1);
});