/**
 * Quick Start Script
 * Interactive examples to get you started with n8n workflow management
 */

const WorkflowManager = require('./workflow-manager.js');
const AutomationExamples = require('./automation-examples.js');

async function quickStart() {
  console.log('╔═══════════════════════════════════════╗');
  console.log('║   n8n Workflow Manager - Quick Start  ║');
  console.log('╚═══════════════════════════════════════╝\n');

  const manager = new WorkflowManager();
  const examples = new AutomationExamples();

  try {
    // Step 1: List existing workflows
    console.log('📋 STEP 1: Listing your current workflows...\n');
    await manager.listAll();
    console.log('\n');

    // Step 2: Create a simple webhook
    console.log('🎨 STEP 2: Creating a sample webhook workflow...\n');
    const webhook = await manager.createFromTemplate('webhookReceiver', 'test-webhook');
    console.log(`\nWebhook URL will be: https://autost4a.app.n8n.cloud/webhook/test-webhook`);
    console.log('(Note: Activate the workflow in n8n to make it work)\n');

    // Step 3: Create a scheduled task
    console.log('⏰ STEP 3: Creating a scheduled task (runs daily at 9 AM)...\n');
    await examples.createDailyStatusReport();
    console.log('\n');

    // Step 4: Show active workflows
    console.log('🟢 STEP 4: Showing active workflows...\n');
    await manager.getActiveWorkflows();
    console.log('\n');

    // Summary
    console.log('═══════════════════════════════════════════════════════════');
    console.log('✅ Quick start complete!');
    console.log('═══════════════════════════════════════════════════════════\n');

    console.log('What you can do next:\n');
    console.log('1. Activate workflows:');
    console.log('   const manager = new WorkflowManager();');
    console.log('   await manager.activate("workflow-id");\n');

    console.log('2. Create more automation examples:');
    console.log('   const examples = new AutomationExamples();');
    console.log('   await examples.createAPIMonitor("https://api.example.com");\n');

    console.log('3. Export workflows for backup:');
    console.log('   await manager.exportWorkflow("workflow-id", "./backup.json");\n');

    console.log('4. Monitor executions:');
    console.log('   await manager.listExecutions(10);\n');

    console.log('📖 See README.md for full documentation\n');

    console.log('🔒 IMPORTANT: Delete your API key when finished!');
    console.log('   👉 https://autost4a.app.n8n.cloud/settings/api\n');

  } catch (error) {
    console.error('❌ Error during quick start:', error.message);
    console.error('\nMake sure:');
    console.error('  1. Your API key is valid');
    console.error('  2. You have internet connection');
    console.error('  3. node-fetch is installed (run: npm install)\n');
  }
}

// Run quick start
quickStart();
