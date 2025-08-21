import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import 'dotenv/config';

import { createComposioClient, createOpenAIClient, getNotionToolkit } from './config/composio';
import { ConnectionService } from './services/connection';
import { AgentService } from './services/agent';
import { NotionService } from './services/notion';
import { createConnectionRoutes } from './routes/auth';
import { createAgentRoutes } from './routes/agent';
import { createNotionRoutes } from './routes/notion';

function createApp() {
  const app = new Hono();

  // Create clients
  const composio = createComposioClient();
  const openai = createOpenAIClient();
  const notionToolkit = getNotionToolkit();

  // Create services
  const connectionService = new ConnectionService(composio);
  const agentService = new AgentService(composio, openai, notionToolkit);
  const notionService = new NotionService(composio);

  // Create routes
  const connectionRoutes = createConnectionRoutes(connectionService);
  const agentRoutes = createAgentRoutes(agentService);
  const notionRoutes = createNotionRoutes(notionService);

  // Middleware
  app.use('*', logger());
  app.use('*', cors());

  // Root endpoint
  app.get('/', (c) => {
    return c.json({
      message: 'Composio Notion Agent',
      version: '1.0.0',
      endpoints: {
        connection: '/connection',
        agent: '/agent',
        notion: '/notion'
      }
    });
  });

  // Routes
  app.route('/connection', connectionRoutes);
  app.route('/agent', agentRoutes);
  app.route('/notion', notionRoutes);

  return app;
}

function startServer() {
  try {
    const app = createApp();
    const port = Number(process.env.PORT) || 3000;

    console.log(`Server is running on port ${port}`);

    serve({
      fetch: app.fetch,
      port
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Start the server
startServer();