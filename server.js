require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();
app.use(express.json());

app.use('/api/tickets', require('./routes/tickets'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Jira REST API running on port ${PORT}`);
  console.log(`Jira base URL: ${process.env.JIRA_BASE_URL}`);
  console.log(`Swagger UI: http://localhost:${PORT}/docs`);
});
