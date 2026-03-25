const { VALID_STATUSES, VALID_PRIORITIES, VALID_PROJECTS, VALID_CONNECTIONS } = require('./constants');

const spec = {
  openapi: '3.0.0',
  info: {
    title: 'Jira REST API',
    version: '1.0.0',
    description: 'Wrapper around Jira REST API using Personal Access Token auth',
  },
  servers: [{ url: '/api' }],
  components: {
    schemas: {
      SearchBody: {
        type: 'object',
        properties: {
          connection: {
            type: 'string',
            enum: VALID_CONNECTIONS,
            description: 'Filter by your relationship to the ticket',
            example: 'assignee',
          },
          projects: {
            type: 'array',
            items: { type: 'string', enum: VALID_PROJECTS },
            description: 'Filter by project keys',
            example: ['DEV', 'BUG'],
          },
          statuses: {
            type: 'array',
            items: { type: 'string', enum: VALID_STATUSES },
            description: 'Filter by status',
            example: ['In Progress', 'Open'],
          },
          priorities: {
            type: 'array',
            items: { type: 'string', enum: VALID_PRIORITIES },
            description: 'Filter by priority',
            example: ['Critical', 'Major'],
          },
          maxResults: {
            type: 'integer',
            default: 50,
            minimum: 1,
            maximum: 100,
            description: 'Number of results to return',
          },
          startAt: {
            type: 'integer',
            default: 0,
            description: 'Offset for pagination',
          },
        },
      },
    },
  },
  paths: {
    '/tickets/{ticketId}': {
      get: {
        summary: 'Get ticket by ID',
        tags: ['Tickets'],
        parameters: [
          {
            name: 'ticketId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Jira ticket ID (e.g. DEV-123)',
            example: 'DEV-123',
          },
        ],
        responses: {
          200: { description: 'Ticket data from Jira' },
          404: { description: 'Ticket not found' },
          500: { description: 'Server or Jira API error' },
        },
      },
    },
    '/tickets/search': {
      post: {
        summary: 'Search tickets with filters',
        description: 'Search Jira tickets using JQL. All filters are optional and combinable. Uses `currentUser()` based on the PAT provided.',
        tags: ['Tickets'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SearchBody' },
            },
          },
        },
        responses: {
          200: { description: 'Jira search results with issues array' },
          400: { description: 'Invalid filter values' },
          500: { description: 'Server or Jira API error' },
        },
      },
    },
    '/tickets/valid-filters': {
      get: {
        summary: 'Get all valid filter values',
        description: 'Returns all valid values for connection, statuses, priorities, and projects',
        tags: ['Tickets'],
        responses: {
          200: { description: 'Valid filter values' },
        },
      },
    },
    '/health': {
      get: {
        summary: 'Health check',
        tags: ['System'],
        responses: {
          200: { description: 'Service is running' },
        },
      },
    },
  },
};

module.exports = spec;
