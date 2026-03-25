# Git, .gitignore, and Documentation Setup

**Date:** 2026-03-25
**Status:** Approved

## Goal

Add proper git version control, a `.gitignore`, and a comprehensive `README.md` to the `jira-restapi` project.

## Execution Order

Steps must be performed in this exact order to avoid accidentally staging `node_modules`:

1. `git init`
2. Create `.gitignore`
3. Create `README.md`
4. `git add` tracked files and commit

## What We're Building

### 1. `.gitignore`
Exclude the following from version control:
```
node_modules/
.env
*.log
.DS_Store
```

### 2. `README.md` (comprehensive)

Single-file documentation at the project root with these sections:

#### Description
A Node.js/Express REST API that wraps the Jira REST API using Personal Access Token (PAT) authentication. Allows querying and searching Jira tickets via HTTP.

#### Prerequisites
- Node.js 18+
- A Jira Personal Access Token

#### Installation
```
git clone ...
npm install
cp .env.example .env
# edit .env
```

#### Environment Variables
All 4 vars with descriptions and defaults:

| Variable | Description | Default |
|---|---|---|
| `JIRA_BASE_URL` | Base URL of your Jira instance (e.g. `https://jira.company.com`) | required |
| `JIRA_PAT` | Personal Access Token for authentication | required |
| `JIRA_VERIFY_SSL` | Set to `false` to disable SSL verification (self-hosted Jira) | `true` |
| `PORT` | Port the server listens on | `3000` |

#### Running
- Development (auto-reload): `npm run dev`
- Production: `npm start`
- Health check: `GET http://localhost:3000/health`

#### API Reference — all 4 endpoints with curl examples

**GET /health**
```bash
curl http://localhost:3000/health
```

**GET /api/tickets/valid-filters**
Returns all valid values for connection, statuses, priorities, and projects.
```bash
curl http://localhost:3000/api/tickets/valid-filters
```

**GET /api/tickets/:ticketId**
```bash
curl http://localhost:3000/api/tickets/DEV-123
```

**POST /api/tickets/search**
All fields are optional and combinable. Uses `currentUser()` based on the PAT.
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
Request body fields:
- `connection` — `assignee` | `reporter` | `watcher` (filter by your relationship to the ticket)
- `projects` — array of project keys (e.g. `["DEV", "BUG"]`)
- `statuses` — array of status names (e.g. `["In Progress", "Open"]`)
- `priorities` — array of priority names (e.g. `["Critical", "Major"]`)
- `maxResults` — integer, 1–100, default 50
- `startAt` — integer, offset for pagination, default 0

#### Architecture / Project Structure
```
jira-restapi/
├── server.js           # Express app entry point
├── config/
│   ├── constants.js    # Valid filter values (statuses, priorities, projects)
│   └── swagger.js      # OpenAPI 3.0 spec
├── routes/
│   └── tickets.js      # Route handlers and input validation
├── services/
│   └── jira.js         # Jira API client (axios)
├── .env.example
└── package.json
```

How it works: requests hit Express routes → input is validated against constants → `services/jira.js` builds JQL and calls the Jira REST API v2 → response is returned as-is.

#### Swagger UI
Interactive API docs available at `http://localhost:3000/docs` when the server is running.

### 3. Git Initialization

- `git init`
- Initial commit includes these files:
  - `server.js`
  - `config/constants.js`
  - `config/swagger.js`
  - `routes/tickets.js`
  - `services/jira.js`
  - `package.json`
  - `package-lock.json`
  - `.env.example`
  - `.gitignore`
  - `README.md`
  - `docs/` folder (this spec)
- Commit message: `"Initial commit — Express/Jira REST API with docs"`

## Files Changed

| Order | File | Action |
|-------|------|--------|
| 1 | `.git/` | Initialize via `git init` |
| 2 | `.gitignore` | Create |
| 3 | `README.md` | Create |
| 4 | (commit) | Stage all tracked files and commit |
