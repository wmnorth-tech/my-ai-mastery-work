/**
 * n8n Workflow Templates
 * Pre-built workflow templates for common automation scenarios
 */

const WorkflowTemplates = {

  // Simple webhook receiver
  webhookReceiver: (webhookPath = 'webhook-test') => ({
    name: 'Webhook Receiver',
    nodes: [
      {
        parameters: {
          path: webhookPath,
          responseMode: 'responseNode',
          options: {}
        },
        id: 'webhook-node',
        name: 'Webhook',
        type: 'n8n-nodes-base.webhook',
        typeVersion: 1,
        position: [250, 300]
      },
      {
        parameters: {
          respondWith: 'json',
          responseBody: '={{ $json }}'
        },
        id: 'respond-node',
        name: 'Respond to Webhook',
        type: 'n8n-nodes-base.respondToWebhook',
        typeVersion: 1,
        position: [450, 300]
      }
    ],
    connections: {
      'Webhook': {
        main: [[{ node: 'Respond to Webhook', type: 'main', index: 0 }]]
      }
    },
    active: false,
    settings: {},
    tags: []
  }),

  // Schedule-based automation
  scheduledTask: (cronExpression = '0 9 * * *', taskName = 'Daily Task') => ({
    name: taskName,
    nodes: [
      {
        parameters: {
          rule: {
            interval: [{
              field: 'cronExpression',
              cronExpression: cronExpression
            }]
          }
        },
        id: 'schedule-node',
        name: 'Schedule Trigger',
        type: 'n8n-nodes-base.scheduleTrigger',
        typeVersion: 1,
        position: [250, 300]
      },
      {
        parameters: {
          values: {
            string: [{
              name: 'message',
              value: 'Task executed successfully'
            }]
          },
          options: {}
        },
        id: 'set-node',
        name: 'Set',
        type: 'n8n-nodes-base.set',
        typeVersion: 1,
        position: [450, 300]
      }
    ],
    connections: {
      'Schedule Trigger': {
        main: [[{ node: 'Set', type: 'main', index: 0 }]]
      }
    },
    active: false,
    settings: {},
    tags: []
  }),

  // HTTP Request workflow
  httpRequest: (url, method = 'GET') => ({
    name: `HTTP ${method} Request`,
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
          url: url,
          method: method,
          options: {}
        },
        id: 'http-node',
        name: 'HTTP Request',
        type: 'n8n-nodes-base.httpRequest',
        typeVersion: 3,
        position: [450, 300]
      }
    ],
    connections: {
      'Manual Trigger': {
        main: [[{ node: 'HTTP Request', type: 'main', index: 0 }]]
      }
    },
    active: false,
    settings: {},
    tags: []
  }),

  // Data transformation workflow
  dataTransform: () => ({
    name: 'Data Transformation Pipeline',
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
          values: {
            string: [
              { name: 'input', value: 'raw data' }
            ]
          }
        },
        id: 'set-input',
        name: 'Input Data',
        type: 'n8n-nodes-base.set',
        typeVersion: 1,
        position: [450, 300]
      },
      {
        parameters: {
          functionCode: 'return items.map(item => ({\n  json: {\n    ...item.json,\n    processed: true,\n    timestamp: new Date().toISOString()\n  }\n}));'
        },
        id: 'code-node',
        name: 'Transform',
        type: 'n8n-nodes-base.code',
        typeVersion: 1,
        position: [650, 300]
      }
    ],
    connections: {
      'Manual Trigger': {
        main: [[{ node: 'Input Data', type: 'main', index: 0 }]]
      },
      'Input Data': {
        main: [[{ node: 'Transform', type: 'main', index: 0 }]]
      }
    },
    active: false,
    settings: {},
    tags: []
  }),

  // Email notification workflow
  emailNotification: (subject = 'Notification', emailContent = 'This is an automated notification') => ({
    name: 'Email Notification',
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
          values: {
            string: [
              { name: 'subject', value: subject },
              { name: 'content', value: emailContent }
            ]
          }
        },
        id: 'set-message',
        name: 'Set Message',
        type: 'n8n-nodes-base.set',
        typeVersion: 1,
        position: [450, 300]
      }
    ],
    connections: {
      'Manual Trigger': {
        main: [[{ node: 'Set Message', type: 'main', index: 0 }]]
      }
    },
    active: false,
    settings: {},
    tags: ['notification', 'email']
  })
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = WorkflowTemplates;
}
