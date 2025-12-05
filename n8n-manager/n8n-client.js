/**
 * n8n API Client
 * Manages all interactions with your n8n instance
 */

const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwMWI2NjEzZi05NzM1LTRmYjQtYjdkYi0yMmUxMGIxYjIyOWEiLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwiaWF0IjoxNzY0OTU1NjUwfQ.-P_OPagDci0X5WM9ntGX2g5_HpKyZ33JMuaqazEScCI';
const BASE_URL = 'https://autost4a.app.n8n.cloud/api/v1';

class N8nClient {
  constructor(apiKey = API_KEY, baseUrl = BASE_URL) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  async request(endpoint, method = 'GET', body = null) {
    const headers = {
      'X-N8N-API-KEY': this.apiKey,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };

    const options = {
      method,
      headers
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, options);

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`n8n API Error (${response.status}): ${error}`);
    }

    return response.json();
  }

  // ============ WORKFLOW MANAGEMENT ============

  async listWorkflows() {
    return this.request('/workflows');
  }

  async getWorkflow(workflowId) {
    return this.request(`/workflows/${workflowId}`);
  }

  async createWorkflow(workflowData) {
    return this.request('/workflows', 'POST', workflowData);
  }

  async updateWorkflow(workflowId, workflowData) {
    return this.request(`/workflows/${workflowId}`, 'PUT', workflowData);
  }

  async deleteWorkflow(workflowId) {
    return this.request(`/workflows/${workflowId}`, 'DELETE');
  }

  async activateWorkflow(workflowId) {
    return this.request(`/workflows/${workflowId}/activate`, 'POST');
  }

  async deactivateWorkflow(workflowId) {
    return this.request(`/workflows/${workflowId}/deactivate`, 'POST');
  }

  // ============ EXECUTION MANAGEMENT ============

  async listExecutions(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/executions?${params}`);
  }

  async getExecution(executionId) {
    return this.request(`/executions/${executionId}`);
  }

  async deleteExecution(executionId) {
    return this.request(`/executions/${executionId}`, 'DELETE');
  }

  // ============ CREDENTIALS MANAGEMENT ============

  async listCredentials() {
    return this.request('/credentials');
  }

  // ============ AUDIT & MONITORING ============

  async getAuditLogs() {
    return this.request('/audit');
  }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = N8nClient;
}
