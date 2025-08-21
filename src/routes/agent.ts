import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { AgentService } from '../services/agent';
import { handleError } from '../lib/error-handler';

const agentSchema = z.object({
  user_id: z.string().min(1, 'User ID is required'),
  prompt: z.string().min(1, 'Prompt is required')
});

export function createAgentRoutes(agentService: AgentService) {
  const routes = new Hono();

  routes.post(
    '/',
    zValidator('json', agentSchema),
    async (c) => {
      try {
        const { user_id, prompt } = c.req.valid('json');
        const result = await agentService.runAgent(user_id, prompt);
        return c.json(result);
      } catch (error) {
        return handleError(c, error, 'Error running agent');
      }
    }
  );

  return routes;
}