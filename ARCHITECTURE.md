# Architecture Overview

## Single Agent Connection Pattern

The AG-UI follows a **proxy pattern** where the frontend connects to ONE agent, which orchestrates all other agents internally.

```
┌──────────────────────────────────────────────────────────────┐
│                         FRONTEND                              │
│  ┌────────────────┐              ┌────────────────────┐      │
│  │  Agent Panel   │              │  Chat Interface    │      │
│  │  - Add agents  │              │  - Send messages   │      │
│  │  - Connect     │              │  - View responses  │      │
│  └────────────────┘              └────────────────────┘      │
└───────────────────────────┬──────────────────────────────────┘
                            │
                            │ AG-UI Protocol
                            │ (HTTP + SSE)
                            │
┌───────────────────────────▼──────────────────────────────────┐
│                      MAIN AGENT                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  Orchestration Logic                                 │    │
│  │  - Parse user request                                │    │
│  │  - Decide which sub-agents to call                   │    │
│  │  - Coordinate agent-to-agent communication          │    │
│  │  - Aggregate responses                               │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Sub-Agent │  │Sub-Agent │  │Sub-Agent │  │Sub-Agent │   │
│  │    1     │  │    2     │  │    3     │  │    4     │   │
│  │ Research │  │ Analysis │  │  Code    │  │  Math    │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└───────────────────────────────────────────────────────────────┘
```

## Key Principles

### ✅ What the Frontend Does

- Displays available agent endpoints
- Connects to **ONE** agent at a time
- Sends user messages to that agent
- Receives and displays streaming responses
- Manages UI state and thread IDs

### ✅ What the Main Agent Does

- Receives requests from frontend
- Analyzes user intent
- **Orchestrates multiple sub-agents**
- Handles agent-to-agent handoffs
- Aggregates responses
- Returns unified response to frontend

### ❌ What the Frontend DOES NOT Do

- ❌ Directly manage multiple agents
- ❌ Handle agent-to-agent communication
- ❌ Decide which agents to activate
- ❌ Orchestrate sub-agents

## Data Flow

### 1. User Sends Message

```javascript
// Frontend
POST /agent
{
  "messages": [
    { "role": "user", "content": "Analyze this code and find bugs" }
  ],
  "thread_id": "abc-123",
  "stream": true
}
```

### 2. Main Agent Orchestrates

```python
# Main Agent Backend
def handle_request(messages):
    user_request = messages[-1]['content']
    
    # Decide which sub-agents to use
    if "code" in user_request:
        # Call code analysis sub-agent
        code_analysis = call_sub_agent("code_analyzer", user_request)
        
        if "bugs" in user_request:
            # Call bug detection sub-agent
            bugs = call_sub_agent("bug_detector", code_analysis)
            
            # Aggregate results
            return aggregate_responses([code_analysis, bugs])
```

### 3. Streaming Response to Frontend

```
data: {"type": "run_started"}
data: {"type": "text_message_start"}
data: {"type": "text_message_content", "delta": "I'm analyzing your code..."}
data: {"type": "text_message_content", "delta": " calling code analyzer..."}
data: {"type": "text_message_content", "delta": " found 3 bugs..."}
data: {"type": "text_message_end"}
data: {"type": "run_finished"}
data: [DONE]
```

## Component Responsibilities

### Frontend Components

```typescript
AgentPanel
├─ Purpose: Manage agent endpoint configurations
├─ Actions: Add, delete, connect to agents
└─ State: List of available agents, connected agent

ChatInterface
├─ Purpose: Display conversation and handle input
├─ Actions: Send messages, display responses
└─ State: Messages array, processing status

AgentService
├─ Purpose: Implement AG-UI protocol
├─ Actions: HTTP requests, SSE streaming
└─ Handles: Request formatting, response parsing
```

### Backend Components

```python
MainAgent
├─ Purpose: Primary interface for frontend
├─ Actions: Route requests, orchestrate sub-agents
└─ Implements: AG-UI protocol endpoints

SubAgents[]
├─ Purpose: Specialized task handlers
├─ Actions: Execute specific tasks
└─ Interface: Internal (not exposed to frontend)

Orchestrator
├─ Purpose: Coordinate sub-agents
├─ Actions: Agent selection, handoffs, aggregation
└─ Logic: Task decomposition, result synthesis
```

## Thread Management

```
Frontend                Main Agent               Sub-Agents
   │                        │                        │
   │  POST /agent           │                        │
   │  thread_id: abc-123    │                        │
   ├───────────────────────▶│                        │
   │                        │  Call sub-agent-1      │
   │                        ├───────────────────────▶│
   │                        │◀───────────────────────┤
   │                        │  Response              │
   │                        │                        │
   │                        │  Call sub-agent-2      │
   │                        ├───────────────────────▶│
   │                        │◀───────────────────────┤
   │  Stream response       │  Response              │
   │◀───────────────────────┤                        │
   │  (aggregated)          │                        │
```

## Benefits of This Pattern

1. **Separation of Concerns**
   - Frontend: UI and user interaction
   - Main Agent: Orchestration logic
   - Sub-Agents: Specialized tasks

2. **Flexibility**
   - Main agent can add/remove sub-agents without UI changes
   - Sub-agents can be updated independently
   - Easy to swap different orchestration strategies

3. **Scalability**
   - Sub-agents can be distributed
   - Main agent handles load balancing
   - Frontend remains simple

4. **Security**
   - Frontend only knows about main agent
   - Sub-agents not exposed publicly
   - Main agent controls access

## Example Use Cases

### Research Assistant
```
User: "Research AI safety and summarize findings"
  ↓
Main Agent decides:
  → WebSearchAgent: Find articles
  → SummarizerAgent: Create summaries
  → FactCheckerAgent: Verify claims
  ↓
Returns: Aggregated, verified research summary
```

### Code Helper
```
User: "Review this code for bugs and optimize it"
  ↓
Main Agent decides:
  → LinterAgent: Check code style
  → BugDetectorAgent: Find bugs
  → OptimizerAgent: Suggest improvements
  ↓
Returns: Comprehensive code review with fixes
```

### Multi-Domain Query
```
User: "Calculate ROI and create a presentation"
  ↓
Main Agent decides:
  → MathAgent: Calculate ROI
  → DataAgent: Format results
  → PresentationAgent: Create slides
  ↓
Returns: Complete presentation with calculations
```

## Implementation Notes

- **Thread IDs**: Maintain conversation context across requests
- **Streaming**: Use Server-Sent Events for real-time updates
- **Error Handling**: Main agent handles sub-agent failures gracefully
- **Retry Logic**: Main agent can retry failed sub-agent calls
- **Caching**: Main agent can cache sub-agent responses

## See Also

- [README.md](README.md) - Full project documentation
- [QUICKSTART.md](QUICKSTART.md) - Getting started guide
- [example-agent-server.py](example-agent-server.py) - Example implementation

