import { Composio } from '@composio/core';

export interface NotionPageTemplate {
  title: string;
  content: any[];
  properties?: Record<string, any>;
}

export class NotionService {
  private composio: Composio;

  constructor(composio: Composio) {
    this.composio = composio;
  }

  // Template definitions
  private getTemplates(): Record<string, NotionPageTemplate> {
    return {
      'daily-standup': {
        title: `Daily Standup - ${new Date().toLocaleDateString()}`,
        content: [
          {
            object: 'block',
            type: 'heading_1',
            heading_1: {
              rich_text: [{ type: 'text', text: { content: 'Daily Standup' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '✅ What I did yesterday' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Add your accomplishments here...' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '🎯 What I plan to do today' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Add your goals here...' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '🚧 Blockers & Challenges' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Any obstacles or help needed...' } }]
            }
          }
        ]
      },

      'meeting-notes': {
        title: `Meeting Notes - ${new Date().toLocaleDateString()}`,
        content: [
          {
            object: 'block',
            type: 'heading_1',
            heading_1: {
              rich_text: [{ type: 'text', text: { content: 'Meeting Notes' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '📅 Meeting Details' } }]
            }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: {
              rich_text: [
                { type: 'text', text: { content: '**Date:** ' + new Date().toLocaleDateString() } },
                { type: 'text', text: { content: '\n**Time:** ' } },
                { type: 'text', text: { content: '\n**Attendees:** ' } },
                { type: 'text', text: { content: '\n**Meeting Type:** ' } }
              ]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '🎯 Agenda' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Agenda item 1' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '📝 Key Discussion Points' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Discussion point 1' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '✅ Action Items' } }]
            }
          },
          {
            object: 'block',
            type: 'to_do',
            to_do: {
              rich_text: [{ type: 'text', text: { content: 'Action item 1 - @assignee' } }],
              checked: false
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '📋 Next Steps' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Next meeting: TBD' } }]
            }
          }
        ]
      },

      'weekly-review': {
        title: `Weekly Review - Week of ${new Date().toLocaleDateString()}`,
        content: [
          {
            object: 'block',
            type: 'heading_1',
            heading_1: {
              rich_text: [{ type: 'text', text: { content: 'Weekly Review' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '🏆 Key Accomplishments' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Major wins this week...' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '📈 Metrics & Progress' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Tasks completed: X/Y' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Goals achieved: X/Y' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '🤔 Challenges & Learnings' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'What didn\'t go as planned...' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Key learnings...' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '🎯 Next Week\'s Focus' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Priority 1' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Priority 2' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Priority 3' } }]
            }
          }
        ]
      },

      'project-kickoff': {
        title: `Project Kickoff - [Project Name]`,
        content: [
          {
            object: 'block',
            type: 'heading_1',
            heading_1: {
              rich_text: [{ type: 'text', text: { content: 'Project Kickoff' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '🎯 Project Overview' } }]
            }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: {
              rich_text: [
                { type: 'text', text: { content: '**Project Name:** \n' } },
                { type: 'text', text: { content: '**Start Date:** ' + new Date().toLocaleDateString() + '\n' } },
                { type: 'text', text: { content: '**Expected Duration:** \n' } },
                { type: 'text', text: { content: '**Project Manager:** \n' } },
                { type: 'text', text: { content: '**Budget:** ' } }
              ]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '📋 Objectives & Goals' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Primary objective' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Secondary objective' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '👥 Team Members' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Team member 1 - Role' } }]
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '📅 Key Milestones' } }]
            }
          },
          {
            object: 'block',
            type: 'to_do',
            to_do: {
              rich_text: [{ type: 'text', text: { content: 'Milestone 1 - Date' } }],
              checked: false
            }
          },
          {
            object: 'block',
            type: 'to_do',
            to_do: {
              rich_text: [{ type: 'text', text: { content: 'Milestone 2 - Date' } }],
              checked: false
            }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: {
              rich_text: [{ type: 'text', text: { content: '⚠️ Risks & Assumptions' } }]
            }
          },
          {
            object: 'block',
            type: 'bulleted_list_item',
            bulleted_list_item: {
              rich_text: [{ type: 'text', text: { content: 'Risk 1 and mitigation strategy' } }]
            }
          }
        ]
      }
    };
  }

  async createPageFromTemplate(
    userId: string,
    templateName: string,
    parentPageId: string,
    customTitle?: string
  ): Promise<any> {
    const templates = this.getTemplates();
    const template = templates[templateName];

    if (!template) {
      throw new Error(`Template "${templateName}" not found`);
    }

    try {
      const pageTitle = customTitle || template.title;
      
      const result = await this.composio.tools.execute('notion_create_notion_page', {
        userId,
        arguments: {
          parent: { page_id: parentPageId },
          properties: {
            title: {
              title: [{ type: 'text', text: { content: pageTitle } }]
            }
          },
          children: template.content
        }
      });

      return result;
    } catch (error) {
      console.error('Error creating page from template:', error);
      throw error;
    }
  }


  getAvailableTemplates(): string[] {
    return Object.keys(this.getTemplates());
  }

  async createDatabaseEntry(
    userId: string,
    databaseId: string,
    properties: Record<string, any>
  ): Promise<any> {
    try {
      const result = await this.composio.tools.execute('notion_create_page', {
        userId,
        arguments: {
          parent: { database_id: databaseId },
          properties
        }
      });

      return result;
    } catch (error) {
      console.error('Error creating database entry:', error);
      throw error;
    }
  }

  async queryDatabase(
    userId: string,
    databaseId: string,
    filter?: any,
    sorts?: any[]
  ): Promise<any> {
    try {
      const result = await this.composio.tools.execute('notion_query_database', {
        userId,
        arguments: {
          database_id: databaseId,
          filter,
          sorts
        }
      });

      return result;
    } catch (error) {
      console.error('Error querying database:', error);
      throw error;
    }
  }

  async initializeConnection(userId: string, authConfigId: string): Promise<string> {
    try {
      const connectionRequest = await this.composio.connectedAccounts.initiate(
        userId,
        authConfigId
      );
      
      console.log(`Visit URL to authenticate Notion: ${connectionRequest.redirectUrl}`);
      
      return connectionRequest.redirectUrl || 'Connection initiated - check console for details';
    } catch (error) {
      console.error('Error initializing Notion connection:', error);
      throw error;
    }
  }

}