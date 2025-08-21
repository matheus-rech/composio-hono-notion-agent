# Build a simple Notion template generator with Composio and Hono.js

With Composio's managed authentication and tool calling, it's easy to build AI agents that interact with the real world while reducing boilerplate for setup and authentication management. This cookbook will guide you through building and serving agents using `Composio`, `OpenAI`, and `Hono.js`.


## Requirements

* Node.js 18+
* npm or yarn
* Composio API key
* OpenAI API key
* Basic knowledge of OAuth
* Understanding of building HTTP services (preferably using Hono.js)


## Building an AI agent that can interact with `notion` service

First, let's start with building a simple AI agent embedded with tools from Composio that let's the agent interact with the `notion` service.

```typescript
import { OpenAI } from 'openai';
import { Composio } from '@composio/core';
import { OpenAIProvider } from '@composio/openai';

async function runNotionAgent(
    composio: Composio,
    openai: OpenAI,
    userId: string,  // Composio uses the User ID to store and access user-level authentication tokens.
    prompt: string,
) {
    /**
     * Run the Notion agent using composio and openai clients.
     */
    // Step 1: Fetch the necessary Notion tools list with Composio
    const tools = await composio.tools.get(
        userId,
        {
            toolkits: ['NOTION']
        }
    );

    // Step 2: Use OpenAI to generate a response based on the prompt and available tools
    const response = await openai.chat.completions.create({
        model: "gpt-4.1",
        tools: tools,
        messages: [{ role: "user", content: prompt }],
    });

    // Step 3: Handle tool calls with Composio and return the result
    const result = await composio.provider.handleToolCalls(
        userId,
        response
    );

    return result;
}
```

## Setting up the Hono.js service 

Now let's set up a simple Hono.js HTTP service that can:

1. Connect user's Notion account using OAuth
2. Execute tasks through the agent

### 1. Installation

```bash
git clone <your-repo-url>
cd composio-hono-notion-agent
npm install
```

### 2. Set Environment Variables

Create a `.env` file in your project root:

```bash
COMPOSIO_API_KEY="your_composio_api_key"
OPENAI_API_KEY="your_openai_api_key"
PORT=3000
```

### 3. Connect your Notion Account

Before running the agent, you'll need to connect a Notion account for a specific user. This is a one-time setup.

#### a. Create connection with Composio

```bash
curl -X POST 'http://localhost:3000/connection/create' \
  -H 'Content-Type: application/json' \
  -d '{
    "user_id": "default",
    "auth_config_id": "your_notion_auth_config_id"
  }'
```

This will return a `redirect_url`. Open this URL in your browser and complete the Notion OAuth flow to authorize the connection.

#### b. Verify the connection

```bash
curl -X POST 'http://localhost:3000/connection/exists' \
  -H 'Content-Type: application/json' \
  -d '{"user_id": "default"}'
```

### 4. Run the agent

Start the Hono.js server:

```bash
npm run dev
```

Your server is now running at `http://localhost:3000`

### 5. Test with the agent

```bash
curl -X POST 'http://localhost:3000/agent' \
  -H 'Content-Type: application/json' \
  -d '{
    "user_id": "default",
    "prompt": "Create a daily standup template page in Notion"
  }'
```

### 6. Test with direct template creation

```bash
curl -X POST 'http://localhost:3000/notion/create-template' \
  -H 'Content-Type: application/json' \
  -d '{
    "user_id": "default",
    "template_name": "weekly-review",
    "parent_page_id": "your_parent_page_id"
  }'
```

## Available Templates

The agent comes with pre-built templates:

| Template | Description |
|----------|-------------|
| `daily-standup` | Daily standup meeting notes with accomplishments, goals, and blockers |
| `meeting-notes` | Comprehensive meeting notes with agenda, discussion points, and action items |
| `weekly-review` | Weekly retrospective with accomplishments, metrics, and planning |
| `project-kickoff` | Project kickoff with overview, objectives, team, and milestones |

## Configuration

### Authentication

This app uses Composio's managed authentication to handle Notion OAuth. The authentication tokens are stored securely and managed automatically.

### Environment Variables

- `COMPOSIO_API_KEY`: Your Composio API key
- `OPENAI_API_KEY`: Your OpenAI API key
- `PORT`: Server port (default: 3000)

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/connection/create` | POST | Create new Notion connection |
| `/connection/exists` | POST | Check if connection exists |
| `/agent` | POST | Run AI agent with natural language |
| `/notion/create-template` | POST | Create template directly |
| `/notion/templates` | GET | Get available templates |

## Error Handling

The service includes comprehensive error handling for:
- Authentication failures
- Notion API errors
- Template creation errors
- Network issues

## Best Practices

1. **User Management**: Always use unique user IDs for different users
2. **Error Handling**: Check response status and handle errors appropriately
3. **Rate Limiting**: Be mindful of Notion API rate limits
4. **Security**: Never expose API keys in client-side code

## Troubleshooting

### Common Issues

**Connection failed**: Ensure your Composio API key is valid and the Notion OAuth flow was completed.

**Template creation failed**: Verify the parent page ID exists and the user has write permissions.

**Agent not responding**: Check if the connection exists and OpenAI API key is valid.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.