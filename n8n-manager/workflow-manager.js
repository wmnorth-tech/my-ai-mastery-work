/**
 * n8n Workflow Manager
 * Command-line interface for managing workflows
 */

const N8nClient = require('./n8n-client.js');
const WorkflowTemplates = require('./workflow-templates.js');

class WorkflowManager {
  constructor() {
    this.client = new N8nClient();
  }

  // ============ WORKFLOW OPERATIONS ============

  async listAll() {
    console.log('📋 Fetching all workflows...\n');
    const workflows = await this.client.listWorkflows();

    if (workflows.data && workflows.data.length > 0) {
      workflows.data.forEach(wf => {
        console.log(`ID: ${wf.id}`);
        console.log(`Name: ${wf.name}`);
        console.log(`Active: ${wf.active ? '✅' : '❌'}`);
        console.log(`Tags: ${wf.tags?.map(t => t.name).join(', ') || 'none'}`);
        console.log('---');
      });
      console.log(`\nTotal workflows: ${workflows.data.length}`);
    } else {
      console.log('No workflows found.');
    }

    return workflows;
  }

  async getDetails(workflowId) {
    console.log(`🔍 Fetching workflow ${workflowId}...\n`);
    const workflow = await this.client.getWorkflow(workflowId);
    console.log(JSON.stringify(workflow, null, 2));
    return workflow;
  }

  async createFromTemplate(templateName, ...args) {
    console.log(`🎨 Creating workflow from template: ${templateName}...\n`);

    const template = WorkflowTemplates[templateName];
    if (!template) {
      throw new Error(`Template "${templateName}" not found. Available: ${Object.keys(WorkflowTemplates).join(', ')}`);
    }

    const workflowData = template(...args);
    const result = await this.client.createWorkflow(workflowData);

    console.log(`✅ Workflow created successfully!`);
    console.log(`ID: ${result.id}`);
    console.log(`Name: ${result.name}`);

    return result;
  }

  async createCustom(workflowData) {
    console.log(`🎨 Creating custom workflow...\n`);
    const result = await this.client.createWorkflow(workflowData);

    console.log(`✅ Workflow created successfully!`);
    console.log(`ID: ${result.id}`);
    console.log(`Name: ${result.name}`);

    return result;
  }

  async update(workflowId, updates) {
    console.log(`✏️ Updating workflow ${workflowId}...\n`);
    const result = await this.client.updateWorkflow(workflowId, updates);
    console.log(`✅ Workflow updated successfully!`);
    return result;
  }

  async delete(workflowId) {
    console.log(`🗑️ Deleting workflow ${workflowId}...\n`);
    await this.client.deleteWorkflow(workflowId);
    console.log(`✅ Workflow deleted successfully!`);
  }

  async activate(workflowId) {
    console.log(`▶️ Activating workflow ${workflowId}...\n`);
    await this.client.activateWorkflow(workflowId);
    console.log(`✅ Workflow activated!`);
  }

  async deactivate(workflowId) {
    console.log(`⏸️ Deactivating workflow ${workflowId}...\n`);
    await this.client.deactivateWorkflow(workflowId);
    console.log(`✅ Workflow deactivated!`);
  }

  async toggleActive(workflowId) {
    const workflow = await this.client.getWorkflow(workflowId);
    if (workflow.active) {
      await this.deactivate(workflowId);
    } else {
      await this.activate(workflowId);
    }
  }

  // ============ EXECUTION MONITORING ============

  async listExecutions(limit = 10) {
    console.log(`📊 Fetching last ${limit} executions...\n`);
    const executions = await this.client.listExecutions({ limit });

    if (executions.data && executions.data.length > 0) {
      executions.data.forEach(exec => {
        console.log(`ID: ${exec.id}`);
        console.log(`Workflow: ${exec.workflowId}`);
        console.log(`Status: ${exec.finished ? '✅ Finished' : '⏳ Running'}`);
        console.log(`Started: ${exec.startedAt}`);
        console.log('---');
      });
    } else {
      console.log('No executions found.');
    }

    return executions;
  }

  async getExecutionDetails(executionId) {
    console.log(`🔍 Fetching execution ${executionId}...\n`);
    const execution = await this.client.getExecution(executionId);
    console.log(JSON.stringify(execution, null, 2));
    return execution;
  }

  // ============ BULK OPERATIONS ============

  async activateAll() {
    console.log('▶️ Activating all workflows...\n');
    const workflows = await this.client.listWorkflows();

    for (const wf of workflows.data) {
      if (!wf.active) {
        await this.activate(wf.id);
      }
    }

    console.log('✅ All workflows activated!');
  }

  async deactivateAll() {
    console.log('⏸️ Deactivating all workflows...\n');
    const workflows = await this.client.listWorkflows();

    for (const wf of workflows.data) {
      if (wf.active) {
        await this.deactivate(wf.id);
      }
    }

    console.log('✅ All workflows deactivated!');
  }

  async exportWorkflow(workflowId, outputPath) {
    console.log(`💾 Exporting workflow ${workflowId}...\n`);
    const workflow = await this.client.getWorkflow(workflowId);

    const fs = require('fs');
    fs.writeFileSync(outputPath, JSON.stringify(workflow, null, 2));

    console.log(`✅ Workflow exported to ${outputPath}`);
    return workflow;
  }

  async importWorkflow(filePath) {
    console.log(`📥 Importing workflow from ${filePath}...\n`);
    const fs = require('fs');
    const workflowData = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    // Remove ID if present to create new workflow
    delete workflowData.id;

    const result = await this.client.createWorkflow(workflowData);
    console.log(`✅ Workflow imported successfully! ID: ${result.id}`);
    return result;
  }

  // ============ SEARCH & FILTER ============

  async findByName(searchTerm) {
    console.log(`🔍 Searching for workflows matching "${searchTerm}"...\n`);
    const workflows = await this.client.listWorkflows();

    const matches = workflows.data.filter(wf =>
      wf.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (matches.length > 0) {
      matches.forEach(wf => {
        console.log(`ID: ${wf.id} | Name: ${wf.name} | Active: ${wf.active ? '✅' : '❌'}`);
      });
      console.log(`\nFound ${matches.length} matching workflow(s)`);
    } else {
      console.log('No matching workflows found.');
    }

    return matches;
  }

  async getActiveWorkflows() {
    console.log('🟢 Fetching active workflows...\n');
    const workflows = await this.client.listWorkflows();
    const active = workflows.data.filter(wf => wf.active);

    active.forEach(wf => {
      console.log(`ID: ${wf.id} | Name: ${wf.name}`);
    });
    console.log(`\nTotal active: ${active.length}`);

    return active;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = WorkflowManager;
}
