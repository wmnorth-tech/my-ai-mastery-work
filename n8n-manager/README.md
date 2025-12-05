# n8n Workflow Manager

Complete toolkit for managing your n8n workflows via API.

## 🚀 Quick Start

### Prerequisites
- Node.js installed on your system
- Active n8n instance at `https://autost4a.app.n8n.cloud`

### Installation

```bash
cd c:\Users\wmnor\my-ai-mastery-work\n8n-manager
npm install
```

### Basic Usage

```javascript
// Example 1: List all workflows
const WorkflowManager = require('./workflow-manager.js');
const manager = new WorkflowManager();

(async () => {
  await manager.listAll();
})();
```

```javascript
// Example 2: Create a workflow from template
const manager = new WorkflowManager();

(async () => {
  const workflow = await manager.createFromTemplate('webhookReceiver', 'my-webhook');
  console.log('Created workflow:', workflow.id);
})();
```

```javascript
// Example 3: Create automation examples
const AutomationExamples = require('./automation-examples.js');
const examples = new AutomationExamples();

(async () => {
  // Create daily status report
  await examples.createDailyStatusReport();

  // Create API monitor
  await examples.createAPIMonitor('https://api.example.com/health');

  // Create error alert system
  await examples.createErrorAlertSystem('error-alerts');
})();
```

## 📚 Available Components

### 1. N8nClient (`n8n-client.js`)
Low-level API client for direct n8n API interactions.

**Methods:**
- `listWorkflows()` - Get all workflows
- `getWorkflow(id)` - Get specific workflow
- `createWorkflow(data)` - Create new workflow
- `updateWorkflow(id, data)` - Update workflow
- `deleteWorkflow(id)` - Delete workflow
- `activateWorkflow(id)` - Activate workflow
- `deactivateWorkflow(id)` - Deactivate workflow
- `listExecutions(filters)` - List executions
- `getExecution(id)` - Get execution details

### 2. WorkflowTemplates (`workflow-templates.js`)
Pre-built workflow templates for common scenarios.

**Available Templates:**
- `webhookReceiver(path)` - Simple webhook receiver
- `scheduledTask(cron, name)` - Cron-based scheduled task
- `httpRequest(url, method)` - HTTP request workflow
- `dataTransform()` - Data transformation pipeline
- `emailNotification(subject, content)` - Email notification

### 3. WorkflowManager (`workflow-manager.js`)
High-level workflow management with user-friendly interface.

**Key Features:**
- List all workflows with formatting
- Create workflows from templates
- Export/import workflows
- Bulk activate/deactivate
- Search workflows by name
- Monitor executions

**Methods:**
- `listAll()` - Display all workflows
- `createFromTemplate(name, ...args)` - Create from template
- `activate(id)` / `deactivate(id)` - Toggle workflow state
- `exportWorkflow(id, path)` - Export to JSON file
- `importWorkflow(path)` - Import from JSON file
- `findByName(search)` - Search workflows
- `getActiveWorkflows()` - List active only

### 4. AutomationExamples (`automation-examples.js`)
Real-world automation scenarios ready to deploy.

**Examples:**
- `createDailyStatusReport()` - Daily weekday report at 9 AM
- `createWebhookToDatabase()` - Webhook data logger
- `createAPIMonitor(url)` - API health monitoring every 5 min
- `createDataSync(source, dest)` - Data sync every 4 hours
- `createErrorAlertSystem(path)` - Error alert webhook

## 🎯 Common Use Cases

### List All Workflows
```javascript
const manager = new WorkflowManager();
await manager.listAll();
```

### Create and Activate a Webhook
```javascript
const manager = new WorkflowManager();

// Create webhook workflow
const workflow = await manager.createFromTemplate('webhookReceiver', 'my-webhook');

// Activate it
await manager.activate(workflow.id);

// Your webhook URL will be:
// https://autost4a.app.n8n.cloud/webhook/my-webhook
```

### Monitor API Health
```javascript
const examples = new AutomationExamples();

// Create monitor
const monitor = await examples.createAPIMonitor('https://api.example.com/status');

// Activate it
const manager = new WorkflowManager();
await manager.activate(monitor.id);
```

### Export Workflow for Backup
```javascript
const manager = new WorkflowManager();
await manager.exportWorkflow('workflow-id-here', './backup.json');
```

### Import Workflow
```javascript
const manager = new WorkflowManager();
await manager.importWorkflow('./backup.json');
```

### Bulk Operations
```javascript
const manager = new WorkflowManager();

// Deactivate all workflows
await manager.deactivateAll();

// Activate all workflows
await manager.activateAll();
```

## 🔧 Advanced Usage

### Create Custom Workflow
```javascript
const manager = new WorkflowManager();

const customWorkflow = {
  name: 'My Custom Workflow',
  nodes: [
    {
      parameters: {},
      id: 'manual-trigger',
      name: 'Manual Trigger',
      type: 'n8n-nodes-base.manualTrigger',
      typeVersion: 1,
      position: [250, 300]
    },
    {
      parameters: {
        functionCode: 'return [{ json: { message: "Hello World" } }];'
      },
      id: 'code-node',
      name: 'Code',
      type: 'n8n-nodes-base.code',
      typeVersion: 1,
      position: [450, 300]
    }
  ],
  connections: {
    'Manual Trigger': {
      main: [[{ node: 'Code', type: 'main', index: 0 }]]
    }
  },
  active: false
};

await manager.createCustom(customWorkflow);
```

### Update Existing Workflow
```javascript
const manager = new WorkflowManager();

// Get current workflow
const workflow = await manager.client.getWorkflow('workflow-id');

// Modify it
workflow.name = 'Updated Name';
workflow.nodes[0].parameters.value = 'new value';

// Update
await manager.update('workflow-id', workflow);
```

### Monitor Executions
```javascript
const manager = new WorkflowManager();

// List recent executions
await manager.listExecutions(20);

// Get specific execution details
await manager.getExecutionDetails('execution-id');
```

## 🔒 Security: Deleting Your API Key

### IMPORTANT: Delete the API key when finished!

**Steps to delete the API key:**

1. **Via Web Interface (RECOMMENDED):**
   - Go to: https://autost4a.app.n8n.cloud/settings/api
   - Find the API key in the list
   - Click the **Delete** or **Revoke** button next to the key
   - Confirm deletion

2. **What to look for:**
   - The key starts with: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - It was created on: 2024-12-04 (or whenever you created it)
   - Delete ANY key you don't recognize or no longer need

3. **After Deletion:**
   - The scripts in this folder will stop working
   - That's GOOD - it means the key is properly revoked
   - You can always create a new key later if needed

### Security Best Practices

**For Future Use:**
1. Use environment variables instead of hardcoding keys
2. Create keys with minimal required permissions
3. Set expiration dates on API keys
4. Rotate keys regularly
5. Never commit API keys to git repositories

**Example using environment variables:**

```javascript
// Create .env file (add to .gitignore!)
// N8N_API_KEY=your-key-here
// N8N_BASE_URL=https://autost4a.app.n8n.cloud/api/v1

// Update n8n-client.js to use environment variables
require('dotenv').config();
const API_KEY = process.env.N8N_API_KEY;
const BASE_URL = process.env.N8N_BASE_URL;
```

## 📦 File Structure

```
n8n-manager/
├── n8n-client.js           # Low-level API client
├── workflow-templates.js    # Pre-built templates
├── workflow-manager.js      # High-level manager
├── automation-examples.js   # Real-world examples
├── test-connection.js       # Connection tester
├── quick-start.js          # Interactive demo
├── README.md               # This file
└── package.json            # Node.js dependencies
```

## 🐛 Troubleshooting

### Error: "401 Unauthorized"
- Your API key is invalid or expired
- Check the key in `n8n-client.js`
- Verify the key exists in your n8n settings

### Error: "fetch is not defined"
- Install node-fetch: `npm install node-fetch`
- Or use Node.js v18+ which has built-in fetch

### Error: "Workflow not found"
- The workflow ID is incorrect
- Use `listAll()` to see all workflow IDs

### Rate Limiting
- n8n may have rate limits on API calls
- Add delays between bulk operations if needed

## 📖 Additional Resources

- [n8n API Documentation](https://docs.n8n.io/api/)
- [n8n Workflow Examples](https://n8n.io/workflows)
- [n8n Community Forum](https://community.n8n.io/)

## ⚠️ Remember

**DELETE YOUR API KEY AFTER USE:**
https://autost4a.app.n8n.cloud/settings/api

This ensures your n8n instance remains secure!
