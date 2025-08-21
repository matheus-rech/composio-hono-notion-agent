import { Composio } from '@composio/core';
import { OpenAI } from 'openai';

export interface AgentRunResult {
  response: string;
}

export class AgentService {
  constructor(
    private composio: Composio,
    private openai: OpenAI,
    private notionToolkit: string
  ) {}

  async runAgent(userId: string, prompt: string): Promise<AgentRunResult> {
    const tools = await this.composio.tools.get(
      userId,
      {
        toolkits: [this.notionToolkit]
      }
    );

    const systemPrompt = this.createSystemPrompt();

    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4.1',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      tools,
      tool_choice: 'auto'
    });

    let finalResponse = completion.choices[0].message.content || '';

    if (completion.choices[0].message.tool_calls) {
      const toolCallResults = await this.composio.provider.handleToolCalls(
        userId,
        completion
      );

      const followUpCompletion = await this.openai.chat.completions.create({
        model: 'gpt-4.1',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: prompt
          },
          completion.choices[0].message,
          {
            role: 'tool',
            content: JSON.stringify(toolCallResults),
            tool_call_id: completion.choices[0].message.tool_calls[0].id
          }
        ]
      });

      finalResponse = followUpCompletion.choices[0].message.content || '';
    }

    return {
      response: finalResponse
    };
  }

  private createSystemPrompt(): string {
    return `You are a Notion automation agent. When users request templates, pages, or content, create them immediately using the available Notion tools.

RULES:
1. NEVER ask for page IDs, database IDs, or workspace details - work with what you have
2. If you need to create content, use the tools directly with reasonable defaults
3. Don't explain what you're going to do - just do it
4. Create pages in the user's root workspace if no parent is specified
5. Use the template generator endpoints when appropriate

Available tools include:
- Creating pages with structured content
- Querying databases  
- Adding database entries
- Updating existing content

For template requests:
- "Create weekly review" → Create it immediately with structured content
- "Make meeting notes" → Generate meeting template with agenda, action items, etc.
- "Project kickoff" → Create project template with objectives, timeline, team info

Be direct and action-oriented. Execute the request immediately without asking for clarification unless absolutely necessary.`;
  }
}