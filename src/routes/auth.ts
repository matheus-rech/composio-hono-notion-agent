import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { ConnectionService } from '../services/connection';
import { handleError } from '../lib/error-handler';

const userIdSchema = z.object({
  user_id: z.string().min(1, 'User ID is required')
});

const createConnectionSchema = z.object({
  user_id: z.string().min(1, 'User ID is required'),
  auth_config_id: z.string().min(1, 'Auth config ID is required')
});

const connectionStatusSchema = z.object({
  user_id: z.string().min(1, 'User ID is required'),
  connection_id: z.string().min(1, 'Connection ID is required')
});

export function createConnectionRoutes(connectionService: ConnectionService) {
  const routes = new Hono();

  routes.post(
    '/exists',
    zValidator('json', userIdSchema),
    async (c) => {
      try {
        const { user_id } = c.req.valid('json');
        const result = await connectionService.checkConnectionExists(user_id);
        return c.json(result);
      } catch (error) {
        return handleError(c, error, 'Error checking connection exists');
      }
    }
  );

  routes.post(
    '/create',
    zValidator('json', createConnectionSchema),
    async (c) => {
      try {
        const { user_id, auth_config_id } = c.req.valid('json');
        const result = await connectionService.createConnection(user_id, auth_config_id);
        return c.json(result);
      } catch (error) {
        return handleError(c, error, 'Error creating connection');
      }
    }
  );

  routes.post(
    '/status',
    zValidator('json', connectionStatusSchema),
    async (c) => {
      try {
        const { connection_id } = c.req.valid('json');
        const result = await connectionService.getConnectionStatus(connection_id);
        return c.json(result);
      } catch (error) {
        return handleError(c, error, 'Error checking connection status');
      }
    }
  );

  return routes;
}

