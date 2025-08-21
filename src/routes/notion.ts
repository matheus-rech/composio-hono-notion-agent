import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { NotionService } from '../services/notion';
import { handleError } from '../lib/error-handler';

const createTemplateSchema = z.object({
  user_id: z.string().min(1, 'User ID is required'),
  template_name: z.string().min(1, 'Template name is required'),
  parent_page_id: z.string().min(1, 'Parent page ID is required'),
  custom_title: z.string().optional()
});

const connectNotionSchema = z.object({
  user_id: z.string().min(1, 'User ID is required'),
  auth_config_id: z.string().min(1, 'Auth config ID is required')
});

const queryDatabaseSchema = z.object({
  user_id: z.string().min(1, 'User ID is required'),
  database_id: z.string().min(1, 'Database ID is required'),
  filter: z.any().optional(),
  sorts: z.array(z.any()).optional()
});

const createDatabaseEntrySchema = z.object({
  user_id: z.string().min(1, 'User ID is required'),
  database_id: z.string().min(1, 'Database ID is required'),
  properties: z.record(z.any())
});


export function createNotionRoutes(notionService: NotionService) {
  const routes = new Hono();

  // Create page from template
  routes.post(
    '/create-template',
    zValidator('json', createTemplateSchema),
    async (c) => {
      try {
        const { user_id, template_name, parent_page_id, custom_title } = c.req.valid('json');
        const result = await notionService.createPageFromTemplate(
          user_id,
          template_name,
          parent_page_id,
          custom_title
        );
        return c.json({ 
          success: true, 
          result,
          message: `Template "${template_name}" created successfully`
        });
      } catch (error) {
        return handleError(c, error, 'Error creating template');
      }
    }
  );


  // Get available templates
  routes.get('/templates', async (c) => {
    try {
      const templates = notionService.getAvailableTemplates();
      return c.json({ 
        success: true, 
        templates: templates.map(name => ({
          name,
          description: getTemplateDescription(name)
        }))
      });
    } catch (error) {
      return handleError(c, error, 'Error fetching available templates');
    }
  });

  // Connect Notion account
  routes.post(
    '/connect',
    zValidator('json', connectNotionSchema),
    async (c) => {
      try {
        const { user_id, auth_config_id } = c.req.valid('json');
        const connectionUrl = await notionService.initializeConnection(user_id, auth_config_id);
        return c.json({ 
          success: true, 
          connection_url: connectionUrl,
          message: 'Visit the URL to complete Notion authentication'
        });
      } catch (error) {
        return handleError(c, error, 'Error connecting Notion account');
      }
    }
  );

  // Query database
  routes.post(
    '/query-database',
    zValidator('json', queryDatabaseSchema),
    async (c) => {
      try {
        const { user_id, database_id, filter, sorts } = c.req.valid('json');
        const result = await notionService.queryDatabase(user_id, database_id, filter, sorts);
        return c.json({ success: true, result });
      } catch (error) {
        return handleError(c, error, 'Error querying database');
      }
    }
  );

  // Create database entry
  routes.post(
    '/create-database-entry',
    zValidator('json', createDatabaseEntrySchema),
    async (c) => {
      try {
        const { user_id, database_id, properties } = c.req.valid('json');
        const result = await notionService.createDatabaseEntry(user_id, database_id, properties);
        return c.json({ 
          success: true, 
          result,
          message: 'Database entry created successfully'
        });
      } catch (error) {
        return handleError(c, error, 'Error creating database entry');
      }
    }
  );

  return routes;
}

// Helper function to get template descriptions
function getTemplateDescription(templateName: string): string {
  const descriptions: Record<string, string> = {
    'daily-standup': 'Daily standup meeting notes with yesterday\'s work, today\'s goals, and blockers',
    'meeting-notes': 'Comprehensive meeting notes template with agenda, discussion points, and action items',
    'weekly-review': 'Weekly retrospective template for tracking accomplishments, metrics, and planning',
    'project-kickoff': 'Project kickoff template with overview, objectives, team members, and milestones'
  };
  
  return descriptions[templateName] || 'Custom template';
}