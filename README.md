# Jira REST API

A Node.js/Express REST API that wraps the Jira REST API using Personal Access Token (PAT) authentication. Query and search Jira tickets over HTTP without needing direct Jira access.

## Prerequisites

- Node.js 18+
- A Jira [Personal Access Token](https://confluence.atlassian.com/enterprise/using-personal-access-tokens-1026032365.html)

## Installation

```bash
git clone <repo-url>
cd jira-restapi
npm install
cp .env.example .env
```

Edit `.env` with your Jira credentials (see Configuration below).

## Configuration

| Variable | Description | Default |
|---|---|---|
| `JIRA_BASE_URL` | Base URL of your Jira instance (e.g. `https://jira.company.com`) | required |
| `JIRA_PAT` | Personal Access Token for authentication | required |
| `JIRA_VERIFY_SSL` | Set to `false` to disable SSL certificate verification (useful for self-hosted Jira with self-signed certs) | `true` |
| `PORT` | Port the server listens on | `3000` |

Example `.env`:
```
JIRA_BASE_URL=https://jira.yourcompany.com
JIRA_PAT=your_personal_access_token_here
JIRA_VERIFY_SSL=true
PORT=3000
```

## Running

**Development** (auto-reload on file changes):
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server starts on `http://localhost:3000` (or your configured `PORT`).

## API Reference

### Health check

```
GET /health
```

```bash
curl http://localhost:3000/health
```

Response:
```json
{ "status": "ok" }
```

---

### Get valid filter values

Returns all valid values for `connection`, `statuses`, `priorities`, and `projects`.

```
GET /api/tickets/valid-filters
```

```bash
curl http://localhost:3000/api/tickets/valid-filters
```

---

### Get ticket by ID

```
GET /api/tickets/:ticketId
```

```bash
curl http://localhost:3000/api/tickets/DEV-123
```

Returns the full Jira issue object for the given ticket ID.

---

### Search tickets

Search Jira tickets using filters. All fields are optional and combinable. The `connection` filter uses `currentUser()` based on the PAT you provided.

```
POST /api/tickets/search
```

```bash
curl -X POST http://localhost:3000/api/tickets/search \
  -H "Content-Type: application/json" \
  -d '{
    "connection": "assignee",
    "projects": ["DEV", "BUG"],
    "statuses": ["In Progress", "Open"],
    "priorities": ["Critical", "Major"],
    "maxResults": 50,
    "startAt": 0
  }'
```

**Request body fields:**

| Field | Type | Description | Default |
|---|---|---|---|
| `connection` | string | Filter by your relationship: `assignee`, `reporter`, or `watcher` | none |
| `projects` | string[] | Filter by project keys (e.g. `["DEV", "BUG"]`) | all |
| `statuses` | string[] | Filter by status names (e.g. `["In Progress", "Open"]`) | all |
| `priorities` | string[] | Filter by priority names (e.g. `["Critical", "Major"]`) | all |
| `maxResults` | integer | Number of results to return (1–100) | `50` |
| `startAt` | integer | Offset for pagination | `0` |

Use `GET /api/tickets/valid-filters` to see all accepted values for `connection`, `projects`, `statuses`, and `priorities`.

**Response:** Jira search result object with `issues` array, `total`, `maxResults`, and `startAt`.

---

## Swagger UI

Interactive API documentation is available at:

```
http://localhost:3000/docs
```

Start the server and open that URL in your browser to explore and test the API.

## Architecture

```
jira-restapi/
├── server.js           # Express app entry point, mounts routes and Swagger UI
├── config/
│   ├── constants.js    # Valid filter values (statuses, priorities, projects, connections)
│   └── swagger.js      # OpenAPI 3.0 spec (served at /docs)
├── routes/
│   └── tickets.js      # Route handlers with input validation
├── services/
│   └── jira.js         # Jira API client (axios), builds JQL queries
├── .env.example        # Environment variable template
└── package.json
```

**How it works:**

1. A request hits an Express route in `routes/tickets.js`
2. Input is validated against the allowed values in `config/constants.js`
3. `services/jira.js` builds a JQL query and calls the Jira REST API v2
4. The Jira response is returned directly to the caller
