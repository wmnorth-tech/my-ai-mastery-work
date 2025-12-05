/**
 * n8n Automation Examples
 * Real-world automation scenarios you can implement
 */

const WorkflowManager = require('./workflow-manager.js');

class AutomationExamples {
  constructor() {
    this.manager = new WorkflowManager();
  }

  // ============ EXAMPLE 1: Daily Status Report ============
  async createDailyStatusReport() {
    const workflow = {
      name: 'Daily Status Report',
      nodes: [
        {
          parameters: {
            rule: {
              interval: [{
                field: 'cronExpression',
                cronExpression: '0 9 * * 1-5' // 9 AM weekdays
              }]
            }
          },
          id: 'schedule',
          name: 'Every Weekday at 9 AM',
          type: 'n8n-nodes-base.scheduleTrigger',
          typeVersion: 1,
          position: [250, 300]
        },
        {
          parameters: {
            functionCode: `const today = new Date();
const report = {
  date: today.toISOString().split('T')[0],
  dayOfWeek: today.toLocaleDateString('en-US', { weekday: 'long' }),
  message: 'Daily automation running successfully',
  timestamp: today.toISOString()
};
return [{ json: report }];`
          },
          id: 'generate-report',
          name: 'Generate Report',
          type: 'n8n-nodes-base.code',
          typeVersion: 1,
          position: [450, 300]
        }
      ],
      connections: {
        'Every Weekday at 9 AM': {
          main: [[{ node: 'Generate Report', type: 'main', index: 0 }]]
        }
      },
      active: false,
      settings: {},
      tags: ['automation', 'daily', 'report']
    };

    return await this.manager.createCustom(workflow);
  }

  // ============ EXAMPLE 2: Webhook to Database ============
  async createWebhookToDatabase() {
    const workflow = {
      name: 'Webhook to Database Logger',
      nodes: [
        {
          parameters: {
            path: 'data-logger',
            responseMode: 'responseNode'
          },
          id: 'webhook',
          name: 'Webhook',
          type: 'n8n-nodes-base.webhook',
          typeVersion: 1,
          position: [250, 300]
        },
        {
          parameters: {
            functionCode: `const incoming = $json;
return [{
  json: {
    ...incoming,
    receivedAt: new Date().toISOString(),
    processed: true
  }
}];`
          },
          id: 'process',
          name: 'Process Data',
          type: 'n8n-nodes-base.code',
          typeVersion: 1,
          position: [450, 300]
        },
        {
          parameters: {
            respondWith: 'json',
            responseBody: '={{ { "success": true, "id": $json.id || "generated" } }}'
          },
          id: 'respond',
          name: 'Respond',
          type: 'n8n-nodes-base.respondToWebhook',
          typeVersion: 1,
          position: [650, 300]
        }
      ],
      connections: {
        'Webhook': {
          main: [[{ node: 'Process Data', type: 'main', index: 0 }]]
        },
        'Process Data': {
          main: [[{ node: 'Respond', type: 'main', index: 0 }]]
        }
      },
      active: false,
      settings: {},
      tags: ['webhook', 'database', 'logging']
    };

    return await this.manager.createCustom(workflow);
  }

  // ============ EXAMPLE 3: API Monitor ============
  async createAPIMonitor(apiUrl) {
    const workflow = {
      name: `API Monitor - ${apiUrl}`,
      nodes: [
        {
          parameters: {
            rule: {
              interval: [{
                field: 'cronExpression',
                cronExpression: '*/5 * * * *' // Every 5 minutes
              }]
            }
          },
          id: 'schedule',
          name: 'Every 5 Minutes',
          type: 'n8n-nodes-base.scheduleTrigger',
          typeVersion: 1,
          position: [250, 300]
        },
        {
          parameters: {
            url: apiUrl,
            method: 'GET',
            options: {
              timeout: 10000
            }
          },
          id: 'http',
          name: 'Check API',
          type: 'n8n-nodes-base.httpRequest',
          typeVersion: 3,
          position: [450, 300]
        },
        {
          parameters: {
            functionCode: `const response = $json;
const status = {
  url: '${apiUrl}',
  status: response.statusCode || 200,
  responseTime: new Date().toISOString(),
  healthy: (response.statusCode >= 200 && response.statusCode < 300)
};

if (!status.healthy) {
  throw new Error(\`API unhealthy: Status \${status.status}\`);
}

return [{ json: status }];`
          },
          id: 'validate',
          name: 'Validate Response',
          type: 'n8n-nodes-base.code',
          typeVersion: 1,
          position: [650, 300]
        }
      ],
      connections: {
        'Every 5 Minutes': {
          main: [[{ node: 'Check API', type: 'main', index: 0 }]]
        },
        'Check API': {
          main: [[{ node: 'Validate Response', type: 'main', index: 0 }]]
        }
      },
      active: false,
      settings: {},
      tags: ['monitoring', 'api', 'health-check']
    };

    return await this.manager.createCustom(workflow);
  }

  // ============ EXAMPLE 4: Data Sync ============
  async createDataSync(sourceUrl, destinationUrl) {
    const workflow = {
      name: 'Data Sync Pipeline',
      nodes: [
        {
          parameters: {
            rule: {
              interval: [{
                field: 'cronExpression',
                cronExpression: '0 */4 * * *' // Every 4 hours
              }]
            }
          },
          id: 'schedule',
          name: 'Every 4 Hours',
          type: 'n8n-nodes-base.scheduleTrigger',
          typeVersion: 1,
          position: [250, 300]
        },
        {
          parameters: {
            url: sourceUrl,
            method: 'GET'
          },
          id: 'fetch-source',
          name: 'Fetch from Source',
          type: 'n8n-nodes-base.httpRequest',
          typeVersion: 3,
          position: [450, 300]
        },
        {
          parameters: {
            functionCode: `const data = $json;
// Transform data as needed
return [{
  json: {
    data: data,
    syncedAt: new Date().toISOString(),
    source: '${sourceUrl}'
  }
}];`
          },
          id: 'transform',
          name: 'Transform Data',
          type: 'n8n-nodes-base.code',
          typeVersion: 1,
          position: [650, 300]
        },
        {
          parameters: {
            url: destinationUrl,
            method: 'POST',
            sendBody: true,
            bodyParameters: {
              parameters: [{
                name: 'data',
                value: '={{ $json }}'
              }]
            }
          },
          id: 'send-destination',
          name: 'Send to Destination',
          type: 'n8n-nodes-base.httpRequest',
          typeVersion: 3,
          position: [850, 300]
        }
      ],
      connections: {
        'Every 4 Hours': {
          main: [[{ node: 'Fetch from Source', type: 'main', index: 0 }]]
        },
        'Fetch from Source': {
          main: [[{ node: 'Transform Data', type: 'main', index: 0 }]]
        },
        'Transform Data': {
          main: [[{ node: 'Send to Destination', type: 'main', index: 0 }]]
        }
      },
      active: false,
      settings: {},
      tags: ['sync', 'data', 'automation']
    };

    return await this.manager.createCustom(workflow);
  }

  // ============ EXAMPLE 5: Error Alert System ============
  async createErrorAlertSystem(webhookPath = 'error-alerts') {
    const workflow = {
      name: 'Error Alert System',
      nodes: [
        {
          parameters: {
            path: webhookPath,
            responseMode: 'responseNode'
          },
          id: 'webhook',
          name: 'Receive Error',
          type: 'n8n-nodes-base.webhook',
          typeVersion: 1,
          position: [250, 300]
        },
        {
          parameters: {
            functionCode: `const error = $json;
const alert = {
  severity: error.severity || 'medium',
  message: error.message,
  timestamp: new Date().toISOString(),
  source: error.source || 'unknown',
  details: error.details || {}
};

// Determine if this is critical
alert.critical = alert.severity === 'high' || alert.severity === 'critical';

return [{ json: alert }];`
          },
          id: 'process-error',
          name: 'Process Error',
          type: 'n8n-nodes-base.code',
          typeVersion: 1,
          position: [450, 300]
        },
        {
          parameters: {
            conditions: {
              boolean: [{
                value1: '={{ $json.critical }}',
                value2: true
              }]
            }
          },
          id: 'if-critical',
          name: 'Is Critical?',
          type: 'n8n-nodes-base.if',
          typeVersion: 1,
          position: [650, 300]
        },
        {
          parameters: {
            respondWith: 'json',
            responseBody: '={{ { "received": true, "alertId": $now.toISO() } }}'
          },
          id: 'respond',
          name: 'Acknowledge',
          type: 'n8n-nodes-base.respondToWebhook',
          typeVersion: 1,
          position: [850, 450]
        }
      ],
      connections: {
        'Receive Error': {
          main: [[{ node: 'Process Error', type: 'main', index: 0 }]]
        },
        'Process Error': {
          main: [[{ node: 'Is Critical?', type: 'main', index: 0 }]]
        },
        'Is Critical?': {
          main: [[{ node: 'Acknowledge', type: 'main', index: 0 }]]
        }
      },
      active: false,
      settings: {},
      tags: ['alerts', 'errors', 'monitoring']
    };

    return await this.manager.createCustom(workflow);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AutomationExamples;
}
