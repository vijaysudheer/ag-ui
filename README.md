# A2A Agent Chat UI

A modern UI for communicating with agent-to-agent (A2A) systems using the AG-UI protocol. The UI connects to a single agent endpoint, which handles multi-agent orchestration internally.

## Architecture

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│             │         │              │         │             │
│   Web UI    │────────▶│  Main Agent  │────────▶│  Sub-Agent  │
│             │  AG-UI  │              │  A2A    │             │
└─────────────┘         └──────────────┘         └─────────────┘
                               │
                               │ A2A
                               ▼
                        ┌─────────────┐
                        │             │
                        │  Sub-Agent  │
                        │             │
                        └─────────────┘
```

The UI communicates with **one agent** using the AG-UI protocol. That agent is responsible for:
- Orchestrating multiple sub-agents
- Agent-to-agent communication and handoffs
- Aggregating responses from multiple agents

## Features

- 🔌 **AG-UI Protocol Integration**: Full support for the AG-UI protocol
- 💬 **Single Agent Connection**: Connect to one agent that orchestrates others
- 🌊 **Streaming Support**: Real-time streaming responses
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- ⚡ **Fast**: Built with Vite and React for optimal performance
- 📝 **Thread Management**: Conversation threading support
- 🔄 **Multiple Agent Configs**: Save and switch between different agent endpoints

## AG-UI Protocol

This UI implements the [AG-UI protocol](https://github.com/anthropics/anthropic-quickstarts/tree/main/computer-use-demo/agent_ui) for agent communication:

### Request Format
```json
{
  "messages": [
    { "role": "user", "content": "Hello" }
  ],
  "thread_id": "optional-thread-id",
  "stream": true
}
```

### Response Format (Streaming)
```
data: {"type": "run_started"}
data: {"type": "text_message_start"}
data: {"type": "text_message_content", "delta": "Hello"}
data: {"type": "text_message_end"}
data: {"type": "run_finished"}
data: [DONE]
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- An agent backend that implements the AG-UI protocol

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

### Adding an Agent Endpoint

1. Click the "Add Agent" button in the Agent Panel
2. Fill in the agent details:
   - **Name**: A friendly name for the agent
   - **AG-UI Endpoint URL**: The URL where your agent is hosted (e.g., `https://your-agent.com/agent`)
   - **Description**: What the agent does
   - **Capabilities**: Specific skills the agent has
   - **Status**: Current availability
3. Click "Add Agent" to save

### Connecting to an Agent

1. Click "Connect to Agent" on an agent card
2. The agent connection will be established
3. You can now chat with the agent
4. The connected agent will orchestrate any sub-agents as needed

### Chatting

1. Type your message in the chat input
2. Press Enter or click "Send"
3. The agent will process your request (potentially using multiple sub-agents)
4. Responses will stream in real-time

## Project Structure

```
ag-ui/
├── src/
│   ├── components/
│   │   ├── AgentCard.tsx         # Agent configuration card
│   │   ├── AgentPanel.tsx        # Agent management panel
│   │   ├── AddAgentModal.tsx     # Modal for adding agents
│   │   └── ChatInterface.tsx     # Chat UI component
│   ├── services/
│   │   └── agentService.ts       # AG-UI protocol implementation
│   ├── types.ts                  # TypeScript type definitions
│   ├── App.tsx                   # Main application component
│   ├── main.tsx                  # Application entry point
│   └── index.css                 # Global styles
├── index.html
├── package.json
└── vite.config.ts
```

## Technology Stack

- **React 18**: Modern UI framework
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library

## Implementing an Agent Backend

Your agent backend should implement the AG-UI protocol. Here's a minimal example:

```python
from flask import Flask, request, Response, stream_with_context
import json

app = Flask(__name__)

@app.route('/agent', methods=['POST'])
def agent():
    data = request.json
    messages = data.get('messages', [])
    thread_id = data.get('thread_id', 'default')
    stream = data.get('stream', False)
    
    if stream:
        return Response(
            stream_with_context(generate_response(messages, thread_id)),
            content_type='text/event-stream'
        )
    else:
        # Non-streaming response
        response = process_messages(messages)
        return {
            "messages": [{"role": "assistant", "content": response}],
            "thread_id": thread_id
        }

def generate_response(messages, thread_id):
    yield f"data: {json.dumps({'type': 'run_started'})}\n\n"
    yield f"data: {json.dumps({'type': 'text_message_start'})}\n\n"
    
    # Your agent logic here - can call multiple sub-agents
    response = "Hello from agent!"
    
    for char in response:
        yield f"data: {json.dumps({'type': 'text_message_content', 'delta': char})}\n\n"
    
    yield f"data: {json.dumps({'type': 'text_message_end'})}\n\n"
    yield f"data: {json.dumps({'type': 'run_finished'})}\n\n"
    yield "data: [DONE]\n\n"
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Configuration

### Environment Variables

Create a `.env` file for configuration:

```env
VITE_DEFAULT_AGENT_URL=https://your-default-agent.com/agent
```

## Examples

### Example Agent Configurations

**Main Orchestrator Agent**
- Name: MainOrchestrator
- URL: `https://api.example.com/agent`
- Description: Coordinates multiple specialized agents
- Capabilities: Task Routing, Agent Coordination, Response Aggregation

**Research Agent**
- Name: ResearchBot
- URL: `https://api.example.com/research-agent`
- Description: Handles research tasks using multiple search and analysis sub-agents
- Capabilities: Web Search, Analysis, Summarization

## Troubleshooting

### CORS Issues

If you encounter CORS errors, ensure your agent backend includes appropriate CORS headers:

```python
from flask_cors import CORS
CORS(app, resources={r"/agent": {"origins": "*"}})
```

### Connection Failed

- Verify the agent URL is correct and accessible
- Check that the agent implements the AG-UI protocol correctly
- Ensure the agent backend is running

## Future Enhancements

- [ ] Persistent storage for agent configurations
- [ ] Chat history export/import
- [ ] Multiple concurrent sessions
- [ ] Advanced streaming visualization
- [ ] Tool call visualization
- [ ] Agent handoff visualization
- [ ] Configuration profiles

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Related Projects

- [AG-UI Protocol Documentation](https://github.com/anthropics/anthropic-quickstarts/tree/main/computer-use-demo/agent_ui)
- [Anthropic Computer Use Demo](https://github.com/anthropics/anthropic-quickstarts)
