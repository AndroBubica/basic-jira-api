const axios = require('axios');
const https = require('https');

const client = axios.create({
  baseURL: process.env.JIRA_BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.JIRA_PAT}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  httpsAgent: new https.Agent({
    rejectUnauthorized: process.env.JIRA_VERIFY_SSL !== 'false',
  }),
});

async function getTicket(ticketId) {
  const { data } = await client.get(`/rest/api/2/issue/${ticketId}`);
  return data;
}

async function searchTickets({ connection, statuses = [], priorities = [], projects = [], maxResults = 50, startAt = 0 }) {
  const jqlParts = [];

  const connectionJql = {
    assignee: 'assignee = currentUser()',
    reporter: 'reporter = currentUser()',
    watcher: 'watcher = currentUser()',
  };

  if (connection && connectionJql[connection]) {
    jqlParts.push(connectionJql[connection]);
  }

  if (projects.length > 0) {
    jqlParts.push(`project in (${projects.join(', ')})`);
  }

  if (statuses.length > 0) {
    jqlParts.push(`status in (${statuses.map(s => `"${s}"`).join(', ')})`);
  }

  if (priorities.length > 0) {
    jqlParts.push(`priority in (${priorities.map(p => `"${p}"`).join(', ')})`);
  }

  const jql = (jqlParts.join(' AND ') || 'issue is not EMPTY') + ' ORDER BY updated DESC';

  const { data } = await client.get('/rest/api/2/search', {
    params: {
      jql,
      maxResults,
      startAt,
      fields: 'summary,status,priority,assignee,reporter,watches,project,issuetype,created,updated,description,labels,components',
    },
  });

  return data;
}

module.exports = { getTicket, searchTickets };
