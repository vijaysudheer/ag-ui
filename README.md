# A2A Agent Chat UI

A modern, interactive UI tool for managing and communicating with agent-to-agent (A2A) systems.

## Features

- 🤖 **Agent Management**: Add, remove, and configure AI agents
- 💬 **Chat Interface**: Real-time communication with multiple agents
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- ⚡ **Fast**: Built with Vite and React for optimal performance
- 🔄 **Multi-Agent Support**: Activate multiple agents and chat with them simultaneously
- 📊 **Agent Capabilities**: Define and display specific capabilities for each agent
- 🎯 **Status Tracking**: Monitor agent status (online, offline, busy)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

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

### Adding Agents

1. Click the "Add Agent" button in the Agent Panel
2. Fill in the agent details:
   - Name: Give your agent a unique name
   - Description: Describe what the agent does
   - Capabilities: Add specific skills or functions
   - Status: Set the agent's initial status
3. Click "Add Agent" to create the agent

### Chatting with Agents

1. Activate one or more agents by clicking the "Activate" button on their cards
2. Type your message in the chat input
3. Click "Send" or press Enter
4. Active agents will respond to your messages

### Managing Agents

- **Activate/Deactivate**: Toggle agents to include/exclude them from conversations
- **Delete**: Remove agents you no longer need
- **View Status**: Monitor agent availability with status indicators

## Technology Stack

- **React 18**: Modern UI framework
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library

## Project Structure

```
ag-ui/
├── src/
│   ├── components/
│   │   ├── AgentCard.tsx       # Individual agent display
│   │   ├── AgentPanel.tsx      # Agent management panel
│   │   ├── AddAgentModal.tsx   # Modal for adding new agents
│   │   └── ChatInterface.tsx   # Chat UI component
│   ├── types.ts                # TypeScript type definitions
│   ├── App.tsx                 # Main application component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Future Enhancements

- Integration with actual AI/LLM services
- Persistent storage for agents and chat history
- Agent-to-agent communication visualization
- Export/import agent configurations
- Advanced filtering and search capabilities
- WebSocket support for real-time updates

## License

MIT

