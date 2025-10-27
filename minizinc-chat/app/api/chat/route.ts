import { experimental_createMCPClient } from '@ai-sdk/mcp';
import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

// Store the MCP client to reuse across requests
let mcpClient: Awaited<ReturnType<typeof experimental_createMCPClient>> | null = null;

async function getMCPClient() {
  if (!mcpClient) {
    try {
      console.log('Connecting to MiniZinc MCP server...');

      // Connect to the MiniZinc MCP server via SSE with timeout
      const connectPromise = experimental_createMCPClient({
        transport: {
          type: 'sse',
          url: 'https://minizinc-mcp.up.railway.app/sse',
        },
      });

      // Add a timeout of 10 seconds
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('MCP connection timeout')), 10000)
      );

      mcpClient = await Promise.race([connectPromise, timeoutPromise]) as Awaited<ReturnType<typeof experimental_createMCPClient>>;
      console.log('MCP client connected to MiniZinc server');
    } catch (error) {
      console.error('Failed to connect to MCP server:', error);
      mcpClient = null; // Reset so it will retry next time
      throw error;
    }
  }
  return mcpClient;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    console.log('Received messages:', messages);

    // Get the MCP client and tools
    const client = await getMCPClient();
    const tools = await client.tools();

    console.log('Available MCP tools:', Object.keys(tools));

    // Stream the response with MCP tools
    const result = streamText({
      model: openai('gpt-4o'),
      system: `You are a helpful assistant with access to MiniZinc constraint solver tools.
You can help users solve constraint satisfaction and optimization problems using MiniZinc.
When users ask about optimization problems, constraint problems, or scheduling tasks,
you can use the MiniZinc tools to help solve them.`,
      messages,
      tools,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Error in chat API:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to process chat request' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

// Optional: Add a cleanup handler for when the server shuts down
// Note: In Next.js, this may not always be called in all scenarios
if (typeof process !== 'undefined') {
  process.on('SIGINT', async () => {
    if (mcpClient) {
      await mcpClient.close();
    }
    process.exit(0);
  });
}
