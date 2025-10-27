# MiniZinc Chat Assistant

A Next.js chat application that connects to the MiniZinc MCP (Model Context Protocol) server, enabling AI-powered constraint satisfaction and optimization problem solving through a streamable chat interface.

## Features

- Real-time streaming chat interface
- Integration with MiniZinc constraint solver via MCP
- Beautiful, responsive UI with Tailwind CSS
- Tool call visualization in chat
- Support for solving constraint satisfaction and optimization problems

## Prerequisites

- Node.js 18+ installed
- An OpenAI API key (for GPT-4)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure your OpenAI API key:

Edit `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

The application consists of two main components:

### Backend API Route (`app/api/chat/route.ts`)

- Connects to the MiniZinc MCP server at `https://minizinc-mcp.up.railway.app/sse`
- Retrieves available MiniZinc tools via the MCP protocol
- Streams chat responses using the Vercel AI SDK
- Enables GPT-4 to call MiniZinc tools for solving constraint problems

### Frontend Chat Interface (`app/page.tsx`)

- Uses the `useChat` hook from `@ai-sdk/react` for real-time streaming
- Displays messages, tool calls, and tool results
- Provides a clean, modern chat UI with status indicators

## Example Prompts

Try asking the assistant:

- "Solve a sudoku puzzle"
- "Help me schedule 5 tasks with these constraints..."
- "Find the optimal solution for this knapsack problem..."
- "Create a timetable that avoids conflicts"

## Technologies Used

- **Next.js 15** - React framework with App Router
- **Vercel AI SDK** - Streaming chat and AI integration
- **Model Context Protocol (MCP)** - Tool integration protocol
- **MiniZinc MCP Server** - Constraint solving capabilities
- **Tailwind CSS** - Styling and UI components
- **TypeScript** - Type safety

## Project Structure

```
minizinc-chat/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # API endpoint for chat
│   ├── page.tsx               # Main chat UI component
│   └── layout.tsx             # Root layout
├── .env.local                 # Environment variables
└── package.json               # Dependencies
```

## Learn More

- [Vercel AI SDK Documentation](https://sdk.vercel.ai/docs)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [MiniZinc](https://www.minizinc.org/)
- [Next.js Documentation](https://nextjs.org/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Make sure to add your `OPENAI_API_KEY` environment variable in the Vercel project settings.
