# Quick Start Guide

## Understanding the Architecture

**Important**: This UI connects to **one agent** at a time. That agent is responsible for orchestrating multiple sub-agents internally. You don't manage individual sub-agents from the UI - the connected agent handles that.

```
Your UI ──▶ Main Agent ──▶ [Sub-Agent 1, Sub-Agent 2, ...]
```

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to `http://localhost:5173`

## Quick Setup

### Option A: Testing Mode (No Backend Required)

The app includes a simulation mode that works without a real agent backend. This is perfect for:
- Testing the UI
- Understanding the workflow
- Development

Just start the app and it will simulate agent responses!

### Option B: Connect to Real Agent

To connect to a real AG-UI agent:

1. **Add Your Agent**
   - Click "Add Agent"
   - Enter agent details:
     - Name: `MyAgent`
     - URL: `http://localhost:8000/agent` (your AG-UI endpoint)
     - Description: What it does
     - Capabilities: Its features

2. **Connect**
   - Click "Connect to Agent" on the agent card
   - The UI establishes a connection

3. **Chat**
   - Type a message
   - The agent processes it (using sub-agents as needed)
   - Watch the response stream in

## Example Agent Setup

### Local Development Agent

```bash
# Terminal 1: Start your agent backend
python agent_server.py

# Terminal 2: Start the UI
cd ag-ui
npm run dev
```

Then add agent in UI:
- **URL**: `http://localhost:8000/agent`
- **Name**: Development Agent

### Example Agent Configurations

**1. Main Orchestrator**
```
Name: MainOrchestrator
URL: https://api.yourcompany.com/agent
Description: Routes tasks to specialized sub-agents
Capabilities: Task Routing, Coordination, Aggregation
```

**2. Research Assistant**
```
Name: ResearchAI
URL: https://research-agent.example.com/agent
Description: Conducts research using multiple search agents
Capabilities: Web Search, Analysis, Fact Checking
```

**3. Code Helper**
```
Name: CodeAssistant
URL: http://localhost:8000/code-agent
Description: Helps with coding using linter, debugger sub-agents
Capabilities: Code Review, Debugging, Documentation
```

## How It Works

### Single Agent Connection Pattern

1. **User sends message** → UI
2. **UI forwards** → Main Agent (via AG-UI protocol)
3. **Main Agent**:
   - Analyzes the request
   - Calls appropriate sub-agents
   - Aggregates responses
   - Handles agent-to-agent communication
4. **Response streams back** → UI displays

### What the Main Agent Handles

Your main agent is responsible for:
- ✅ Deciding which sub-agents to use
- ✅ Coordinating between sub-agents
- ✅ Handling agent-to-agent handoffs
- ✅ Aggregating results
- ✅ Returning unified response to UI

### What the UI Handles

The UI only:
- ✅ Displays messages
- ✅ Sends user input to ONE agent
- ✅ Receives streaming responses
- ✅ Manages the connection

## Creating Your First Agent Backend

Here's a minimal AG-UI agent in Python:

```python
from flask import Flask, request, Response
import json

app = Flask(__name__)

@app.route('/agent', methods=['POST'])
def agent():
    data = request.json
    messages = data['messages']
    
    def generate():
        yield f"data: {json.dumps({'type': 'run_started'})}\n\n"
        yield f"data: {json.dumps({'type': 'text_message_start'})}\n\n"
        
        # Your orchestration logic here
        # Call sub-agents as needed
        response = "I'm coordinating multiple agents for you..."
        
        for char in response:
            yield f"data: {json.dumps({'type': 'text_message_content', 'delta': char})}\n\n"
        
        yield f"data: {json.dumps({'type': 'text_message_end'})}\n\n"
        yield f"data: {json.dumps({'type': 'run_finished'})}\n\n"
        yield "data: [DONE]\n\n"
    
    return Response(generate(), content_type='text/event-stream')

if __name__ == '__main__':
    app.run(port=8000)
```

Save as `agent_server.py` and run:
```bash
pip install flask flask-cors
python agent_server.py
```

Then connect the UI to `http://localhost:8000/agent`!

## Common Workflows

### Testing Multiple Agent Configurations

1. Add multiple agent endpoints
2. Connect to one
3. Test it out
4. Disconnect and connect to another
5. Compare behavior

### Switching Between Agents

1. Each agent card shows "Connected" when active
2. Click "Connect" on a different agent to switch
3. Previous conversation clears automatically

## Tips

- **One Connection**: Only one agent can be connected at a time
- **Agent Orchestrates**: The connected agent handles all sub-agents
- **Streaming**: Responses stream in real-time for better UX
- **Thread IDs**: Each connection gets a unique thread ID for conversation continuity

## Troubleshooting

### "Connection Failed"
- Check if your agent backend is running
- Verify the URL is correct
- Ensure CORS is enabled on the backend

### "No Response"
- Check browser console for errors
- Verify agent is returning AG-UI protocol format
- Test agent endpoint with curl first

### Testing Your Agent Endpoint

```bash
curl -X POST http://localhost:8000/agent \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": true
  }'
```

## Next Steps

1. ✅ Get the UI running
2. ✅ Test with simulation mode
3. ✅ Build your first agent backend
4. ✅ Connect them together
5. ✅ Add sub-agent orchestration to your agent
6. ✅ Build amazing multi-agent systems!

## Resources

- **AG-UI Protocol**: See `src/services/agentService.ts` for implementation
- **Example Backend**: See README.md for Python example
- **Type Definitions**: See `src/types.ts` for data structures

Happy building! 🚀
