const express = require('express');
const router = express.Router();
const { getTicket, searchTickets } = require('../services/jira');
const { VALID_STATUSES, VALID_PRIORITIES, VALID_PROJECTS, VALID_CONNECTIONS } = require('../config/constants');

function validateFilters({ connection, statuses = [], priorities = [], projects = [] }) {
  const errors = [];

  if (connection && !VALID_CONNECTIONS.includes(connection)) {
    errors.push(`Invalid connection "${connection}". Valid: ${VALID_CONNECTIONS.join(', ')}`);
  }

  const invalidStatuses = statuses.filter(s => !VALID_STATUSES.includes(s));
  if (invalidStatuses.length) {
    errors.push(`Invalid statuses: ${invalidStatuses.join(', ')}`);
  }

  const invalidPriorities = priorities.filter(p => !VALID_PRIORITIES.includes(p));
  if (invalidPriorities.length) {
    errors.push(`Invalid priorities: ${invalidPriorities.join(', ')}`);
  }

  const invalidProjects = projects.filter(p => !VALID_PROJECTS.includes(p));
  if (invalidProjects.length) {
    errors.push(`Invalid projects: ${invalidProjects.join(', ')}`);
  }

  return errors;
}

// GET /api/tickets/valid-filters — returns all valid filter values
router.get('/valid-filters', (req, res) => {
  res.json({
    connections: VALID_CONNECTIONS,
    statuses: VALID_STATUSES,
    priorities: VALID_PRIORITIES,
    projects: VALID_PROJECTS,
  });
});

// POST /api/tickets/search
// Body: { connection, statuses, priorities, projects, maxResults, startAt }
router.post('/search', async (req, res) => {
  const { connection, statuses, priorities, projects, maxResults, startAt } = req.body;

  const errors = validateFilters({ connection, statuses, priorities, projects });
  if (errors.length) {
    return res.status(400).json({ errors });
  }

  try {
    const result = await searchTickets({ connection, statuses, priorities, projects, maxResults, startAt });
    res.json(result);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ error: err.response?.data || err.message });
  }
});

// GET /api/tickets/:ticketId
router.get('/:ticketId', async (req, res) => {
  try {
    const ticket = await getTicket(req.params.ticketId);
    res.json(ticket);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ error: err.response?.data || err.message });
  }
});

module.exports = router;
