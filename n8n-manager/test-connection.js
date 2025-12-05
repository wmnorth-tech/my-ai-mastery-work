/**
 * Test n8n API Connection
 * Run this to verify your API key and connection work
 */

const N8nClient = require('./n8n-client.js');

async function testConnection() {
  console.log('🧪 Testing n8n API Connection...\n');

  try {
    const client = new N8nClient();

    // Test 1: List workflows
    console.log('Test 1: Fetching workflows...');
    const workflows = await client.listWorkflows();
    console.log(`✅ Success! Found ${workflows.data?.length || 0} workflows\n`);

    // Test 2: List credentials (if any)
    console.log('Test 2: Checking credentials...');
    try {
      const credentials = await client.listCredentials();
      console.log(`✅ Success! Found ${credentials.data?.length || 0} credentials\n`);
    } catch (err) {
      console.log(`⚠️  Credentials check skipped (may not have permission)\n`);
    }

    // Test 3: List recent executions
    console.log('Test 3: Fetching recent executions...');
    const executions = await client.listExecutions({ limit: 5 });
    console.log(`✅ Success! Found ${executions.data?.length || 0} recent executions\n`);

    console.log('═══════════════════════════════════════');
    console.log('🎉 All tests passed!');
    console.log('Your n8n API connection is working correctly.');
    console.log('═══════════════════════════════════════\n');

    // Display workflow summary
    if (workflows.data && workflows.data.length > 0) {
      console.log('Current Workflows:');
      workflows.data.forEach((wf, idx) => {
        console.log(`  ${idx + 1}. ${wf.name} (${wf.active ? 'Active' : 'Inactive'}) - ID: ${wf.id}`);
      });
    } else {
      console.log('No workflows found. You can create one using the workflow manager!');
    }

    console.log('\n🔒 IMPORTANT: Remember to delete your API key when finished!');
    console.log('   Go to: https://autost4a.app.n8n.cloud/settings/api\n');

  } catch (error) {
    console.error('❌ Connection test failed!');
    console.error('Error:', error.message);
    console.error('\nPossible issues:');
    console.error('  1. API key is invalid or expired');
    console.error('  2. n8n instance URL is incorrect');
    console.error('  3. Network connectivity issues');
    console.error('  4. API permissions not set correctly');
    console.error('\nPlease check your configuration in n8n-client.js\n');
    process.exit(1);
  }
}

// Run the test
testConnection();
